export const PRESET_LOCATIONS = [
  {
    id: 'grand-canyon',
    name: 'Grand Canyon',
    region: 'Arizona, USA',
    lat: 36.0998,
    lon: -112.1125,
    spawnAltAGL: 550,
    headingDeg: 275,
    recommendedAircraft: 'fighter',
    tagline: 'Deep red-rock gorges for canyon runs & Mach passes'
  },
  {
    id: 'iowa-farmlands',
    name: 'Heartland Farmlands',
    region: 'Iowa, USA',
    lat: 42.0308,
    lon: -93.6319,
    spawnAltAGL: 90,
    headingDeg: 90,
    recommendedAircraft: 'cropduster',
    tagline: 'Grid agricultural fields built for low-level ag spraying'
  },
  {
    id: 'swiss-alps',
    name: 'Matterhorn & Zermatt',
    region: 'Swiss Alps',
    lat: 45.9766,
    lon: 7.6586,
    spawnAltAGL: 750,
    headingDeg: 210,
    recommendedAircraft: 'airliner',
    tagline: 'Dramatic alpine ridges, glaciers & high valleys'
  },
  {
    id: 'sf-bay',
    name: 'Golden Gate & SF Bay',
    region: 'California, USA',
    lat: 37.8199,
    lon: -122.4783,
    spawnAltAGL: 350,
    headingDeg: 155,
    recommendedAircraft: 'bushplane',
    tagline: 'Coastal headlands, bay waters & Marin hills'
  },
  {
    id: 'yosemite',
    name: 'Yosemite Valley',
    region: 'California, USA',
    lat: 37.7425,
    lon: -119.563,
    spawnAltAGL: 320,
    headingDeg: 75,
    recommendedAircraft: 'drone',
    tagline: 'Shear granite cliffs ideal for FPV drone dives'
  },
  {
    id: 'mount-fuji',
    name: 'Mount Fuji',
    region: 'Honshu, Japan',
    lat: 35.3606,
    lon: 138.7274,
    spawnAltAGL: 900,
    headingDeg: 315,
    recommendedAircraft: 'fighter',
    tagline: 'Iconic volcanic cone rising over coastal plains'
  },
  {
    id: 'denver-front-range',
    name: 'Rocky Mtn Front Range',
    region: 'Colorado, USA',
    lat: 39.7392,
    lon: -105.22,
    spawnAltAGL: 500,
    headingDeg: 270,
    recommendedAircraft: 'bushplane',
    tagline: 'High-altitude foothills meeting the Continental Divide'
  },
  {
    id: 'ksfo',
    name: 'San Francisco Intl (KSFO 28R)',
    region: 'California Airport · Runway',
    lat: 37.6152,
    lon: -122.3583,
    spawnAltAGL: 0,
    headingDeg: 298,
    onRunway: true,
    recommendedAircraft: 'airliner',
    tagline: 'Bayshore Runway 28R takeoff straight toward SF skyline',
    runway: {
      lat: 37.6152,
      lon: -122.3583,
      headingDeg: 298,
      lengthM: 3600,
      widthM: 60,
      icao: 'KSFO',
      rwyName: '28R'
    }
  },
  {
    id: 'kase',
    name: 'Aspen / Pitkin Co. (KASE 33)',
    region: 'Colorado Airport · Runway',
    lat: 39.2232,
    lon: -106.8688,
    spawnAltAGL: 0,
    headingDeg: 330,
    onRunway: true,
    recommendedAircraft: 'bushplane',
    tagline: 'High-altitude mountain runway flanked by Rocky peaks',
    runway: {
      lat: 39.2232,
      lon: -106.8688,
      headingDeg: 330,
      lengthM: 2440,
      widthM: 45,
      icao: 'KASE',
      rwyName: '33'
    }
  },
  {
    id: 'kjfk',
    name: 'JFK Intl / NYC (KJFK 31L)',
    region: 'New York Airport · Runway',
    lat: 40.6258,
    lon: -73.7702,
    spawnAltAGL: 0,
    headingDeg: 314,
    onRunway: true,
    recommendedAircraft: 'fighter',
    tagline: 'Runway 31L launch lined up toward Manhattan skyscrapers',
    runway: {
      lat: 40.6258,
      lon: -73.7702,
      headingDeg: 314,
      lengthM: 4400,
      widthM: 60,
      icao: 'KJFK',
      rwyName: '31L'
    }
  },
  {
    id: 'manhattan',
    name: 'Manhattan & NYC Harbor',
    region: 'New York, USA · 3D Skyline',
    lat: 40.7061,
    lon: -74.0131,
    spawnAltAGL: 360,
    headingDeg: 25,
    recommendedAircraft: 'drone',
    tagline: 'Real-world OSM 3D skyscrapers over Hudson & East River'
  }
];

export function getLocationById(id) {
  return PRESET_LOCATIONS.find((loc) => loc.id === id) || PRESET_LOCATIONS[0];
}

export function parseCoordinateQuery(raw) {
  const match = raw
    .trim()
    .match(/^(-?\d+(?:\.\d+)?)\s*[,;\s]\s*(-?\d+(?:\.\d+)?)$/);
  if (!match) return null;
  const lat = Number(match[1]);
  const lon = Number(match[2]);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (lat < -85 || lat > 85 || lon < -180 || lon > 180) return null;
  return {
    id: `coord-${lat.toFixed(4)}-${lon.toFixed(4)}`,
    name: `${lat.toFixed(4)}, ${lon.toFixed(4)}`,
    region: 'Custom GPS Coordinates',
    lat,
    lon,
    spawnAltAGL: 450,
    headingDeg: 0,
    tagline: 'Direct GPS jump'
  };
}

export async function searchLocations(query, signal) {
  const trimmed = (query || '').trim();
  if (!trimmed) return [];

  const parsed = parseCoordinateQuery(trimmed);
  if (parsed) return [parsed];

  const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
    trimmed
  )}&format=json&limit=5`;

  const response = await fetch(url, {
    signal,
    mode: 'cors',
    headers: {
      Accept: 'application/json'
    }
  });
  if (!response.ok) {
    throw new Error(`Search failed (${response.status})`);
  }
  const items = await response.json();
  if (!Array.isArray(items)) return [];

  return items
    .map((item, idx) => {
      const lat = Number(item.lat);
      const lon = Number(item.lon);
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
      const parts = String(item.display_name || trimmed).split(',');
      const name = parts[0].trim();
      const region = parts.slice(1, 3).map((s) => s.trim()).join(', ') || 'Earth';
      return {
        id: `search-${idx}-${item.place_id || idx}`,
        name,
        region,
        lat,
        lon,
        spawnAltAGL: 450,
        headingDeg: 0,
        tagline: item.type ? item.type.replace(/_/g, ' ') : 'Location'
      };
    })
    .filter(Boolean);
}
