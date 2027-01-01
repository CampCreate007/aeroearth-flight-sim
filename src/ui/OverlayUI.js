import { AIRCRAFT_LIST } from '../aircraft/aircraftConfigs.js';
import { PRESET_LOCATIONS, searchLocations } from '../geo/locations.js';
import { TIME_PRESETS } from '../world/Atmosphere.js';
import AI_BRIEFINGS from '../data/aiBriefings.json';

export class OverlayUI {
  constructor(parent, callbacks) {
    this.callbacks = callbacks;
    this.selectedAircraft = 'fighter';
    this.selectedLocation = PRESET_LOCATIONS[0];
    this.startMode = 'airborne';
    this.searchAbort = null;
    this.toastTimer = null;

    // Load saved user preferences
    this.sensitivity = Number(localStorage.getItem('aeroearth_sens') || 1.0);
    if (!Number.isFinite(this.sensitivity)) this.sensitivity = 1.0;
    this.controlsCardVisible = localStorage.getItem('aeroearth_keys_vis') !== '0';

    this.root = document.createElement('div');
    this.root.className = 'ui-layer';
    parent.appendChild(this.root);

    this._buildTopBar();
    this._buildControlsCard();
    this._buildReplayBar();
    this._buildHangarModal();
    this._buildFlyToModal();
    this._buildEnvDrawer();
    this._buildControlsModal();
    this._buildCrashModal();
    this._buildToast();
  }

  _buildTopBar() {
    this.topBar = document.createElement('header');
    this.topBar.className = 'top-bar';
    this.topBar.innerHTML = `
      <div class="bar-group bar-left">
        <button type="button" class="chip chip-brand" data-cmd="hangar" title="Open Hangar">
          <span class="brand-mark">▲</span><span class="hide-xs"> AeroEarth</span>
        </button>
        <button type="button" class="chip" data-cmd="flyto" title="Fly Anywhere"><span class="hide-xs">Fly To</span><span class="show-xs">Fly</span></button>
      </div>
      <div class="bar-group bar-center">
        <button type="button" class="chip" data-cmd="cam" title="Cycle Camera (C)"><span class="hide-xs">Cam: </span><span data-cam-val>Chase</span></button>
        <button type="button" class="chip" data-cmd="layer" title="Switch Map Layer"><span class="hide-xs">Map: </span><span data-layer-val>Sat</span></button>
        <button type="button" class="chip" data-cmd="env" title="Weather, Autopilot & Settings">Env</button>
        <button type="button" class="chip ${this.controlsCardVisible ? 'chip-active' : ''}" data-cmd="keys" title="Toggle Controls Overlay (K)">Keys</button>
      </div>
      <div class="bar-group bar-right">
        <button type="button" class="chip" data-cmd="mute" aria-label="Toggle audio">Snd</button>
        <button type="button" class="chip" data-cmd="help" aria-label="Full controls guide">?</button>
      </div>
    `;
    this.root.appendChild(this.topBar);

    this.camValEl = this.topBar.querySelector('[data-cam-val]');
    this.layerValEl = this.topBar.querySelector('[data-layer-val]');
    this.muteBtn = this.topBar.querySelector('[data-cmd="mute"]');
    this.keysBtn = this.topBar.querySelector('[data-cmd="keys"]');

    this.topBar.querySelector('[data-cmd="hangar"]').addEventListener('click', (e) => { e.currentTarget?.blur(); this.showHangar(); });
    this.topBar.querySelector('[data-cmd="flyto"]').addEventListener('click', (e) => { e.currentTarget?.blur(); this.showFlyTo(); });
    this.topBar.querySelector('[data-cmd="cam"]').addEventListener('click', (e) => { e.currentTarget?.blur(); this.callbacks.onCycleCamera?.(); });
    this.topBar.querySelector('[data-cmd="layer"]').addEventListener('click', (e) => { e.currentTarget?.blur(); this.callbacks.onCycleLayer?.(); });
    this.topBar.querySelector('[data-cmd="env"]').addEventListener('click', (e) => { e.currentTarget?.blur(); this.toggleEnvDrawer(); });
    this.topBar.querySelector('[data-cmd="keys"]').addEventListener('click', (e) => { e.currentTarget?.blur(); this.toggleControlsCard(); });
    this.topBar.querySelector('[data-cmd="mute"]').addEventListener('click', (e) => {
      e.currentTarget?.blur();
      const muted = this.callbacks.onToggleMute?.();
      this.muteBtn.textContent = muted ? 'Off' : 'Snd';
    });
    this.topBar.querySelector('[data-cmd="help"]').addEventListener('click', (e) => { e.currentTarget?.blur(); this.showControls(); });
  }

  _buildControlsCard() {
    this.controlsCard = document.createElement('aside');
    this.controlsCard.className = `controls-card hidden`;
    this.controlsCard.setAttribute('aria-label', 'Flight controls quick reference');
    this.root.appendChild(this.controlsCard);
    this.updateControlsCard(null, false);
  }

  updateControlsCard(config, isMobile = false) {
    if (!this.controlsCard) return;
    const actionLabel = config?.hasSpray
      ? 'Spray On/Off'
      : config?.type === 'multicopter'
        ? 'Hover / Acro'
        : config?.hasAfterburner
          ? 'Afterburner'
          : 'Flaps';
    const gearLine = config?.retractableGear ? `<li><kbd>G</kbd> Landing Gear</li>` : '';

    if (isMobile) {
      this.controlsCard.innerHTML = `
        <div class="cc-head">
          <strong>Controls</strong>
          <button type="button" class="cc-close" data-cc-hide aria-label="Hide controls">✕</button>
        </div>
        <ul class="cc-list">
          <li><strong>Right Stick:</strong> Pitch &amp; Roll</li>
          <li><strong>Left:</strong> ${config?.type === 'multicopter' ? 'Throttle / Yaw' : 'Throttle + Rudder'}</li>
          <li><strong>Pills:</strong> ${actionLabel} · AP · Gear · Gyro</li>
          <li><strong>Map:</strong> Tap minimap to jump anywhere</li>
        </ul>
      `;
    } else {
      this.controlsCard.innerHTML = `
        <div class="cc-head">
          <strong>Controls</strong>
          <button type="button" class="cc-close" data-cc-hide aria-label="Hide controls">Hide (K)</button>
        </div>
        <ul class="cc-list">
          <li><kbd>W/S</kbd> <kbd>↑/↓</kbd> Pitch · <kbd>A/D</kbd> <kbd>←/→</kbd> Roll</li>
          <li><kbd>Q/E</kbd> Yaw · <kbd>Shift/Ctrl</kbd> Throttle</li>
          <li><kbd>Space</kbd>${actionLabel === 'Flaps' ? '/<kbd>F</kbd> Flaps' : ` ${actionLabel} · <kbd>F</kbd> Flaps`}</li>
          ${gearLine}
          <li><kbd>T</kbd> Autopilot · <kbd>B</kbd> Brake · <kbd>R</kbd> Replay</li>
          <li><kbd>C</kbd> Camera · <kbd>M</kbd> Map · <kbd>K</kbd> Keys</li>
        </ul>
      `;
    }

    this.controlsCard.querySelector('[data-cc-hide]')?.addEventListener('click', () => {
      this.setControlsCardVisible(false);
    });
  }

  setControlsCardVisible(visible) {
    this.controlsCardVisible = Boolean(visible);
    localStorage.setItem('aeroearth_keys_vis', this.controlsCardVisible ? '1' : '0');
    this.keysBtn?.classList.toggle('chip-active', this.controlsCardVisible);
    const showNow = this.controlsCardVisible && this.hangar.classList.contains('hidden');
    this.controlsCard.classList.toggle('hidden', !showNow);
  }

  toggleControlsCard() {
    this.setControlsCardVisible(!this.controlsCardVisible);
    return this.controlsCardVisible;
  }

  _buildReplayBar() {
    this.replayBar = document.createElement('div');
    this.replayBar.className = 'replay-bar hidden';
    this.replayBar.innerHTML = `
      <span class="replay-badge">REPLAY</span>
      <button type="button" class="btn-ghost btn-sm" data-r="play">Pause</button>
      <input type="range" class="replay-scrubber" min="0" max="1000" value="0" aria-label="Replay timeline" />
      <span class="replay-time" data-r="time">0.0s</span>
      <button type="button" class="btn-ghost btn-sm" data-r="speed">1x</button>
      <button type="button" class="btn-ghost btn-sm" data-r="angle">Flyby</button>
      <button type="button" class="btn-primary btn-sm" data-r="exit">Exit</button>
    `;
    this.root.appendChild(this.replayBar);

    this.rPlayBtn = this.replayBar.querySelector('[data-r="play"]');
    this.rScrubber = this.replayBar.querySelector('.replay-scrubber');
    this.rTimeEl = this.replayBar.querySelector('[data-r="time"]');
    this.rSpeedBtn = this.replayBar.querySelector('[data-r="speed"]');
    this.rAngleBtn = this.replayBar.querySelector('[data-r="angle"]');

    const speeds = [0.5, 1, 2];
    let sIdx = 1;

    this.rPlayBtn.addEventListener('click', () => {
      const playing = this.callbacks.onReplayTogglePlay?.();
      this.rPlayBtn.textContent = playing ? 'Pause' : 'Play';
    });
    this.rScrubber.addEventListener('input', () => {
      this.callbacks.onReplaySeek?.(Number(this.rScrubber.value) / 1000);
    });
    this.rSpeedBtn.addEventListener('click', () => {
      sIdx = (sIdx + 1) % speeds.length;
      this.rSpeedBtn.textContent = `${speeds[sIdx]}x`;
      this.callbacks.onReplaySpeed?.(speeds[sIdx]);
    });
    this.rAngleBtn.addEventListener('click', () => {
      const lbl = this.callbacks.onReplayCycleAngle?.();
      if (lbl) this.rAngleBtn.textContent = lbl;
    });
    this.replayBar.querySelector('[data-r="exit"]').addEventListener('click', () => {
      this.hideReplayBar();
      this.callbacks.onReplayExit?.();
    });
  }

  showReplayBar(angleName = 'Flyby') {
    this.rPlayBtn.textContent = 'Pause';
    this.rAngleBtn.textContent = angleName;
    this.replayBar.classList.remove('hidden');
  }

  hideReplayBar() {
    this.replayBar.classList.add('hidden');
  }

  updateReplayBar(progress, durationSec, playing) {
    if (this.replayBar.classList.contains('hidden')) return;
    this.rScrubber.value = String(Math.round(progress * 1000));
    this.rTimeEl.textContent = `${(progress * durationSec).toFixed(1)}s`;
    this.rPlayBtn.textContent = playing ? 'Pause' : 'Play';
  }

  _buildHangarModal() {
    this.hangar = document.createElement('div');
    this.hangar.className = 'modal-backdrop';
    this.hangar.innerHTML = `
      <div class="hangar-sheet">
        <div class="hangar-head">
          <div>
            <h1>AeroEarth Flight Simulator</h1>
            <p class="muted">Real-world 3D terrain, OSM skylines, airports &amp; live cockpits</p>
          </div>
          <div class="hangar-cta-group">
            <div class="start-toggle" role="group" aria-label="Spawn mode">
              <button type="button" class="seg-btn active" data-spawn="airborne">Airborne</button>
              <button type="button" class="seg-btn" data-spawn="runway">Runway</button>
            </div>
            <button type="button" class="btn-primary launch-btn" data-launch>LAUNCH FLIGHT</button>
          </div>
        </div>

        <div class="hangar-grid">
          <section class="hangar-section">
            <h3>Select Aircraft</h3>
            <div class="card-list aircraft-list"></div>
          </section>

          <section class="hangar-section">
            <h3>Select Destination or Airport</h3>
            <form class="search-row" data-hangar-search>
              <input type="text" placeholder="Search city, mountain, or lat, lon..." aria-label="Search any place on Earth" />
              <button type="submit" class="btn-ghost">Go</button>
            </form>
            <div class="card-list location-list"></div>
            <div class="ai-brief-bar" data-ai-brief></div>
          </section>
        </div>

        <div class="hangar-foot">
          <span class="muted">Desktop: W/S Pitch · A/D Roll · Shift/Ctrl Throttle · T Autopilot · G Gear · R Replay · K Keys</span>
          <span class="muted">iPhone: Virtual Sticks + Gyro Tilt + AP/Gear Pills</span>
        </div>
      </div>
    `;
    this.root.appendChild(this.hangar);

    this.aircraftListEl = this.hangar.querySelector('.aircraft-list');
    this.locationListEl = this.hangar.querySelector('.location-list');
    this.aiBriefEl = this.hangar.querySelector('[data-ai-brief]');

    this.hangar.querySelectorAll('[data-spawn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.startMode = btn.dataset.spawn;
        this._syncSpawnButtons();
      });
    });

    this.renderAircraftCards();
    this.renderLocationCards(PRESET_LOCATIONS);
    this._updateBriefBar();

    this.hangar.querySelector('[data-launch]').addEventListener('click', () => {
      this.hideHangar();
      this.callbacks.onLaunch?.(this.selectedAircraft, this.selectedLocation, this.startMode === 'runway');
    });

    const form = this.hangar.querySelector('[data-hangar-search]');
    const input = form.querySelector('input');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._runSearch(input.value, this.locationListEl, false);
    });
  }

  _syncSpawnButtons() {
    this.hangar.querySelectorAll('[data-spawn]').forEach((b) => {
      b.classList.toggle('active', b.dataset.spawn === this.startMode);
    });
  }

  _buildFlyToModal() {
    this.flyTo = document.createElement('div');
    this.flyTo.className = 'modal-backdrop hidden';
    this.flyTo.innerHTML = `
      <div class="modal-card flyto-card">
        <div class="modal-header">
          <div>
            <h2>Fly Anywhere on Earth</h2>
            <p class="muted">Jump straight to any real-world airport, city, or GPS coordinates</p>
          </div>
          <button type="button" class="btn-ghost" data-close>Close</button>
        </div>
        <form class="search-row" data-fly-search>
          <input type="text" placeholder="Try: Machu Picchu, Bora Bora, or 40.706, -74.013" />
          <button type="submit" class="btn-primary">Search</button>
        </form>
        <div class="card-list flyto-list"></div>
      </div>
    `;
    this.root.appendChild(this.flyTo);

    this.flyToListEl = this.flyTo.querySelector('.flyto-list');
    this.renderLocationCards(PRESET_LOCATIONS, this.flyToListEl, true);

    this.flyTo.querySelector('[data-close]').addEventListener('click', () => this.hideFlyTo());
    this.flyTo.addEventListener('click', (e) => {
      if (e.target === this.flyTo) this.hideFlyTo();
    });

    const form = this.flyTo.querySelector('[data-fly-search]');
    const input = form.querySelector('input');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      this._runSearch(input.value, this.flyToListEl, true);
    });
  }

  _buildEnvDrawer() {
    this.envDrawer = document.createElement('div');
    this.envDrawer.className = 'env-drawer hidden';
    const timeBtns = Object.entries(TIME_PRESETS)
      .map(([k, v]) => `<button type="button" class="seg-btn ${k === 'golden' ? 'active' : ''}" data-time="${k}">${v.label}</button>`)
      .join('');

    this.envDrawer.innerHTML = `
      <div class="drawer-head">
        <strong>Environment, Weather &amp; Flight Assist</strong>
        <button type="button" class="btn-ghost btn-sm" data-close>Done</button>
      </div>
      <div class="drawer-row">
        <span class="drawer-label">Time of Day</span>
        <div class="seg-group">${timeBtns}</div>
      </div>
      <div class="drawer-row">
        <span class="drawer-label">Weather</span>
        <div class="seg-group">
          <button type="button" class="seg-btn active" data-weather="clear">Clear</button>
          <button type="button" class="seg-btn" data-weather="rain">Rain</button>
          <button type="button" class="seg-btn" data-weather="snow">Snow</button>
          <button type="button" class="seg-btn" data-weather="storm">Storm</button>
        </div>
      </div>
      <div class="drawer-row">
        <span class="drawer-label">Clouds &amp; Wind</span>
        <div class="seg-group">
          <button type="button" class="seg-btn" data-clouds="clear">Clear</button>
          <button type="button" class="seg-btn active" data-clouds="scattered">Scattered</button>
          <button type="button" class="seg-btn" data-clouds="overcast">Overcast</button>
          <button type="button" class="seg-btn active" data-wind="0">Calm</button>
          <button type="button" class="seg-btn" data-wind="12">12 KT</button>
        </div>
      </div>
      <div class="drawer-row">
        <span class="drawer-label">Control Sensitivity: <span data-sens-val>${this.sensitivity.toFixed(1)}×</span></span>
        <input type="range" class="drawer-slider" min="0.4" max="1.8" step="0.1" value="${this.sensitivity}" data-sens />
      </div>
      <div class="drawer-toggles">
        <button type="button" class="btn-ghost btn-sm active" data-toggle="assist">Assist: On</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="ap">Autopilot (T)</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="gear">Gear (G)</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="replay">Replay (R)</button>
        <button type="button" class="btn-ghost btn-sm active" data-toggle="osm">3D Cities: On</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="rings">Sky Rings</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="touch">Touch</button>
        <button type="button" class="btn-ghost btn-sm active" data-toggle="music">Music: On</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="invert">Invert Pitch</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="refill">Refill</button>
        <button type="button" class="btn-ghost btn-sm" data-toggle="reset">Reset</button>
      </div>
    `;
    this.root.appendChild(this.envDrawer);

    this.envDrawer.querySelector('[data-close]').addEventListener('click', () => this.envDrawer.classList.add('hidden'));

    this.envDrawer.querySelectorAll('[data-time]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.envDrawer.querySelectorAll('[data-time]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.callbacks.onTimePreset?.(btn.dataset.time);
      });
    });

    this.envDrawer.querySelectorAll('[data-weather]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.envDrawer.querySelectorAll('[data-weather]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.callbacks.onWeather?.(btn.dataset.weather);
      });
    });

    this.envDrawer.querySelectorAll('[data-clouds]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.envDrawer.querySelectorAll('[data-clouds]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.callbacks.onCloudDensity?.(btn.dataset.clouds);
      });
    });

    this.envDrawer.querySelectorAll('[data-wind]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.envDrawer.querySelectorAll('[data-wind]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.callbacks.onWindSpeed?.(Number(btn.dataset.wind));
      });
    });

    const sensInput = this.envDrawer.querySelector('[data-sens]');
    const sensVal = this.envDrawer.querySelector('[data-sens-val]');
    sensInput.addEventListener('input', () => {
      this.sensitivity = Number(sensInput.value);
      sensVal.textContent = `${this.sensitivity.toFixed(1)}×`;
      localStorage.setItem('aeroearth_sens', String(this.sensitivity));
      this.callbacks.onSensitivity?.(this.sensitivity);
    });

    const assistBtn = this.envDrawer.querySelector('[data-toggle="assist"]');
    assistBtn.addEventListener('click', () => {
      const on = this.callbacks.onToggleAssist?.();
      assistBtn.textContent = `Assist: ${on ? 'On' : 'Off'}`;
      assistBtn.classList.toggle('active', Boolean(on));
    });

    const apBtn = this.envDrawer.querySelector('[data-toggle="ap"]');
    apBtn.addEventListener('click', () => {
      const on = this.callbacks.onAutopilot?.();
      apBtn.classList.toggle('active', Boolean(on));
    });

    this.envDrawer.querySelector('[data-toggle="gear"]').addEventListener('click', () => {
      this.callbacks.onGear?.();
    });

    this.envDrawer.querySelector('[data-toggle="replay"]').addEventListener('click', () => {
      this.envDrawer.classList.add('hidden');
      this.callbacks.onReplay?.();
    });

    const osmBtn = this.envDrawer.querySelector('[data-toggle="osm"]');
    osmBtn.addEventListener('click', () => {
      const on = this.callbacks.onToggleOsm?.();
      osmBtn.textContent = `3D Cities: ${on ? 'On' : 'Off'}`;
      osmBtn.classList.toggle('active', Boolean(on));
    });

    const ringsBtn = this.envDrawer.querySelector('[data-toggle="rings"]');
    ringsBtn.addEventListener('click', () => {
      const active = this.callbacks.onToggleRings?.();
      ringsBtn.textContent = active ? 'Clear Rings' : 'Sky Rings';
    });

    const touchBtn = this.envDrawer.querySelector('[data-toggle="touch"]');
    touchBtn.addEventListener('click', () => {
      const on = this.callbacks.onToggleTouch?.();
      touchBtn.classList.toggle('active', Boolean(on));
    });

    const musicBtn = this.envDrawer.querySelector('[data-toggle="music"]');
    musicBtn?.addEventListener('click', () => {
      const on = this.callbacks.onToggleMusic?.();
      musicBtn.textContent = `Music: ${on ? 'On' : 'Off'}`;
      musicBtn.classList.toggle('active', Boolean(on));
    });

    const invertBtn = this.envDrawer.querySelector('[data-toggle="invert"]');
    invertBtn.addEventListener('click', () => {
      const inv = this.callbacks.onToggleInvert?.();
      invertBtn.textContent = `Invert: ${inv ? 'On' : 'Off'}`;
    });

    this.envDrawer.querySelector('[data-toggle="refill"]').addEventListener('click', () => {
      this.callbacks.onRefill?.();
      this.showToast('Hopper refilled to 100%');
    });

    this.envDrawer.querySelector('[data-toggle="reset"]').addEventListener('click', () => {
      this.envDrawer.classList.add('hidden');
      this.callbacks.onReset?.();
    });
  }

  _buildControlsModal() {
    this.helpModal = document.createElement('div');
    this.helpModal.className = 'modal-backdrop hidden';
    this.helpModal.innerHTML = `
      <div class="modal-card help-card">
        <div class="modal-header">
          <h2>Flight Controls</h2>
          <button type="button" class="btn-ghost" data-close>Close</button>
        </div>
        <div class="help-grid">
          <div>
            <h3>Desktop Keyboard &amp; Gamepad</h3>
            <ul class="help-list">
              <li><kbd>W</kbd>/<kbd>S</kbd> or <kbd>↑</kbd>/<kbd>↓</kbd> — Pitch</li>
              <li><kbd>A</kbd>/<kbd>D</kbd> or <kbd>←</kbd>/<kbd>→</kbd> — Roll / Bank</li>
              <li><kbd>Q</kbd>/<kbd>E</kbd> — Rudder Yaw</li>
              <li><kbd>Shift</kbd>/<kbd>=</kbd> &amp; <kbd>Ctrl</kbd>/<kbd>-</kbd> — Throttle</li>
              <li><kbd>Space</kbd> — Spray / Hover-Acro / Afterburner / Flaps</li>
              <li><kbd>G</kbd> — Landing Gear · <kbd>F</kbd> — Flaps · <kbd>B</kbd> — Airbrake / Brakes</li>
              <li><kbd>T</kbd> — Autopilot · <kbd>R</kbd> — Instant Replay · <kbd>K</kbd> — Controls Card</li>
              <li><kbd>C</kbd> — Camera (incl. 3D Cockpit) · <kbd>M</kbd> — World Map · <kbd>P</kbd> — Pause</li>
            </ul>
          </div>
          <div>
            <h3>iPhone &amp; Touch</h3>
            <ul class="help-list">
              <li><strong>Right Thumb:</strong> Virtual Pitch &amp; Roll stick</li>
              <li><strong>Left Thumb:</strong> Throttle + rudder rocker (fixed-wing) or Mode 2 stick (drone)</li>
              <li><strong>Action Pills:</strong> Spray/Acro/Boost, <strong>AP</strong>, <strong>Gear</strong>, <strong>Gyro</strong>, Brake &amp; Cam</li>
              <li><strong>Keys Button:</strong> Toggle compact floating controls card anytime</li>
            </ul>
          </div>
        </div>
      </div>
    `;
    this.root.appendChild(this.helpModal);
    this.helpModal.querySelector('[data-close]').addEventListener('click', () => this.helpModal.classList.add('hidden'));
    this.helpModal.addEventListener('click', (e) => {
      if (e.target === this.helpModal) this.helpModal.classList.add('hidden');
    });
  }

  _buildCrashModal() {
    this.crashModal = document.createElement('div');
    this.crashModal.className = 'modal-backdrop hidden';
    this.crashModal.innerHTML = `
      <div class="modal-card crash-card">
        <h2>Terrain / Gear Impact</h2>
        <p class="muted">Hard contact detected (or wheels up landing). Recover in midair or reset to spawn.</p>
        <div class="crash-actions">
          <button type="button" class="btn-primary" data-recover>Recover in Air</button>
          <button type="button" class="btn-ghost" data-reset>Reset to Spawn</button>
        </div>
      </div>
    `;
    this.root.appendChild(this.crashModal);
    this.crashModal.querySelector('[data-recover]').addEventListener('click', () => {
      this.hideCrash();
      this.callbacks.onRecover?.();
    });
    this.crashModal.querySelector('[data-reset]').addEventListener('click', () => {
      this.hideCrash();
      this.callbacks.onReset?.();
    });
  }

  _buildToast() {
    this.toast = document.createElement('div');
    this.toast.className = 'toast hidden';
    this.root.appendChild(this.toast);
  }

  getBriefingForLocation(id) {
    return AI_BRIEFINGS[id] || null;
  }

  _updateBriefBar() {
    if (!this.aiBriefEl) return;
    const info = this.getBriefingForLocation(this.selectedLocation?.id);
    if (!info) {
      this.aiBriefEl.classList.add('hidden');
      return;
    }
    this.aiBriefEl.classList.remove('hidden');
    this.aiBriefEl.innerHTML = `
      <div class="ai-brief-head">
        <strong>${info.callsign}</strong>
        <span class="pick-tag">${info.freq} MHz</span>
      </div>
      <div>${info.brief}</div>
      <div class="ai-brief-tip">Tip: ${info.tip}</div>
    `;
  }

  renderAircraftCards() {
    this.aircraftListEl.innerHTML = AIRCRAFT_LIST.map((a) => `
      <button type="button" class="pick-card pick-card-media ${a.id === this.selectedAircraft ? 'selected' : ''}" data-aircraft="${a.id}">
        <img class="pick-thumb" src="./ai-assets/cards/${a.id}.webp" loading="lazy" alt="" onerror="this.remove()" />
        <div class="pick-body">
          <div class="pick-top">
            <strong>${a.name}</strong>
            <span class="pick-tag" style="color:${a.accent}">${a.role}</span>
          </div>
          <span class="pick-meta">${a.specs}</span>
        </div>
      </button>
    `).join('');

    this.aircraftListEl.querySelectorAll('[data-aircraft]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedAircraft = btn.dataset.aircraft;
        this.renderAircraftCards();
        const cfg = AIRCRAFT_LIST.find((a) => a.id === this.selectedAircraft);
        if (cfg?.defaultLocation) {
          const def = PRESET_LOCATIONS.find((l) => l.id === cfg.defaultLocation);
          if (def) {
            this.selectedLocation = def;
            this.startMode = def.onRunway ? 'runway' : 'airborne';
            this._syncSpawnButtons();
            this.renderLocationCards(PRESET_LOCATIONS);
            this._updateBriefBar();
          }
        }
      });
    });
  }

  renderLocationCards(list, targetEl = this.locationListEl, instantTeleport = false) {
    targetEl.innerHTML = list.map((loc) => `
      <button type="button" class="pick-card ${loc.id === this.selectedLocation?.id ? 'selected' : ''}" data-loc-id="${loc.id}">
        <div class="pick-top">
          <strong>${loc.name}</strong>
          <span class="pick-tag">${loc.region}</span>
        </div>
        <span class="pick-meta">${loc.tagline || `${loc.lat.toFixed(3)}, ${loc.lon.toFixed(3)}`}</span>
      </button>
    `).join('');

    targetEl.querySelectorAll('[data-loc-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = list.find((l) => l.id === btn.dataset.locId);
        if (!picked) return;
        this.selectedLocation = picked;
        if (!instantTeleport) {
          this.startMode = picked.onRunway ? 'runway' : 'airborne';
          this._syncSpawnButtons();
          this.renderLocationCards(list, targetEl, false);
          this._updateBriefBar();
        } else {
          this.hideFlyTo();
          this.callbacks.onTeleport?.(picked);
        }
      });
    });
  }

  async _runSearch(query, targetEl, instantTeleport) {
    if (!query?.trim()) {
      this.renderLocationCards(PRESET_LOCATIONS, targetEl, instantTeleport);
      return;
    }
    this.searchAbort?.abort();
    this.searchAbort = new AbortController();
    targetEl.innerHTML = `<div class="muted search-msg">Searching Earth…</div>`;
    try {
      const results = await searchLocations(query, this.searchAbort.signal);
      if (results.length === 0) {
        targetEl.innerHTML = `<div class="muted search-msg">No matches found. Try a city name or lat, lon.</div>`;
        return;
      }
      this.renderLocationCards(results, targetEl, instantTeleport);
    } catch (err) {
      if (err?.name === 'AbortError') return;
      targetEl.innerHTML = `<div class="muted search-msg">Search offline — try GPS coordinates like 40.706, -74.013.</div>`;
    }
  }

  showHangar() {
    this.envDrawer.classList.add('hidden');
    this.flyTo.classList.add('hidden');
    this.controlsCard.classList.add('hidden');
    this.hangar.classList.remove('hidden');
    this.callbacks.onPauseChange?.(true);
  }

  hideHangar() {
    this.hangar.classList.add('hidden');
    if (this.controlsCardVisible) {
      this.controlsCard.classList.remove('hidden');
    }
    this.callbacks.onPauseChange?.(false);
  }

  showFlyTo() {
    this.envDrawer.classList.add('hidden');
    this.flyTo.classList.remove('hidden');
  }

  hideFlyTo() {
    this.flyTo.classList.add('hidden');
  }

  toggleEnvDrawer() {
    this.envDrawer.classList.toggle('hidden');
  }

  showControls() {
    this.helpModal.classList.remove('hidden');
  }

  showCrash() {
    this.crashModal.classList.remove('hidden');
  }

  hideCrash() {
    this.crashModal.classList.add('hidden');
  }

  setCameraLabel(label) {
    if (this.camValEl) this.camValEl.textContent = label;
  }

  setLayerLabel(label) {
    if (this.layerValEl) this.layerValEl.textContent = label;
  }

  showToast(text) {
    this.toast.textContent = text;
    this.toast.classList.remove('hidden');
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => {
      this.toast.classList.add('hidden');
    }, 2400);
  }

  dispose() {
    clearTimeout(this.toastTimer);
    this.root.remove();
  }
}
