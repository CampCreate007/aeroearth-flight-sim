import { describe, expect, it } from 'vitest';
import { pickBuildingColor, pickBuildingHeight } from '../src/world/OsmWorldManager.js';
import { ReplayManager } from '../src/world/ReplayManager.js';
import { createFlightState } from '../src/physics/FlightPhysics.js';
import { AIRCRAFT_LIST, getAircraftConfig } from '../src/aircraft/aircraftConfigs.js';
import { createAircraftModel, updateAircraftModelVisuals } from '../src/aircraft/AircraftModels.js';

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
});
