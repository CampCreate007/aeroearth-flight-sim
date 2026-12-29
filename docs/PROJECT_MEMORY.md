# AeroEarth Flight Simulator — Project Memory (v2.1)

This file is the canonical persistent memory for continuing development remotely from any computer or phone session.

## Live App & Code Repositories
- **Live Play URL (GitHub Pages — Desktop & iPhone Safari)**: https://campcreate007.github.io/aeroearth-flight-sim/
- **GitHub Repository**: https://github.com/CampCreate007/aeroearth-flight-sim (`main` source, `gh-pages` deployed bundle)
- **Google Drive Root Folder**: `AeroEarth Flight Simulator`
  - **ID**: `1mauMqxMgv-9otVccSZYEc1YhB4OHMJNB`
  - **URL**: https://drive.google.com/drive/folders/1mauMqxMgv-9otVccSZYEc1YhB4OHMJNB
- **Key Drive File IDs (updated in-place)**:
  - `PROJECT_MEMORY.md` -> `1k2UUFTF7yRHkabGB3wuXrTGE9jitFns-`
  - `PILOT_GUIDE.md` -> `1LGy8SH2_zkdyIR4LFVzKgKJFNyV68-aG`
  - `releases/aeroearth-flight-sim.html` -> `1dzGzChNvzk-zbjgehb4zdUgjZrF_wbTp`
  - `releases/aeroearth-dist.tar.gz` -> `1wjZ_FiWWeh3c0xq18QNJATarR86-paAP`
  - `source/aeroearth-source.tar.gz` -> `1C4CrfmejTB3b3I5ZSEIisuw8FfK0-yEE`
  - `source/package.json` -> `1s2PZNLS3dfrwpujDHe3v41MJ_Pmhu4F5`

## Free Real-World Data Sources (No API Keys / \$0)
- **Elevation (DEM)**: `https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png` (fallback: `https://tiles.mapterhorn.com/{z}/{x}/{y}.webp`)
- **Satellite Imagery (Y before X!)**: `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}`
- **Sentinel-2 Cloudless (Y before X!)**: `https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2021_3857/default/GoogleMapsCompatible/{z}/{y}/{x}.jpg`
- **Topo Map (X before Y)**: `https://tile.opentopomap.org/{z}/{x}/{y}.png`
- **OSM 3D Buildings, Runways & Trees**: OpenFreeMap Planet Vector Tiles (`https://tiles.openfreemap.org/planet`, MVT Z14 decoded via `@mapbox/vector-tile@^3.0.0` + `pbf@^5.2.1`)
- **Place Search**: `https://nominatim.openstreetmap.org/search?q={query}&format=json&limit=5`

## v2.1 Highlights
- **`src/aircraft/AircraftTextures.js`**: Cached procedural 512×512 panel-seam/rivet bumpMaps, liveries (`AF-22`, `N802AG`, `N182SR`), lit airliner passenger windows, motion-blur prop disc, turbofan spiral fan disc, and woven carbon fiber.
- **`src/aircraft/AircraftModels.js`**: Sculpted lofted fuselages (nose-to-tail UV mapping), true cambered NACA airfoil wings, wing-root center fairing on SkyRanger 182, caret intakes + pilot + dorsal airbrake on Viper-X22, PT6 exhaust stacks + 10 brass spray nozzles on TerraDust AT-802, split-scimitar winglets + spinning turbofans + spoilers on SkyLiner 737-X, copper-stator motors + 3-axis gimbal + VTX antenna on AeroQuad X4, animated control surfaces, retractable gear, and blinking aviation strobes/beacons.
- **`src/aircraft/CockpitInterior.js`**: Clear Z-separation between bulkhead/glareshield and tilted live instrument screen (`KTS`, Attitude Indicator, `ALT FT`, `AP`/`GEAR`/`RWY` annunciators), plus high-contrast animated stick/yoke & throttle lever.
- **Verified**: `15/15` Vitest unit tests, `dist/`, `dist-single/index.html` (`741 KB`), browser visual QA across all 5 aircraft + zero console errors.

## Deploy Updates to GitHub Pages
```bash
cd /home/antigravity/aeroearth-flight-sim
npm test && npm run build
rm -rf /tmp/aeroearth-pages && mkdir -p /tmp/aeroearth-pages
cp -r dist/. /tmp/aeroearth-pages/ && touch /tmp/aeroearth-pages/.nojekyll
git -C /tmp/aeroearth-pages init -b gh-pages
git -C /tmp/aeroearth-pages add -A && git -C /tmp/aeroearth-pages commit -m "Deploy update"
git -C /tmp/aeroearth-pages remote add origin https://github.com/CampCreate007/aeroearth-flight-sim.git
git -C /tmp/aeroearth-pages push -f origin gh-pages
rm -rf /tmp/aeroearth-pages
```
