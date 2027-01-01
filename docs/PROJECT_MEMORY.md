# AeroEarth Flight Simulator — Project Memory (v4.0)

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

## v4.0 Highlights (AI-Enhanced Biomes, Landscapes, Ocean, Clouds & Pro Audio)
- **Expanded AI Studio Asset Pipeline (`public/ai-assets/`, `371.7 KB` / `380,656` bytes across 26 files — zero secrets in repo)**:
  - **Live Google AI Studio JSON (`gemini-3.5-flash-lite`)**: `src/data/aiBiomes.json` (`4.8 KB`) defines biome rendering profiles (`biomeType`, `snowLineM`, `cliffTint`, `groundTint`, `rockColor`, `foliageTint`, `hazeColor`, `hazeScale`, `detailStrength`, `ambientSoundscape`) for all 11 preset locations plus `default`.
  - **13 Live Google AI Studio TTS MP3s (`141.6 KB` total, `gemini-3.8-flash-tts` / `gemini-3.8-flash-lite-tts`)**:
    - 7 VHF ATC Callouts (`Charon` voice): `atc-{takeoff,approach,touchdown,fpv,airborne,gear,supersonic}.mp3` (`96.4 KB`).
    - 6 Cockpit GPWS Voice Alerts (`Fenrir` voice, avionics EQ): `gpws-{500,100,flare,pullup,stall,gear}.mp3` (`34.4 KB`).
  - **8 Compressed Seamless PBR WebP Textures (`191.5 KB` total, built-in `generate_image` + Pillow because Free Tier returned HTTP 429 `limit: 0` on Nano Banana & Lyria API endpoints; Paid Tier auto-enables in `scripts/generate-ai-assets.py`)**:
    - `facade-glass.webp` (`25.4 KB`), `runway-asphalt.webp` (`17.9 KB`), `cliff-rock.webp` (`47.8 KB`), `cloud-puff.webp` (`6.9 KB`).
    - New v4.0: `ground-biome.webp` (`56.7 KB`, `512×512`), `alpine-snow.webp` (`10.3 KB`, `512×512`), `water-normal.webp` (`11.4 KB`, `256×256` periodic Sobel tangent-space normal map), `foliage-canopy.webp` (`17.0 KB`, `256×256`).
  - **5 Hangar Showcase Cards (`47.6 KB` total)**: `cards/{drone,cropduster,bushplane,fighter,airliner}.webp`.
- **Upgraded Landscape & World Rendering**:
  - **`src/terrain/TerrainManager.js` (`aeroearth-terrain-v40`)**: True tri-planar dual-octave cliff projection (crisp on every compass face), dual-scale ground biome micro-detail over satellite tiles, dynamic alpine snow/glacier sastrugi splatting with sun-angle sparkle, topographic sun-slope relief, valley aerial perspective haze, `setBiome()`, `setSunDir()`, and proper `.dispose()`.
  - **`src/world/Atmosphere.js`**: Dual-octave opposing scrolling wave-normal ocean shader (`water-normal.webp`) with Fresnel reflection and dual-lobe specular sun glint, layered horizontal double-puff 3D cumulus cloud deck (`y = +110`, opacity `0.68`, single draw call — avoids diagonal mountain clipping), and `applyBiomeHaze()`.
  - **`src/world/OsmWorldManager.js`**: Added UVs to conifers, deciduous trees, and rocks; bound `foliage-canopy.webp` & `cliff-rock.webp` (with brightened canopy vertex colors for lush greens), added `setBiome()`, and tightened the floating bridge-sliver filter over bay water (cleared Golden Gate fragments in SF Bay!).
  - **`src/aircraft/EffectsManager.js`**: Added `emitTouchdownSmoke()` rubber-smoke puff burst on main-gear touchdown.
- **Pro WebAudio Engine (`src/audio/SoundEngine.js`) & `src/main.js` Wiring**:
  - `canopyFilter` lowpass (`2400 Hz` muffled exterior roar in Cockpit view while keeping GPWS/ATC/music crisp).
  - 3-stage engine oscillators (base + harmonic + N1 turbine whine / brushless drone load scream), deep low-end jet exhaust rumble, `airspeed²` slipstream wind, and propeller blade-pass AM LFO on `cropduster`/`bushplane`.
  - Synthesized `playTouchdownScreech(fpm)` (tire chirp + strut thump) and `playFlapsServo()`, enriched detuned D-maj9 ambient synth pads, radio-altimeter approach callout gates (`500` → `100` → `50 Retard`), and active GPWS `pullup`/`stall`/`gear` alerts with cooldowns and music ducking.
  - Wired `atc-airborne`, `atc-gear`, `atc-supersonic`, `playTouchdownScreech`, `emitTouchdownSmoke`, `playFlapsServo`, and biome/sunDir updates in `src/main.js`.
- **Verified (v4.0)**:
  - `30/30` Vitest unit tests passed (including `aiBiomes.json` schema for all 11 presets + `default`, and v4.0 `SoundEngine` GPWS/SFX/canopy filter tests).
  - Production builds: `dist/assets/index-GpTREeQS.js` (`857.15 kB`, gzip `229.94 kB`), `dist/assets/index-B2tC8PKh.css` (`13.97 kB`), `dist-single/index.html` (`872.56 kB`), `dist/ai-assets/` (`371.7 KB`).
  - Browser visual QA (`960×540`) verified Grand Canyon sandstone cliffs/haze, SF Bay shimmering wave-normal ocean with zero floating bridge slivers, Matterhorn/Zermatt snow-capped peaks & conifers, and Aspen KASE 33 runway spawn (`0` WebGL/shader/JS/non-`.mp3` errors). Note: Matterhorn shows a real-world ArcGIS winter-vs-summer satellite imagery seam over the valley floor; `.mp3` returns `HTTP/2 200` on live Pages (headless proxy blocks `.mp3`).

## v3.5 Highlights (AI Studio Hybrid Pipeline, Runway Overhaul & v3.0 Realism)
- **Hybrid AI Studio Media Pipeline (`public/ai-assets/`, `204.9 KB` total / `209,836` bytes — zero secrets in repo)**:
  - Generator script: `scripts/generate-ai-assets.py` (reads `GEMINI_API_KEY` from env only, caches outputs, and dynamically writes `src/data/aiManifest.json` so Paid Tier upgrades automatically enable Lyria MP3 tracks).
  - **Live Google AI Studio Free Tier assets:**
    - `gemini-3.8-flash-lite-tts` → 4 VHF-filtered mono 24 kbps MP3 ATC callouts (`59.4 KB` total: `atc-takeoff.mp3`, `atc-approach.mp3`, `atc-touchdown.mp3`, `atc-fpv.mp3`).
    - `gemini-3.8-flash` → `src/data/aiBriefings.json` (`2.6 KB`, pilot briefings `{ callsign, freq, brief, tip }` for all 11 preset locations shown in the Hangar AI briefing bar).
  - **Compressed WebP Textures & Hangar Showcase Cards (`145.5 KB` total, generated via built-in image generation because Free Tier returned HTTP 429 `limit: 0` for Nano Banana & Lyria API endpoints):**
    - `public/ai-assets/tex/`: `facade-glass.webp` (`25.4 KB`, `512×512`), `runway-asphalt.webp` (`17.9 KB`, `256×1024`), `cliff-rock.webp` (`47.8 KB`, `512×512`), `cloud-puff.webp` (`6.9 KB`, `256×256` RGBA).
    - `public/ai-assets/cards/`: 5 `320×180` Hangar thumbnails (`drone`, `cropduster`, `bushplane`, `fighter`, `airliner`, `47.5 KB` total).
  - **Adaptive Soundtrack (`src/audio/SoundEngine.js`)**: Zero-KB WebAudio adaptive synth soundtrack (D-maj9 scenic pads for airliner/cropduster/bushplane, 120 BPM A-minor adrenaline pulse/arp for drone/fighter), music ducking during VHF ATC playback, Env drawer `Music: On/Off` toggle (recursion bug fixed & regression-tested), and automatic Lyria MP3 drop-in when `aiManifest.json` sets `hasMusicMp3: true`.
  - **Async Loading & Procedural Fallbacks**: `OsmWorldManager._loadAiTextures()`, `Atmosphere._loadAiCloudTexture()`, and `TerrainManager._loadAiCliffTexture()` (`aeroearth-terrain-v35` shader with fallback 1×1 white `DataTexture` and proper `.dispose()` cleanup).
- **Runway Takeoff & Landing Overhaul**:
  - Fixed critical wind-to-body projection bug in `src/physics/FlightPhysics.js` (`fyBody = lift*cos(a) + drag*sin(a)`, `fzBody = -thrust + drag*cos(a) - lift*sin(a)`) that previously applied fake backward braking equal to 21.6% of weight during rotation.
  - Added ground effect cushion (`<18m AGL`), nosewheel steering (`yawIn + rollIn * 0.75`), speed-gated rotation & assisted liftoff (`10.5°`), low-alt stall/pitch-up protection (`<55m AGL`), Auto-Gear Assist on final (`<105m AGL`), forgiving runway touchdown (`maxSafeImpact: 17.5`) + idle auto-brake, runway deck elevation sampling (`_sampleRunwayDeckElev`), curated runway corridor building exclusion (`isInsideRunwayCorridor`), continuous DEM snap guard (`src/main.js`), and grounded runway HUD prompts (`src/ui/HudCanvas.js`).
  - Boosted `airliner` (`maxThrustN: 290000`, `cl0: 0.28`) and tuned `fighter` flaps/lift (`flapSteps: [0, 15, 30]`, `cl0: 0.18`, `clAlpha: 4.2`, `clMax: 1.65`) in `src/aircraft/aircraftConfigs.js`.
- **v3.0 Drone, Terrain, Cockpits & Exterior Realism**:
  - High-speed forward-flying FPV quadcopter (`AeroQuad X4`, 100–118 KTS, heading-stabilized chase cam, 22° uptilted FPV cam, building bounce-slide + rooftop landings, anodized O3 lens cage, torus prop guards).
  - Photorealistic `Z=15/16` terrain tiles with bilinear DEM sub-tiles (`extractDemSubTile`) and rock-strata normal-mapped shader (`aeroearth-terrain-v35`).
  - 5 bespoke research-driven 3D cockpits (`drone`, `fighter`, `airliner`, `cropduster`, `bushplane`) with fixed Drone FPV OSD text spacing.
  - Clearcoat/physical glass exterior upgrades (`AircraftModels.js`), bent chrome PT6A exhaust stacks, lofted stealth intakes/spine + live 2D vectoring `tvcPaddles`, 32-seg airliner fuselage & 6-pane mullion windshield.
- **UI/Stacking Fix (`src/styles/main.css`)**: Removed `position: fixed; inset: 0; z-index: 20` from `.ui-layer` so `.modal-backdrop` (`z-index: 60`) renders cleanly above `.hud-canvas` (`z-index: 10`) and `.minimap-widget` (`z-index: 22`) on iPhone Safari `390×844` and desktop; bumped `.toast` to `z-index: 70`.
- **Verified (v3.5)**:
  - `28/28` Vitest tests passed (projection, 6-DOF flight + KSFO/KASE manual & assisted takeoffs + smooth landings across all 4 fixed-wing aircraft, OSM corridor/building collision, 5 cockpits, airfoil proportions, AI briefings covering all 11 presets, and SoundEngine music toggle recursion regression).
  - Production bundles: `dist/assets/index-DMD6pjr6.js` (`838.34 kB`), `dist/assets/index-B2tC8PKh.css` (`13.97 kB`), `dist-single/index.html` (`853.74 kB`), `dist/ai-assets/` (`204.9 KB`).
  - Browser QA verified Desktop Hangar thumbnails + AI briefing bar, iPhone `390×844` Hangar occlusion (clean, zero overlap), KSFO & KASE runway ready/roll states, Grand Canyon `aeroearth-terrain-v35` cliff shader (`0` WebGL errors), SF Bay flight (`0` console errors), and `Music: On` ↔ `Music: Off` toggle (`0` console errors). Note: full runway liftoff roll and Manhattan FPV screenshots hit software WebGL timeouts (~1–2 FPS) in the headless sandbox; `.mp3` returned `HTTP/1.1 200 OK` locally via `curl` (headless proxy blocked `.mp3` with `403`).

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
