export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.muted = false;
    this.initialized = false;
    this.aircraftId = 'fighter';
    this.lastBeepTime = 0;

    this.engineOsc1 = null;
    this.engineOsc2 = null;
    this.engineGain = null;
    this.noiseFilter = null;
    this.noiseGain = null;
    this.sprayFilter = null;
    this.sprayGain = null;
    this.abOsc = null;
    this.abGain = null;
  }

  unlock() {
    if (this.initialized) {
      if (this.ctx?.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      this.ctx = new AudioCtx();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.24;
      this.master.connect(this.ctx.destination);

      // Shared white noise buffer for jet wash / spray hiss
      const bufSize = this.ctx.sampleRate * 2;
      const noiseBuf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

      const noiseSrc = this.ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      noiseSrc.loop = true;

      this.noiseFilter = this.ctx.createBiquadFilter();
      this.noiseFilter.type = 'bandpass';
      this.noiseFilter.frequency.value = 380;
      this.noiseFilter.Q.value = 0.8;

      this.noiseGain = this.ctx.createGain();
      this.noiseGain.gain.value = 0;
      noiseSrc.connect(this.noiseFilter);
      this.noiseFilter.connect(this.noiseGain);
      this.noiseGain.connect(this.master);
      noiseSrc.start();

      // Crop duster spray mist hiss
      const spraySrc = this.ctx.createBufferSource();
      spraySrc.buffer = noiseBuf;
      spraySrc.loop = true;
      this.sprayFilter = this.ctx.createBiquadFilter();
      this.sprayFilter.type = 'bandpass';
      this.sprayFilter.frequency.value = 2600;
      this.sprayFilter.Q.value = 0.6;
      this.sprayGain = this.ctx.createGain();
      this.sprayGain.gain.value = 0;
      spraySrc.connect(this.sprayFilter);
      this.sprayFilter.connect(this.sprayGain);
      this.sprayGain.connect(this.master);
      spraySrc.start();

      // Primary engine / rotor oscillators
      this.engineOsc1 = this.ctx.createOscillator();
      this.engineOsc2 = this.ctx.createOscillator();
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;

      const engFilter = this.ctx.createBiquadFilter();
      engFilter.type = 'lowpass';
      engFilter.frequency.value = 650;

      this.engineOsc1.connect(engFilter);
      this.engineOsc2.connect(engFilter);
      engFilter.connect(this.engineGain);
      this.engineGain.connect(this.master);
      this.engineOsc1.start();
      this.engineOsc2.start();

      // Afterburner deep sub-rumble
      this.abOsc = this.ctx.createOscillator();
      this.abOsc.type = 'sawtooth';
      this.abOsc.frequency.value = 54;
      const abFilter = this.ctx.createBiquadFilter();
      abFilter.type = 'lowpass';
      abFilter.frequency.value = 140;
      this.abGain = this.ctx.createGain();
      this.abGain.gain.value = 0;
      this.abOsc.connect(abFilter);
      abFilter.connect(this.abGain);
      this.abGain.connect(this.master);
      this.abOsc.start();

      this.initialized = true;
      this.setAircraft(this.aircraftId);
    } catch {
      this.initialized = false;
    }
  }

  setAircraft(id) {
    this.aircraftId = id;
    if (!this.initialized) return;
    if (id === 'drone') {
      this.engineOsc1.type = 'triangle';
      this.engineOsc2.type = 'sawtooth';
    } else if (id === 'cropduster' || id === 'bushplane') {
      this.engineOsc1.type = 'sawtooth';
      this.engineOsc2.type = 'triangle';
    } else {
      this.engineOsc1.type = 'sine';
      this.engineOsc2.type = 'triangle';
    }
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(muted ? 0 : 0.24, this.ctx.currentTime, 0.04);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  playChime(freq = 720, duration = 0.22) {
    if (!this.initialized || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.45, t + duration);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.32, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + duration + 0.04);
  }

  playSonicBoom() {
    if (!this.initialized || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(34, t + 0.55);
    g.gain.setValueAtTime(0.85, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    osc.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.62);
  }

  playThunder() {
    if (!this.initialized || this.muted) return;
    const t = this.ctx.currentTime;
    const bufSize = Math.floor(this.ctx.sampleRate * 1.8);
    const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) d[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(190, t);
    flt.frequency.exponentialRampToValueAtTime(55, t + 1.6);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.75, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, t + 1.75);
    src.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    src.start(t);
    src.stop(t + 1.8);
  }

  playGearMotor(deploying = true) {
    if (!this.initialized || this.muted) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(deploying ? 180 : 240, t);
    osc.frequency.linearRampToValueAtTime(deploying ? 135 : 295, t + 0.6);
    const flt = this.ctx.createBiquadFilter();
    flt.type = 'lowpass';
    flt.frequency.value = 480;
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.68);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.72);
  }

  playAutopilotTone(on = true) {
    this.playChime(on ? 580 : 420, 0.14);
    setTimeout(() => this.playChime(on ? 870 : 310, 0.14), 120);
  }

  update(state, config, paused = false, weatherMode = 'clear') {
    if (!this.initialized || !this.ctx) return;
    const t = this.ctx.currentTime;
    if (paused || state.crashed || this.muted) {
      this.engineGain.gain.setTargetAtTime(0, t, 0.06);
      this.noiseGain.gain.setTargetAtTime(0, t, 0.06);
      this.sprayGain.gain.setTargetAtTime(0, t, 0.06);
      this.abGain.gain.setTargetAtTime(0, t, 0.06);
      return;
    }

    const thr = Math.max(0, Math.min(1, state.throttle));
    if (config.type === 'multicopter') {
      const f = 140 + thr * 240 + Math.min(120, state.airspeedKts * 1.4);
      this.engineOsc1.frequency.setTargetAtTime(f, t, 0.05);
      this.engineOsc2.frequency.setTargetAtTime(f * 1.49, t, 0.05);
      this.engineGain.gain.setTargetAtTime(0.09 + thr * 0.14, t, 0.05);
      this.noiseFilter.frequency.setTargetAtTime(520 + thr * 550, t, 0.06);
      this.noiseGain.gain.setTargetAtTime(0.05 + thr * 0.09, t, 0.06);
      this.abGain.gain.setTargetAtTime(0, t, 0.05);
    } else if (config.id === 'cropduster' || config.id === 'bushplane') {
      const base = config.id === 'cropduster' ? 68 : 54;
      const f = base + thr * 92 + state.airspeedKts * 0.25;
      this.engineOsc1.frequency.setTargetAtTime(f, t, 0.06);
      this.engineOsc2.frequency.setTargetAtTime(f * 2.02, t, 0.06);
      this.engineGain.gain.setTargetAtTime(0.14 + thr * 0.16, t, 0.06);
      this.noiseFilter.frequency.setTargetAtTime(280 + thr * 320, t, 0.08);
      this.noiseGain.gain.setTargetAtTime(0.09 + thr * 0.14, t, 0.08);
      this.abGain.gain.setTargetAtTime(0, t, 0.05);
    } else {
      // Fighter / Airliner turbine + jet wash
      const whine = 320 + thr * 560;
      this.engineOsc1.frequency.setTargetAtTime(whine, t, 0.08);
      this.engineOsc2.frequency.setTargetAtTime(whine * 1.24, t, 0.08);
      this.engineGain.gain.setTargetAtTime(0.06 + thr * 0.08, t, 0.06);
      this.noiseFilter.frequency.setTargetAtTime(240 + thr * 540 + state.airspeedKts * 0.4, t, 0.08);
      this.noiseGain.gain.setTargetAtTime(0.18 + thr * 0.34, t, 0.08);
      this.abGain.gain.setTargetAtTime(state.afterburnerActive ? 0.34 : 0, t, 0.08);
    }

    const spraying = Boolean(config.hasSpray && state.spraying && state.hopperPct > 0);
    const rainNoise = weatherMode === 'storm' ? 0.2 : weatherMode === 'rain' ? 0.12 : 0;
    this.sprayFilter.frequency.setTargetAtTime(spraying ? 2600 : 1800, t, 0.08);
    this.sprayGain.gain.setTargetAtTime(Math.max(spraying ? 0.18 : 0, rainNoise), t, 0.08);

    // Stall / GPWS / gear warning beep
    if ((state.stalling || state.terrainWarning || state.gearWarning) && t - this.lastBeepTime > 0.65) {
      this.lastBeepTime = t;
      this.playChime(state.terrainWarning ? 880 : state.gearWarning ? 520 : 620, 0.14);
    }
  }

  dispose() {
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
