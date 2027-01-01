import * as THREE from 'three';

function makeMat(color, roughness = 0.72, metalness = 0.25, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function makeGlassMat(color, opacity = 0.14, tintRough = 0.05) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: tintRough,
    metalness: 0.1,
    transmission: 0,
    transparent: true,
    opacity,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    depthWrite: false
  });
}

function addTube(parent, pts, radius, mat, segs = 14) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])));
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, radius, 8, false), mat);
  parent.add(mesh);
  return mesh;
}

function makeOverheadPanelTexture() {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3b4652';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#232b34';
  ctx.lineWidth = 3;
  for (let x = 0; x <= 512; x += 64) {
    ctx.strokeRect(x + 2, 4, 60, 120);
  }
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 16; col++) {
      const x = 10 + col * 31;
      const y = 14 + row * 28;
      const lit = (row * 13 + col * 7) % 11 === 0;
      const amber = (row + col) % 17 === 0;
      ctx.fillStyle = amber ? '#f4b440' : lit ? '#46b8ff' : '#1b222a';
      ctx.fillRect(x, y, 18, 12);
      ctx.fillStyle = '#8b99a8';
      ctx.beginPath();
      ctx.arc(x + 9, y + 18, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class CockpitInterior {
  constructor(parentCamera) {
    this.camera = parentCamera;
    this.group = new THREE.Group();
    this.group.name = 'CockpitInterior';
    this.group.visible = false;
    if (this.camera?.add) this.camera.add(this.group);

    this.style = null;
    this.stickPivot = null;
    this.throttleLever = null;
    this.propBlur = null;
    this.lastDrawMs = 0;
    this.hasCanvas = typeof document !== 'undefined' && typeof document.createElement === 'function';

    if (this.hasCanvas) {
      this.panelCanvas = document.createElement('canvas');
      this.panelCanvas.width = 1024;
      this.panelCanvas.height = 512;
      this.panelCtx = this.panelCanvas.getContext('2d');
      this.panelTex = new THREE.CanvasTexture(this.panelCanvas);
      this.panelTex.colorSpace = THREE.SRGBColorSpace;
      this.panelTex.anisotropy = 4;

      this.lightbarCanvas = document.createElement('canvas');
      this.lightbarCanvas.width = 512;
      this.lightbarCanvas.height = 64;
      this.lightbarCtx = this.lightbarCanvas.getContext('2d');
      this.lightbarTex = new THREE.CanvasTexture(this.lightbarCanvas);
      this.lightbarTex.colorSpace = THREE.SRGBColorSpace;

      this.overheadTex = makeOverheadPanelTexture();

      this.screenMat = new THREE.MeshBasicMaterial({ map: this.panelTex, transparent: false });
      this.osdMat = new THREE.MeshBasicMaterial({ map: this.panelTex, transparent: true, depthWrite: false });
      this.lightbarMat = new THREE.MeshBasicMaterial({ map: this.lightbarTex });
    } else {
      this.screenMat = new THREE.MeshBasicMaterial();
      this.osdMat = new THREE.MeshBasicMaterial();
      this.lightbarMat = new THREE.MeshBasicMaterial();
    }
  }

  buildForStyle(rawStyle) {
    const style = rawStyle === 'prop' ? 'bushplane' : (rawStyle || 'fighter');
    if (this.style === style) return;
    this.style = style;

    while (this.group.children.length > 0) {
      const ch = this.group.children.pop();
      ch.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material && obj.material !== this.screenMat && obj.material !== this.osdMat && obj.material !== this.lightbarMat) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
    }
    this.stickPivot = null;
    this.throttleLever = null;
    this.propBlur = null;

    if (style === 'drone') {
      this._buildDroneFpv();
    } else if (style === 'fighter') {
      this._buildFighterCockpit();
    } else if (style === 'airliner') {
      this._buildAirlinerCockpit();
    } else if (style === 'cropduster') {
      this._buildCropDusterCockpit();
    } else {
      this._buildBushPlaneCockpit();
    }
  }

  _buildDroneFpv() {
    // Ultra-minimal DJI O3 / Goggles 3 corner carbon vignettes + subtle transparent bottom OSD strip
    const carbon = makeMat(0x131920, 0.55, 0.45);
    for (const side of [-1, 1]) {
      const guard = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.025, 0.04), carbon);
      guard.position.set(side * 0.54, 0.34, -0.45);
      guard.rotation.z = side * 0.25;
      this.group.add(guard);

      const propTip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.012, 0.04), makeMat(0x28323c, 0.45, 0.35));
      propTip.position.set(side * 0.48, -0.34, -0.52);
      propTip.rotation.z = -side * 0.14;
      this.group.add(propTip);
    }
    const osdPlane = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.18), this.osdMat);
    osdPlane.position.set(0, -0.29, -0.56);
    this.group.add(osdPlane);
  }

  _buildFighterCockpit() {
    // F-22A Raptor: Frameless curved bubble rails, stealth glareshield, wide holographic HUD, 4 MFDs, right sidestick, dual left throttles
    const stealthDark = makeMat(0x1c232c, 0.78, 0.28);
    const bezelMat = makeMat(0x2e3844, 0.48, 0.45);
    const coaming = makeMat(0x12171d, 0.92, 0.08);
    const titanium = makeMat(0x7c8794, 0.32, 0.78);

    // Wide unobstructed curved canopy sill rails (no chunky blocking A-pillars!)
    for (const side of [-1, 1]) {
      addTube(this.group, [
        [side * 0.54, -0.14, -0.58],
        [side * 0.62, 0.12, -0.50],
        [side * 0.56, 0.36, -0.46]
      ], 0.015, bezelMat, 12);
    }

    // Contoured stealth dashboard & anti-glare eyebrow
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.34, 0.22), stealthDark);
    dash.position.set(0, -0.29, -0.74);
    this.group.add(dash);

    const glare = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.036, 0.24), coaming);
    glare.position.set(0, -0.105, -0.71);
    this.group.add(glare);

    // Beveled MFD bezel backing plate + live 1024x512 4-MFD display screen
    const backPlate = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.31, 0.025), bezelMat);
    backPlate.position.set(0, -0.255, -0.595);
    backPlate.rotation.x = -0.14;
    this.group.add(backPlate);

    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.79, 0.28), this.screenMat);
    screen.position.set(0, -0.255, -0.578);
    screen.rotation.x = -0.14;
    this.group.add(screen);

    // Upfront ICP keypad block below HUD combiner
    const icp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.065, 0.06), bezelMat);
    icp.position.set(0, -0.075, -0.59);
    this.group.add(icp);

    // Wide-angle holographic HUD combiner glass + slim curved titanium rails
    const hudGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(0.28, 0.17),
      makeGlassMat(0x2ee59d, 0.10, 0.03)
    );
    hudGlass.position.set(0, 0.045, -0.57);
    hudGlass.rotation.x = -0.28;
    this.group.add(hudGlass);
    for (const side of [-1, 1]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.011, 0.175, 0.016), titanium);
      rail.position.set(side * 0.142, 0.045, -0.57);
      rail.rotation.x = -0.28;
      this.group.add(rail);
    }

    // Side consoles
    for (const side of [-1, 1]) {
      const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.42), stealthDark);
      consoleBox.position.set(side * 0.46, -0.37, -0.52);
      this.group.add(consoleBox);
    }

    // Right-hand ergonomic F-22 sidestick (keeps center PMFD completely unobstructed!)
    this.stickPivot = new THREE.Group();
    this.stickPivot.position.set(0.32, -0.39, -0.45);
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.045, 0.04, 10), bezelMat);
    this.stickPivot.add(base);
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.022, 0.14, 10), makeMat(0x3a4654, 0.5, 0.4));
    grip.position.y = 0.08;
    grip.rotation.x = 0.16;
    this.stickPivot.add(grip);
    const hat = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.016, 0.02), makeMat(0xff5252, 0.4, 0.2));
    hat.position.set(0, 0.15, 0.01);
    this.stickPivot.add(hat);
    this.group.add(this.stickPivot);

    // Dual split F119 throttles on left console
    this.throttleLever = new THREE.Group();
    this.throttleLever.position.set(-0.34, -0.31, -0.46);
    for (const ox of [-0.018, 0.018]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.085, 0.018), bezelMat);
      arm.position.set(ox, -0.02, 0);
      this.throttleLever.add(arm);
      const knob = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.026, 0.045), makeMat(0x2ee59d, 0.35, 0.3));
      knob.position.set(ox, 0.03, 0);
      this.throttleLever.add(knob);
    }
    this.group.add(this.throttleLever);
  }

  _buildAirlinerCockpit() {
    // Boeing 737-800/MAX: grey-blue flight deck, 6-pane frame, overhead switch panel, Honeywell MCP, PFD/ND/EICAS, M-yoke, center pedestal
    const boeingGrey = makeMat(0x465564, 0.72, 0.18);
    const glareMat = makeMat(0x1e242b, 0.90, 0.10);
    const trim = makeMat(0x2c3642, 0.55, 0.32);

    // Wraparound 6-pane windshield framing (slender center post + angled side mullions)
    const centerPost = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.58, 0.045), boeingGrey);
    centerPost.position.set(0, 0.22, -0.60);
    centerPost.rotation.x = 0.22;
    this.group.add(centerPost);
    for (const side of [-1, 1]) {
      const post1 = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.62, 0.05), boeingGrey);
      post1.position.set(side * 0.42, 0.21, -0.61);
      post1.rotation.z = side * 0.16;
      post1.rotation.x = 0.20;
      this.group.add(post1);

      const post2 = new THREE.Mesh(new THREE.BoxGeometry(0.038, 0.60, 0.05), boeingGrey);
      post2.position.set(side * 0.72, 0.18, -0.54);
      post2.rotation.z = side * 0.24;
      this.group.add(post2);
    }

    // Overhead angled switch panel along top brow
    const ovhMat = this.overheadTex
      ? new THREE.MeshBasicMaterial({ map: this.overheadTex })
      : makeMat(0x2f3b48, 0.7, 0.2);
    const ovh = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.13, 0.04), boeingGrey);
    ovh.position.set(0, 0.39, -0.54);
    ovh.rotation.x = 0.65;
    this.group.add(ovh);
    const ovhFace = new THREE.Mesh(new THREE.PlaneGeometry(0.80, 0.11), ovhMat);
    ovhFace.position.set(0, 0.382, -0.518);
    ovhFace.rotation.x = 0.65;
    this.group.add(ovhFace);

    // Padded charcoal glareshield & main Boeing grey instrument panel
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.38, 0.24), boeingGrey);
    dash.position.set(0, -0.30, -0.75);
    this.group.add(dash);
    const glare = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.048, 0.27), glareMat);
    glare.position.set(0, -0.095, -0.72);
    this.group.add(glare);

    // Live 1024x512 panel containing Honeywell MCP eyebrow strip + PFD + ND + Upper EICAS
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.31), this.screenMat);
    screen.position.set(0, -0.255, -0.568);
    screen.rotation.x = -0.10;
    this.group.add(screen);

    // Sculpted Boeing M-shaped control yoke (kept low so displays stay crystal clear!)
    this.stickPivot = new THREE.Group();
    this.stickPivot.position.set(-0.24, -0.46, -0.44);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.12, 10), trim);
    col.position.y = 0.05;
    this.stickPivot.add(col);
    addTube(this.stickPivot, [
      [-0.085, 0.16, 0.0],
      [-0.075, 0.095, 0.0],
      [0.0, 0.082, 0.0],
      [0.075, 0.095, 0.0],
      [0.085, 0.16, 0.0]
    ], 0.011, makeMat(0x28323c, 0.6, 0.25), 14);
    this.group.add(this.stickPivot);

    // Center pedestal & dual CFM56 thrust levers + speedbrake/flaps handles
    const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.36), boeingGrey);
    pedestal.position.set(0.29, -0.39, -0.50);
    this.group.add(pedestal);
    this.throttleLever = new THREE.Group();
    this.throttleLever.position.set(0.29, -0.32, -0.46);
    for (const ox of [-0.032, 0.012]) {
      const stalk = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.08, 0.014), makeMat(0x9ca6b0, 0.3, 0.8));
      stalk.position.set(ox, -0.02, 0);
      this.throttleLever.add(stalk);
      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.038, 10), glareMat);
      grip.rotation.z = Math.PI / 2;
      grip.position.set(ox, 0.025, 0);
      this.throttleLever.add(grip);
    }
    const flapHandle = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.055, 0.018), makeMat(0xdce3ea, 0.4, 0.3));
    flapHandle.position.set(0.068, -0.01, 0.02);
    this.throttleLever.add(flapHandle);
    this.group.add(this.throttleLever);
  }

  _buildCropDusterCockpit() {
    // Air Tractor AT-802: Tubular steel safety roll-cage, long yellow PT6 nose, Ag-Nav GPS lightbar, industrial panel
    const cageMat = makeMat(0x28323d, 0.48, 0.62);
    const panelDark = makeMat(0x1b222a, 0.78, 0.25);
    const yellowCowling = makeMat(0xdca924, 0.44, 0.18);
    const antiGlare = makeMat(0x161b21, 0.92, 0.06);

    // Signature tubular steel roll-cage framing greenhouse windshield
    for (const side of [-1, 1]) {
      addTube(this.group, [
        [side * 0.50, -0.14, -0.58],
        [side * 0.46, 0.22, -0.55],
        [side * 0.38, 0.41, -0.49]
      ], 0.018, cageMat, 8);
    }
    addTube(this.group, [
      [-0.38, 0.41, -0.49],
      [0.0, 0.43, -0.50],
      [0.38, 0.41, -0.49]
    ], 0.018, cageMat, 8);
    // Diagonal windshield wiper arm resting across lower glass
    addTube(this.group, [[0.22, -0.09, -0.57], [0.06, 0.12, -0.57]], 0.005, cageMat, 4);

    // Long yellow PT6A turboprop nose cowling & black anti-glare hood visible ahead
    const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.17, 1.05), yellowCowling);
    cowl.position.set(0, -0.16, -1.18);
    this.group.add(cowl);
    const hoodTop = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.025, 1.02), antiGlare);
    hoodTop.position.set(0, -0.072, -1.18);
    this.group.add(hoodTop);
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.46, 24),
      new THREE.MeshBasicMaterial({ color: 0xe8eff5, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
    );
    disc.position.set(0, -0.10, -1.72);
    this.group.add(disc);
    this.propBlur = disc;

    // Iconic Ag-Nav / Satloc GPS Lightbar perched above glareshield
    const lbHousing = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.048, 0.042), cageMat);
    lbHousing.position.set(0, -0.042, -0.595);
    this.group.add(lbHousing);
    const lbFace = new THREE.Mesh(new THREE.PlaneGeometry(0.31, 0.036), this.lightbarMat);
    lbFace.position.set(0, -0.042, -0.572);
    this.group.add(lbFace);

    // Industrial PT6 instrument dash
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.34, 0.22), panelDark);
    dash.position.set(0, -0.29, -0.74);
    this.group.add(dash);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 0.28), this.screenMat);
    screen.position.set(0, -0.25, -0.57);
    screen.rotation.x = -0.12;
    this.group.add(screen);

    // Slightly offset agricultural stick with red spray trigger cap
    this.stickPivot = new THREE.Group();
    this.stickPivot.position.set(0.24, -0.42, -0.45);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.017, 0.16, 8), cageMat);
    shaft.position.y = 0.08;
    this.stickPivot.add(shaft);
    const trigger = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.022, 0.024), makeMat(0xe53935, 0.35, 0.2));
    trigger.position.set(0, 0.17, 0);
    this.stickPivot.add(trigger);
    this.group.add(this.stickPivot);

    // Left turboprop throttle quadrant
    this.throttleLever = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.085, 0.028), makeMat(0xf4c430, 0.35, 0.3));
    this.throttleLever.position.set(-0.34, -0.32, -0.47);
    this.group.add(this.throttleLever);
  }

  _buildBushPlaneCockpit() {
    // Cessna 182 Skylane G1000: warm charcoal/taupe cabin, high-wing brow, wet compass, dual G1000 screens, ram's-horn yoke, Vernier knobs
    const cabinCharcoal = makeMat(0x282e36, 0.80, 0.12);
    const taupeTrim = makeMat(0x7c756c, 0.72, 0.10);
    const cowlingWhite = makeMat(0xeef2f5, 0.38, 0.14);
    const crimson = makeMat(0xcf3e36, 0.38, 0.18);

    // Curved slim A-pillars + high-wing overhead brow
    for (const side of [-1, 1]) {
      addTube(this.group, [
        [side * 0.56, -0.15, -0.58],
        [side * 0.52, 0.20, -0.56],
        [side * 0.44, 0.39, -0.50]
      ], 0.020, taupeTrim, 10);
    }
    const brow = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.055, 0.10), taupeTrim);
    brow.position.set(0, 0.40, -0.50);
    this.group.add(brow);

    // Magnetic wet compass on slim center post
    const cPost = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.14, 6), cabinCharcoal);
    cPost.position.set(0, 0.31, -0.55);
    this.group.add(cPost);
    const compass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.042, 0.045), cabinCharcoal);
    compass.position.set(0, 0.25, -0.55);
    this.group.add(compass);

    // Sculpted white/crimson nose cowling + 2-blade prop blur disc
    const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.16, 0.85), cowlingWhite);
    cowl.position.set(0, -0.19, -1.16);
    this.group.add(cowl);
    const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.165, 0.86), crimson);
    stripe.position.set(0, -0.19, -1.16);
    this.group.add(stripe);
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 24),
      new THREE.MeshBasicMaterial({ color: 0xeaf0f5, transparent: true, opacity: 0.14, side: THREE.DoubleSide })
    );
    disc.position.set(0, -0.14, -1.62);
    this.group.add(disc);
    this.propBlur = disc;

    // Dashboard & Dual Garmin G1000 Glass Panel
    const dash = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.35, 0.23), cabinCharcoal);
    dash.position.set(0, -0.30, -0.75);
    this.group.add(dash);
    const glare = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.036, 0.26), makeMat(0x161a1f, 0.92, 0.08));
    glare.position.set(0, -0.105, -0.72);
    this.group.add(glare);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.29), this.screenMat);
    screen.position.set(0, -0.25, -0.568);
    screen.rotation.x = -0.10;
    this.group.add(screen);

    // Sculpted Cessna ram's-horn yoke (low enough to keep G1000 fully clear)
    this.stickPivot = new THREE.Group();
    this.stickPivot.position.set(-0.22, -0.45, -0.44);
    addTube(this.stickPivot, [
      [-0.085, 0.155, 0.0],
      [-0.070, 0.095, 0.0],
      [0.0, 0.080, 0.0],
      [0.070, 0.095, 0.0],
      [0.085, 0.155, 0.0]
    ], 0.011, cabinCharcoal, 14);
    this.group.add(this.stickPivot);

    // Authentic color-coded Vernier push-pull engine knobs (Black Throttle, Blue Prop, Red Mixture)
    this.throttleLever = new THREE.Group();
    this.throttleLever.position.set(0.24, -0.33, -0.48);
    const thrKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.025, 10), makeMat(0x1a1e24, 0.5, 0.2));
    thrKnob.rotation.x = Math.PI / 2;
    this.throttleLever.add(thrKnob);
    const propKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.025, 8), makeMat(0x1e78c8, 0.45, 0.2));
    propKnob.rotation.x = Math.PI / 2;
    propKnob.position.set(0.048, 0, -0.02);
    this.throttleLever.add(propKnob);
    const mixKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.025, 8), makeMat(0xd43a32, 0.45, 0.2));
    mixKnob.rotation.x = Math.PI / 2;
    mixKnob.position.set(0.092, 0, -0.02);
    this.throttleLever.add(mixKnob);
    this.group.add(this.throttleLever);
  }

  setVisible(visible) {
    this.group.visible = Boolean(visible);
  }

  update(state, config, input, nowMs = performance.now()) {
    if (!this.group.visible) return;
    this.buildForStyle(config.cockpitStyle || 'fighter');

    if (this.stickPivot) {
      this.stickPivot.rotation.x = -(input?.pitch || 0) * 0.22;
      this.stickPivot.rotation.z = -(input?.roll || 0) * 0.28;
    }
    if (this.throttleLever) {
      this.throttleLever.position.z = -0.39 - (state.throttle || 0) * 0.12;
    }
    if (this.propBlur) {
      this.propBlur.rotation.z += 0.45 + (state.throttle || 0) * 0.8;
    }

    if (!this.hasCanvas || nowMs - this.lastDrawMs < 50) return;
    this.lastDrawMs = nowMs;

    if (this.style === 'drone') this._drawDroneOsd(state);
    else if (this.style === 'fighter') this._drawFighterMfds(state, config);
    else if (this.style === 'airliner') this._drawAirlinerDeck(state, config);
    else if (this.style === 'cropduster') {
      this._drawCropDusterPanel(state, config);
      this._drawLightbar(state);
    } else {
      this._drawBushPlaneG1000(state, config);
    }
  }

  _drawHorizon(ctx, cx, cy, r, pitchDeg, rollDeg, sky = '#1b5a99', gnd = '#6e4a2b') {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    ctx.translate(cx, cy);
    ctx.rotate((-rollDeg * Math.PI) / 180);
    const py = Math.max(-r * 0.72, Math.min(r * 0.72, pitchDeg * 2.2));
    ctx.fillStyle = sky;
    ctx.fillRect(-r * 1.4, -r * 1.4, r * 2.8, r * 1.4 + py);
    ctx.fillStyle = gnd;
    ctx.fillRect(-r * 1.4, py, r * 2.8, r * 1.6);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-r, py); ctx.lineTo(r, py);
    ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#5c7286';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#f4c430';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.5, cy); ctx.lineTo(cx - r * 0.14, cy);
    ctx.moveTo(cx + r * 0.14, cy); ctx.lineTo(cx + r * 0.5, cy);
    ctx.stroke();
  }

  _drawDial(ctx, cx, cy, r, label, value, norm, accent) {
    ctx.fillStyle = '#101822';
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4e6378'; ctx.lineWidth = 4; ctx.stroke();
    const start = Math.PI * 0.75;
    const span = Math.PI * 1.5;
    ctx.strokeStyle = accent; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(cx, cy, r - 12, start, start + span * Math.max(0, Math.min(1, norm))); ctx.stroke();
    const ang = start + span * Math.max(0, Math.min(1, norm));
    ctx.strokeStyle = '#f5f8fa'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(ang) * (r - 18), cy + Math.sin(ang) * (r - 18)); ctx.stroke();
    ctx.fillStyle = '#9bb0c4'; ctx.font = 'bold 16px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, cy + r * 0.34);
    ctx.fillStyle = '#eef4f8'; ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText(String(value), cx, cy + r * 0.64);
  }

  _drawDroneOsd(state) {
    const ctx = this.panelCtx;
    ctx.clearRect(0, 0, 1024, 512);
    ctx.fillStyle = 'rgba(10, 16, 22, 0.50)';
    ctx.fillRect(36, 344, 952, 112);
    ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#2ee59d';
    ctx.textAlign = 'left';
    ctx.fillText(state.droneHoverMode ? 'SPORT HOVER' : 'FPV ACRO', 62, 400);
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(state.airspeedKts)} KTS  ·  ${Math.round(state.altitudeAGL * 3.28084)} FT`, 530, 400);
    ctx.fillStyle = '#ffd166';
    ctx.textAlign = 'right';
    ctx.fillText(`6S 23.${Math.max(0, 4 - Math.round((state.throttle || 0) * 1.5))}V`, 962, 400);
    this.panelTex.needsUpdate = true;
  }

  _drawFighterMfds(state, config) {
    const ctx = this.panelCtx;
    ctx.fillStyle = '#090f16';
    ctx.fillRect(0, 0, 1024, 512);

    const drawBox = (x, y, w, h, title) => {
      ctx.fillStyle = '#0e1722';
      ctx.fillRect(x, y, w, h);
      ctx.strokeStyle = '#33485e';
      ctx.lineWidth = 4;
      ctx.strokeRect(x, y, w, h);
      ctx.fillStyle = '#6ce5b8';
      ctx.font = 'bold 18px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(title, x + 14, y + 12);
    };

    // Left SMFD: Dual F119 Engine + Afterburner + G-load
    drawBox(24, 24, 286, 464, 'ENG · F119-PW-100');
    const thrPct = Math.round((state.throttle || 0) * 100);
    for (let i = 0; i < 2; i++) {
      const bx = 66 + i * 116;
      ctx.fillStyle = '#1b2836';
      ctx.fillRect(bx, 108, 62, 230);
      const fh = Math.round(224 * Math.min(1, state.throttle * (state.afterburnerActive ? 1.1 : 1)));
      ctx.fillStyle = state.afterburnerActive ? '#ff9138' : '#2ee59d';
      ctx.fillRect(bx + 3, 335 - fh, 56, fh);
      ctx.fillStyle = '#e8f1f5';
      ctx.font = 'bold 20px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`E${i + 1} ${thrPct}%`, bx + 31, 366);
    }
    ctx.fillStyle = state.afterburnerActive ? '#ff9138' : '#8cb8d6';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText(state.afterburnerActive ? 'MAX AB ACTIVE' : `G-LOAD ${state.gLoad.toFixed(1)}`, 167, 434);

    // Center PMFD: Tactical Horizon + Heading + Speed/Alt
    drawBox(328, 24, 368, 464, 'PMFD · TACTICAL');
    this._drawHorizon(ctx, 512, 215, 118, state.pitchDeg, state.rollDeg);
    ctx.fillStyle = '#2ee59d';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(state.airspeedKts)} KTS`, 408, 386);
    ctx.fillStyle = '#60b8ff';
    ctx.fillText(`${Math.round(state.altitudeMSL * 3.28084)} FT`, 614, 386);
    ctx.fillStyle = '#e8f1f5';
    ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText(`HDG ${Math.round(state.headingDeg).toString().padStart(3, '0')}°  ·  M ${state.mach.toFixed(2)}`, 512, 442);

    // Right SMFD: Systems / Advisory / Gear / AP
    drawBox(714, 24, 286, 464, 'SMS · SYSTEMS');
    const items = [
      ['MACH', state.mach.toFixed(2), '#60b8ff'],
      ['AOA', `${state.aoaDeg.toFixed(1)}°`, '#f4c430'],
      ['AGL', `${Math.round(state.altitudeAGL * 3.28084)} FT`, '#e8f1f5'],
      ['GEAR', state.gearDeploy > 0.8 ? 'DOWN (3G)' : 'UP/CLEAN', state.gearWarning ? '#ff7066' : '#2ee59d'],
      ['AP', state.autopilot ? 'ENGAGED' : 'STBY', state.autopilot ? '#2ee59d' : '#7b90a6'],
      ['BRK', state.airbrake ? 'OPEN' : 'STOW', state.airbrake ? '#f4c430' : '#7b90a6']
    ];
    let iy = 86;
    for (const [k, v, col] of items) {
      ctx.fillStyle = '#8fa4ba';
      ctx.font = 'bold 20px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(k, 740, iy);
      ctx.fillStyle = col;
      ctx.textAlign = 'right';
      ctx.fillText(v, 974, iy);
      iy += 60;
    }
    void config;
    this.panelTex.needsUpdate = true;
  }

  _drawAirlinerDeck(state, config) {
    const ctx = this.panelCtx;
    ctx.fillStyle = '#202830';
    ctx.fillRect(0, 0, 1024, 512);

    // Top Honeywell MCP strip (amber 7-segment displays + illuminated AP)
    ctx.fillStyle = '#181e24';
    ctx.fillRect(18, 14, 988, 72);
    ctx.strokeStyle = '#4f5e6e';
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 14, 988, 72);
    const mcpFields = [
      ['IAS/M', Math.round(state.airspeedKts), 120],
      ['HDG', `${Math.round(state.headingDeg).toString().padStart(3, '0')}`, 310],
      ['ALT', `${Math.round(state.altitudeMSL * 3.28084)}`, 512],
      ['V/S', `${Math.round(state.verticalSpeedFpm)}`, 720]
    ];
    ctx.textAlign = 'center';
    for (const [lbl, val, x] of mcpFields) {
      ctx.fillStyle = '#aab8c6';
      ctx.font = 'bold 14px ui-monospace, monospace';
      ctx.fillText(lbl, x, 30);
      ctx.fillStyle = '#ffbf5c';
      ctx.font = 'bold 28px ui-monospace, monospace';
      ctx.fillText(String(val), x, 58);
    }
    ctx.fillStyle = state.autopilot ? '#2ee59d' : '#2a3440';
    ctx.fillRect(855, 28, 126, 44);
    ctx.fillStyle = state.autopilot ? '#0a1218' : '#7b8c9e';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText('CMD A/P', 918, 52);

    // 1. Boeing PFD (left)
    ctx.fillStyle = '#090d12';
    ctx.fillRect(20, 102, 316, 390);
    ctx.strokeStyle = '#4f5e6e'; ctx.strokeRect(20, 102, 316, 390);
    this._drawHorizon(ctx, 178, 290, 96, state.pitchDeg, state.rollDeg, '#2072b8', '#7d5430');
    ctx.fillStyle = '#2ee59d'; ctx.font = 'bold 18px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(state.autopilot ? 'SPD · HDG · ALT' : 'MAN · F/D', 178, 128);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText(`${Math.round(state.airspeedKts)}`, 56, 292);
    ctx.fillText(`${Math.round(state.altitudeMSL * 3.28084)}`, 298, 292);
    ctx.fillStyle = '#d44aff'; ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText(`MACH ${state.mach.toFixed(2)}`, 178, 456);

    // 2. Navigation Display (center)
    ctx.fillStyle = '#080c10';
    ctx.fillRect(354, 102, 316, 390);
    ctx.strokeStyle = '#4f5e6e'; ctx.strokeRect(354, 102, 316, 390);
    ctx.strokeStyle = '#d9e4ec'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(512, 355, 130, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.strokeStyle = '#d44aff'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(512, 355); ctx.lineTo(512, 215); ctx.stroke();
    ctx.fillStyle = '#2ee59d'; ctx.font = 'bold 22px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(`TRK ${Math.round(state.headingDeg).toString().padStart(3, '0')}°`, 512, 136);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText(`GS ${Math.round(state.airspeedKts)} KT`, 432, 464);
    ctx.fillText(`FLAP ${config.flapSteps?.[state.flapsIndex] || 0}°`, 596, 464);

    // 3. Upper EICAS (right): dual CFM56 N1% gauges + 3-green gear lamps
    ctx.fillStyle = '#090d12';
    ctx.fillRect(688, 102, 316, 390);
    ctx.strokeStyle = '#4f5e6e'; ctx.strokeRect(688, 102, 316, 390);
    const n1 = Math.round(22 + (state.throttle || 0) * 78);
    this._drawDial(ctx, 772, 226, 62, 'ENG 1 N1', `${n1}%`, n1 / 100, '#2ee59d');
    this._drawDial(ctx, 920, 226, 62, 'ENG 2 N1', `${n1}%`, n1 / 100, '#2ee59d');
    ctx.fillStyle = '#8fa6bc'; ctx.font = 'bold 18px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('LANDING GEAR', 846, 350);
    for (let i = 0; i < 3; i++) {
      const gx = 770 + i * 76;
      const dn = state.gearDeploy > 0.8;
      ctx.fillStyle = dn ? '#2ee59d' : '#1b2632';
      ctx.fillRect(gx - 28, 378, 56, 34);
      ctx.fillStyle = dn ? '#091216' : '#6c8296';
      ctx.font = 'bold 15px ui-monospace, monospace';
      ctx.fillText(['L', 'N', 'R'][i], gx, 395);
    }
    ctx.fillStyle = state.airbrake ? '#f4c430' : '#586d82';
    ctx.font = 'bold 18px ui-monospace, monospace';
    ctx.fillText(state.airbrake ? 'SPEEDBRAKE ARMED' : 'EICAS NORMAL', 846, 456);
    this.panelTex.needsUpdate = true;
  }

  _drawLightbar(state) {
    const ctx = this.lightbarCtx;
    ctx.fillStyle = '#0d141c';
    ctx.fillRect(0, 0, 512, 64);
    const optimal = state.altitudeAGL >= 3 && state.altitudeAGL <= 42;
    const leds = 13;
    for (let i = 0; i < leds; i++) {
      const lx = 26 + i * 36;
      const center = i === 6;
      const active = center || (state.spraying && Math.abs(i - 6) <= 4);
      ctx.fillStyle = active
        ? (optimal && state.spraying ? '#2ee59d' : center ? '#f4c430' : '#4cc3ff')
        : '#1e2833';
      ctx.beginPath();
      ctx.arc(lx, 32, center ? 13 : 9, 0, Math.PI * 2);
      ctx.fill();
    }
    this.lightbarTex.needsUpdate = true;
  }

  _drawCropDusterPanel(state, config) {
    const ctx = this.panelCtx;
    ctx.fillStyle = '#182028';
    ctx.fillRect(0, 0, 1024, 512);
    this._drawDial(ctx, 180, 185, 118, 'KTS', Math.round(state.airspeedKts), state.airspeedKts / (config.maxKts || 190), '#2ee59d');
    this._drawHorizon(ctx, 512, 185, 128, state.pitchDeg, state.rollDeg);
    const altFt = Math.round(state.altitudeMSL * 3.28084);
    this._drawDial(ctx, 844, 185, 118, 'ALT FT', altFt, (altFt % 10000) / 10000, '#60b8ff');

    // Bottom PT6A turboprop + Agricultural Hopper strip
    ctx.fillStyle = '#10161e';
    ctx.fillRect(28, 344, 968, 140);
    ctx.strokeStyle = '#3b4a59'; ctx.lineWidth = 4;
    ctx.strokeRect(28, 344, 968, 140);
    const hp = Math.round(state.hopperPct ?? 100);
    ctx.fillStyle = '#e8f1f5'; ctx.font = 'bold 24px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText(`HOPPER ${hp}%`, 58, 386);
    ctx.fillStyle = '#1e2a36'; ctx.fillRect(58, 412, 320, 34);
    ctx.fillStyle = hp > 20 ? '#f4c430' : '#ff7066'; ctx.fillRect(58, 412, Math.round(3.2 * hp), 34);

    ctx.fillStyle = state.spraying ? '#2ee59d' : '#90a4b8';
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px ui-monospace, monospace';
    ctx.fillText(state.spraying ? 'SPRAY ON' : 'SPRAY OFF', 550, 392);
    ctx.fillStyle = '#60b8ff';
    ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText(`AGL ${Math.round(state.altitudeAGL * 3.28084)} FT  ·  ${state.acresSprayed.toFixed(1)} AC`, 550, 440);

    ctx.fillStyle = '#f4c430'; ctx.textAlign = 'right'; ctx.font = 'bold 24px ui-monospace, monospace';
    ctx.fillText(`TQ ${Math.round(state.throttle * 100)}%`, 960, 392);
    ctx.fillStyle = '#e8f1f5';
    ctx.fillText(`HDG ${Math.round(state.headingDeg).toString().padStart(3, '0')}°`, 960, 440);
    this.panelTex.needsUpdate = true;
  }

  _drawBushPlaneG1000(state, config) {
    const ctx = this.panelCtx;
    ctx.fillStyle = '#14191f';
    ctx.fillRect(0, 0, 1024, 512);

    // Left Garmin G1000 PFD
    ctx.fillStyle = '#0c131b';
    ctx.fillRect(20, 20, 466, 472);
    ctx.strokeStyle = '#384654'; ctx.lineWidth = 4; ctx.strokeRect(20, 20, 466, 472);
    this._drawHorizon(ctx, 253, 210, 128, state.pitchDeg, state.rollDeg, '#2672c0', '#7e552c');
    // PFD speed & alt tape cards
    ctx.fillStyle = 'rgba(10,16,22,0.88)';
    ctx.fillRect(36, 178, 86, 62);
    ctx.fillRect(384, 178, 86, 62);
    ctx.strokeStyle = '#60b8ff'; ctx.strokeRect(36, 178, 86, 62); ctx.strokeRect(384, 178, 86, 62);
    ctx.fillStyle = '#ffffff'; ctx.font = 'bold 26px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(state.airspeedKts)}`, 79, 212);
    ctx.fillText(`${Math.round(state.altitudeMSL * 3.28084)}`, 427, 212);
    // HSI Compass rose at bottom of PFD
    ctx.strokeStyle = '#b4c6d8'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(253, 412, 58, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#2ee59d'; ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText(`HDG ${Math.round(state.headingDeg).toString().padStart(3, '0')}°`, 253, 414);

    // Center standby indicator trio (slim strip)
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = '#18212b';
      ctx.beginPath(); ctx.arc(512, 130 + i * 126, 22, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5a6b7d'; ctx.lineWidth = 2; ctx.stroke();
    }

    // Right Garmin G1000 MFD (Engine EIS strip + nav status)
    ctx.fillStyle = '#0c131b';
    ctx.fillRect(538, 20, 466, 472);
    ctx.strokeStyle = '#384654'; ctx.lineWidth = 4; ctx.strokeRect(538, 20, 466, 472);
    const rpm = Math.round(900 + (state.throttle || 0) * 1800);
    const bars = [
      ['RPM', rpm, state.throttle, '#2ee59d'],
      ['MAN', `${(14 + state.throttle * 15).toFixed(1)}"`, state.throttle, '#60b8ff'],
      ['FLAP', `${config.flapSteps?.[state.flapsIndex] || 0}°`, (state.flapsIndex || 0) / 2, '#f4c430']
    ];
    let by = 78;
    for (const [k, v, norm, col] of bars) {
      ctx.fillStyle = '#9db2c6'; ctx.font = 'bold 20px ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillText(k, 566, by);
      ctx.fillStyle = col; ctx.textAlign = 'right';
      ctx.fillText(String(v), 972, by);
      ctx.fillStyle = '#1e2833'; ctx.fillRect(566, by + 18, 406, 20);
      ctx.fillStyle = col; ctx.fillRect(566, by + 18, Math.round(406 * Math.max(0, Math.min(1, norm))), 20);
      by += 88;
    }
    ctx.fillStyle = state.autopilot ? '#2ee59d' : '#8094a8';
    ctx.textAlign = 'center'; ctx.font = 'bold 26px ui-monospace, monospace';
    ctx.fillText(state.autopilot ? 'GFC 700 AP ON' : 'VFR · MANUAL', 771, 376);
    ctx.fillStyle = '#e8f1f5'; ctx.font = 'bold 22px ui-monospace, monospace';
    ctx.fillText(`AGL ${Math.round(state.altitudeAGL * 3.28084)} FT  ·  ${Math.round(state.verticalSpeedFpm)} FPM`, 771, 434);
    this.panelTex.needsUpdate = true;
  }

  dispose() {
    this.panelTex?.dispose();
    this.lightbarTex?.dispose();
    this.overheadTex?.dispose();
    this.screenMat.dispose();
    this.osdMat.dispose();
    this.lightbarMat.dispose();
    this.camera?.remove?.(this.group);
  }
}
