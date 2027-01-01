import * as THREE from 'three';
import './styles/main.css';

import { LocalOrigin } from './geo/projection.js';
import { PRESET_LOCATIONS } from './geo/locations.js';
import { TerrainManager } from './terrain/TerrainManager.js';
import { Atmosphere, TIME_PRESETS } from './world/Atmosphere.js';
import { OsmWorldManager } from './world/OsmWorldManager.js';
import { WeatherManager } from './world/WeatherManager.js';
import { ReplayManager } from './world/ReplayManager.js';
import { ChallengeManager } from './world/ChallengeManager.js';
import { getAircraftConfig } from './aircraft/aircraftConfigs.js';
import { createAircraftModel, updateAircraftModelVisuals } from './aircraft/AircraftModels.js';
import { CockpitInterior } from './aircraft/CockpitInterior.js';
import { EffectsManager } from './aircraft/EffectsManager.js';
import { createFlightState, stepFlightPhysics } from './physics/FlightPhysics.js';
import { SoundEngine } from './audio/SoundEngine.js';
import { HudCanvas } from './ui/HudCanvas.js';
import { Minimap, WorldMapModal } from './ui/Minimap.js';
import { InputManager } from './input/InputManager.js';
import { TouchControls } from './input/TouchControls.js';
import { OverlayUI } from './ui/OverlayUI.js';
import AI_BIOMES from './data/aiBiomes.json';

const CAMERA_MODES = ['Chase', 'Cockpit', 'FPV', 'Orbit'];
const MAP_LAYERS = [
  { id: 'satellite', label: 'Sat' },
  { id: 'topo', label: 'Topo' },
  { id: 'sentinel', label: 'S2' }
];
const FLOATING_ORIGIN_THRESHOLD = 4000;

class AeroEarthApp {
  constructor() {
    this.container = document.getElementById('app');
    this.isMobile =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.innerWidth < 768;

    this.paused = true;
    this.launched = false;
    this.camModeIdx = 0;
    this.layerIdx = 0;
    this.orbitYaw = 0.65;
    this.orbitPitch = 0.28;
    this.orbitDrag = false;
    this.orbitLast = { x: 0, y: 0 };
    this.windVec = { x: 0, y: 0, z: 0 };
    this.sensitivity = Number(localStorage.getItem('aeroearth_sens') || 1.0) || 1.0;
    this.flightAssist = true;
    this.weatherMode = 'clear';
    this.startOnRunway = false;
    this.lastTime = performance.now();
    this.elapsedSec = 0;

    this.currentLocation = PRESET_LOCATIONS[0];
    this.currentConfig = getAircraftConfig('fighter');
    this.origin = new LocalOrigin(this.currentLocation.lat, this.currentLocation.lon);
    this.state = createFlightState(this.currentConfig, { x: 0, y: 1850, z: 0 }, this.currentLocation.headingDeg);

    this._initRenderer();
    this._initWorld();
    this._initUI();
    this._bindOrbitAndUnlock();
    this.loadAircraftAndLocation(this.currentConfig.id, this.currentLocation, true, false);

    requestAnimationFrame(this._loop);
  }

  _initRenderer() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.25, 220000);
    this.scene.add(this.camera); // Required so camera-mounted 3D cockpit renders

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isMobile,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: false
    });
    this.renderer.setPixelRatio(Math.min(this.isMobile ? 1.5 : 2, window.devicePixelRatio || 1));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.renderer.domElement.className = 'webgl-canvas';
    this.container.appendChild(this.renderer.domElement);

    this.renderer.domElement.addEventListener('webglcontextlost', (e) => {
      e.preventDefault();
      this.ui?.showToast('Graphics context paused — tap to resume');
    });

    window.addEventListener('resize', this._onResize);
  }

  _initWorld() {
    this.maxAnisotropy = this.renderer.capabilities.getMaxAnisotropy?.() || 1;
    this.atmosphere = new Atmosphere(this.scene, this.isMobile);
    this.atmosphere.initEnvironment(this.renderer);
    this.terrain = new TerrainManager(this.scene, this.origin, {
      isMobile: this.isMobile,
      maxAnisotropy: this.maxAnisotropy
    });
    this.osm = new OsmWorldManager(this.scene, this.origin, this.terrain, {
      isMobile: this.isMobile
    });
    this.weather = new WeatherManager(this.scene, this.isMobile);
    this.replay = new ReplayManager(600, 0.05);
    this.effects = new EffectsManager(this.scene, this.isMobile);
    this.challenge = new ChallengeManager(this.scene);
    this.sound = new SoundEngine();

    this.cockpit = new CockpitInterior(this.camera);
    this.aircraftModel = createAircraftModel(this.currentConfig.id);
    this.scene.add(this.aircraftModel);

    this._camTargetPos = new THREE.Vector3();
    this._camLookPos = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();
    this._tmpVec = new THREE.Vector3();
  }

  _initUI() {
    this.hud = new HudCanvas(this.container);
    this.worldMap = new WorldMapModal(this.container, (lat, lon) => {
      this.teleportTo({
        id: `map-${lat.toFixed(3)}-${lon.toFixed(3)}`,
        name: `${lat.toFixed(3)}, ${lon.toFixed(3)}`,
        region: 'World Map',
        lat,
        lon,
        spawnAltAGL: this.currentConfig.type === 'multicopter' ? 120 : 520,
        headingDeg: this.state.headingDeg
      });
    });

    this.minimap = new Minimap(this.container, () => {
      const ll = this.origin.localToLatLon(this.state.position.x, this.state.position.z);
      this.worldMap.show(ll.lat, ll.lon);
    });

    this.input = new InputManager({
      onPrimaryAction: () => this.handlePrimaryAction(),
      onGear: () => this.toggleGear(),
      onFlaps: () => this.cycleFlaps(),
      onAutopilot: () => this.toggleAutopilot(),
      onReplay: () => this.toggleReplay(),
      onToggleControlsOverlay: () => {
        const vis = this.ui.toggleControlsCard();
        this.ui.showToast(vis ? 'Controls shown' : 'Controls hidden');
      },
      onCycleCamera: () => this.cycleCamera(),
      onToggleMap: () => {
        if (this.worldMap.visible) this.worldMap.hide();
        else {
          const ll = this.origin.localToLatLon(this.state.position.x, this.state.position.z);
          this.worldMap.show(ll.lat, ll.lon);
        }
      },
      onToggleHud: () => {
        this.hud.setVisible(!this.hud.visible);
        this.ui.showToast(this.hud.visible ? 'HUD On' : 'HUD Hidden');
      },
      onTogglePause: () => {
        this.paused = !this.paused;
        this.ui.showToast(this.paused ? 'Paused' : 'Resumed');
      },
      onReset: () => this.resetAircraft()
    });

    this.touch = new TouchControls(this.container, this.input, {
      onPrimaryAction: () => this.handlePrimaryAction(),
      onAutopilot: () => this.toggleAutopilot(),
      onGear: () => this.toggleGear(),
      onCycleCamera: () => this.cycleCamera(),
      onStatus: (msg) => this.ui.showToast(msg)
    });
    this.touchVisible = this.isMobile;
    this.touch.setVisible(this.touchVisible && !this.paused);

    this.ui = new OverlayUI(this.container, {
      onLaunch: (aircraftId, loc, spawnOnRunway) => {
        this.sound.unlock();
        this.launched = true;
        this.loadAircraftAndLocation(aircraftId, loc, false, spawnOnRunway);
        this.sound.setMusicForAircraft(aircraftId);
        this.sound.startMusic();
        this.paused = false;
        this.touch.setVisible(this.touchVisible);
        this.ui.updateControlsCard(this.currentConfig, this.isMobile);
        const brief = this.ui.getBriefingForLocation?.(loc.id);
        this.ui.showToast(
          brief
            ? `${brief.callsign} (${brief.freq}) · ${brief.brief}`
            : `${this.currentConfig.name} · ${loc.name}`
        );
        if (spawnOnRunway) this.sound.playAtc('takeoff');
        else if (this.currentConfig.type === 'multicopter') this.sound.playAtc('fpv');
        else this.sound.playAtc('airborne');
      },
      onTeleport: (loc) => {
        this.teleportTo(loc);
      },
      onCycleCamera: () => this.cycleCamera(),
      onCycleLayer: () => this.cycleLayer(),
      onTimePreset: (key) => {
        this.atmosphere.setTimePreset(key);
        this.terrain.setSunDir?.(TIME_PRESETS[key]?.sunDir || TIME_PRESETS.golden.sunDir);
        const nightFactor = key === 'night' ? 1.0 : key === 'dusk' ? 0.65 : key === 'dawn' ? 0.35 : 0.0;
        this.osm.setNightFactor(nightFactor);
      },
      onWeather: (mode) => this.setWeather(mode),
      onCloudDensity: (density) => this.atmosphere.setCloudDensity(density),
      onWindSpeed: (kts) => {
        const ms = kts / 1.943844;
        this.windVec = { x: ms * 0.85, y: 0, z: ms * 0.52 };
        this.ui.showToast(kts > 0 ? `Crosswind ${kts} KTS` : 'Wind Calm');
      },
      onSensitivity: (val) => {
        this.sensitivity = val;
      },
      onToggleAssist: () => {
        this.flightAssist = !this.flightAssist;
        this.state.flightAssist = this.flightAssist;
        this.ui.showToast(this.flightAssist ? 'Flight Assist ON' : 'Raw Manual Handling');
        return this.flightAssist;
      },
      onAutopilot: () => this.toggleAutopilot(),
      onGear: () => this.toggleGear(),
      onReplay: () => this.toggleReplay(),
      onReplayTogglePlay: () => this.replay.togglePlay(),
      onReplaySeek: (norm) => this.replay.seek(norm),
      onReplaySpeed: (spd) => this.replay.setSpeed(spd),
      onReplayCycleAngle: () => this.replay.cycleAngle(),
      onReplayExit: () => {
        this.replay.exitReplay();
        this.touch.setVisible(this.touchVisible && !this.paused);
      },
      onToggleOsm: () => {
        this.osm.setEnabled(!this.osm.enabled);
        this.ui.showToast(this.osm.enabled ? '3D Cities & Trees ON' : '3D Cities Hidden');
        return this.osm.enabled;
      },
      onToggleRings: () => {
        if (this.challenge.active) {
          this.challenge.clear();
          return false;
        }
        this.challenge.startCourse(
          this.origin,
          new THREE.Vector3(this.state.position.x, this.state.position.y, this.state.position.z),
          this.state.headingDeg,
          this.terrain,
          this.currentConfig.type
        );
        this.ui.showToast('Sky Rings course started ahead!');
        return true;
      },
      onToggleTouch: () => {
        this.touchVisible = !this.touchVisible;
        this.touch.setVisible(this.touchVisible && !this.paused && !this.replay.active);
        return this.touchVisible;
      },
      onToggleInvert: () => {
        this.input.invertPitch = !this.input.invertPitch;
        return this.input.invertPitch;
      },
      onRefill: () => {
        this.state.hopperPct = 100;
      },
      onReset: () => this.resetAircraft(),
      onRecover: () => this.recoverInAir(),
      onToggleMute: () => this.sound.toggleMute(),
      onToggleMusic: () => {
        const on = this.sound.toggleMusic();
        this.ui.showToast(on ? 'Music: On' : 'Music: Off');
        return on;
      },
      onPauseChange: (isPaused) => {
        this.paused = isPaused;
        this.touch.setVisible(this.touchVisible && !isPaused && !this.replay.active);
      }
    });
  }

  _bindOrbitAndUnlock() {
    const unlockOnce = () => {
      this.sound.unlock();
      window.removeEventListener('pointerdown', unlockOnce);
      window.removeEventListener('keydown', unlockOnce);
    };
    window.addEventListener('pointerdown', unlockOnce, { passive: true });
    window.addEventListener('keydown', unlockOnce, { passive: true });

    const el = this.renderer.domElement;
    el.addEventListener('pointerdown', (e) => {
      this.orbitDrag = true;
      this.orbitLast = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('pointermove', (e) => {
      if (!this.orbitDrag) return;
      const mode = CAMERA_MODES[this.camModeIdx];
      if (mode !== 'Orbit' && !(this.replay.active && this.replay.getAngleName() === 'Orbit')) return;
      this.orbitYaw -= (e.clientX - this.orbitLast.x) * 0.008;
      this.orbitPitch = Math.max(-0.2, Math.min(1.2, this.orbitPitch + (e.clientY - this.orbitLast.y) * 0.006));
      this.orbitLast = { x: e.clientX, y: e.clientY };
    });
    window.addEventListener('pointerup', () => {
      this.orbitDrag = false;
    });
  }

  _disposeAircraftModel() {
    if (!this.aircraftModel) return;
    this.scene.remove(this.aircraftModel);
    this.aircraftModel.traverse((obj) => {
      obj.geometry?.dispose();
      if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
      else obj.material?.dispose();
    });
    this.aircraftModel = null;
  }

  setWeather(mode) {
    this.weatherMode = mode;
    this.weather.setMode(mode);
    if (mode === 'storm') {
      this.atmosphere.setCloudDensity('overcast');
      this.atmosphere.setTimePreset('dusk');
      this.osm.setNightFactor(0.75);
      this.ui.showToast('Thunderstorm active');
    } else if (mode === 'rain') {
      this.atmosphere.setCloudDensity('overcast');
      this.ui.showToast('Rain active');
    } else if (mode === 'snow') {
      this.atmosphere.setCloudDensity('overcast');
      this.ui.showToast('Snowfall active');
    } else {
      this.atmosphere.setCloudDensity('scattered');
      this.ui.showToast('Clear skies');
    }
  }

  _getBiomeForLocation(loc) {
    return AI_BIOMES[loc?.id] || AI_BIOMES.default;
  }

  loadAircraftAndLocation(aircraftId, location, keepPaused = false, forceRunway = undefined) {
    this.currentConfig = getAircraftConfig(aircraftId);
    this.currentLocation = location;
    this.startOnRunway = forceRunway ?? Boolean(location.onRunway);
    this.sound.setAircraft(aircraftId);
    this.sound.setMusicForAircraft(aircraftId);
    this.sound.resetCallouts?.();
    this.replay.exitReplay();
    this.replay.clear();
    this.ui?.hideReplayBar();

    this._disposeAircraftModel();
    this.aircraftModel = createAircraftModel(aircraftId);
    this.scene.add(this.aircraftModel);

    this.origin.set(location.lat, location.lon);
    this.terrain.clearAll();
    this.terrain.origin = this.origin;
    this.osm.clearAll();
    this.osm.origin = this.origin;
    const biome = this._getBiomeForLocation(location);
    this.terrain.setBiome?.(biome);
    this.osm.setBiome?.(biome);
    this.atmosphere.applyBiomeHaze?.(biome);
    const preset = TIME_PRESETS[this.atmosphere.presetKey] || TIME_PRESETS.golden;
    this.terrain.setSunDir?.(preset.sunDir);
    this.effects.clear();
    this.challenge.clear();
    this.minimap.clearTrail();
    this.input.clearTouchThrottle();

    const safeDefaultElev = location.id === 'ksfo' ? 4 : location.id === 'kjfk' ? 4 : location.id === 'kase' ? 2380 : location.id === 'swiss-alps' ? 2800 : location.id === 'denver-front-range' ? 1950 : location.id === 'grand-canyon' ? 1400 : location.id === 'yosemite' ? 1220 : location.id === 'mount-fuji' ? 2400 : location.id === 'iowa-farmlands' ? 300 : 120;

    // Build curated runway at airport presets (or synthetic local strip if user picked Runway anywhere)
    const rwySpec = location.runway || (this.startOnRunway ? {
      lat: location.lat,
      lon: location.lon,
      headingDeg: location.headingDeg || 0,
      lengthM: 2200,
      widthM: 48,
      icao: 'AERO',
      rwyName: '01'
    } : null);
    if (rwySpec) {
      this.osm.buildCuratedRunway(rwySpec, safeDefaultElev);
    }

    const gearH = this.currentConfig.gearHeight || 2.0;
    const isDrone = this.currentConfig.type === 'multicopter';
    const targetSpawnAGL = isDrone
      ? Math.min(location.spawnAltAGL || 85, 95)
      : (location.spawnAltAGL || 420);
    const spawnAlt = this.startOnRunway
      ? safeDefaultElev + 0.85 + gearH
      : safeDefaultElev + targetSpawnAGL;

    this.input?.clearTouchThrottle();
    this.runwaySpawnGraceUntil = this.startOnRunway ? performance.now() + 3500 : 0;

    this.state = createFlightState(
      this.currentConfig,
      { x: 0, y: spawnAlt, z: 0 },
      location.headingDeg || 0,
      { onRunway: this.startOnRunway }
    );
    this.state.flightAssist = this.flightAssist;

    this.terrain.update(new THREE.Vector3(0, spawnAlt, 0), location.lat, location.lon, this.startOnRunway ? 10 : targetSpawnAGL, performance.now());
    this.touch.configureForAircraft(this.currentConfig, this.state);
    this.ui?.updateControlsCard(this.currentConfig, this.isMobile);
    this.paused = keepPaused;
    this.pendingSnapToGround = true;
    this.snapDeadline = performance.now() + 3000;
  }

  teleportTo(loc) {
    this.loadAircraftAndLocation(this.currentConfig.id, loc, false, Boolean(loc.onRunway));
    this.ui.showToast(`Flying to ${loc.name}`);
  }

  resetAircraft() {
    this.loadAircraftAndLocation(this.currentConfig.id, this.currentLocation, false, this.startOnRunway);
    this.ui.hideCrash();
  }

  recoverInAir() {
    const ll = this.origin.localToLatLon(this.state.position.x, this.state.position.z);
    const ground = this.terrain.getElevationAt(ll.lat, ll.lon);
    const recoverAlt = ground.elevation + (this.currentConfig.type === 'multicopter' ? 95 : 420);
    this.state = createFlightState(
      this.currentConfig,
      { x: this.state.position.x, y: recoverAlt, z: this.state.position.z },
      this.state.headingDeg,
      { onRunway: false }
    );
    this.state.flightAssist = this.flightAssist;
    this.ui.hideCrash();
    this.ui.showToast('Recovered safely in air');
  }

  handlePrimaryAction() {
    if (this.currentConfig.hasSpray) {
      this.state.spraying = !this.state.spraying;
      this.touch.configureForAircraft(this.currentConfig, this.state);
      this.ui.showToast(this.state.spraying ? 'Spray boom ON' : 'Spray boom OFF');
    } else if (this.currentConfig.type === 'multicopter') {
      this.state.droneHoverMode = !this.state.droneHoverMode;
      this.touch.configureForAircraft(this.currentConfig, this.state);
      this.ui.showToast(this.state.droneHoverMode ? 'GPS Hover Mode' : 'FPV Acro Mode (360°)');
    } else if (this.currentConfig.hasAfterburner) {
      this.ui.showToast('Hold Space / BST for Afterburner');
    } else {
      this.cycleFlaps();
    }
  }

  toggleGear() {
    if (!this.currentConfig.retractableGear) {
      this.ui.showToast('Fixed landing gear');
      return;
    }
    this.state.gearDown = !this.state.gearDown;
    this.sound.playGearMotor(this.state.gearDown);
    if (this.state.gearDown && this.state.altitudeAGL < 400 && !this.state.onGround) {
      this.sound.playAtc('gear');
    }
    this.touch.syncState(this.state, this.currentConfig);
    this.ui.showToast(this.state.gearDown ? 'Landing Gear DOWN' : 'Landing Gear UP');
  }

  toggleAutopilot() {
    this.state.autopilot = !this.state.autopilot;
    if (this.state.autopilot) {
      this.state.apTargetAlt = Math.max(this.state.position.y, 180);
      this.state.apTargetHdg = this.state.headingDeg;
      this.state.apTargetSpeedKts = this.currentConfig.cruiseKts || Math.max(90, this.state.airspeedKts);
    }
    this.sound.playAutopilotTone(this.state.autopilot);
    this.touch.syncState(this.state, this.currentConfig);
    this.ui.showToast(this.state.autopilot ? 'Autopilot ON (Alt + Hdg Hold)' : 'Autopilot OFF');
    return this.state.autopilot;
  }

  toggleReplay() {
    if (this.replay.active) {
      this.replay.exitReplay();
      this.ui.hideReplayBar();
      this.touch.setVisible(this.touchVisible && !this.paused);
      return;
    }
    if (!this.replay.enterReplay()) {
      this.ui.showToast('Fly for a second first to record replay');
      return;
    }
    this.touch.setVisible(false);
    this.cockpit.setVisible(false);
    this.ui.showReplayBar(this.replay.getAngleName());
  }

  cycleFlaps() {
    if (!this.currentConfig.flapSteps?.length) return;
    this.state.flapsIndex = (this.state.flapsIndex + 1) % this.currentConfig.flapSteps.length;
    this.sound.playFlapsServo?.();
    this.ui.showToast(`Flaps ${this.currentConfig.flapSteps[this.state.flapsIndex]}°`);
  }

  cycleCamera() {
    this.camModeIdx = (this.camModeIdx + 1) % CAMERA_MODES.length;
    this.ui.setCameraLabel(CAMERA_MODES[this.camModeIdx]);
  }

  cycleLayer() {
    this.layerIdx = (this.layerIdx + 1) % MAP_LAYERS.length;
    const layer = MAP_LAYERS[this.layerIdx];
    this.terrain.setImageryStyle(layer.id);
    this.minimap.setStyle(layer.id);
    this.ui.setLayerLabel(layer.label);
    this.ui.showToast(`Terrain Layer: ${layer.label}`);
  }

  _shiftFloatingOriginIfNeeded() {
    if (Math.hypot(this.state.position.x, this.state.position.z) < FLOATING_ORIGIN_THRESHOLD) return;
    const dx = this.state.position.x;
    const dz = this.state.position.z;
    const nextLL = this.origin.localToLatLon(dx, dz);
    this.origin.set(nextLL.lat, nextLL.lon);
    this.state.position.x = 0;
    this.state.position.z = 0;
    this.terrain.repositionAllTiles(this.origin);
    this.osm.repositionAll(this.origin);
    this.atmosphere.shiftOrigin(dx, dz);
    this.effects.shiftOrigin(dx, dz);
    this.challenge.reposition(this.origin);
  }

  _updateCamera(dt, renderPos, renderQuat, replayMode = false) {
    const p = renderPos;
    const q = renderQuat;

    if (replayMode) {
      this.aircraftModel.visible = true;
      this.cockpit.setVisible(false);
      const angle = this.replay.getAngleName();
      if (angle === 'Flyby') {
        this._tmpVec.set(42, 16, -95).applyQuaternion(q);
        this.camera.up.set(0, 1, 0);
        this.camera.position.lerp(this._camTargetPos.set(p.x + this._tmpVec.x, p.y + this._tmpVec.y, p.z + this._tmpVec.z), Math.min(1, dt * 1.4));
        this.camera.lookAt(p.x, p.y, p.z);
      } else if (angle === 'Wingman') {
        this._tmpVec.set(22, 6, 12).applyQuaternion(q);
        this.camera.up.set(0, 1, 0);
        this.camera.position.set(p.x + this._tmpVec.x, p.y + this._tmpVec.y, p.z + this._tmpVec.z);
        this.camera.lookAt(p.x, p.y, p.z);
      } else if (angle === 'Orbit') {
        if (!this.orbitDrag) this.orbitYaw += dt * 0.25;
        const dist = this.currentConfig.cameraDist * 1.25;
        this.camera.up.set(0, 1, 0);
        this.camera.position.set(
          p.x + Math.sin(this.orbitYaw) * Math.cos(this.orbitPitch) * dist,
          p.y + Math.sin(this.orbitPitch) * dist + 2,
          p.z + Math.cos(this.orbitYaw) * Math.cos(this.orbitPitch) * dist
        );
        this.camera.lookAt(p.x, p.y, p.z);
      } else {
        this._tmpVec.set(0, this.currentConfig.cameraHeight, this.currentConfig.cameraDist).applyQuaternion(q);
        this.camera.up.set(0, 1, 0);
        this.camera.position.set(p.x + this._tmpVec.x, p.y + this._tmpVec.y, p.z + this._tmpVec.z);
        this.camera.lookAt(p.x, p.y, p.z);
      }
      return;
    }

    const mode = CAMERA_MODES[this.camModeIdx];

    if (this.paused && !this.launched) {
      this.cockpit.setVisible(false);
      this.aircraftModel.visible = true;
      this.orbitYaw += dt * 0.14;
      const dist = this.currentConfig.cameraDist * 1.45;
      this.camera.up.set(0, 1, 0);
      this.camera.position.set(
        p.x + Math.sin(this.orbitYaw) * dist,
        p.y + this.currentConfig.cameraHeight * 1.65,
        p.z + Math.cos(this.orbitYaw) * dist
      );
      this.camera.lookAt(p.x, p.y, p.z);
      this.camera.fov = 58;
      this.camera.updateProjectionMatrix();
      return;
    }

    if (mode === 'Cockpit') {
      const off = this.currentConfig.cockpitOffset || [0, 1.5, -1];
      this._tmpVec.set(off[0], off[1], off[2]).applyQuaternion(q);
      this.camera.position.set(p.x + this._tmpVec.x, p.y + this._tmpVec.y, p.z + this._tmpVec.z);
      this.camera.quaternion.copy(q);
      if (this.currentConfig.type === 'multicopter') {
        this._camTiltQuat = this._camTiltQuat || new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (22 * Math.PI) / 180);
        this.camera.quaternion.multiply(this._camTiltQuat);
      }
      this.aircraftModel.visible = false;
      this.cockpit.setVisible(true);
    } else if (mode === 'FPV') {
      const off = this.currentConfig.fpvOffset || [0, 0.8, -3];
      this._tmpVec.set(off[0], off[1], off[2]).applyQuaternion(q);
      this.camera.position.set(p.x + this._tmpVec.x, p.y + this._tmpVec.y, p.z + this._tmpVec.z);
      this.camera.quaternion.copy(q);
      if (this.currentConfig.type === 'multicopter') {
        this._camTiltQuat = this._camTiltQuat || new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), (22 * Math.PI) / 180);
        this.camera.quaternion.multiply(this._camTiltQuat);
      }
      this.aircraftModel.visible = false;
      this.cockpit.setVisible(false);
    } else if (mode === 'Orbit') {
      this.aircraftModel.visible = true;
      this.cockpit.setVisible(false);
      if (!this.orbitDrag) this.orbitYaw += dt * 0.12;
      const dist = this.currentConfig.cameraDist * 1.25;
      this.camera.up.set(0, 1, 0);
      this.camera.position.set(
        p.x + Math.sin(this.orbitYaw) * Math.cos(this.orbitPitch) * dist,
        p.y + Math.sin(this.orbitPitch) * dist + 2,
        p.z + Math.cos(this.orbitYaw) * Math.cos(this.orbitPitch) * dist
      );
      this.camera.lookAt(p.x, p.y, p.z);
    } else {
      // Smooth spring-damped Chase Camera (heading-stabilized for high-speed tilted FPV drones)
      this.aircraftModel.visible = true;
      this.cockpit.setVisible(false);
      const back = this.currentConfig.cameraDist;
      const up = this.currentConfig.cameraHeight;
      if (this.currentConfig.type === 'multicopter') {
        const hdgRad = (this.state.headingDeg * Math.PI) / 180;
        const fwdX = Math.sin(hdgRad);
        const fwdZ = -Math.cos(hdgRad);
        const pitchLag = Math.max(-1.2, Math.min(1.2, -(this.state.pitchDeg || 0) * 0.015));
        this._camTargetPos.set(p.x - fwdX * back, p.y + up + pitchLag, p.z - fwdZ * back);
        const ll = this.origin.localToLatLon(this._camTargetPos.x, this._camTargetPos.z);
        const camGround = this.terrain.getElevationAt(ll.lat, ll.lon);
        if (camGround.loaded && this._camTargetPos.y < camGround.elevation + 2.0) {
          this._camTargetPos.y = camGround.elevation + 2.0;
        }
        this.camera.position.lerp(this._camTargetPos, Math.min(1, dt * 8.5));
        this.camera.up.set(0, 1, 0);
        this._camLookPos.set(p.x + fwdX * 8, p.y + 0.35, p.z + fwdZ * 8);
        this.camera.lookAt(this._camLookPos);
      } else {
        this._tmpVec.set(0, up, back).applyQuaternion(q);
        this._camTargetPos.set(p.x + this._tmpVec.x, p.y + this._tmpVec.y, p.z + this._tmpVec.z);

        const ll = this.origin.localToLatLon(this._camTargetPos.x, this._camTargetPos.z);
        const camGround = this.terrain.getElevationAt(ll.lat, ll.lon);
        if (camGround.loaded && this._camTargetPos.y < camGround.elevation + 3.5) {
          this._camTargetPos.y = camGround.elevation + 3.5;
        }

        this.camera.position.lerp(this._camTargetPos, Math.min(1, dt * 7.5));
        this.camera.up.set(0, 1, 0);
        this._camLookPos.set(0, 0.8, -14).applyQuaternion(q).add(new THREE.Vector3(p.x, p.y, p.z));
        this.camera.lookAt(this._camLookPos);
      }
    }

    const baseFov = mode === 'FPV' ? (this.currentConfig.type === 'multicopter' ? 92 : 76) : mode === 'Cockpit' ? (this.currentConfig.type === 'multicopter' ? 86 : 68) : 62;
    const speedBoost = this.currentConfig.hasAfterburner ? Math.min(18, this.state.mach * 12) : this.currentConfig.type === 'multicopter' ? Math.min(14, this.state.airspeedKts / 9) : Math.min(8, this.state.airspeedKts / 35);
    const targetFov = baseFov + speedBoost;
    if (Math.abs(this.camera.fov - targetFov) > 0.1) {
      this.camera.fov += (targetFov - this.camera.fov) * Math.min(1, dt * 4);
      this.camera.updateProjectionMatrix();
    }
  }

  _onResize = () => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  _loop = (now) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.elapsedSec += dt;

    if (this.replay.active) {
      const sample = this.replay.stepAndSample(dt);
      if (sample) {
        const local = this.origin.latLonToLocal(sample.lat, sample.lon, sample.alt);
        this.aircraftModel.position.set(local.x, local.y, local.z);
        this._tmpQuat.set(sample.quaternion.x, sample.quaternion.y, sample.quaternion.z, sample.quaternion.w);
        this.aircraftModel.quaternion.copy(this._tmpQuat);
        updateAircraftModelVisuals(this.aircraftModel, sample, dt);
        this._updateCamera(dt, local, this._tmpQuat, true);
        this.atmosphere.update(dt, this.elapsedSec, this.camera.position, this.aircraftModel.position);
        this.weather.update(dt, this.elapsedSec, this.camera.position, this.aircraftModel.position, this.state.velocity, this.windVec, () => this.sound.playThunder());
        this.terrain.update(this.aircraftModel.position, sample.lat, sample.lon, Math.max(120, sample.alt), now);
        this.osm.update(this.aircraftModel.position, sample.lat, sample.lon, Math.max(120, sample.alt), now);
        this.ui.updateReplayBar(this.replay.getProgress(), this.replay.getDurationSec(), this.replay.playing);
        this.renderer.render(this.scene, this.camera);
        this.hud.render({ ...this.state, ...sample }, this.currentConfig, null, { isReplay: true, isCockpit: false });
      }
      requestAnimationFrame(this._loop);
      return;
    }

    const ll = this.origin.localToLatLon(this.state.position.x, this.state.position.z);
    const groundInfo = this.terrain.getElevationAt(ll.lat, ll.lon);
    const rwyInfo = this.osm.getRunwayInfoAt(this.state.position.x, this.state.position.z);
    const effectiveGround = rwyInfo.onRunway ? rwyInfo.elevation : groundInfo.elevation;

    const gearH = this.currentConfig.gearHeight || 2.0;

    // Continuous guard so streaming DEM refinements never drop or crash a plane parked/rolling on a runway
    if (
      (this.startOnRunway && now < (this.runwaySpawnGraceUntil || 0) && this.state.airspeedKts < 25 && (this.currentConfig.type === 'fixed-wing' || this.state.throttle <= 0.54)) ||
      (this.state.onGround && rwyInfo.onRunway && Math.abs(this.state.position.y - (effectiveGround + gearH)) > 0.6 && (this.currentConfig.type === 'fixed-wing' || this.state.throttle <= 0.54))
    ) {
      this.state.position.y = effectiveGround + gearH;
      this.state.velocity.y = 0;
      this.state.altitudeMSL = this.state.position.y;
      this.state.altitudeAGL = 0;
      this.state.onGround = true;
      this.state.crashed = false;
      this.pendingSnapToGround = false;
    } else if (groundInfo.loaded && (this.pendingSnapToGround || now < this.snapDeadline)) {
      if (this.startOnRunway) {
        const desiredY = effectiveGround + gearH;
        if (this.pendingSnapToGround || this.state.position.y < desiredY) {
          this.state.position.y = desiredY;
          this.state.altitudeMSL = desiredY;
          this.state.altitudeAGL = 0;
          this.pendingSnapToGround = false;
        }
      } else {
        const rawAGL = this.currentLocation.spawnAltAGL || 420;
        const targetAGL = this.currentConfig.type === 'multicopter' ? Math.min(rawAGL, 95) : rawAGL;
        if (this.pendingSnapToGround) {
          const desiredY = groundInfo.elevation + targetAGL;
          this.state.position.y = desiredY;
          this.state.altitudeMSL = desiredY;
          this.state.altitudeAGL = targetAGL;
          this.pendingSnapToGround = false;
        } else if (this.state.position.y < groundInfo.elevation + (this.currentConfig.type === 'multicopter' ? 25 : 65)) {
          const bumpedY = groundInfo.elevation + Math.min(targetAGL, 140);
          this.state.position.y = bumpedY;
          this.state.altitudeMSL = bumpedY;
          this.state.altitudeAGL = bumpedY - groundInfo.elevation;
        }
      }
    }

    const wasCrashed = this.state.crashed;
    let inputState = { pitch: 0, roll: 0, yaw: 0, throttleDelta: 0 };
    const turb = this.weather.getWeatherTurbulence(this.elapsedSec);
    const totalWind = {
      x: this.windVec.x + turb.x,
      y: this.windVec.y + turb.y,
      z: this.windVec.z + turb.z
    };

    if (!this.paused) {
      inputState = this.input.poll(this.currentConfig.type);
      const radius = this.currentConfig.type === 'multicopter' ? 1.6 : 5.0;
      const obstacleHit = this.osm.checkBuildingCollision?.(
        this.state.position.x,
        this.state.position.y,
        this.state.position.z,
        radius,
        this.currentConfig.gearHeight || 2.0
      ) || null;
      const wasOnGround = this.state.onGround;
      const wasGearDown = this.state.gearDown;
      stepFlightPhysics(
        this.state,
        this.currentConfig,
        inputState,
        dt,
        effectiveGround,
        totalWind,
        { sensitivity: this.sensitivity, onRunway: rwyInfo.onRunway, obstacleHit }
      );
      if (!wasGearDown && this.state.gearDown && this.state.autoGearDeployed) {
        this.state.autoGearDeployed = false;
        this.sound.playGearMotor(true);
        this.sound.playAtc('approach');
        this.ui.showToast('Landing Gear Auto-Deployed');
      }
      if (!wasOnGround && this.state.onGround && !this.state.crashed && this.currentConfig.type === 'fixed-wing' && now > (this.runwaySpawnGraceUntil || 0)) {
        this.sound.playTouchdownScreech?.(this.state.lastTouchdownFpm);
        this.effects.emitTouchdownSmoke?.(this.state.position, totalWind);
        this.sound.playAtc('touchdown');
        this.ui.showToast(`Touchdown! (-${this.state.lastTouchdownFpm} FPM) — Idle or hold B to stop`);
      }
      if (!this.isMobile && this.touchVisible && this.touch.throttlePtr == null) {
        this.touch.setThrottleVisual(this.state.throttle);
      }
      this.touch.syncState(this.state, this.currentConfig);
      if (this.state.crashed && !wasCrashed) {
        this.ui.showCrash();
      }
      this.replay.record(this.state, ll.lat, ll.lon, dt);
    }

    // Update Three.js aircraft transform
    this.aircraftModel.position.set(this.state.position.x, this.state.position.y, this.state.position.z);
    this._tmpQuat.set(
      this.state.quaternion.x,
      this.state.quaternion.y,
      this.state.quaternion.z,
      this.state.quaternion.w
    );
    this.aircraftModel.quaternion.copy(this._tmpQuat);
    updateAircraftModelVisuals(this.aircraftModel, this.state, dt, inputState);

    this._shiftFloatingOriginIfNeeded();
    const curLL = this.origin.localToLatLon(this.state.position.x, this.state.position.z);
    this.terrain.update(this.aircraftModel.position, curLL.lat, curLL.lon, this.state.altitudeAGL, now);
    this.osm.update(this.aircraftModel.position, curLL.lat, curLL.lon, this.state.altitudeAGL, now);

    this._updateCamera(dt, this.state.position, this._tmpQuat, false);
    this.cockpit.update(this.state, this.currentConfig, inputState, now);
    this.atmosphere.update(dt, this.elapsedSec, this.camera.position, this.aircraftModel.position);
    this.weather.update(dt, this.elapsedSec, this.camera.position, this.aircraftModel.position, this.state.velocity, totalWind, () => this.sound.playThunder());
    this.effects.update(
      dt,
      this.state,
      this.currentConfig,
      this.aircraftModel,
      totalWind,
      effectiveGround,
      () => {
        this.sound.playSonicBoom();
        this.sound.playAtc('supersonic');
      }
    );
    this.challenge.update(dt, this.aircraftModel.position, (idx, total, completed, sec) => {
      this.sound.playChime(completed ? 880 : 660, completed ? 0.45 : 0.18);
      this.ui.showToast(completed ? `Course complete in ${sec.toFixed(1)}s!` : `Ring ${idx}/${total}`);
    });

    this.sound.update(this.state, this.currentConfig, this.paused, this.weatherMode, {
      isCockpit: CAMERA_MODES[this.camModeIdx] === 'Cockpit',
      inputState
    });
    this.renderer.render(this.scene, this.camera);

    this.hud.render(this.state, this.currentConfig, this.challenge.getStatus(), {
      isCockpit: CAMERA_MODES[this.camModeIdx] === 'Cockpit',
      isReplay: false,
      invertPitch: this.input.invertPitch
    });
    if (!this.worldMap.visible) {
      this.minimap.update(curLL.lat, curLL.lon, this.state.headingDeg, now);
    }

    requestAnimationFrame(this._loop);
  };
}

window.aeroEarthApp = new AeroEarthApp();
