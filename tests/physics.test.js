import { describe, expect, it } from 'vitest';
import { AIRCRAFT_LIST, getAircraftConfig } from '../src/aircraft/aircraftConfigs.js';
import { createFlightState, stepFlightPhysics } from '../src/physics/FlightPhysics.js';

const NEUTRAL_INPUT = { pitch: 0, roll: 0, yaw: 0, throttleDelta: 0, airbrake: false, boost: false };

describe('6-DOF Flight Physics Simulation', () => {
  it('initializes and runs 300 ticks across all 5 aircraft with zero NaN/Infinity', () => {
    for (const cfg of AIRCRAFT_LIST) {
      const state = createFlightState(cfg, { x: 0, y: 1200, z: 0 }, 90);
      for (let i = 0; i < 300; i++) {
        stepFlightPhysics(state, cfg, NEUTRAL_INPUT, 1 / 60, 100);
      }
      expect(Number.isFinite(state.position.x)).toBe(true);
      expect(Number.isFinite(state.position.y)).toBe(true);
      expect(Number.isFinite(state.position.z)).toBe(true);
      expect(Number.isFinite(state.airspeedKts)).toBe(true);
      expect(Number.isFinite(state.headingDeg)).toBe(true);
      expect(Number.isFinite(state.quaternion.w)).toBe(true);
    }
  });

  it('holds altitude in Drone GPS Hover mode and rolls aggressively in FPV Acro mode', () => {
    const cfg = getAircraftConfig('drone');
    const hover = createFlightState(cfg, { x: 0, y: 200, z: 0 }, 0);
    hover.droneHoverMode = true;
    hover.throttle = 0.5;
    for (let i = 0; i < 180; i++) {
      stepFlightPhysics(hover, cfg, NEUTRAL_INPUT, 1 / 60, 0);
    }
    expect(Math.abs(hover.position.y - 200)).toBeLessThan(1.5);
    expect(Math.abs(hover.rollDeg)).toBeLessThan(1.0);

    const acro = createFlightState(cfg, { x: 0, y: 200, z: 0 }, 0);
    acro.droneHoverMode = false;
    acro.throttle = 0.55;
    for (let i = 0; i < 30; i++) {
      stepFlightPhysics(acro, cfg, { ...NEUTRAL_INPUT, roll: 1 }, 1 / 60, 0);
    }
    expect(Math.abs(acro.rollDeg)).toBeGreaterThan(25);
  });

  it('tracks Crop Duster spray acres only inside low-altitude agricultural band (3–42m AGL)', () => {
    const cfg = getAircraftConfig('cropduster');

    // Low pass at 20m AGL -> should drain hopper & spray acres > 0
    const low = createFlightState(cfg, { x: 0, y: 22.35, z: 0 }, 90);
    low.spraying = true;
    low.throttle = 0.65;
    for (let i = 0; i < 120; i++) {
      stepFlightPhysics(low, cfg, NEUTRAL_INPUT, 1 / 60, 0);
      low.position.y = 22.35;
      low.velocity.y = 0;
    }
    expect(low.hopperPct).toBeLessThan(100);
    expect(low.acresSprayed).toBeGreaterThan(0.5);

    // High pass at 200m AGL -> drains hopper but counts 0 acres sprayed
    const high = createFlightState(cfg, { x: 0, y: 202.35, z: 0 }, 90);
    high.spraying = true;
    high.throttle = 0.65;
    for (let i = 0; i < 120; i++) {
      stepFlightPhysics(high, cfg, NEUTRAL_INPUT, 1 / 60, 0);
      high.position.y = 202.35;
      high.velocity.y = 0;
    }
    expect(high.hopperPct).toBeLessThan(100);
    expect(high.acresSprayed).toBe(0);
  });

  it('pushes Fighter Jet supersonic (Mach > 1.1) under full afterburner', () => {
    const cfg = getAircraftConfig('fighter');
    const jet = createFlightState(cfg, { x: 0, y: 3000, z: 0 }, 0);
    jet.throttle = 1.0;
    for (let i = 0; i < 1800; i++) {
      stepFlightPhysics(jet, cfg, { ...NEUTRAL_INPUT, boost: true }, 1 / 60, 0);
      jet.position.y = 3000;
    }
    expect(jet.afterburnerActive).toBe(true);
    expect(jet.mach).toBeGreaterThan(1.1);
  });

  it('holds target altitude and heading under Autopilot over 300 ticks', () => {
    const cfg = getAircraftConfig('bushplane');
    const state = createFlightState(cfg, { x: 0, y: 1000, z: 0 }, 90);
    state.autopilot = true;
    state.apTargetAlt = 1000;
    state.apTargetHdg = 90;
    state.apTargetSpeedKts = 110;
    state.position.y = 1018;
    state.rollDeg = 8;
    for (let i = 0; i < 360; i++) {
      stepFlightPhysics(state, cfg, NEUTRAL_INPUT, 1 / 60, 0);
    }
    expect(Math.abs(state.position.y - 1000)).toBeLessThan(20);
    const hdgDiff = Math.abs((((state.headingDeg - 90) + 540) % 360) - 180);
    expect(hdgDiff).toBeLessThan(5);
  });

  it('smoothly deploys/retracts landing gear and adds drag when extended', () => {
    const cfg = getAircraftConfig('fighter');
    const clean = createFlightState(cfg, { x: 0, y: 2000, z: 0 }, 0);
    clean.gearDown = false;
    clean.gearDeploy = 0;
    clean.throttle = 0.55;

    const dirty = createFlightState(cfg, { x: 0, y: 2000, z: 0 }, 0);
    dirty.gearDown = true;
    dirty.gearDeploy = 1;
    dirty.throttle = 0.55;

    for (let i = 0; i < 180; i++) {
      stepFlightPhysics(clean, cfg, NEUTRAL_INPUT, 1 / 60, 0);
      stepFlightPhysics(dirty, cfg, NEUTRAL_INPUT, 1 / 60, 0);
    }
    expect(dirty.airspeedKts).toBeLessThan(clean.airspeedKts);

    dirty.gearDown = false;
    for (let i = 0; i < 30; i++) {
      stepFlightPhysics(dirty, cfg, NEUTRAL_INPUT, 1 / 60, 0);
    }
    expect(dirty.gearDeploy).toBeLessThan(1);
    expect(dirty.gearDeploy).toBeGreaterThan(0);
  });

  it('scales angular response with control sensitivity', () => {
    const cfg = getAircraftConfig('fighter');
    const lowSens = createFlightState(cfg, { x: 0, y: 2000, z: 0 }, 0);
    const highSens = createFlightState(cfg, { x: 0, y: 2000, z: 0 }, 0);
    for (let i = 0; i < 20; i++) {
      stepFlightPhysics(lowSens, cfg, { ...NEUTRAL_INPUT, roll: 0.5 }, 1 / 60, 0, undefined, { sensitivity: 0.5 });
      stepFlightPhysics(highSens, cfg, { ...NEUTRAL_INPUT, roll: 0.5 }, 1 / 60, 0, undefined, { sensitivity: 1.5 });
    }
    expect(Math.abs(highSens.rollDeg)).toBeGreaterThan(Math.abs(lowSens.rollDeg) * 1.8);
  });
});
