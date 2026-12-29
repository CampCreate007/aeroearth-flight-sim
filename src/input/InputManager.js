export class InputManager {
  constructor(callbacks = {}) {
    this.callbacks = callbacks;
    this.keys = new Set();
    this.invertPitch = false;
    this.touchInput = {
      pitch: 0,
      roll: 0,
      yaw: 0,
      throttleTarget: null,
      airbrake: false,
      boost: false
    };
    this.gyroEnabled = false;
    this.gyroBaseBeta = null;
    this.gyroBaseGamma = null;
    this.gyroPitch = 0;
    this.gyroRoll = 0;

    window.addEventListener('keydown', this._onKeyDown, { passive: false });
    window.addEventListener('keyup', this._onKeyUp);
    window.addEventListener('blur', this._onBlur);
    window.addEventListener('deviceorientation', this._onGyro);
  }

  _isTyping(e) {
    const tag = e.target?.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  }

  _onKeyDown = (e) => {
    if (this._isTyping(e)) return;
    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      e.preventDefault();
    }
    this.keys.add(code);

    if (e.repeat) return;
    if (code === 'Space') this.callbacks.onPrimaryAction?.();
    if (code === 'KeyG') this.callbacks.onGear?.();
    if (code === 'KeyF') this.callbacks.onFlaps?.();
    if (code === 'KeyT') this.callbacks.onAutopilot?.();
    if (code === 'KeyR') this.callbacks.onReplay?.();
    if (code === 'KeyK') this.callbacks.onToggleControlsOverlay?.();
    if (code === 'KeyC') this.callbacks.onCycleCamera?.();
    if (code === 'KeyM') this.callbacks.onToggleMap?.();
    if (code === 'KeyH') this.callbacks.onToggleHud?.();
    if (code === 'KeyP') this.callbacks.onTogglePause?.();
    if (code === 'KeyL') this.callbacks.onReset?.();
  };

  _onKeyUp = (e) => {
    this.keys.delete(e.code);
  };

  _onBlur = () => {
    this.keys.clear();
  };

  _onGyro = (e) => {
    if (!this.gyroEnabled || e.beta == null || e.gamma == null) return;
    const isLandscape = window.innerWidth > window.innerHeight;
    const rawPitch = isLandscape ? e.gamma : e.beta;
    const rawRoll = isLandscape ? -e.beta : e.gamma;

    if (this.gyroBaseBeta == null || this.gyroBaseGamma == null) {
      this.gyroBaseBeta = rawPitch;
      this.gyroBaseGamma = rawRoll;
    }

    const dp = (rawPitch - this.gyroBaseBeta) / 26;
    const dr = (rawRoll - this.gyroBaseGamma) / 26;
    this.gyroPitch = Math.max(-1, Math.min(1, Math.abs(dp) < 0.06 ? 0 : dp));
    this.gyroRoll = Math.max(-1, Math.min(1, Math.abs(dr) < 0.06 ? 0 : dr));
  };

  async enableGyro() {
    if (
      typeof DeviceOrientationEvent !== 'undefined' &&
      typeof DeviceOrientationEvent.requestPermission === 'function'
    ) {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm !== 'granted') return false;
    }
    this.gyroEnabled = true;
    this.gyroBaseBeta = null;
    this.gyroBaseGamma = null;
    return true;
  }

  disableGyro() {
    this.gyroEnabled = false;
    this.gyroPitch = 0;
    this.gyroRoll = 0;
    this.gyroBaseBeta = null;
    this.gyroBaseGamma = null;
  }

  poll(aircraftType) {
    let pitch = 0;
    let roll = 0;
    let yaw = 0;
    let throttleDelta = 0;

    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) pitch -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) pitch += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) roll -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) roll += 1;
    if (this.keys.has('KeyQ')) yaw -= 1;
    if (this.keys.has('KeyE')) yaw += 1;
    if (this.keys.has('ShiftLeft') || this.keys.has('ShiftRight') || this.keys.has('Equal')) throttleDelta += 1;
    if (this.keys.has('ControlLeft') || this.keys.has('ControlRight') || this.keys.has('Minus')) throttleDelta -= 1;

    // Combine touch virtual sticks
    pitch += this.touchInput.pitch;
    roll += this.touchInput.roll;
    yaw += this.touchInput.yaw;

    // Combine optional iPhone gyro tilt
    if (this.gyroEnabled) {
      pitch += this.gyroPitch;
      roll += this.gyroRoll;
    }

    // HTML5 Gamepad polling
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      const dz = (v) => (Math.abs(v) < 0.1 ? 0 : v);
      roll += dz(pad.axes[0] || 0);
      pitch += dz(pad.axes[1] || 0);
      yaw += dz(pad.axes[2] || 0);
      if (pad.buttons[7]?.pressed) throttleDelta += 1;
      if (pad.buttons[6]?.pressed) throttleDelta -= 1;
    }

    if (this.invertPitch) pitch = -pitch;

    // Gentle auto-return throttle for keyboard-controlled drones? Keep direct for crisp control.
    const airbrake = this.keys.has('KeyB') || this.touchInput.airbrake;
    const boost = this.touchInput.boost || (aircraftType === 'fixed-wing' && this.keys.has('Space'));

    return {
      pitch: Math.max(-1, Math.min(1, pitch)),
      roll: Math.max(-1, Math.min(1, roll)),
      yaw: Math.max(-1, Math.min(1, yaw)),
      throttleDelta,
      throttleTarget: this.touchInput.throttleTarget,
      airbrake,
      boost
    };
  }

  clearTouchThrottle() {
    this.touchInput.throttleTarget = null;
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    window.removeEventListener('blur', this._onBlur);
    window.removeEventListener('deviceorientation', this._onGyro);
  }
}
