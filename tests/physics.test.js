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

  it('sprints Drone aggressively forward on pitch=-1 in both Hover and Acro modes', () => {
    const cfg = getAircraftConfig('drone');

    // Hover mode: W / ArrowUp / stick UP sends pitch = -1 -> flies forward along -Z at > 55 KTS
    const hover = createFlightState(cfg, { x: 0, y: 120, z: 0 }, 0);
    hover.droneHoverMode = true;
    for (let i = 0; i < 150; i++) {
      stepFlightPhysics(hover, cfg, { ...NEUTRAL_INPUT, pitch: -1 }, 1 / 60, 0);
    }
    expect(hover.position.z).toBeLessThan(-40);
    expect(hover.airspeedKts).toBeGreaterThan(55);

    // Acro mode: pitch = -1 pitches nose down (negative pitchDeg) and surges forward
    const acro = createFlightState(cfg, { x: 0, y: 200, z: 0 }, 0);
    acro.droneHoverMode = false;
    acro.throttle = 0.8;
    for (let i = 0; i < 6; i++) {
      stepFlightPhysics(acro, cfg, { ...NEUTRAL_INPUT, pitch: -1 }, 1 / 60, 0);
    }
    expect(acro.pitchDeg).toBeLessThan(-25);
    for (let i = 0; i < 30; i++) {
      stepFlightPhysics(acro, cfg, NEUTRAL_INPUT, 1 / 60, 0);
    }
    expect(acro.position.z).toBeLessThan(-4);
  });

  it('springs Drone hover throttle back toward 0.5 when throttle input is released', () => {
    const cfg = getAircraftConfig('drone');
    const drone = createFlightState(cfg, { x: 0, y: 120, z: 0 }, 0);
    drone.droneHoverMode = true;
    drone.onGround = false;

    for (let i = 0; i < 30; i++) {
      stepFlightPhysics(drone, cfg, { ...NEUTRAL_INPUT, throttleDelta: 1 }, 1 / 60, 0);
    }
    expect(drone.throttle).toBeGreaterThan(0.75);

    for (let i = 0; i < 45; i++) {
      stepFlightPhysics(drone, cfg, NEUTRAL_INPUT, 1 / 60, 0);
    }
    expect(Math.abs(drone.throttle - 0.5)).toBeLessThan(0.06);
  });

  it('supports rooftop landing and forgiving drone bounce-slide vs fixed-wing crash on wall hit', () => {
    const droneCfg = getAircraftConfig('drone');
    const roofDrone = createFlightState(droneCfg, { x: 0, y: 80.6, z: 0 }, 0);
    roofDrone.velocity.y = -0.5;
    stepFlightPhysics(roofDrone, droneCfg, NEUTRAL_INPUT, 1 / 60, 0, undefined, {
      obstacleHit: { hit: false, onRoof: true, roofY: 80, pushX: 0, pushZ: 0, normalX: 0, normalZ: 1 }
    });
    expect(roofDrone.crashed).toBe(false);
    expect(roofDrone.position.y).toBeGreaterThanOrEqual(80 + (droneCfg.gearHeight || 0));

    // Gentle wall brush (< 22 m/s) bounces drone without crashing
    const brushDrone = createFlightState(droneCfg, { x: 10, y: 40, z: 0 }, 90);
    brushDrone.velocity = { x: 10, y: 0, z: 2 };
    stepFlightPhysics(brushDrone, droneCfg, NEUTRAL_INPUT, 1 / 60, 0, undefined, {
      obstacleHit: { hit: true, onRoof: false, pushX: -0.6, pushZ: 0, normalX: -1, normalZ: 0 }
    });
    expect(brushDrone.crashed).toBe(false);
    expect(brushDrone.velocity.x).toBeLessThan(0);

    // Fixed-wing wall hit always crashes
    const jetCfg = getAircraftConfig('fighter');
    const jet = createFlightState(jetCfg, { x: 10, y: 40, z: 0 }, 90);
    jet.velocity = { x: 100, y: 0, z: 0 };
    stepFlightPhysics(jet, jetCfg, NEUTRAL_INPUT, 1 / 60, 0, undefined, {
      obstacleHit: { hit: true, onRoof: false, pushX: -2, pushZ: 0, normalX: -1, normalZ: 0 }
    });
    expect(jet.crashed).toBe(true);
  });

  it('takes off cleanly from KSFO and high-altitude KASE across all 4 fixed-wing aircraft (manual & assisted)', () => {
    const fixedWing = AIRCRAFT_LIST.filter((a) => a.type === 'fixed-wing');
    const airports = [
      { name: 'KSFO', elev: 4, len: 3600 },
      { name: 'KASE', elev: 2380, len: 2440 }
    ];

    for (const apt of airports) {
      for (const cfg of fixedWing) {
        for (const manualRotate of [true, false]) {
          const st = createFlightState(cfg, { x: 0, y: apt.elev + cfg.gearHeight, z: 0 }, 0, { onRunway: true });
          st.throttle = 1.0;
          let maxGroundPitch = -90;
          let liftoffDist = null;
          for (let i = 0; i < 60 * 35; i++) {
            const pitch = manualRotate && st.airspeedKts > cfg.stallKts * 0.95 ? -0.55 : 0;
            stepFlightPhysics(st, cfg, { ...NEUTRAL_INPUT, pitch }, 1 / 60, apt.elev, undefined, { onRunway: true });
            if (st.onGround && st.pitchDeg > maxGroundPitch) maxGroundPitch = st.pitchDeg;
            if (!st.onGround && st.altitudeAGL > 10) {
              liftoffDist = Math.abs(st.position.z);
              break;
            }
            expect(st.crashed, `${cfg.id} crashed on ${apt.name} takeoff`).toBe(false);
          }
          expect(maxGroundPitch, `${cfg.id} over-rotated on ${apt.name}`).toBeLessThanOrEqual(15.0);
          expect(liftoffDist, `${cfg.id} (${manualRotate ? 'manual' : 'assist'}) failed to lift off ${apt.name}`).not.toBeNull();
          expect(liftoffDist).toBeLessThan(apt.len * 0.85);
          expect(st.altitudeAGL).toBeGreaterThan(10);
        }
      }
    }
  });

  it('auto-deploys gear and lands all 4 fixed-wing aircraft smoothly to a stop on a runway', () => {
    const fixedWing = AIRCRAFT_LIST.filter((a) => a.type === 'fixed-wing');
    for (const cfg of fixedWing) {
      for (const flared of [true, false]) {
        const st = createFlightState(cfg, { x: 0, y: 40 + cfg.gearHeight, z: 0 }, 0);
        st.gearDown = !cfg.retractableGear;
        st.gearDeploy = cfg.retractableGear ? 0 : 1;
        st.flapsIndex = cfg.flapSteps ? cfg.flapSteps.length - 1 : 0;
        const approachMs = (cfg.stallKts * 1.25) / 1.943844;
        st.velocity = { x: 0, y: -3.5, z: -approachMs };
        st.throttle = 0.0;

        let touched = false;
        let stopDist = null;
        for (let i = 0; i < 60 * 45; i++) {
          const pitch = flared && !st.onGround && st.altitudeAGL < 15 && st.pitchDeg < 8 ? -0.15 : 0;
          stepFlightPhysics(st, cfg, { ...NEUTRAL_INPUT, pitch }, 1 / 60, 0, undefined, { onRunway: true });
          expect(st.crashed, `${cfg.id} (${flared ? 'flared' : 'hands-off'}) crashed during runway landing`).toBe(false);
          if (st.onGround) touched = true;
          if (st.onGround && st.airspeedKts < 5) {
            stopDist = Math.abs(st.position.z);
            break;
          }
        }
        expect(touched).toBe(true);
        if (cfg.retractableGear) {
          expect(st.gearDown).toBe(true);
          expect(st.gearDeploy).toBeGreaterThan(0.95);
        }
        expect(stopDist).not.toBeNull();
        expect(stopDist).toBeLessThan(1500);
      }
    }
  });

  it('lets the Drone take off vertically from a runway and land cleanly back on it', () => {
    const cfg = getAircraftConfig('drone');
    const st = createFlightState(cfg, { x: 0, y: cfg.gearHeight, z: 0 }, 0, { onRunway: true });
    st.droneHoverMode = true;
    for (let i = 0; i < 90; i++) {
      stepFlightPhysics(st, cfg, { ...NEUTRAL_INPUT, throttleDelta: 1 }, 1 / 60, 0, undefined, { onRunway: true });
    }
    expect(st.onGround).toBe(false);
    expect(st.altitudeAGL).toBeGreaterThan(5);
    expect(st.crashed).toBe(false);

    for (let i = 0; i < 180; i++) {
      stepFlightPhysics(st, cfg, { ...NEUTRAL_INPUT, throttleTarget: 0.25 }, 1 / 60, 0, undefined, { onRunway: true });
      if (st.onGround) break;
    }
    expect(st.onGround).toBe(true);
    expect(st.crashed).toBe(false);
  });
});


