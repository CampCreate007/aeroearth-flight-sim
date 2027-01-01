export class TouchControls {
  constructor(parent, inputManager, callbacks = {}) {
    this.inputManager = inputManager;
    this.callbacks = callbacks;
    this.visible = false;
    this.aircraftType = 'fixed-wing';
    this.primaryLabel = 'AFTERBURNER';
    this.primaryActive = false;

    this.root = document.createElement('div');
    this.root.className = 'touch-controls hidden';
    this.root.innerHTML = `
      <div class="touch-left-zone">
        <div class="throttle-rail" data-zone="throttle">
          <div class="rail-tick rail-max">MAX</div>
          <div class="rail-tick rail-mid">50</div>
          <div class="rail-tick rail-idle">IDLE</div>
          <div class="throttle-fill"></div>
          <div class="throttle-thumb"></div>
        </div>
        <div class="yaw-rocker" data-zone="yaw">
          <button type="button" class="yaw-btn" data-yaw="-1" aria-label="Yaw Left">◀</button>
          <span class="yaw-label">RUD</span>
          <button type="button" class="yaw-btn" data-yaw="1" aria-label="Yaw Right">▶</button>
        </div>
        <div class="mode2-stick hidden" data-zone="left-stick">
          <div class="stick-ring">
            <div class="stick-crosshair"></div>
            <div class="stick-knob" data-knob="left"></div>
          </div>
          <span class="stick-caption">THR / YAW</span>
        </div>
      </div>

      <div class="touch-action-cluster">
        <button type="button" class="touch-pill primary-action" data-act="primary">ACTION</button>
        <button type="button" class="touch-pill" data-act="ap">AP</button>
        <button type="button" class="touch-pill" data-act="gear">GEAR</button>
        <button type="button" class="touch-pill" data-act="gyro">GYRO</button>
        <button type="button" class="touch-pill" data-act="brake">BRK</button>
        <button type="button" class="touch-pill" data-act="cam">CAM</button>
      </div>

      <div class="touch-right-zone" data-zone="stick">
        <div class="stick-ring">
          <div class="stick-crosshair"></div>
          <div class="stick-knob" data-knob="right"></div>
        </div>
        <span class="stick-caption">PITCH / ROLL</span>
      </div>
    `;
    parent.appendChild(this.root);

    this.throttleRail = this.root.querySelector('[data-zone="throttle"]');
    this.throttleFill = this.root.querySelector('.throttle-fill');
    this.throttleThumb = this.root.querySelector('.throttle-thumb');
    this.yawRocker = this.root.querySelector('[data-zone="yaw"]');
    this.leftStick = this.root.querySelector('[data-zone="left-stick"]');
    this.leftKnob = this.root.querySelector('[data-knob="left"]');
    this.rightZone = this.root.querySelector('[data-zone="stick"]');
    this.rightKnob = this.root.querySelector('[data-knob="right"]');
    this.primaryBtn = this.root.querySelector('[data-act="primary"]');
    this.apBtn = this.root.querySelector('[data-act="ap"]');
    this.gearBtn = this.root.querySelector('[data-act="gear"]');
    this.gyroBtn = this.root.querySelector('[data-act="gyro"]');
    this.brakeBtn = this.root.querySelector('[data-act="brake"]');
    this.camBtn = this.root.querySelector('[data-act="cam"]');

    this.throttleVal = 0.62;
    this.rightPtr = null;
    this.rightCenter = { x: 0, y: 0 };
    this.leftPtr = null;
    this.leftCenter = { x: 0, y: 0 };
    this.throttlePtr = null;

    this._bindEvents();
  }

  _bindEvents() {
    // Fixed-wing throttle slider
    const updateThrottle = (clientY) => {
      const rect = this.throttleRail.getBoundingClientRect();
      const norm = 1 - Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
      this.setThrottleVisual(norm);
      this.inputManager.touchInput.throttleTarget = norm;
    };

    this.throttleRail.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.throttlePtr = e.pointerId;
      this.throttleRail.setPointerCapture(e.pointerId);
      updateThrottle(e.clientY);
    });
    this.throttleRail.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.throttlePtr) return;
      e.preventDefault();
      updateThrottle(e.clientY);
    });
    const endThrottle = (e) => {
      if (e.pointerId === this.throttlePtr) this.throttlePtr = null;
    };
    this.throttleRail.addEventListener('pointerup', endThrottle);
    this.throttleRail.addEventListener('pointercancel', endThrottle);

    // Rudder yaw rocker buttons
    this.yawRocker.querySelectorAll('.yaw-btn').forEach((btn) => {
      const dir = Number(btn.dataset.yaw);
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        btn.setPointerCapture(e.pointerId);
        this.inputManager.touchInput.yaw = dir;
        btn.classList.add('active');
      });
      const release = () => {
        this.inputManager.touchInput.yaw = 0;
        btn.classList.remove('active');
      };
      btn.addEventListener('pointerup', release);
      btn.addEventListener('pointercancel', release);
    });

    // Mode 2 Left Stick (Drone: vertical throttle, horizontal yaw)
    const maxR = 46;
    const applyCubic = (v) => v * v * v * 0.22 + v * 0.78;

    this.leftStick.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.leftPtr = e.pointerId;
      this.leftStick.setPointerCapture(e.pointerId);
      const rect = this.leftStick.querySelector('.stick-ring').getBoundingClientRect();
      this.leftCenter = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      this._moveLeftStick(e.clientX, e.clientY, maxR);
    });
    this.leftStick.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.leftPtr) return;
      e.preventDefault();
      this._moveLeftStick(e.clientX, e.clientY, maxR);
    });
    const endLeft = (e) => {
      if (e.pointerId !== this.leftPtr) return;
      this.leftPtr = null;
      this.leftKnob.style.transform = 'translate(0px, 0px)';
      this.inputManager.touchInput.yaw = 0;
      if (this.aircraftType === 'multicopter') {
        this.inputManager.touchInput.throttleTarget = 0.5;
      }
    };
    this.leftStick.addEventListener('pointerup', endLeft);
    this.leftStick.addEventListener('pointercancel', endLeft);

    // Right Virtual Stick (Pitch & Roll)
    this.rightZone.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.rightPtr = e.pointerId;
      this.rightZone.setPointerCapture(e.pointerId);
      const rect = this.rightZone.querySelector('.stick-ring').getBoundingClientRect();
      this.rightCenter = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      this._moveRightStick(e.clientX, e.clientY, maxR, applyCubic);
    });
    this.rightZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.rightPtr) return;
      e.preventDefault();
      this._moveRightStick(e.clientX, e.clientY, maxR, applyCubic);
    });
    const endRight = (e) => {
      if (e.pointerId !== this.rightPtr) return;
      this.rightPtr = null;
      this.rightKnob.style.transform = 'translate(0px, 0px)';
      this.inputManager.touchInput.pitch = 0;
      this.inputManager.touchInput.roll = 0;
    };
    this.rightZone.addEventListener('pointerup', endRight);
    this.rightZone.addEventListener('pointercancel', endRight);

    // Action buttons
    this.primaryBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.callbacks.onPrimaryAction?.();
      if (this.aircraftType === 'fixed-wing' && this.primaryLabel === 'AFTERBURNER') {
        this.inputManager.touchInput.boost = true;
        this.primaryBtn.classList.add('active');
      }
    });
    const releasePrimary = () => {
      if (this.primaryLabel === 'AFTERBURNER') {
        this.inputManager.touchInput.boost = false;
        this.primaryBtn.classList.remove('active');
      }
    };
    this.primaryBtn.addEventListener('pointerup', releasePrimary);
    this.primaryBtn.addEventListener('pointercancel', releasePrimary);

    this.gyroBtn.addEventListener('click', async () => {
      if (this.inputManager.gyroEnabled) {
        this.inputManager.disableGyro();
        this.gyroBtn.classList.remove('active');
      } else {
        const ok = await this.inputManager.enableGyro();
        this.gyroBtn.classList.toggle('active', ok);
        if (!ok) this.callbacks.onStatus?.('Gyro permission unavailable on this device.');
      }
    });

    this.brakeBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.brakeBtn.setPointerCapture(e.pointerId);
      this.inputManager.touchInput.airbrake = true;
      this.brakeBtn.classList.add('active');
    });
    const releaseBrake = () => {
      this.inputManager.touchInput.airbrake = false;
      this.brakeBtn.classList.remove('active');
    };
    this.brakeBtn.addEventListener('pointerup', releaseBrake);
    this.brakeBtn.addEventListener('pointercancel', releaseBrake);

    this.apBtn.addEventListener('click', () => this.callbacks.onAutopilot?.());
    this.gearBtn.addEventListener('click', () => this.callbacks.onGear?.());

    this.camBtn.addEventListener('click', () => this.callbacks.onCycleCamera?.());
  }

  _moveLeftStick(cx, cy, maxR) {
    let dx = cx - this.leftCenter.x;
    let dy = cy - this.leftCenter.y;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    this.leftKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    this.inputManager.touchInput.yaw = dx / maxR;
    this.inputManager.touchInput.throttleTarget = 0.5 - (dy / maxR) * 0.5;
  }

  _moveRightStick(cx, cy, maxR, curve) {
    let dx = cx - this.rightCenter.x;
    let dy = cy - this.rightCenter.y;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    this.rightKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    this.inputManager.touchInput.roll = curve(dx / maxR);
    this.inputManager.touchInput.pitch = curve(dy / maxR);
  }

  setThrottleVisual(val) {
    this.throttleVal = Math.max(0, Math.min(1, val));
    const pct = this.throttleVal * 100;
    this.throttleFill.style.height = `${pct}%`;
    this.throttleThumb.style.bottom = `calc(${pct}% - 12px)`;
  }

  syncState(state, config) {
    this.apBtn.classList.toggle('active', Boolean(state.autopilot));
    this.gearBtn.classList.toggle('hidden', !config.retractableGear);
    if (config.retractableGear) {
      this.gearBtn.classList.toggle('active', Boolean(state.gearDown));
      this.gearBtn.textContent = state.gearDown ? 'GDN' : 'GUP';
    }
  }

  configureForAircraft(config, state) {
    this.aircraftType = config.type;
    const isDrone = config.type === 'multicopter';
    this.throttleRail.classList.toggle('hidden', isDrone);
    this.yawRocker.classList.toggle('hidden', isDrone);
    this.leftStick.classList.toggle('hidden', !isDrone);
    const rightCaption = this.rightZone.querySelector('.stick-caption');
    const leftCaption = this.leftStick.querySelector('.stick-caption');
    if (leftCaption) leftCaption.textContent = isDrone ? 'ALT / YAW' : 'THR / YAW';
    if (rightCaption) {
      rightCaption.textContent = isDrone && state.droneHoverMode ? 'FWD / STRAFE' : 'PITCH / ROLL';
    }

    if (config.hasSpray) {
      this.primaryLabel = 'SPRAY';
      this.primaryBtn.textContent = state.spraying ? 'SPRAY ON' : 'SPRAY';
      this.primaryBtn.classList.toggle('active', Boolean(state.spraying));
    } else if (isDrone) {
      this.primaryLabel = 'MODE';
      this.primaryBtn.textContent = state.droneHoverMode ? 'ACRO' : 'HOVER';
      this.primaryBtn.classList.toggle('active', !state.droneHoverMode);
    } else if (config.hasAfterburner) {
      this.primaryLabel = 'AFTERBURNER';
      this.primaryBtn.textContent = 'BST';
      this.primaryBtn.classList.remove('active');
    } else {
      this.primaryLabel = 'FLAPS';
      this.primaryBtn.textContent = 'FLP';
      this.primaryBtn.classList.remove('active');
    }
    this.syncState(state, config);
    this.setThrottleVisual(state.throttle);
  }

  setVisible(visible) {
    this.visible = visible;
    this.root.classList.toggle('hidden', !visible);
  }

  dispose() {
    this.root.remove();
  }
}
