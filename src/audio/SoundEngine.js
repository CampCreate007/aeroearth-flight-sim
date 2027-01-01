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
    this.engineOsc3 = null;
    this.engineGain = null;
    this.propLfo = null;
    this.propLfoGain = null;
    this.canopyFilter = null;
    this.noiseFilter = null;
    this.noiseGain = null;
    this.jetLowFilter = null;
    this.jetLowGain = null;
    this.airFilter = null;
    this.airGain = null;
    this.sprayFilter = null;
    this.sprayGain = null;
    this.abOsc = null;
    this.abGain = null;
    this.musicEnabled = true;
    this.musicMode = 'adrenaline';
    this.musicStarted = false;
    this._atcSpeaking = false;
    this._lastPaused = false;
    this._gpwsCooldown = {};
    this.resetCallouts();
  }

  resetCallouts() {
    this._passed500 = false;
    this._passed100 = false;
    this._passed50 = false;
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

      // Canopy acoustic lowpass muffling exterior roar inside Cockpit view
      // (GPWS / ATC / Music bypass canopyFilter straight into master for crystal clarity)
      this.canopyFilter = this.ctx.createBiquadFilter();
      this.canopyFilter.type = 'lowpass';
      this.canopyFilter.frequency.value = 14000;
      this.canopyFilter.Q.value = 0.45;
      this.canopyFilter.connect(this.master);

      // Shared white noise buffer for jet wash / slipstream / spray hiss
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
      this.noiseGain.connect(this.canopyFilter);
      noiseSrc.start();

      // Deep low-end jet / turbine exhaust rumble bus
      const jetSrc = this.ctx.createBufferSource();
      jetSrc.buffer = noiseBuf;
      jetSrc.loop = true;
      this.jetLowFilter = this.ctx.createBiquadFilter();
      this.jetLowFilter.type = 'lowpass';
      this.jetLowFilter.frequency.value = 150;
      this.jetLowGain = this.ctx.createGain();
      this.jetLowGain.gain.value = 0;
      jetSrc.connect(this.jetLowFilter);
      this.jetLowFilter.connect(this.jetLowGain);
      this.jetLowGain.connect(this.canopyFilter);
      jetSrc.start();

      // Airspeed^2 aerodynamic slipstream wind rush
      const airSrc = this.ctx.createBufferSource();
      airSrc.buffer = noiseBuf;
      airSrc.loop = true;
      this.airFilter = this.ctx.createBiquadFilter();
      this.airFilter.type = 'bandpass';
      this.airFilter.frequency.value = 920;
      this.airFilter.Q.value = 0.7;
      this.airGain = this.ctx.createGain();
      this.airGain.gain.value = 0;
      airSrc.connect(this.airFilter);
      this.airFilter.connect(this.airGain);
      this.airGain.connect(this.canopyFilter);
      airSrc.start();

      // Crop duster spray mist hiss / rain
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
      this.sprayGain.connect(this.canopyFilter);
      spraySrc.start();

      // 3-stage engine / rotor oscillators (base + harmonic + N1 whine/brushless overtone)
      this.engineOsc1 = this.ctx.createOscillator();
      this.engineOsc2 = this.ctx.createOscillator();
      this.engineOsc3 = this.ctx.createOscillator();
      this.engineGain = this.ctx.createGain();
      this.engineGain.gain.value = 0;

      const osc3Gain = this.ctx.createGain();
      osc3Gain.gain.value = 0.35;

      const engFilter = this.ctx.createBiquadFilter();
      engFilter.type = 'lowpass';
      engFilter.frequency.value = 1100;

      this.engineOsc1.connect(engFilter);
      this.engineOsc2.connect(engFilter);
      this.engineOsc3.connect(osc3Gain);
      osc3Gain.connect(engFilter);
      engFilter.connect(this.engineGain);
      this.engineGain.connect(this.canopyFilter);
      this.engineOsc1.start();
      this.engineOsc2.start();
      this.engineOsc3.start();

      // Propeller blade-pass amplitude-modulation LFO (cropduster / bushplane)
      this.propLfo = this.ctx.createOscillator();
      this.propLfo.type = 'sine';
      this.propLfo.frequency.value = 26;
      this.propLfoGain = this.ctx.createGain();
      this.propLfoGain.gain.value = 0;
      this.propLfo.connect(this.propLfoGain);
      this.propLfoGain.connect(this.engineGain.gain);
      this.propLfo.start();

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
      this.abGain.connect(this.canopyFilter);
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
      this.engineOsc3.type = 'sine';
    } else if (id === 'cropduster' || id === 'bushplane') {
      this.engineOsc1.type = 'sawtooth';
      this.engineOsc2.type = 'triangle';
      this.engineOsc3.type = 'triangle';
    } else {
      this.engineOsc1.type = 'sine';
      this.engineOsc2.type = 'triangle';
      this.engineOsc3.type = 'sine';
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
      // Warm soaring detuned D-maj9 ambient pad chord every 2 seconds
      const chords = [
        [146.83, 220.0, 277.18, 329.63],
        [123.47, 185.0, 220.0, 293.66],
        [98.0, 146.83, 185.0, 246.94],
        [110.0, 164.81, 220.0, 277.18]
      ];
      const chord = chords[Math.floor(step / 4) % chords.length];
      for (const hz of chord) {
        for (const detune of [-4, 4]) {
          const osc = this.ctx.createOscillator();
          const flt = this.ctx.createBiquadFilter();
          const g = this.ctx.createGain();
          osc.type = detune < 0 ? 'sine' : 'triangle';
          osc.frequency.setValueAtTime(hz, t);
          osc.detune.setValueAtTime(detune, t);
          flt.type = 'lowpass';
          flt.frequency.value = detune < 0 ? 580 : 460;
          g.gain.setValueAtTime(0.001, t);
          g.gain.linearRampToValueAtTime(detune < 0 ? 0.085 : 0.045, t + 0.65);
          g.gain.exponentialRampToValueAtTime(0.001, t + 2.55);
          osc.connect(flt);
          flt.connect(g);
          g.connect(this.musicGain);
          osc.start(t);
          osc.stop(t + 2.65);
        }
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

  playGpws(key) {
    if (!key || this.muted || typeof window === 'undefined') return;
    const now = Date.now();
    this._gpwsCooldown = this._gpwsCooldown || {};
    if (now - (this._gpwsCooldown[key] || 0) < 3500) return;
    this._gpwsCooldown[key] = now;

    if (!AI_MANIFEST.hasGpwsMp3 || typeof Audio === 'undefined') {
      this.playChime(key === 'pullup' ? 880 : key === 'gear' ? 520 : 620, 0.16);
      return;
    }
    const url = `./ai-assets/audio/gpws-${key}.mp3`;
    this._gpwsEls = this._gpwsEls || {};
    if (!this._gpwsEls[key]) {
      const el = new Audio(url);
      el.preload = 'none';
      el.volume = 0.78;
      el.addEventListener('error', () => {
        el.dataset.failed = '1';
      });
      el.addEventListener('ended', () => {
        this._atcSpeaking = false;
        this._syncMusicVolume();
      });
      this._gpwsEls[key] = el;
    }
    const el = this._gpwsEls[key];
    if (el.dataset?.failed === '1') {
      this.playChime(key === 'pullup' ? 880 : key === 'gear' ? 520 : 620, 0.16);
      return;
    }
    try {
      el.currentTime = 0;
      this._atcSpeaking = true;
      this._syncMusicVolume();
      const p = el.play?.();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          this._atcSpeaking = false;
          this._syncMusicVolume();
          this.playChime(key === 'pullup' ? 880 : key === 'gear' ? 520 : 620, 0.16);
        });
      }
    } catch {
      this._atcSpeaking = false;
      this._syncMusicVolume();
      this.playChime(key === 'pullup' ? 880 : key === 'gear' ? 520 : 620, 0.16);
    }
  }

  playTouchdownScreech(fpm = 180) {
    if (!this.initialized || this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const intensity = Math.max(0.45, Math.min(1.25, Math.abs(fpm || 180) / 280));

    // Resonant rubber tire chirp (1.7kHz -> 1.0kHz)
    const osc = this.ctx.createOscillator();
    const flt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1720, t);
    osc.frequency.exponentialRampToValueAtTime(980, t + 0.24);
    flt.type = 'bandpass';
    flt.frequency.value = 1400;
    flt.Q.value = 3.2;
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.18 * intensity, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.master);
    osc.start(t);
    osc.stop(t + 0.30);

    // Low 65Hz landing gear strut thump
    const thump = this.ctx.createOscillator();
    const tg = this.ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(82, t);
    thump.frequency.exponentialRampToValueAtTime(38, t + 0.19);
    tg.gain.setValueAtTime(0.001, t);
    tg.gain.linearRampToValueAtTime(0.42 * intensity, t + 0.015);
    tg.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
    thump.connect(tg);
    tg.connect(this.master);
    thump.start(t);
    thump.stop(t + 0.24);
  }

  playFlapsServo() {
    if (!this.initialized || this.muted || !this.ctx) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const flt = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(210, t);
    osc.frequency.linearRampToValueAtTime(265, t + 0.18);
    osc.frequency.linearRampToValueAtTime(220, t + 0.40);
    flt.type = 'bandpass';
    flt.frequency.value = 520;
    flt.Q.value = 1.6;
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.09, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    osc.connect(flt);
    flt.connect(g);
    g.connect(this.canopyFilter || this.master);
    osc.start(t);
    osc.stop(t + 0.44);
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
    g.connect(this.canopyFilter || this.master);
    osc.start(t);
    osc.stop(t + 0.72);
  }

  playAutopilotTone(on = true) {
    this.playChime(on ? 580 : 420, 0.14);
    setTimeout(() => this.playChime(on ? 870 : 310, 0.14), 120);
  }

  update(state, config, paused = false, weatherMode = 'clear', opts = {}) {
    if (this._lastPaused !== paused) {
      this._lastPaused = paused;
      this._syncMusicVolume();
    }
    if (!this.initialized || !this.ctx) return;
    const t = this.ctx.currentTime;
    if (paused || state.crashed || this.muted) {
      this.engineGain?.gain.setTargetAtTime(0, t, 0.06);
      this.noiseGain?.gain.setTargetAtTime(0, t, 0.06);
      this.jetLowGain?.gain.setTargetAtTime(0, t, 0.06);
      this.airGain?.gain.setTargetAtTime(0, t, 0.06);
      this.sprayGain?.gain.setTargetAtTime(0, t, 0.06);
      this.abGain?.gain.setTargetAtTime(0, t, 0.06);
      this.propLfoGain?.gain.setTargetAtTime(0, t, 0.06);
      return;
    }

    const isCockpit = Boolean(opts?.isCockpit);
    this.canopyFilter?.frequency.setTargetAtTime(isCockpit ? 2400 : 14000, t, 0.08);

    const thr = Math.max(0, Math.min(1, state.throttle));
    const kts = Math.max(0, state.airspeedKts || 0);
    const inputLoad = opts?.inputState ? Math.min(1, Math.hypot(opts.inputState.pitch || 0, opts.inputState.roll || 0)) : 0;

    if (config.type === 'multicopter') {
      const f = 148 + thr * 255 + Math.min(140, kts * 1.6) + inputLoad * 42;
      this.engineOsc1?.frequency.setTargetAtTime(f, t, 0.04);
      this.engineOsc2?.frequency.setTargetAtTime(f * 1.49, t, 0.04);
      this.engineOsc3?.frequency.setTargetAtTime(f * 2.38, t, 0.04);
      this.engineGain?.gain.setTargetAtTime(0.08 + thr * 0.14 + inputLoad * 0.04, t, 0.05);
      this.propLfoGain?.gain.setTargetAtTime(0, t, 0.05);
      this.noiseFilter?.frequency.setTargetAtTime(560 + thr * 620, t, 0.06);
      this.noiseGain?.gain.setTargetAtTime(0.04 + thr * 0.08, t, 0.06);
      this.jetLowGain?.gain.setTargetAtTime(0, t, 0.06);
      this.abGain?.gain.setTargetAtTime(0, t, 0.05);
    } else if (config.id === 'cropduster' || config.id === 'bushplane') {
      const base = config.id === 'cropduster' ? 68 : 54;
      const f = base + thr * 94 + kts * 0.25;
      this.engineOsc1?.frequency.setTargetAtTime(f, t, 0.06);
      this.engineOsc2?.frequency.setTargetAtTime(f * 2.02, t, 0.06);
      this.engineOsc3?.frequency.setTargetAtTime(f * 3.01, t, 0.06);
      this.engineGain?.gain.setTargetAtTime(0.13 + thr * 0.15, t, 0.06);
      this.propLfo?.frequency.setTargetAtTime(16 + thr * 28, t, 0.08);
      this.propLfoGain?.gain.setTargetAtTime(0.032 + thr * 0.028, t, 0.08);
      this.noiseFilter?.frequency.setTargetAtTime(280 + thr * 320, t, 0.08);
      this.noiseGain?.gain.setTargetAtTime(0.08 + thr * 0.13, t, 0.08);
      this.jetLowGain?.gain.setTargetAtTime(0.04 + thr * 0.06, t, 0.08);
      this.abGain?.gain.setTargetAtTime(0, t, 0.05);
    } else {
      // Fighter / Airliner 3-stage turbine N1 whine + jet wash + deep exhaust rumble
      const whine = 310 + thr * 580;
      this.engineOsc1?.frequency.setTargetAtTime(whine, t, 0.08);
      this.engineOsc2?.frequency.setTargetAtTime(whine * 1.24, t, 0.08);
      this.engineOsc3?.frequency.setTargetAtTime(whine * 2.15, t, 0.08);
      this.engineGain?.gain.setTargetAtTime(0.06 + thr * 0.09, t, 0.06);
      this.propLfoGain?.gain.setTargetAtTime(0, t, 0.05);
      this.noiseFilter?.frequency.setTargetAtTime(240 + thr * 560 + kts * 0.4, t, 0.08);
      this.noiseGain?.gain.setTargetAtTime(0.15 + thr * 0.30, t, 0.08);
      this.jetLowFilter?.frequency.setTargetAtTime(110 + thr * 140, t, 0.08);
      this.jetLowGain?.gain.setTargetAtTime(0.10 + thr * 0.28 + (state.afterburnerActive ? 0.16 : 0), t, 0.08);
      this.abGain?.gain.setTargetAtTime(state.afterburnerActive ? 0.34 : 0, t, 0.08);
    }

    // Airspeed^2 aerodynamic slipstream wind
    const speedRatio = Math.min(1, kts / Math.max(120, config.maxSpeedKts || 240));
    const airLvl = speedRatio * speedRatio * (isCockpit ? 0.11 : 0.16);
    this.airFilter?.frequency.setTargetAtTime(520 + speedRatio * 1450, t, 0.08);
    this.airGain?.gain.setTargetAtTime(airLvl, t, 0.08);

    const spraying = Boolean(config.hasSpray && state.spraying && state.hopperPct > 0);
    const rainNoise = weatherMode === 'storm' ? 0.2 : weatherMode === 'rain' ? 0.12 : 0;
    this.sprayFilter?.frequency.setTargetAtTime(spraying ? 2600 : 1800, t, 0.08);
    this.sprayGain?.gain.setTargetAtTime(Math.max(spraying ? 0.18 : 0, rainNoise), t, 0.08);

    // Fixed-wing GPWS radio altimeter approach callouts (500 -> 100 -> 50 Retard)
    if (config.type === 'fixed-wing' && !state.onGround) {
      const agl = state.altitudeAGL || 0;
      const vFpm = state.verticalSpeedFpm || 0;
      if (agl > 220) {
        this.resetCallouts();
      } else if (vFpm < -120) {
        if (!this._passed500 && agl <= 152 && agl > 90) {
          this._passed500 = true;
          this.playGpws('500');
        } else if (!this._passed100 && agl <= 32 && agl > 16) {
          this._passed100 = true;
          this.playGpws('100');
        } else if (!this._passed50 && agl <= 16 && agl > 2) {
          this._passed50 = true;
          this.playGpws('flare');
        }
      }
    }

    // Active cockpit voice alerts (GPWS Pull Up / Stall / Too Low Gear)
    if (state.terrainWarning) {
      this.playGpws('pullup');
    } else if (state.stalling) {
      this.playGpws('stall');
    } else if (state.gearWarning) {
      this.playGpws('gear');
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
    if (this._gpwsEls) {
      for (const el of Object.values(this._gpwsEls)) {
        try { el.pause(); } catch {}
      }
      this._gpwsEls = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
