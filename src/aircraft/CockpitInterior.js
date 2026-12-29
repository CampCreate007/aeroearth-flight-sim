import * as THREE from 'three';

function makeMat(color, roughness = 0.72, metalness = 0.25, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

export class CockpitInterior {
  constructor(parentCamera) {
    this.camera = parentCamera;
    this.group = new THREE.Group();
    this.group.name = 'CockpitInterior';
    this.group.visible = false;
    this.camera.add(this.group);

    this.style = null;
    this.stickPivot = null;
    this.throttleLever = null;
    this.propBlur = null;
    this.lastDrawMs = 0;

    // Live 2D instrument panel canvas texture (512x256)
    this.panelCanvas = document.createElement('canvas');
    this.panelCanvas.width = 512;
    this.panelCanvas.height = 256;
    this.panelCtx = this.panelCanvas.getContext('2d');
    this.panelTex = new THREE.CanvasTexture(this.panelCanvas);
    this.panelTex.colorSpace = THREE.SRGBColorSpace;
    this.panelTex.anisotropy = 2;

    this.screenMat = new THREE.MeshBasicMaterial({ map: this.panelTex });
  }

  buildForStyle(style) {
    if (this.style === style) return;
    this.style = style;

    while (this.group.children.length > 0) {
      const ch = this.group.children.pop();
      ch.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material && obj.material !== this.screenMat) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    }
    this.stickPivot = null;
    this.throttleLever = null;
    this.propBlur = null;

    if (style === 'drone') {
      // Minimal carbon FPV camera frame vignette bars
      const frame = makeMat(0x161c22, 0.5, 0.5);
      const lBar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.58, 0.03), frame);
      lBar.position.set(-0.56, -0.02, -0.45);
      this.group.add(lBar);
      const rBar = lBar.clone();
      rBar.position.x = 0.56;
      this.group.add(rBar);
      const bot = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.04, 0.05), frame);
      bot.position.set(0, -0.28, -0.45);
      this.group.add(bot);
      return;
    }

    const dark = makeMat(style === 'airliner' ? 0x26313d : 0x1a1f26, 0.78, 0.22);
    const trim = makeMat(style === 'fighter' ? 0x2f3842 : 0x3b444e, 0.55, 0.35);
    const glareshield = makeMat(0x111519, 0.9, 0.1);

    // Lower dashboard console & glareshield eyebrow placed cleanly BEHIND the tilted instrument screen
    const dashW = style === 'airliner' ? 1.48 : style === 'prop' ? 1.32 : 1.12;
    const screenW = style === 'airliner' ? 0.72 : 0.62;
    const screenH = screenW * 0.46;
    const dash = new THREE.Mesh(new THREE.BoxGeometry(dashW, 0.36, 0.24), dark);
    dash.position.set(0, -0.30, -0.76);
    this.group.add(dash);

    const glare = new THREE.Mesh(new THREE.BoxGeometry(dashW + 0.08, 0.04, 0.28), glareshield);
    glare.position.set(0, -0.10, -0.75);
    this.group.add(glare);

    // Live instrument screen mounted cleanly in front of dash (front face z=-0.64 vs screen z=-0.56)
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(screenW, screenH), this.screenMat);
    screen.position.set(0, -0.22, -0.56);
    screen.rotation.x = -0.14;
    this.group.add(screen);

    // Left / right canopy A-pillars framing the view without blocking center
    for (const side of [-1, 1]) {
      const pillar = new THREE.Mesh(
        new THREE.BoxGeometry(style === 'fighter' ? 0.032 : 0.046, 0.82, 0.05),
        trim
      );
      pillar.position.set(side * (dashW * 0.49), 0.19, -0.62);
      pillar.rotation.z = side * (style === 'fighter' ? 0.26 : 0.15);
      pillar.rotation.x = 0.2;
      this.group.add(pillar);
    }

    // Overhead bow / brow
    const bow = new THREE.Mesh(new THREE.BoxGeometry(dashW * 0.88, 0.045, 0.06), trim);
    bow.position.set(0, 0.54, -0.56);
    this.group.add(bow);

    if (style === 'fighter') {
      // Translucent green HUD combiner glass above glareshield
      const combiner = new THREE.Mesh(
        new THREE.BoxGeometry(0.28, 0.17, 0.006),
        new THREE.MeshBasicMaterial({ color: 0x2ee59d, transparent: true, opacity: 0.1 })
      );
      combiner.position.set(0, 0.04, -0.58);
      combiner.rotation.x = -0.28;
      this.group.add(combiner);
      for (const side of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.17, 0.016), trim);
        rail.position.set(side * 0.145, 0.04, -0.58);
        rail.rotation.x = -0.28;
        this.group.add(rail);
      }
    }

    if (style === 'prop') {
      // Engine cowling nose visible over glareshield
      const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.16, 0.9), makeMat(0x6e6232, 0.5, 0.25));
      cowl.position.set(0, -0.18, -1.2);
      this.group.add(cowl);
      const disc = new THREE.Mesh(
        new THREE.CircleGeometry(0.44, 20),
        new THREE.MeshBasicMaterial({ color: 0xe6eff5, transparent: true, opacity: 0.14, side: THREE.DoubleSide })
      );
      disc.position.set(0, -0.12, -1.68);
      this.group.add(disc);
      this.propBlur = disc;
    }

    // Animated Control Stick / Yoke positioned cleanly in lower-center view with crisp rim contrast
    this.stickPivot = new THREE.Group();
    this.stickPivot.position.set(0, -0.44, -0.46);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.18, 8), makeMat(0x526170, 0.45, 0.5));
    shaft.position.y = 0.09;
    this.stickPivot.add(shaft);
    if (style === 'airliner' || style === 'prop') {
      const yoke = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.012, 8, 16, Math.PI * 1.35), makeMat(0x3a4652, 0.55, 0.3));
      yoke.position.set(0, 0.18, 0.01);
      yoke.rotation.z = Math.PI * 0.82;
      this.stickPivot.add(yoke);
    } else {
      const grip = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.064, 0.032), makeMat(0x465464, 0.45, 0.45));
      grip.position.set(0, 0.18, 0);
      this.stickPivot.add(grip);
      const capBtn = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.01, 0.02), makeMat(0xff5252, 0.4, 0.2));
      capBtn.position.set(0, 0.214, 0);
      this.stickPivot.add(capBtn);
    }
    this.group.add(this.stickPivot);

    // Animated Throttle Lever on left side
    const thrBase = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.045, 0.16), trim);
    thrBase.position.set(-0.34, -0.36, -0.48);
    this.group.add(thrBase);
    this.throttleLever = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.1, 0.028), makeMat(0x2ee59d, 0.4, 0.3));
    this.throttleLever.position.set(-0.34, -0.30, -0.48);
    this.group.add(this.throttleLever);
  }

  setVisible(visible) {
    this.group.visible = Boolean(visible);
  }

  update(state, config, input, nowMs = performance.now()) {
    if (!this.group.visible) return;
    this.buildForStyle(config.cockpitStyle || 'fighter');

    if (this.stickPivot) {
      this.stickPivot.rotation.x = -(input?.pitch || 0) * 0.26;
      this.stickPivot.rotation.z = -(input?.roll || 0) * 0.34;
    }
    if (this.throttleLever) {
      this.throttleLever.position.z = -0.37 - (state.throttle || 0) * 0.14;
    }
    if (this.propBlur) {
      this.propBlur.rotation.z += 0.45 + state.throttle * 0.8;
    }

    if (this.style === 'drone' || nowMs - this.lastDrawMs < 50) return;
    this.lastDrawMs = nowMs;
    this._drawPanel(state, config);
  }

  _drawPanel(state, config) {
    const ctx = this.panelCtx;
    const w = 512, h = 256;
    ctx.fillStyle = '#0d141c';
    ctx.fillRect(0, 0, w, h);

    // Subtle bezel border
    ctx.strokeStyle = '#2a3846';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, w - 8, h - 8);

    // 1. Airspeed Dial (x=86, y=104)
    this._drawDial(ctx, 86, 102, 58, 'KTS', Math.round(state.airspeedKts), state.airspeedKts / (config.maxKts || 250), '#2ee59d');

    // 2. Attitude Indicator (x=256, y=102)
    ctx.save();
    ctx.beginPath();
    ctx.arc(256, 102, 66, 0, Math.PI * 2);
    ctx.clip();
    ctx.translate(256, 102);
    ctx.rotate((-state.rollDeg * Math.PI) / 180);
    const pitchPx = Math.max(-42, Math.min(42, state.pitchDeg * 1.6));
    ctx.fillStyle = '#1f5e99';
    ctx.fillRect(-80, -80, 160, 80 + pitchPx);
    ctx.fillStyle = '#6b4a2b';
    ctx.fillRect(-80, pitchPx, 160, 100);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-64, pitchPx);
    ctx.lineTo(64, pitchPx);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#5a6e82';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(256, 102, 66, 0, Math.PI * 2);
    ctx.stroke();
    // Fixed yellow wings
    ctx.strokeStyle = '#f4c430';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(222, 102); ctx.lineTo(246, 102);
    ctx.moveTo(266, 102); ctx.lineTo(290, 102);
    ctx.stroke();

    // 3. Altimeter Dial (x=426, y=102)
    const altFt = Math.round(state.altitudeMSL * 3.28084);
    this._drawDial(ctx, 426, 102, 58, 'ALT FT', altFt, (altFt % 10000) / 10000, '#60b8ff');

    // Bottom annunciator & heading strip
    ctx.fillStyle = '#121d28';
    ctx.fillRect(16, 188, 480, 52);
    ctx.strokeStyle = '#2b3a4a';
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 188, 480, 52);

    ctx.font = 'bold 16px ui-monospace, SFMono-Regular, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#e8f1f5';
    ctx.fillText(`HDG ${Math.round(state.headingDeg).toString().padStart(3, '0')}°`, 30, 214);
    ctx.fillText(`THR ${Math.round(state.throttle * 100)}%`, 138, 214);

    // Status lamps
    const lamps = [
      { label: 'AP', on: state.autopilot, col: '#2ee59d' },
      { label: 'GEAR', on: state.gearDeploy > 0.8, warn: state.gearWarning, col: state.gearWarning ? '#ff7066' : '#2ee59d' },
      { label: 'RWY', on: state.onRunway, col: '#60b8ff' },
      { label: config.hasSpray ? 'SPRY' : 'BRK', on: config.hasSpray ? state.spraying : state.airbrake, col: '#f4c430' }
    ];
    let lx = 262;
    for (const lamp of lamps) {
      ctx.fillStyle = lamp.on ? lamp.col : lamp.warn ? '#ff7066' : '#1e2833';
      ctx.fillRect(lx, 200, 50, 28);
      ctx.fillStyle = lamp.on || lamp.warn ? '#0b1118' : '#6f8296';
      ctx.font = 'bold 12px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(lamp.label, lx + 25, 214);
      lx += 57;
    }

    this.panelTex.needsUpdate = true;
  }

  _drawDial(ctx, cx, cy, r, label, value, norm, accent) {
    ctx.fillStyle = '#111922';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4f6275';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Arc progress
    const start = Math.PI * 0.75;
    const span = Math.PI * 1.5;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, r - 9, start, start + span * Math.max(0, Math.min(1, norm)));
    ctx.stroke();

    // Needle
    const ang = start + span * Math.max(0, Math.min(1, norm));
    ctx.strokeStyle = '#f5f8fa';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(ang) * (r - 14), cy + Math.sin(ang) * (r - 14));
    ctx.stroke();

    ctx.fillStyle = '#9bb0c4';
    ctx.font = 'bold 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, cy + 20);
    ctx.fillStyle = '#e8f1f5';
    ctx.font = 'bold 16px ui-monospace, monospace';
    ctx.fillText(String(value), cx, cy + 38);
  }

  dispose() {
    this.panelTex.dispose();
    this.screenMat.dispose();
    this.camera.remove(this.group);
  }
}
