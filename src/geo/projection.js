export const EARTH_RADIUS = 6378137;
export const WORLD_SIZE = 2 * Math.PI * EARTH_RADIUS;
export const HALF_WORLD = WORLD_SIZE / 2;
export const MAX_LAT = 85.05112878;

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export function clampLat(lat) {
  return Math.max(-MAX_LAT, Math.min(MAX_LAT, lat));
}

export function wrapLon(lon) {
  let wrapped = ((lon + 180) % 360 + 360) % 360 - 180;
  if (wrapped === -180 && lon > 0) wrapped = 180;
  return wrapped === 180 ? -180 : wrapped;
}

export function latLonToMercator(lat, lon) {
  const safeLat = clampLat(lat);
  const safeLon = wrapLon(lon);
  const mx = EARTH_RADIUS * safeLon * DEG2RAD;
  const my = EARTH_RADIUS * Math.log(Math.tan(Math.PI / 4 + (safeLat * DEG2RAD) / 2));
  return { mx, my };
}

export function mercatorToLatLon(mx, my) {
  const lon = wrapLon((mx / EARTH_RADIUS) * RAD2DEG);
  const lat = clampLat((2 * Math.atan(Math.exp(my / EARTH_RADIUS)) - Math.PI / 2) * RAD2DEG);
  return { lat, lon };
}

export class LocalOrigin {
  constructor(lat = 0, lon = 0) {
    this.set(lat, lon);
  }

  set(lat, lon) {
    this.lat = clampLat(lat);
    this.lon = wrapLon(lon);
    this.merc = latLonToMercator(this.lat, this.lon);
    this.cosLat = Math.max(0.08, Math.cos(this.lat * DEG2RAD));
    return this;
  }

  /**
   * Converts WGS84 lat/lon/alt (MSL meters) into Three.js ENU coordinates:
   * +X = East, +Y = Up, -Z = North (+Z = South)
   */
  latLonToLocal(lat, lon, alt = 0) {
    const { mx, my } = latLonToMercator(lat, lon);
    let dx = mx - this.merc.mx;
    // Handle antimeridian shortest delta cleanly
    if (dx > HALF_WORLD) dx -= WORLD_SIZE;
    if (dx < -HALF_WORLD) dx += WORLD_SIZE;
    return {
      x: dx * this.cosLat,
      y: alt,
      z: -(my - this.merc.my) * this.cosLat
    };
  }

  localToLatLon(x, z) {
    const mx = this.merc.mx + x / this.cosLat;
    const my = this.merc.my - z / this.cosLat;
    return mercatorToLatLon(mx, my);
  }

  /**
   * Returns local ENU bounds for Web Mercator slippy tile (z, tx, ty).
   * zMin is the North edge, zMax is the South edge (xMax > xMin, zMax > zMin).
   */
  tileBoundsLocal(z, tx, ty) {
    const n = Math.pow(2, z);
    const tileMercSize = WORLD_SIZE / n;
    const mxMin = -HALF_WORLD + tx * tileMercSize;
    const mxMax = mxMin + tileMercSize;
    const myMax = HALF_WORLD - ty * tileMercSize; // North edge
    const myMin = myMax - tileMercSize; // South edge

    let dxMin = mxMin - this.merc.mx;
    if (dxMin > HALF_WORLD) dxMin -= WORLD_SIZE;
    if (dxMin < -HALF_WORLD) dxMin += WORLD_SIZE;
    const dxMax = dxMin + tileMercSize;

    const xMin = dxMin * this.cosLat;
    const xMax = dxMax * this.cosLat;
    const zMin = -(myMax - this.merc.my) * this.cosLat;
    const zMax = -(myMin - this.merc.my) * this.cosLat;

    return {
      xMin,
      xMax,
      zMin,
      zMax,
      width: xMax - xMin,
      depth: zMax - zMin,
      centerX: (xMin + xMax) * 0.5,
      centerZ: (zMin + zMax) * 0.5
    };
  }
}

export function latLonToTile(lat, lon, z) {
  const n = Math.pow(2, z);
  const safeLat = clampLat(lat);
  const safeLon = wrapLon(lon);
  const x = Math.floor(((safeLon + 180) / 360) * n);
  const latRad = safeLat * DEG2RAD;
  const y = Math.floor(
    ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n
  );
  return {
    x: ((x % n) + n) % n,
    y: Math.max(0, Math.min(n - 1, y))
  };
}

export function latLonToTileFrac(lat, lon, z) {
  const n = Math.pow(2, z);
  const safeLat = clampLat(lat);
  const safeLon = wrapLon(lon);
  const fx = ((safeLon + 180) / 360) * n;
  const latRad = safeLat * DEG2RAD;
  const fy = ((1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2) * n;
  const tx = ((Math.floor(fx) % n) + n) % n;
  const ty = Math.max(0, Math.min(n - 1, Math.floor(fy)));
  return {
    tx,
    ty,
    u: fx - Math.floor(fx),
    v: Math.max(0, Math.min(1, fy - ty))
  };
}

export function tileMetersWidth(lat, z) {
  const n = Math.pow(2, z);
  return (WORLD_SIZE / n) * Math.max(0.08, Math.cos(clampLat(lat) * DEG2RAD));
}

export function decodeTerrariumRGB(r, g, b) {
  return r * 256 + g + b / 256 - 32768;
}

export function getElevationUrl(z, x, y) {
  return `https://elevation-tiles-prod.s3.amazonaws.com/terrarium/${z}/${x}/${y}.png`;
}

export function getElevationFallbackUrl(z, x, y) {
  return `https://tiles.mapterhorn.com/${z}/${x}/${y}.webp`;
}

export function getImageryUrl(style, z, x, y) {
  if (style === 'topo') {
    return `https://tile.opentopomap.org/${z}/${x}/${y}.png`;
  }
  if (style === 'sentinel') {
    // WMTS GoogleMapsCompatible expects {z}/{y}/{x}
    return `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2021_3857/default/GoogleMapsCompatible/${z}/${y}/${x}.jpg`;
  }
  // Esri World Imagery REST expects {z}/{y}/{x}
  return `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${z}/${y}/${x}`;
}

export function formatCoords(lat, lon) {
  const latHem = lat >= 0 ? 'N' : 'S';
  const lonHem = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latHem} ${Math.abs(lon).toFixed(4)}°${lonHem}`;
}

export function headingFromVector(vx, vz) {
  // North = -Z, East = +X
  const rad = Math.atan2(vx, -vz);
  return ((rad * RAD2DEG) % 360 + 360) % 360;
}
