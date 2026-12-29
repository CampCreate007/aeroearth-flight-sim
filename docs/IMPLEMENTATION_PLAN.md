# AeroEarth Flight Simulator — Implementation Plan

Zero-cost, cross-platform 3D real-world flight simulator built with **Three.js + Vite + Vanilla JS/CSS**, playable on both **iPhone Safari** and **desktop browsers**.

## Architecture

- **Coordinate System & Geo Projection (`src/geo/projection.js`)**
  - Web Mercator (`EPSG:3857`) -> Three.js local ENU (`+X` East, `+Y` Up MSL in meters, `-Z` North).
  - Latitude scale correction (`cos(originLat)`) eliminates horizontal stretching at mid-latitudes.
  - Floating-origin shift triggers whenever aircraft moves > 4,000 m from local `(0, 0)`.

- **Free Real-World Mapping & Elevation (No API Keys / \$0)**
  - **DEM Elevation**: AWS Open Data Terrarium PNG (`/{z}/{x}/{y}.png`) -> `(r*256 + g + b/256) - 32768`
  - **DEM Fallback**: Mapterhorn WebP (`/{z}/{x}/{y}.webp`) -> procedural heightmap offline fallback
  - **Satellite Imagery**: Esri World Imagery (`/{z}/{y}/{x}` — note Y before X!)
  - **Satellite Alt**: EOX Sentinel-2 Cloudless (`/{z}/{y}/{x}.jpg`)
  - **Topo Chart**: OpenTopoMap (`/{z}/{x}/{y}.png`)
  - **Global Place Search**: OpenStreetMap Nominatim (`format=json`)

- **Multi-LOD Terrain Streaming (`src/terrain/`)**
  - Quadtree pyramid from `Z_BASE=9` up to `Z=14` (desktop) / `Z=13` (mobile).
  - Parent mesh stays visible until all 4 child tiles are ready (zero holes, zero Z-fighting).
  - 4-sided edge skirts hide cracks between neighboring LOD tiles.
  - Strict LRU memory budget (`96` mobile / `180` desktop) with full geometry/material/texture disposal and `imageBitmap.close()` for iOS Safari stability.

- **Aircraft Roster (`src/aircraft/aircraftConfigs.js`)**
  1. `drone` — **AeroQuad X4** (FPV / Cinema Quadcopter, GPS Hover & FPV Acro)
  2. `cropduster` — **TerraDust AT-802** (Agricultural Turboprop with animated spray boom & acre counter)
  3. `bushplane` — **SkyRanger 182** (STOL Bush & GA Prop)
  4. `fighter` — **Viper-X22** (Supersonic Air Superiority Jet, afterburner & Mach 2+)
  5. `airliner` — **SkyLiner 737-X** (Twin-Jet Commercial Airliner)

- **Physics, World, Audio, HUD & Controls**
  - Pure 6-DOF quaternion flight physics (`src/physics/FlightPhysics.js`) decoupled from Three.js for Vitest verification.
  - Custom GLSL Rayleigh/Mie sky dome (5 times of day), animated sea-level ocean shader, instanced cloud deck, and optional Sky Rings challenge courses.
  - Procedural Web Audio engine (`src/audio/SoundEngine.js`) unlocked on first user gesture.
  - Fullscreen DPR-aware avionics HUD (`src/ui/HudCanvas.js`), live 2D slippy minimap + teleport modal (`src/ui/Minimap.js`), and multi-touch iPhone virtual controls + iOS Gyro (`src/input/TouchControls.js`).
