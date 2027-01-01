const GRAVITY = 9.80665;
const MS_TO_KTS = 1.943844;
const MS_TO_FPM = 196.8504;
const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;
const ACRE_SQ_METERS = 4046.8564;

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function safe(v, fallback = 0) {
  return Number.isFinite(v) ? v : fallback;
}

// Pure quaternion helpers (no Three.js dependency for clean unit testing)
function quatNormalize(q) {
  const len = Math.hypot(q.x, q.y, q.z, q.w);
  if (len < 1e-8 || !Number.isFinite(len)) {
    q.x = 0; q.y = 0; q.z = 0; q.w = 1;
    return q;
  }
  const inv = 1 / len;
  q.x *= inv; q.y *= inv; q.z *= inv; q.w *= inv;
  return q;
}

function quatMultiply(a, b, out) {
  const ax = a.x, ay = a.y, az = a.z, aw = a.w;
  const bx = b.x, by = b.y, bz = b.z, bw = b.w;
  out.x = aw * bx + ax * bw + ay * bz - az * by;
  out.y = aw * by - ax * bz + ay * bw + az * bx;
  out.z = aw * bz + ax * by - ay * bx + az * bw;
  out.w = aw * bw - ax * bx - ay * by - az * bz;
  return out;
}

function quatFromAxisAngle(ax, ay, az, angle) {
  const half = angle * 0.5;
  const s = Math.sin(half);
  return { x: ax * s, y: ay * s, z: az * s, w: Math.cos(half) };
}

function quatFromYawPitchRoll(yawRad, pitchRad, rollRad) {
  const qYaw = quatFromAxisAngle(0, 1, 0, yawRad);
  const qPitch = quatFromAxisAngle(1, 0, 0, pitchRad);
  const qRoll = quatFromAxisAngle(0, 0, 1, rollRad);
  const tmp = { x: 0, y: 0, z: 0, w: 1 };
  const out = { x: 0, y: 0, z: 0, w: 1 };
  quatMultiply(qYaw, qPitch, tmp);
  quatMultiply(tmp, qRoll, out);
  return quatNormalize(out);
}

function rotateVecByQuat(vx, vy, vz, q) {
  const qx = q.x, qy = q.y, qz = q.z, qw = q.w;
  const ix = qw * vx + qy * vz - qz * vy;
  const iy = qw * vy + qz * vx - qx * vz;
  const iz = qw * vz + qx * vy - qy * vx;
  const iw = -qx * vx - qy * vy - qz * vz;
  return {
    x: ix * qw + iw * -qx + iy * -qz - iz * -qy,
    y: iy * qw + iw * -qy + iz * -qx - ix * -qz,
    z: iz * qw + iw * -qz + ix * -qy - iy * -qx
  };
}

function rotateVecByInvQuat(vx, vy, vz, q) {
  return rotateVecByQuat(vx, vy, vz, { x: -q.x, y: -q.y, z: -q.z, w: q.w });
}

function getEulerFromQuat(q) {
  const fwd = rotateVecByQuat(0, 0, -1, q);
  const right = rotateVecByQuat(1, 0, 0, q);
  const up = rotateVecByQuat(0, 1, 0, q);

  const headingDeg = ((Math.atan2(fwd.x, -fwd.z) * RAD2DEG) % 360 + 360) % 360;
  const pitchDeg = Math.asin(clamp(fwd.y, -1, 1)) * RAD2DEG;
  const rollDeg = Math.atan2(-right.y, up.y) * RAD2DEG;
  return { headingDeg, pitchDeg, rollDeg };
}

export function createFlightState(config, startPos = { x: 0, y: 400, z: 0 }, headingDeg = 0, options = {}) {
  const onRunway = Boolean(options.onRunway);
  const yawRad = (-headingDeg * Math.PI) / 180;
  const q = quatFromYawPitchRoll(yawRad, 0, 0);
  const cruiseMs = onRunway || config.type === 'multicopter' ? 0 : (config.cruiseKts || 120) / MS_TO_KTS;
  const fwd = rotateVecByQuat(0, 0, -1, q);
  const gearDown = onRunway || !config.retractableGear;

  return {
    position: { x: startPos.x, y: startPos.y, z: startPos.z },
    velocity: { x: fwd.x * cruiseMs, y: 0, z: fwd.z * cruiseMs },
    quaternion: q,
    angularVelocity: { p: 0, q: 0, r: 0 },
    throttle: onRunway ? 0.0 : config.type === 'multicopter' ? 0.5 : config.id === 'fighter' ? 0.68 : 0.62,
    flapsIndex: onRunway && config.flapSteps?.length ? 1 : 0,
    airbrake: false,
    gearDown,
    gearDeploy: gearDown ? 1 : 0,
    gearWarning: false,
    autopilot: false,
    apTargetAlt: startPos.y,
    apTargetHdg: headingDeg,
    apTargetSpeedKts: config.cruiseKts || 140,
    flightAssist: true,
    onRunway,
    droneHoverMode: true,
    spraying: false,
    hopperPct: 100,
    acresSprayed: 0,
    sprayEfficiencyPct: 0,
    sprayTotalSec: 0,
    sprayOptimalSec: 0,
    airspeedMs: cruiseMs,
    airspeedKts: cruiseMs * MS_TO_KTS,
    mach: cruiseMs / 340.3,
    altitudeMSL: startPos.y,
    altitudeAGL: onRunway ? 0 : startPos.y,
    verticalSpeedFpm: 0,
    headingDeg,
    pitchDeg: 0,
    rollDeg: 0,
    aoaDeg: 0,
    gLoad: 1.0,
    onGround: onRunway,
    lastTouchdownFpm: 0,
    autoGearDeployed: false,
    stalling: false,
    terrainWarning: false,
    crashed: false,
    afterburnerActive: false
  };
}

function shapeCurve(val, sensitivity = 1.0) {
  const s = Math.max(0.3, Math.min(2.0, safe(sensitivity, 1.0)));
  return clamp(Math.sign(val) * Math.pow(Math.abs(val), 1.35) * s, -1.5, 1.5);
}

export function stepFlightPhysics(state, config, input, dtRaw, groundElev = 0, windVec = { x: 0, y: 0, z: 0 }, options = {}) {
  const dt = clamp(safe(dtRaw, 0.016), 0.001, 0.05);
  if (state.crashed) {
    state.airspeedMs = 0;
    state.airspeedKts = 0;
    state.verticalSpeedFpm = 0;
    return state;
  }

  const sensitivity = safe(options.sensitivity ?? input.sensitivity, 1.0);
  state.onRunway = Boolean(options.onRunway);

  const wasOnGround = state.onGround;
  const preAgl = Math.max(0, state.position.y - (config.gearHeight || 2.0) - groundElev);

  // Auto-gear assist on final approach when flightAssist is enabled
  if (
    state.flightAssist &&
    config.retractableGear &&
    !state.gearDown &&
    !state.onGround &&
    (
      (preAgl < 105 && state.velocity.y < -0.5 && state.airspeedKts < config.stallKts * 2.0) ||
      (state.onRunway && preAgl < 150 && state.velocity.y < -0.2)
    )
  ) {
    state.gearDown = true;
    state.autoGearDeployed = true;
  }

  // Smooth retractable gear transition (faster lock when deploying below 120m AGL)
  if (config.retractableGear) {
    const targetGear = state.gearDown ? 1 : 0;
    const step = dt * (targetGear === 1 && preAgl < 120 ? 1.6 : 0.75);
    if (state.gearDeploy < targetGear) state.gearDeploy = Math.min(1, state.gearDeploy + step);
    else if (state.gearDeploy > targetGear) state.gearDeploy = Math.max(0, state.gearDeploy - step);
  } else {
    state.gearDown = true;
    state.gearDeploy = 1;
  }

  // Throttle management (keyboard hover spring return for multicopter when idle)
  if (typeof input.throttleTarget === 'number' && Number.isFinite(input.throttleTarget)) {
    state.throttle = clamp(input.throttleTarget, 0, 1);
  } else if (input.throttleDelta) {
    state.throttle = clamp(state.throttle + input.throttleDelta * dt * (config.type === 'multicopter' ? 0.9 : 0.55), 0, 1);
  } else if (config.type === 'multicopter' && state.droneHoverMode && !state.onGround) {
    state.throttle += (0.5 - state.throttle) * Math.min(1, dt * 6);
  }

  const rawPitch = clamp(safe(input.pitch), -1, 1);
  const rawRoll = clamp(safe(input.roll), -1, 1);
  const rawYaw = clamp(safe(input.yaw), -1, 1);

  let pitchIn = shapeCurve(rawPitch, sensitivity);
  let rollIn = shapeCurve(rawRoll, sensitivity);
  const yawIn = shapeCurve(rawYaw, sensitivity);

  // Autopilot PID (disengages smoothly on strong manual deflection)
  if (state.autopilot) {
    if (Math.abs(rawPitch) > 0.45 || Math.abs(rawRoll) > 0.45) {
      state.autopilot = false;
    } else if (config.type === 'multicopter') {
      pitchIn = 0;
      rollIn = 0;
      const altErr = state.apTargetAlt - state.position.y;
      state.throttle = clamp(0.5 + altErr * 0.04, 0.25, 0.75);
    } else {
      const curEul = getEulerFromQuat(state.quaternion);
      const altErr = state.apTargetAlt - state.position.y;
      const desiredPitchDeg = clamp(altErr * 0.14 - state.velocity.y * 0.35, -12, 12);
      const pitchErrDeg = desiredPitchDeg - curEul.pitchDeg;
      pitchIn = clamp(-pitchErrDeg * 0.08, -0.65, 0.65);

      let hdgErr = ((state.apTargetHdg - curEul.headingDeg + 540) % 360) - 180;
      const desiredBankDeg = clamp(hdgErr * 0.85, -24, 24);
      const bankErrDeg = desiredBankDeg - curEul.rollDeg;
      rollIn = clamp(bankErrDeg * 0.045, -0.65, 0.65);

      const spdErr = (state.apTargetSpeedKts || config.cruiseKts || 140) - state.airspeedKts;
      state.throttle = clamp(state.throttle + spdErr * 0.004 * dt, 0.25, 0.92);
    }
  }

  state.airbrake = Boolean(input.airbrake);

  const prevVy = state.velocity.y;
  const obstacleHit = options.obstacleHit || null;

  if (config.type === 'multicopter') {
    _stepMulticopter(state, config, pitchIn, rollIn, yawIn, dt, windVec);
  } else {
    _stepFixedWing(state, config, pitchIn, rollIn, yawIn, Boolean(input.boost), dt, windVec, groundElev);
  }

  // Position integration
  state.position.x = safe(state.position.x + state.velocity.x * dt);
  state.position.y = safe(state.position.y + state.velocity.y * dt);
  state.position.z = safe(state.position.z + state.velocity.z * dt);

  // 3D building / obstacle wall collision (skip while on a runway; forgiving bounce-slide for drones)
  if (obstacleHit?.hit && !state.onRunway) {
    state.position.x = safe(state.position.x + (obstacleHit.pushX || 0));
    state.position.z = safe(state.position.z + (obstacleHit.pushZ || 0));
    const nx = obstacleHit.normalX || 0;
    const nz = obstacleHit.normalZ || 0;
    const vn = state.velocity.x * nx + state.velocity.z * nz;
    if (config.type === 'multicopter') {
      if (-vn >= 22) {
        state.velocity.x = 0;
        state.velocity.y = 0;
        state.velocity.z = 0;
        state.crashed = true;
      } else {
        if (vn < 0) {
          state.velocity.x -= 1.35 * vn * nx;
          state.velocity.z -= 1.35 * vn * nz;
        }
        state.velocity.x *= 0.78;
        state.velocity.z *= 0.78;
      }
    } else {
      state.velocity.x = 0;
      state.velocity.y = 0;
      state.velocity.z = 0;
      state.crashed = true;
    }
  }

  // Ground collision / rooftop landing / smooth landing rollout (runway-aware with contact hysteresis)
  const effectiveGround = obstacleHit?.onRoof ? Math.max(groundElev, obstacleHit.roofY) : groundElev;
  const gearH = config.gearHeight || 2.0;
  const minCenterY = effectiveGround + gearH;
  const groundedBand = state.onGround && state.velocity.y <= 1.2 ? minCenterY + 0.45 : minCenterY;
  const eulers = getEulerFromQuat(state.quaternion);

  if (state.position.y <= groundedBand) {
    const impactSpeed = -state.velocity.y;
    const bellyLanding = config.retractableGear && !state.gearDown && state.gearDeploy < 0.35 && !state.onGround && impactSpeed > 5.0;
    const maxSafeImpact = config.type === 'multicopter'
      ? 18
      : state.onRunway
        ? 17.5
        : (config.id === 'bushplane' || config.id === 'cropduster')
          ? 14.5
          : 13.0;
    const maxSafeRoll = state.onRunway ? 48 : 45;
    const hardCrash =
      bellyLanding ||
      impactSpeed > maxSafeImpact ||
      (config.type === 'fixed-wing' && Math.abs(eulers.rollDeg) > maxSafeRoll);

    if (hardCrash && !state.onGround) {
      state.position.y = minCenterY;
      state.velocity.x = 0;
      state.velocity.y = 0;
      state.velocity.z = 0;
      state.crashed = true;
      state.onGround = true;
    } else {
      if (!wasOnGround) {
        state.lastTouchdownFpm = Math.round(Math.max(0, impactSpeed) * MS_TO_FPM);
      }
      state.position.y = minCenterY;
      if (state.velocity.y < 0) state.velocity.y = 0;
      state.onGround = true;

      // Ground rolling friction, idle auto-braking & wheel brakes
      const decel = state.airbrake
        ? 16.0
        : config.type === 'multicopter'
          ? 9.0
          : state.throttle < 0.08
            ? (state.onRunway ? 4.2 : 5.8)
            : (state.onRunway ? 0.30 : 1.2);
      const horizSpeed = Math.hypot(state.velocity.x, state.velocity.z);
      if (horizSpeed > 0.01) {
        const nextSpeed = Math.max(0, horizSpeed - decel * dt);
        const scale = nextSpeed / horizSpeed;
        state.velocity.x *= scale;
        state.velocity.z *= scale;
      }

      // Auto-refill crop duster hopper when landed
      if (config.hasSpray && horizSpeed < 12) {
        state.hopperPct = Math.min(100, state.hopperPct + dt * 35);
      }

      // Always enforce level wings & speed-gated pitch envelope while on landing gear
      if (config.type === 'fixed-wing') {
        const spdKts = Math.hypot(state.velocity.x, state.velocity.z) * MS_TO_KTS;
        const rotFrac = clamp((spdKts - config.stallKts * 0.62) / Math.max(12, config.stallKts * 0.33), 0, 1);
        const maxGroundPitch = 2.0 + rotFrac * 10.5;
        const clampedPitch = clamp(eulers.pitchDeg, -0.8, maxGroundPitch);
        const dampedRoll = clamp(eulers.rollDeg * Math.exp(-dt * 14), -2.5, 2.5);
        state.quaternion = quatFromYawPitchRoll(
          (-eulers.headingDeg * Math.PI) / 180,
          clampedPitch * DEG2RAD,
          dampedRoll * DEG2RAD
        );
      } else if (Math.abs(eulers.rollDeg) > 0.5 || Math.abs(eulers.pitchDeg) > 0.5) {
        state.quaternion = quatFromYawPitchRoll(
          (-eulers.headingDeg * Math.PI) / 180,
          clamp(eulers.pitchDeg * 0.72, -6, 6) * DEG2RAD,
          eulers.rollDeg * 0.72 * DEG2RAD
        );
      }
    }
  } else {
    state.onGround = false;
  }

  // Crop duster ag-spray telemetry
  if (config.hasSpray && state.spraying && state.hopperPct > 0) {
    state.hopperPct = Math.max(0, state.hopperPct - dt * 1.4);
    state.sprayTotalSec += dt;
    const agl = state.position.y - gearH - groundElev;
    const kts = state.airspeedMs * MS_TO_KTS;
    if (agl >= 3 && agl <= 42 && kts >= 45) {
      state.sprayOptimalSec += dt;
      state.acresSprayed += (state.airspeedMs * (config.spraySwathMeters || 24) * dt) / ACRE_SQ_METERS;
    }
    state.sprayEfficiencyPct =
      state.sprayTotalSec > 0.1
        ? Math.round((state.sprayOptimalSec / state.sprayTotalSec) * 100)
        : 0;
  }

  // Derived telemetry
  const finalEuler = getEulerFromQuat(state.quaternion);
  const altMSL = state.position.y;
  const agl = Math.max(0, altMSL - gearH - groundElev);
  const speedOfSound = Math.max(295, 340.3 - 0.004 * Math.min(Math.max(0, altMSL), 11000));
  const airSpeed = Math.hypot(
    state.velocity.x - windVec.x,
    state.velocity.y - windVec.y,
    state.velocity.z - windVec.z
  );

  state.airspeedMs = safe(airSpeed);
  state.airspeedKts = safe(airSpeed * MS_TO_KTS);
  state.mach = safe(airSpeed / speedOfSound);
  state.altitudeMSL = safe(altMSL);
  state.altitudeAGL = safe(agl);
  state.verticalSpeedFpm = safe(state.velocity.y * MS_TO_FPM);
  state.headingDeg = safe(finalEuler.headingDeg);
  state.pitchDeg = safe(finalEuler.pitchDeg);
  state.rollDeg = safe(finalEuler.rollDeg);

  // Smooth G-load approximation
  const accelY = (state.velocity.y - prevVy) / dt;
  const bankCos = Math.max(0.25, Math.cos(finalEuler.rollDeg * DEG2RAD));
  const targetG = state.onGround ? 1.0 : clamp((accelY + GRAVITY) / GRAVITY + (1 / bankCos - 1) * 0.65, -4, 10);
  state.gLoad = safe(state.gLoad + (targetG - state.gLoad) * Math.min(1, dt * 8), 1.0);

  state.gearWarning =
    !state.onGround &&
    Boolean(config.retractableGear) &&
    state.gearDeploy < 0.7 &&
    agl < 120 &&
    state.verticalSpeedFpm < -200;

  // GPWS terrain proximity warning
  state.terrainWarning =
    !state.onGround &&
    config.type === 'fixed-wing' &&
    agl < Math.max(55, state.airspeedMs * 0.85) &&
    state.velocity.y < -8;

  quatNormalize(state.quaternion);
  return state;
}

function _stepMulticopter(state, config, pitchIn, rollIn, yawIn, dt, windVec) {
  const maxTiltRad = 54 * DEG2RAD;
  const yawRateRad = config.yawRate * DEG2RAD;
  const maxSpeedMs = config.maxSpeedKts / MS_TO_KTS;

  if (state.droneHoverMode) {
    // High-Speed Sport/Hover Mode: W/ArrowUp/Stick-UP (pitchIn < 0) tilts nose DOWN (-54°) to rocket forward (-Z)!
    const cur = getEulerFromQuat(state.quaternion);
    const horizSpeed = Math.hypot(state.velocity.x, state.velocity.z);
    const targetPitch = clamp(pitchIn, -1, 1) * maxTiltRad;
    const targetRoll = -clamp(rollIn, -1, 1) * maxTiltRad;
    // Gentle coordinated yaw carving while banking at high speed; pure strafing when hovering slowly
    const carveYaw = horizSpeed > 10 ? rollIn * Math.min(1, horizSpeed / 28) * 38 : 0;
    const nextYawDeg = cur.headingDeg + (yawIn * config.yawRate + carveYaw) * dt;
    const blend = Math.min(1, dt * 9.5);
    const nextPitch = cur.pitchDeg * DEG2RAD + (targetPitch - cur.pitchDeg * DEG2RAD) * blend;
    const nextRoll = cur.rollDeg * DEG2RAD + (targetRoll - cur.rollDeg * DEG2RAD) * blend;
    state.quaternion = quatFromYawPitchRoll(-nextYawDeg * DEG2RAD, nextPitch, nextRoll);

    // Mid-throttle (0.46..0.54) holds altitude cleanly; full climb/dive up to 26 m/s
    const dead = Math.abs(state.throttle - 0.5) < 0.04 ? 0 : (state.throttle - 0.5) * 2;
    const targetVy = dead * 26;
    state.velocity.y += (targetVy - state.velocity.y) * Math.min(1, dt * 5.5);

    // Strong 6S thrust vector projection (reaches ~105–118 KTS forward rapidly!)
    const up = rotateVecByQuat(0, 1, 0, state.quaternion);
    const accelMag = GRAVITY * 5.2;
    const isIdle = Math.abs(pitchIn) < 0.05 && Math.abs(rollIn) < 0.05;
    const drag = state.airbrake ? 3.2 : isIdle ? Math.max(1.35, config.hoverDrag || 0.62) : (config.hoverDrag || 0.62);
    state.velocity.x += (up.x * accelMag - (state.velocity.x - windVec.x) * drag) * dt;
    state.velocity.z += (up.z * accelMag - (state.velocity.z - windVec.z) * drag) * dt;
  } else {
    // FPV Acro Mode: full 360° angular rate control + collective thrust along body +Y
    const pRate = pitchIn * config.acroPitchRate * DEG2RAD;
    const rRate = -rollIn * config.acroRollRate * DEG2RAD;
    const yRate = -yawIn * yawRateRad;
    const dqPitch = quatFromAxisAngle(1, 0, 0, pRate * dt);
    const dqRoll = quatFromAxisAngle(0, 0, 1, rRate * dt);
    const dqYaw = quatFromAxisAngle(0, 1, 0, yRate * dt);
    const t1 = { x: 0, y: 0, z: 0, w: 1 };
    const t2 = { x: 0, y: 0, z: 0, w: 1 };
    quatMultiply(state.quaternion, dqYaw, t1);
    quatMultiply(t1, dqPitch, t2);
    quatMultiply(t2, dqRoll, state.quaternion);
    quatNormalize(state.quaternion);

    const up = rotateVecByQuat(0, 1, 0, state.quaternion);
    const thrustAccel = state.throttle * config.maxThrustRatio * GRAVITY;
    const drag = state.airbrake ? 2.4 : 0.36;
    state.velocity.x += (up.x * thrustAccel - (state.velocity.x - windVec.x) * drag) * dt;
    state.velocity.y += (up.y * thrustAccel - GRAVITY - state.velocity.y * drag) * dt;
    state.velocity.z += (up.z * thrustAccel - (state.velocity.z - windVec.z) * drag) * dt;
  }

  const speed = Math.hypot(state.velocity.x, state.velocity.y, state.velocity.z);
  if (speed > maxSpeedMs) {
    const k = maxSpeedMs / speed;
    state.velocity.x *= k;
    state.velocity.y *= k;
    state.velocity.z *= k;
  }
  state.stalling = false;
  state.aoaDeg = 0;
  state.afterburnerActive = false;
}

function _stepFixedWing(state, config, pitchIn, rollIn, yawIn, boost, dt, windVec, groundElev = 0) {
  const altMSL = Math.max(0, state.position.y);
  const rho = 1.225 * Math.exp(-altMSL / 8500);
  const airVx = state.velocity.x - windVec.x;
  const airVy = state.velocity.y - windVec.y;
  const airVz = state.velocity.z - windVec.z;

  const bodyV = rotateVecByInvQuat(airVx, airVy, airVz, state.quaternion);
  const forwardSpeed = Math.max(0.1, -bodyV.z);
  const airSpeed = Math.hypot(bodyV.x, bodyV.y, bodyV.z);

  const qDyn = 0.5 * rho * airSpeed * airSpeed;
  const alphaRad = Math.atan2(-bodyV.y, Math.max(1.5, forwardSpeed));
  state.aoaDeg = safe(clamp(alphaRad * RAD2DEG, -45, 45));

  const flapDeg = config.flapSteps ? config.flapSteps[state.flapsIndex] || 0 : 0;
  const flapFactor = flapDeg / 35;

  // Ground effect cushion within 18m AGL (more lift, less induced drag on takeoff & flare)
  const aglGround = Math.max(0, state.position.y - (config.gearHeight || 2.0) - groundElev);
  const ge = aglGround < 18 ? Math.pow(1 - aglGround / 18, 1.5) : 0;

  // Lift coefficient with realistic stall curve past critical AoA
  const critAlpha = (16.5 + flapFactor * 2.5) * DEG2RAD;
  let cl = config.cl0 + flapFactor * 0.45 + config.clAlpha * alphaRad;
  let stalling = false;
  if (Math.abs(alphaRad) > critAlpha) {
    const over = Math.abs(alphaRad) - critAlpha;
    cl = Math.sign(alphaRad) * Math.max(0.25, config.clMax - over * 3.1);
    stalling = true;
  }
  cl = clamp(cl, -config.clMax, config.clMax + flapFactor * 0.42);
  cl *= 1 + 0.24 * ge;

  if (!state.onGround && airSpeed * MS_TO_KTS < config.stallKts * (1 - flapFactor * 0.16)) {
    stalling = true;
  }
  state.stalling = stalling;

  // Induced + parasitic + flap + airbrake + landing gear drag
  const kInd = 1 / (Math.PI * 0.82 * (config.aspectRatio || 6));
  const gearDrag = config.retractableGear ? state.gearDeploy * 0.018 : 0;
  const cd =
    config.cd0 +
    kInd * cl * cl * (1 - 0.22 * ge) +
    flapFactor * 0.045 +
    gearDrag +
    (state.airbrake ? 0.095 : 0);

  const wingArea = config.wingArea || 25;
  const liftMag = qDyn * wingArea * cl;
  const dragMag = qDyn * wingArea * cd;

  // Thrust with altitude lapse & optional afterburner boost
  const abActive = Boolean(config.hasAfterburner && (boost || state.throttle > 0.86));
  state.afterburnerActive = abActive;
  const thrustMult = abActive ? config.afterburnerMult || 1.65 : 1.0;
  const altLapse = Math.max(0.32, Math.pow(rho / 1.225, config.hasAfterburner ? 0.58 : 0.72));
  const thrustMag = config.maxThrustN * state.throttle * thrustMult * altLapse;

  // Forces in body frame (wind-to-body projection: forward = -Z, lift perp to relative wind)
  const fxBody = -bodyV.x * qDyn * wingArea * 0.015;
  const fyBody = liftMag * Math.cos(alphaRad) + dragMag * Math.sin(alphaRad);
  const fzBody = -thrustMag + dragMag * Math.cos(alphaRad) - liftMag * Math.sin(alphaRad);

  // Transform aerodynamic + thrust force back to world ENU
  const fWorld = rotateVecByQuat(fxBody, fyBody, fzBody, state.quaternion);
  const invMass = 1 / config.mass;

  let ax = fWorld.x * invMass;
  let ay = fWorld.y * invMass - GRAVITY;
  let az = fWorld.z * invMass;

  // Align slip damping gently so fixed-wing flight tracks cleanly like modern FBW
  const fwdWorld = rotateVecByQuat(0, 0, -1, state.quaternion);
  const desiredSpeed = Math.hypot(airVx, airVy, airVz);
  const weathervane = state.onGround ? 1.8 : 2.25;
  if (desiredSpeed > 8) {
    ax += (fwdWorld.x * desiredSpeed - airVx) * weathervane * 0.35;
    az += (fwdWorld.z * desiredSpeed - airVz) * weathervane * 0.35;
  }

  state.velocity.x += ax * dt;
  state.velocity.y += ay * dt;
  state.velocity.z += az * dt;

  // Clamp top speed cleanly to aircraft envelope
  const maxSpeedMs = (config.maxKts || 220) / MS_TO_KTS;
  const nextSpeed = Math.hypot(state.velocity.x, state.velocity.y, state.velocity.z);
  if (nextSpeed > maxSpeedMs) {
    const k = maxSpeedMs / nextSpeed;
    state.velocity.x *= k;
    state.velocity.y *= k;
    state.velocity.z *= k;
  }

  const cur = getEulerFromQuat(state.quaternion);
  let pRate = 0;
  let rRate = 0;
  let yRate = 0;
  let bankTurnRateRad = 0;
  let dampRoll = 0;
  let dampPitch = 0;

  if (state.onGround) {
    // Ground roll: speed-gated pitch rotation, assisted liftoff & nosewheel steering
    const spdKts = airSpeed * MS_TO_KTS;
    const rotAuth = clamp((spdKts - config.stallKts * 0.60) / Math.max(12, config.stallKts * 0.35), 0.05, 1.0);
    pRate = -pitchIn * config.pitchRate * DEG2RAD * rotAuth;
    if (state.flightAssist && state.throttle > 0.75 && spdKts > config.stallKts * 1.10 && pitchIn <= 0.05 && cur.pitchDeg < 10.5) {
      pRate += 0.18;
    }
    rRate = 0;
    const steerSpeedScale = clamp(airSpeed / 12, 0, 1);
    yRate = -(yawIn + rollIn * 0.75) * (36 * DEG2RAD) * steerSpeedScale;
    bankTurnRateRad = 0;
  } else {
    // Airborne control authority scales smoothly with airspeed
    const auth = clamp(airSpeed / ((config.stallKts / MS_TO_KTS) * 0.9), 0.25, 1.0);
    bankTurnRateRad = -Math.sin(cur.rollDeg * DEG2RAD) * (GRAVITY / Math.max(22, airSpeed)) * 0.92;
    pRate = (-pitchIn * config.pitchRate * DEG2RAD * auth) + (stalling ? -0.32 : 0);
    if (state.flightAssist && pRate > 0) {
      if (aglGround < 55 && cur.pitchDeg > 13.5) {
        pRate *= Math.max(0, (17.5 - cur.pitchDeg) / 4.0);
      }
      const alphaRatio = alphaRad / critAlpha;
      if (alphaRatio > 0.80) {
        pRate *= Math.max(0, (0.96 - alphaRatio) / 0.16);
      }
    }
    rRate = -rollIn * config.rollRate * DEG2RAD * auth;
    yRate = -yawIn * config.yawRate * DEG2RAD * auth;

    // User-friendly auto-level damping when sticks are centered
    dampRoll =
      Math.abs(rollIn) < 0.04 && (state.flightAssist || config.id !== 'fighter')
        ? cur.rollDeg * DEG2RAD * (state.flightAssist ? 0.55 : 0.35)
        : 0;
    if (!stalling && !state.autopilot && state.flightAssist && Math.abs(pitchIn) < 0.04) {
      if (aglGround < 65 && state.throttle > 0.78 && airSpeed * MS_TO_KTS > config.stallKts * 0.95) {
        dampPitch = (10.0 - cur.pitchDeg) * DEG2RAD * 0.55;
      } else {
        dampPitch = -cur.pitchDeg * DEG2RAD * 0.14;
      }
    }
  }

  const dqPitch = quatFromAxisAngle(1, 0, 0, (pRate + dampPitch) * dt);
  const dqRoll = quatFromAxisAngle(0, 0, 1, (rRate + dampRoll) * dt);
  const dqYawLocal = quatFromAxisAngle(0, 1, 0, yRate * dt);
  const dqBankTurn = quatFromAxisAngle(0, 1, 0, bankTurnRateRad * dt);

  // World-axis coordinated bank turn + local pitch/roll/yaw
  const t0 = { x: 0, y: 0, z: 0, w: 1 };
  const t1 = { x: 0, y: 0, z: 0, w: 1 };
  const t2 = { x: 0, y: 0, z: 0, w: 1 };
  quatMultiply(dqBankTurn, state.quaternion, t0);
  quatMultiply(t0, dqYawLocal, t1);
  quatMultiply(t1, dqPitch, t2);
  quatMultiply(t2, dqRoll, state.quaternion);
  quatNormalize(state.quaternion);

  state.angularVelocity.p = pRate;
  state.angularVelocity.q = rRate;
  state.angularVelocity.r = yRate;
}
