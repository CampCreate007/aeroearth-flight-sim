const REPLAY_ANGLES = ['Flyby', 'Chase', 'Wingman', 'Orbit'];

export class ReplayManager {
  constructor(maxFrames = 600, sampleIntervalSec = 0.05) {
    this.maxFrames = maxFrames;
    this.sampleIntervalSec = sampleIntervalSec;
    this.frames = [];
    this.accumSec = 0;

    this.active = false;
    this.playing = true;
    this.speed = 1;
    this.cursor = 0; // float index into this.frames
    this.angleIdx = 0;
  }

  clear() {
    this.frames = [];
    this.accumSec = 0;
    this.cursor = 0;
    this.active = false;
    this.playing = true;
  }

  record(state, lat, lon, dt) {
    if (this.active) return;
    this.accumSec += dt;
    if (this.accumSec < this.sampleIntervalSec) return;
    this.accumSec = 0;

    this.frames.push({
      lat,
      lon,
      alt: state.position.y,
      qx: state.quaternion.x,
      qy: state.quaternion.y,
      qz: state.quaternion.z,
      qw: state.quaternion.w,
      throttle: state.throttle,
      gearDeploy: state.gearDeploy ?? 0,
      afterburnerActive: Boolean(state.afterburnerActive),
      spraying: Boolean(state.spraying),
      airspeedKts: state.airspeedKts,
      headingDeg: state.headingDeg,
      pitchDeg: state.pitchDeg,
      rollDeg: state.rollDeg
    });

    if (this.frames.length > this.maxFrames) {
      this.frames.shift();
    }
  }

  enterReplay() {
    if (this.frames.length < 4) return false;
    this.active = true;
    this.playing = true;
    this.cursor = 0;
    return true;
  }

  exitReplay() {
    this.active = false;
    this.playing = true;
  }

  togglePlay() {
    this.playing = !this.playing;
    return this.playing;
  }

  setSpeed(speed) {
    this.speed = speed;
  }

  cycleAngle() {
    this.angleIdx = (this.angleIdx + 1) % REPLAY_ANGLES.length;
    return REPLAY_ANGLES[this.angleIdx];
  }

  getAngleName() {
    return REPLAY_ANGLES[this.angleIdx];
  }

  seek(norm01) {
    if (!this.frames.length) return;
    const clamped = Math.max(0, Math.min(1, norm01));
    this.cursor = clamped * (this.frames.length - 1);
  }

  getProgress() {
    if (this.frames.length <= 1) return 0;
    return this.cursor / (this.frames.length - 1);
  }

  getDurationSec() {
    return Math.max(0, (this.frames.length - 1) * this.sampleIntervalSec);
  }

  stepAndSample(dt) {
    if (!this.active || this.frames.length === 0) return null;
    if (this.playing && this.frames.length > 1) {
      this.cursor += (dt * this.speed) / this.sampleIntervalSec;
      if (this.cursor >= this.frames.length - 1) {
        this.cursor = this.frames.length - 1;
        this.playing = false;
      }
    }

    const i0 = Math.floor(this.cursor);
    const i1 = Math.min(this.frames.length - 1, i0 + 1);
    const t = this.cursor - i0;
    const a = this.frames[i0];
    const b = this.frames[i1];

    const lerp = (x, y) => x + (y - x) * t;
    // Normalized linear blend for quaternion (small dt between 20 Hz frames)
    let bx = b.qx, by = b.qy, bz = b.qz, bw = b.qw;
    const dot = a.qx * bx + a.qy * by + a.qz * bz + a.qw * bw;
    if (dot < 0) { bx = -bx; by = -by; bz = -bz; bw = -bw; }
    let qx = lerp(a.qx, bx), qy = lerp(a.qy, by), qz = lerp(a.qz, bz), qw = lerp(a.qw, bw);
    const qLen = Math.hypot(qx, qy, qz, qw) || 1;
    qx /= qLen; qy /= qLen; qz /= qLen; qw /= qLen;

    return {
      lat: lerp(a.lat, b.lat),
      lon: lerp(a.lon, b.lon),
      alt: lerp(a.alt, b.alt),
      quaternion: { x: qx, y: qy, z: qz, w: qw },
      throttle: lerp(a.throttle, b.throttle),
      gearDeploy: lerp(a.gearDeploy, b.gearDeploy),
      afterburnerActive: a.afterburnerActive,
      spraying: a.spraying,
      airspeedKts: lerp(a.airspeedKts, b.airspeedKts),
      headingDeg: lerp(a.headingDeg, b.headingDeg),
      pitchDeg: lerp(a.pitchDeg, b.pitchDeg),
      rollDeg: lerp(a.rollDeg, b.rollDeg)
    };
  }
}
