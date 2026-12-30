# AeroEarth Flight Simulator — Project Memory (v2.2)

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

## v2.2 Highlights (Realistic Wing & Silhouette Overhaul)
- **`src/aircraft/AircraftModels.js`**:
  - Fixed critical `8.33×` wing/tail thickness bug by replacing `createAirfoilWingGeometry` with exact multi-station `createLoftedWingGeometry` (cosine-spaced NACA 4-digit unit half-thickness × `thick * chord`, outward-wound tip/root caps, arc-length UVs) and `createLoftedVerticalFinGeometry`.
  - Added hinge-aligned tapered wedge `addFlushControlSurface` and `addFlushRudder` sitting flush along true swept trailing edges with zero gaps/clipping; fixed aileron, flap, and rudder deflection signs in `updateAircraftModelVisuals`.
  - **Viper-X22 (F-22)**: 4-station diamond-trapezoidal stealth wing (`5.5% → 3.6%`), twin `28°` canted fins, twin 2D rectangular thrust-vectoring nozzles with titanium paddles, Mod Eagle metallic grey livery, RAM tape & USAF insignia.
  - **SkyLiner 737-X**: 6-station swept supercritical wing with Yehudi kink & integral curved Blended Winglet + ventral scimitar strake, belly wing-to-body fairing, flush cockpit visor, forward-slung sculpted oval CFM turbofans on airfoil pylons, corogard/NO STEP wing texture, and airline tail graphic.
  - **TerraDust AT-802**: Continuous low ag wing (`13.5% → 10.5%`), upturned tips, tapered greenhouse canopy + turtledeck spine, wing-walk strips, and boom drop brackets touching the exact wing underside.
  - **SkyRanger 182**: Continuous seamless high wing over the cabin roof (zero center gap), exact endpoint-to-endpoint diagonal struts + jury struts, flush contoured windshield & side windows, dorsal-filleted swept tailfin.
- **`src/aircraft/AircraftTextures.js`**: Added cached procedural `createWingTexture` (ribs, spars, rivets, leading-edge slats/de-ice, corogard + NO STEP, wing-walk, RAM tape, low-vis USAF star-and-bar) and `createTailTexture`.
- **`src/world/Atmosphere.js` & `src/main.js`**: Added live procedural sky `PMREMGenerator` equirectangular environment reflections updated on time-of-day presets so metallic aircraft skins reflect the sky instead of shading black.
- **`src/styles/main.css` & `src/ui/OverlayUI.js`**: Lowered mobile portrait `.controls-card` below the HUD compass tape and blurred top-bar chip buttons on click so keyboard shortcuts stay responsive immediately.
- **Verified**: `16/16` Vitest unit tests (including NACA airfoil thickness & bounding-box proportion regression test), `dist/` (`781.91 kB` JS), `dist-single/index.html` (`796.66 kB`), browser visual QA across all 4 fixed-wing aircraft (Chase + Orbit 3/4), 3D Cockpit live gauges, and iPhone portrait `390×844` with `0` console/page errors.

## v2.1 Highlights
- **`src/aircraft/AircraftTextures.js`**: Cached procedural 512×512 panel-seam/rivet bumpMaps, liveries (`AF-22`, `N802AG`, `N182SR`), lit airliner passenger windows, motion-blur prop disc, turbofan spiral fan disc, and woven carbon fiber.
- **`src/aircraft/CockpitInterior.js`**: Clear Z-separation between bulkhead/glareshield and tilted live instrument screen (`KTS`, Attitude Indicator, `ALT FT`, `AP`/`GEAR`/`RWY` annunciators), plus high-contrast animated stick/yoke & throttle lever.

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
