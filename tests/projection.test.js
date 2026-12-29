import { describe, expect, it } from 'vitest';
import {
  LocalOrigin,
  decodeTerrariumRGB,
  getElevationUrl,
  getImageryUrl,
  latLonToTile
} from '../src/geo/projection.js';

describe('Geo Projection & Slippy Tile Math', () => {
  const testCoords = [
    { name: 'Equator Prime Meridian', lat: 0, lon: 0 },
    { name: 'Denver', lat: 39.7392, lon: -105.22 },
    { name: 'Swiss Alps', lat: 45.9766, lon: 7.6586 },
    { name: 'Rio de Janeiro', lat: -22.9519, lon: -43.2105 }
  ];

  it('round-trips latLonToLocal <-> localToLatLon within < 0.01m error', () => {
    for (const c of testCoords) {
      const origin = new LocalOrigin(c.lat, c.lon);
      const offsets = [
        { lat: c.lat + 0.05, lon: c.lon + 0.05 },
        { lat: c.lat - 0.03, lon: c.lon + 0.08 },
        { lat: c.lat + 0.12, lon: c.lon - 0.04 }
      ];
      for (const pt of offsets) {
        const local = origin.latLonToLocal(pt.lat, pt.lon, 500);
        const back = origin.localToLatLon(local.x, local.z);
        const latErrM = Math.abs(back.lat - pt.lat) * 111320;
        const lonErrM = Math.abs(back.lon - pt.lon) * 111320 * Math.cos((pt.lat * Math.PI) / 180);
        expect(latErrM).toBeLessThan(0.01);
        expect(lonErrM).toBeLessThan(0.01);
      }
    }
  });

  it('uses ENU axis convention (+X East, -Z North)', () => {
    const origin = new LocalOrigin(36.1, -112.1);
    const north = origin.latLonToLocal(36.12, -112.1, 0);
    const east = origin.latLonToLocal(36.1, -112.08, 0);
    expect(north.z).toBeLessThan(0);
    expect(east.x).toBeGreaterThan(0);
  });

  it('decodes AWS Terrarium RGB elevations accurately', () => {
    expect(decodeTerrariumRGB(128, 0, 0)).toBeCloseTo(0, 5);
    // Everest ~ 8848m -> 8848 + 32768 = 41616 -> 162 * 256 + 144 = 41616
    expect(decodeTerrariumRGB(162, 144, 0)).toBeCloseTo(8848, 2);
    // Death Valley ~ -86m -> 32682 -> 127 * 256 + 170 = 32682
    expect(decodeTerrariumRGB(127, 170, 0)).toBeCloseTo(-86, 2);
  });

  it('formats tile URL axis orders properly (Esri/S2 z/y/x vs Terrarium/Topo z/x/y)', () => {
    expect(getElevationUrl(10, 163, 395)).toContain('/terrarium/10/163/395.png');
    expect(getImageryUrl('topo', 10, 163, 395)).toContain('opentopomap.org/10/163/395.png');
    expect(getImageryUrl('satellite', 10, 163, 395)).toContain('World_Imagery/MapServer/tile/10/395/163');
    expect(getImageryUrl('sentinel', 10, 163, 395)).toContain('GoogleMapsCompatible/10/395/163.jpg');
  });

  it('returns positive tileBoundsLocal dimensions with North at zMin and South at zMax', () => {
    const origin = new LocalOrigin(45.9766, 7.6586);
    const tile = latLonToTile(45.9766, 7.6586, 10);
    const bounds = origin.tileBoundsLocal(10, tile.x, tile.y);
    expect(bounds.xMax).toBeGreaterThan(bounds.xMin);
    expect(bounds.zMax).toBeGreaterThan(bounds.zMin);
    expect(bounds.width).toBeGreaterThan(0);
    expect(bounds.depth).toBeGreaterThan(0);
  });
});
