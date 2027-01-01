import AI_MANIFEST from '../data/aiManifest.json';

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
    this.musicEnabled = true;
    this.musicMode = 'adrenaline';
    this.musicStarted = false;
    this._atcSpeaking = false;
    this._lastPaused = false;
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
    this._syncMusicVolume();
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  setMusicForAircraft(aircraftId) {
    const nextMode = aircraftId === 'drone' || aircraftId === 'fighter' ? 'adrenaline' : 'scenic';
    if (this.musicMode === nextMode) return;
    this.musicMode = nextMode;
    this._synthStep = 0;
    if (this.musicStarted && this.musicEnabled && !this.muted) {
      this._playMusicTrack(nextMode);
    }
  }

  startMusic() {
    this.musicStarted = true;
    if (this.musicEnabled && !this.muted) {
      this._playMusicTrack(this.musicMode || 'adrenaline');
    }
  }

  toggleMusic() {
    this.musicEnabled = !this.musicEnabled;
    if (this.musicEnabled) {
      if (this.musicStarted && !this.muted) {
        this._playMusicTrack(this.musicMode || 'adrenaline');
      }
    } else {
      if (this._activeMusicEl) this._activeMusicEl.pause();
      this._stopSynthMusic();
    }
    return this.musicEnabled;
  }

  _playMusicTrack(mode) {
    if (typeof window === 'undefined') return;
    if (!AI_MANIFEST.hasMusicMp3 || typeof Audio === 'undefined') {
      this._startSynthMusic();
      return;
    }
    const url = mode === 'adrenaline' ? './ai-assets/audio/theme-adrenaline.mp3' : './ai-assets/audio/theme-scenic.mp3';
    this._musicEls = this._musicEls || {};
    if (!this._musicEls[mode]) {
      const el = new Audio(url);
      el.loop = true;
      el.preload = 'none';
      el.volume = 0;
      el.addEventListener('error', () => {
        el.dataset.failed = '1';
      });
      this._musicEls[mode] = el;
    }
    const nextEl = this._musicEls[mode];
    if (nextEl.dataset?.failed === '1') {
      this._startSynthMusic();
      return;
    }
    this._stopSynthMusic();
    if (this._activeMusicEl && this._activeMusicEl !== nextEl) {
      try {
        this._activeMusicEl.pause();
      } catch {}
    }
    this._activeMusicEl = nextEl;
    this._syncMusicVolume();
    nextEl.play?.().catch(() => {});
  }

  _startSynthMusic() {
    if (!this.initialized || !this.ctx || !this.musicEnabled || this.muted || this._lastPaused) return;
    if (!this.musicGain) {
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.09;
      this.musicGain.connect(this.master);
    }
    this._syncMusicVolume(false);
    if (this._synthTimer) return;
    this._synthStep = this._synthStep || 0;
    this._stepSynthMusic();
    this._synthTimer = setInterval(() => this._stepSynthMusic(), 500);
  }

  _stopSynthMusic() {
    if (this._synthTimer) {
      clearInterval(this._synthTimer);
      this._synthTimer = null;
    }
  }

  _stepSynthMusic() {
    if (!this.initialized || !this.ctx || !this.musicGain || !this.musicEnabled || this.muted || this._lastPaused) return;
    const t = this.ctx.currentTime;
    const step = this._synthStep || 0;
    this._synthStep = step + 1;

    if (this.musicMode === 'adrenaline') {
      // Sleek 120 BPM A-minor pulse + airy fifth arp
      const bassNotes = [55, 55, 65.41, 73.42];
      const arpNotes = [220, 329.63, 440, 392, 261.63, 329.63, 523.25, 392];
      const bassHz = bassNotes[Math.floor(step / 4) % bassNotes.length];
      const bOsc = this.ctx.createOscillator();
      const bFlt = this.ctx.createBiquadFilter();
      const bGain = this.ctx.createGain();
      bOsc.type = 'sawtooth';
      bOsc.frequency.setValueAtTime(bassHz, t);
      bFlt.type = 'lowpass';
      bFlt.frequency.setValueAtTime(280, t);
      bFlt.frequency.exponentialRampToValueAtTime(110, t + 0.42);
      bGain.gain.setValueAtTime(0.001, t);
      bGain.gain.linearRampToValueAtTime(0.32, t + 0.03);
      bGain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      bOsc.connect(bFlt);
      bFlt.connect(bGain);
      bGain.connect(this.musicGain);
      bOsc.start(t);
      bOsc.stop(t + 0.48);

      const arpHz = arpNotes[step % arpNotes.length];
      const aOsc = this.ctx.createOscillator();
      const aGain = this.ctx.createGain();
      aOsc.type = 'triangle';
      aOsc.frequency.setValueAtTime(arpHz, t);
      aGain.gain.setValueAtTime(0.001, t);
      aGain.gain.linearRampToValueAtTime(0.11, t + 0.02);
      aGain.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
      aOsc.connect(aGain);
      aGain.connect(this.musicGain);
      aOsc.start(t);
      aOsc.stop(t + 0.42);
    } else if (step % 4 === 0) {
      // Warm soaring D-maj9 ambient pad chord every 2 seconds
      const chords = [
        [146.83, 220.0, 277.18, 329.63],
        [123.47, 185.0, 220.0, 293.66],
        [98.0, 146.83, 185.0, 246.94],
        [110.0, 164.81, 220.0, 277.18]
      ];
      const chord = chords[Math.floor(step / 4) % chords.length];
      for (const hz of chord) {
        const osc = this.ctx.createOscillator();
        const flt = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(hz, t);
        flt.type = 'lowpass';
        flt.frequency.value = 620;
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.12, t + 0.6);
        g.gain.exponentialRampToValueAtTime(0.001, t + 2.35);
        osc.connect(flt);
        flt.connect(g);
        g.connect(this.musicGain);
        osc.start(t);
        osc.stop(t + 2.45);
      }
    }
  }

  _syncMusicVolume(allowRestart = true) {
    const ducked = this._atcSpeaking;
    const pausedOrOff = this.muted || !this.musicEnabled || this._lastPaused;
    if (this.musicGain && this.ctx) {
      const sg = pausedOrOff ? 0 : ducked ? 0.035 : 0.095;
      this.musicGain.gain.setTargetAtTime(sg, this.ctx.currentTime, 0.08);
      if (pausedOrOff) this._stopSynthMusic();
      else if (allowRestart && !AI_MANIFEST.hasMusicMp3 && this.musicStarted && !this._synthTimer) {
        this._startSynthMusic();
      }
    }
    if (!this._activeMusicEl) return;
    const target = pausedOrOff ? 0 : ducked ? 0.08 : 0.22;
    try {
      this._activeMusicEl.volume = target;
      if (target === 0 && !this._activeMusicEl.paused && (this.muted || !this.musicEnabled)) {
        this._activeMusicEl.pause();
      } else if (target > 0 && this._activeMusicEl.paused && this.musicStarted) {
        this._activeMusicEl.play?.().catch(() => {});
      }
    } catch {}
  }

  playAtc(key) {
    if (!AI_MANIFEST.hasAtcMp3 || !key || this.muted || typeof window === 'undefined' || typeof Audio === 'undefined') return;
    const now = Date.now();
    this._lastAtcMs = this._lastAtcMs || 0;
    if (now - this._lastAtcMs < 4000) return;
    this._lastAtcMs = now;

    const url = `./ai-assets/audio/atc-${key}.mp3`;
    this._atcEls = this._atcEls || {};
    if (!this._atcEls[key]) {
      const el = new Audio(url);
      el.preload = 'none';
      el.volume = 0.58;
      el.addEventListener('error', () => {
        el.dataset.failed = '1';
      });
      el.addEventListener('ended', () => {
        this._atcSpeaking = false;
        this._syncMusicVolume();
      });
      this._atcEls[key] = el;
    }
    const el = this._atcEls[key];
    if (el.dataset?.failed === '1') return;
    try {
      el.currentTime = 0;
      this._atcSpeaking = true;
      this._syncMusicVolume();
      const p = el.play?.();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          this._atcSpeaking = false;
          this._syncMusicVolume();
        });
      }
    } catch {
      this._atcSpeaking = false;
      this._syncMusicVolume();
    }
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
    if (this._lastPaused !== paused) {
      this._lastPaused = paused;
      this._syncMusicVolume();
    }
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
    this._stopSynthMusic();
    if (this._musicEls) {
      for (const el of Object.values(this._musicEls)) {
        try { el.pause(); } catch {}
      }
      this._musicEls = null;
    }
    if (this._atcEls) {
      for (const el of Object.values(this._atcEls)) {
        try { el.pause(); } catch {}
      }
      this._atcEls = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
