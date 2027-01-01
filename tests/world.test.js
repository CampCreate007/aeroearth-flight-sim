import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { pickBuildingColor, pickBuildingHeight, OsmWorldManager } from '../src/world/OsmWorldManager.js';
import { ReplayManager } from '../src/world/ReplayManager.js';
import { createFlightState } from '../src/physics/FlightPhysics.js';
import { AIRCRAFT_LIST, getAircraftConfig } from '../src/aircraft/aircraftConfigs.js';
import { CockpitInterior } from '../src/aircraft/CockpitInterior.js';
import { ELEV_TILE_SIZE, extractDemSubTile } from '../src/terrain/TileLoader.js';
import { PRESET_LOCATIONS } from '../src/geo/locations.js';
import { SoundEngine } from '../src/audio/SoundEngine.js';
import AI_BRIEFINGS from '../src/data/aiBriefings.json';
import AI_BIOMES from '../src/data/aiBiomes.json';
import {
  createAircraftModel,
  createLoftedWingGeometry,
  createLoftedVerticalFinGeometry,
  updateAircraftModelVisuals
} from '../src/aircraft/AircraftModels.js';

describe('OSM Helpers, Replay Manager & 3D Aircraft Models', () => {
  it('picks sensible building heights and colors from OSM tags', () => {
    expect(pickBuildingHeight({ render_height: 180 })).toBe(180);
    expect(pickBuildingHeight({ 'building:levels': 10 })).toBeCloseTo(36, 1);
    expect(pickBuildingHeight({})).toBe(10);
    const tall = pickBuildingColor({}, 140);
    const low = pickBuildingColor({}, 12);
    expect(tall[2]).toBeGreaterThan(tall[0]);
    expect(low[0]).toBeGreaterThan(low[2]);
    const hex = pickBuildingColor({ colour: '#ff0000' }, 20);
    expect(hex[0]).toBeGreaterThan(0.9);
  });

  it('extracts bilinearly interpolated 256x256 DEM sub-tiles cleanly', () => {
    const parent = new Float32Array(ELEV_TILE_SIZE * ELEV_TILE_SIZE);
    for (let y = 0; y < ELEV_TILE_SIZE; y++) {
      for (let x = 0; x < ELEV_TILE_SIZE; x++) {
        parent[y * ELEV_TILE_SIZE + x] = x + y * 2;
      }
    }
    const sub = extractDemSubTile(parent, 1, 0, 1);
    expect(sub).toBeInstanceOf(Float32Array);
    expect(sub.length).toBe(ELEV_TILE_SIZE * ELEV_TILE_SIZE);
    // Top-left of right-upper quadrant (x=127.5, y=0) -> ~127.5
    expect(sub[0]).toBeCloseTo(127.5, 1);
    // Bottom-right of right-upper quadrant (x=255, y=127.5) -> 255 + 255 = 510
    expect(sub[sub.length - 1]).toBeCloseTo(510, 1);
  });

  it('detects building wall push-out and rooftop landing via checkBuildingCollision', () => {
    const mockMgr = {
      enabled: true,
      tiles: new Map([
        [
          '14/0/0',
          {
            tileCenter: { x: 100, z: 200 },
            colliders: [{ minX: -10, maxX: 10, minZ: -10, maxZ: 10, baseY: 0, topY: 50 }]
          }
        ]
      ])
    };
    const wallHit = OsmWorldManager.prototype.checkBuildingCollision.call(mockMgr, 100 - 10.5, 25, 200, 1.5, 0.5);
    expect(wallHit?.hit).toBe(true);
    expect(wallHit.normalX).toBe(-1);
    expect(wallHit.pushX).toBeLessThan(0);

    const roofHit = OsmWorldManager.prototype.checkBuildingCollision.call(mockMgr, 100, 50.8, 200, 1.5, 0.5);
    expect(roofHit?.onRoof).toBe(true);
    expect(roofHit.roofY).toBe(50);

    const clear = OsmWorldManager.prototype.checkBuildingCollision.call(mockMgr, 150, 25, 200, 1.5, 0.5);
    expect(clear).toBeNull();
  });

  it('excludes buildings inside the curated runway corridor via isInsideRunwayCorridor', () => {
    const mockMgr = {
      curatedRunway: { lat: 37.6152, lon: -122.3583, elevation: 4, headingDeg: 0, lengthM: 3000, widthM: 60 },
      origin: {
        latLonToLocal: () => ({ x: 0, y: 0, z: 0 })
      }
    };
    // Dead center along runway (heading 0 -> -Z)
    expect(OsmWorldManager.prototype.isInsideRunwayCorridor.call(mockMgr, 0, -1500)).toBe(true);
    // Approach overrun pad (-150m behind threshold)
    expect(OsmWorldManager.prototype.isInsideRunwayCorridor.call(mockMgr, 10, 150)).toBe(true);
    // Safe terminal building 250m east of centerline
    expect(OsmWorldManager.prototype.isInsideRunwayCorridor.call(mockMgr, 250, -1500)).toBe(false);
    // Far past departure end
    expect(OsmWorldManager.prototype.isInsideRunwayCorridor.call(mockMgr, 0, -3500)).toBe(false);
  });

  it('builds all 5 bespoke 3D CockpitInterior styles safely without DOM canvas', () => {
    const cam = new THREE.PerspectiveCamera();
    const cockpit = new CockpitInterior(cam);
    for (const style of ['drone', 'fighter', 'airliner', 'cropduster', 'bushplane']) {
      expect(() => cockpit.buildForStyle(style)).not.toThrow();
      expect(cockpit.group.children.length).toBeGreaterThan(2);
    }
  });

  it('records replay frames within cap and interpolates cleanly', () => {
    const replay = new ReplayManager(10, 0.05);
    const cfg = getAircraftConfig('fighter');
    const st = createFlightState(cfg, { x: 0, y: 1000, z: 0 }, 0);

    for (let i = 0; i < 15; i++) {
      st.position.y = 1000 + i * 10;
      replay.record(st, 40.7 + i * 0.001, -74.0, 0.06);
    }
    expect(replay.frames.length).toBe(10);
    expect(replay.enterReplay()).toBe(true);
    replay.seek(0.5);
    const sample = replay.stepAndSample(0);
    expect(sample).not.toBeNull();
    expect(sample.alt).toBeGreaterThan(1050);
    expect(Number.isFinite(sample.lat)).toBe(true);
  });

  it('builds valid detailed 3D models and animates control surfaces for all 5 aircraft', () => {
    for (const cfg of AIRCRAFT_LIST) {
      const model = createAircraftModel(cfg.id);
      const state = createFlightState(cfg, { x: 0, y: 500, z: 0 }, 0);
      expect(model.children.length).toBeGreaterThan(3);

      let meshCount = 0;
      model.traverse((obj) => {
        if (obj.isMesh) {
          meshCount += 1;
          expect(Number.isFinite(obj.position.x)).toBe(true);
          expect(Number.isFinite(obj.position.y)).toBe(true);
          expect(Number.isFinite(obj.position.z)).toBe(true);
        }
      });
      expect(meshCount).toBeGreaterThan(10);

      if (cfg.retractableGear) {
        expect(model.userData.gearGroup).toBeDefined();
      }
      if (cfg.type === 'fixed-wing') {
        expect(model.userData.controlSurfaces.ailerons.length).toBe(2);
        expect(model.userData.controlSurfaces.elevators.length).toBe(2);
        expect(model.userData.controlSurfaces.rudder.length).toBeGreaterThan(0);
      } else {
        expect(model.userData.rotors.length).toBe(4);
      }

      // Ensure visuals updater animates cleanly with full control deflection
      expect(() =>
        updateAircraftModelVisuals(model, { ...state, airbrake: true, flapsIndex: 1, gearDeploy: 0.6 }, 0.016, {
          pitch: 0.7,
          roll: -0.8,
          yaw: 0.4
        })
      ).not.toThrow();
    }
  });

  it('keeps airfoil wing thickness and fixed-wing model proportions true to real aircraft', () => {
    // True 10% NACA airfoil with chord 6.0 must have total vertical thickness ~0.60m (never ~5m!)
    const testWing = createLoftedWingGeometry([
      { x: 0, y: 0, zLE: 0, chord: 6.0, thick: 0.10, camber: 0.0 },
      { x: 5, y: 0, zLE: 0, chord: 6.0, thick: 0.10, camber: 0.0 }
    ]);
    testWing.computeBoundingBox();
    const wBox = testWing.boundingBox;
    expect(wBox.max.y - wBox.min.y).toBeGreaterThan(0.55);
    expect(wBox.max.y - wBox.min.y).toBeLessThan(0.65);

    const testFin = createLoftedVerticalFinGeometry([
      { y: 0, zLE: 0, chord: 4.0, thick: 0.09 },
      { y: 3, zLE: 1, chord: 2.0, thick: 0.06 }
    ]);
    testFin.computeBoundingBox();
    const fBox = testFin.boundingBox;
    expect(fBox.max.x - fBox.min.x).toBeGreaterThan(0.32);
    expect(fBox.max.x - fBox.min.x).toBeLessThan(0.42);

    // Every fixed-wing model must have realistic wingspan-to-length and height-to-wingspan ratios
    const expectedSpans = {
      fighter: [12, 16],
      airliner: [31, 37],
      cropduster: [16, 20],
      bushplane: [10.5, 13.5]
    };
    for (const [id, [minSpan, maxSpan]] of Object.entries(expectedSpans)) {
      const model = createAircraftModel(id);
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      box.getSize(size);
      expect(size.x).toBeGreaterThan(minSpan);
      expect(size.x).toBeLessThan(maxSpan);
      expect(size.y / size.x).toBeLessThan(0.55);
    }
  });

  it('provides valid AI flight briefings for every preset location', () => {
    expect(PRESET_LOCATIONS.length).toBeGreaterThanOrEqual(11);
    for (const loc of PRESET_LOCATIONS) {
      const b = AI_BRIEFINGS[loc.id];
      expect(b, `missing briefing for ${loc.id}`).toBeDefined();
      expect(typeof b.callsign).toBe('string');
      expect(b.callsign.length).toBeGreaterThan(2);
      expect(typeof b.freq).toBe('string');
      expect(b.freq).toMatch(/^\d{3}\.\d{2}$/);
      expect(typeof b.brief).toBe('string');
      expect(b.brief.length).toBeGreaterThan(10);
      expect(typeof b.tip).toBe('string');
      expect(b.tip.length).toBeGreaterThan(5);
    }
  });

  it('manages adaptive music mode, toggle, and ATC safely in headless Node', () => {
    const sound = new SoundEngine();
    expect(sound.musicEnabled).toBe(true);
    expect(() => sound.setMusicForAircraft('drone')).not.toThrow();
    expect(sound.musicMode).toBe('adrenaline');
    expect(() => sound.setMusicForAircraft('airliner')).not.toThrow();
    expect(sound.musicMode).toBe('scenic');
    expect(() => sound.startMusic()).not.toThrow();
    expect(() => sound.playAtc('takeoff')).not.toThrow();
    expect(sound.toggleMusic()).toBe(false);
    expect(sound.toggleMusic()).toBe(true);

    // Regression: toggling music off/on with initialized WebAudio must not recurse
    const fakeParam = { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {} };
    const fakeNode = () => ({ connect() {}, start() {}, stop() {}, gain: fakeParam, frequency: fakeParam, detune: fakeParam, type: 'sine' });
    sound.initialized = true;
    sound.master = fakeNode();
    sound.ctx = {
      currentTime: 0,
      createGain: fakeNode,
      createOscillator: fakeNode,
      createBiquadFilter: fakeNode,
      close: async () => {}
    };
    const origWindow = globalThis.window;
    globalThis.window = {};
    try {
      sound.musicStarted = true;
      sound.musicEnabled = true;
      expect(() => sound._startSynthMusic()).not.toThrow();
      expect(sound.toggleMusic()).toBe(false);
      expect(sound.toggleMusic()).toBe(true);
    } finally {
      globalThis.window = origWindow;
      sound.dispose();
    }
  });

  it('provides valid AI biome rendering profiles for every preset location plus default', () => {
    const keys = [...PRESET_LOCATIONS.map((l) => l.id), 'default'];
    for (const id of keys) {
      const b = AI_BIOMES[id];
      expect(b, `missing biome for ${id}`).toBeDefined();
      expect(Number.isFinite(b.snowLineM)).toBe(true);
      expect(Array.isArray(b.cliffTint) && b.cliffTint.length === 3).toBe(true);
      expect(Array.isArray(b.groundTint) && b.groundTint.length === 3).toBe(true);
      expect(Array.isArray(b.foliageTint) && b.foliageTint.length === 3).toBe(true);
      expect(b.rockColor).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(b.hazeColor).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(b.detailStrength).toBeGreaterThanOrEqual(0.5);
      expect(b.detailStrength).toBeLessThanOrEqual(1.1);
    }
  });

  it('supports v4.0 GPWS, touchdown screech, flaps servo, and cockpit filter safely', () => {
    const sound = new SoundEngine();
    const fakeParam = { value: 0, setValueAtTime() {}, linearRampToValueAtTime() {}, exponentialRampToValueAtTime() {}, setTargetAtTime() {} };
    const fakeNode = () => ({ connect() {}, start() {}, stop() {}, gain: fakeParam, frequency: fakeParam, detune: fakeParam, Q: fakeParam, type: 'sine' });
    sound.initialized = true;
    sound.master = fakeNode();
    sound.canopyFilter = fakeNode();
    sound.engineOsc1 = fakeNode();
    sound.engineOsc2 = fakeNode();
    sound.engineOsc3 = fakeNode();
    sound.engineGain = fakeNode();
    sound.propLfo = fakeNode();
    sound.propLfoGain = fakeNode();
    sound.noiseFilter = fakeNode();
    sound.noiseGain = fakeNode();
    sound.jetLowFilter = fakeNode();
    sound.jetLowGain = fakeNode();
    sound.airFilter = fakeNode();
    sound.airGain = fakeNode();
    sound.sprayFilter = fakeNode();
    sound.sprayGain = fakeNode();
    sound.abGain = fakeNode();
    sound.ctx = {
      currentTime: 0,
      createGain: fakeNode,
      createOscillator: fakeNode,
      createBiquadFilter: fakeNode,
      close: async () => {}
    };
    const cfg = getAircraftConfig('airliner');
    const st = createFlightState(cfg, { x: 0, y: 120, z: 0 }, 0);
    st.altitudeAGL = 120;
    st.verticalSpeedFpm = -650;
    expect(() => sound.resetCallouts()).not.toThrow();
    expect(() => sound.playGpws('500')).not.toThrow();
    expect(() => sound.playTouchdownScreech(240)).not.toThrow();
    expect(() => sound.playFlapsServo()).not.toThrow();
    expect(() => sound.update(st, cfg, false, 'clear', { isCockpit: true, inputState: { pitch: 0.2, roll: 0.1 } })).not.toThrow();
    expect(sound._passed500).toBe(true);
    sound.dispose();
  });
});
