# AeroEarth Flight Simulator

Playable, zero-cost real-world 3D flight simulator for **desktop browsers** and **iPhone Safari**.

**Live Play Link (GitHub Pages):** https://campcreate007.github.io/aeroearth-flight-sim/

> **iPhone Fullscreen Tip:** Open the live link above in **Safari**, then tap **Share → Add to Home Screen** for fullscreen launch and optional iOS Gyroscope tilt steering.

## Aircraft Roster
- **AeroQuad X4** — Carbon twin-deck FPV / cinema quadcopter with copper-stator motors, 3-axis gimbal camera, GPS Hover & 360° FPV Acro modes
- **TerraDust AT-802** — Agricultural turboprop with PT6 exhaust stacks, 5-blade prop, underwing spray booms, mist plumes & acres-sprayed tracker
- **SkyRanger 182** — High-wing STOL bush plane with tundra tires, slotted flaps & wing struts
- **Viper-X22** — Supersonic twin-fin stealth fighter jet (Mach 2.15) with gold canopy, pilot interior, caret intakes, dorsal airbrake, retractable gear & glowing afterburners
- **SkyLiner 737-X** — Twin-jet commercial airliner with illuminated passenger windows, split-scimitar winglets, spinning turbofan discs, spoilers & retractable dual-wheel gear

## Real-World World & Realism (100% Free / No API Keys)
- **Elevation (DEM):** AWS Open Data Terrarium PNG (Mapterhorn WebP fallback)
- **Imagery:** Esri World Imagery satellite, OpenTopoMap topographic, and EOX Sentinel-2 Cloudless
- **3D Cities, Airports & Trees:** OpenFreeMap OSM Planet Z14 vector tiles (`@mapbox/vector-tile` + `pbf`) generating merged skyscrapers with lit night windows, real runways, and procedural forests
- **Curated Airport Runways:** `KSFO 28R`, `KASE 33`, `KJFK 31L` with markings, edge lights, PAPI lights & ATC tower
- **3D Cockpits:** Live canvas gauges (Airspeed, Attitude Indicator, Altimeter, Heading, AP/GEAR/RWY lamps) + animated stick/yoke & throttle lever
- **Weather & Systems:** Clear, Rain, Snow & Thunderstorm (3D lightning bolts + thunder), Autopilot (`T`), Flight Assist, Sensitivity slider, and 30s Instant Replay (`R`)

## Controls
- **Desktop:** `W/S` or `↑/↓` Pitch · `A/D` or `←/→` Roll · `Q/E` Yaw · `Shift/=` & `Ctrl/-` Throttle · `Space` Primary Action · `G` Gear · `F` Flaps · `B` Brake · `T` Autopilot · `R` Replay · `C` Camera · `K` Toggle Controls Card · `M` World Map
- **iPhone / Touch:** Virtual Pitch/Roll stick, throttle slider + rudder rocker (or Mode 2 stick for drone), plus `AP`, `GEAR`, `GYRO`, `BRK`, `CAM`, and `Keys` buttons

## Local Development
```bash
npm install
npm test
npm run dev
npm run build         # dist/ static web bundle
npm run build:single  # dist-single/index.html standalone portable file
```
