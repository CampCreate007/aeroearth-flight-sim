import * as THREE from 'three';
import {
  createPanelTexture,
  createPropBlurTexture,
  createTurbineFanTexture,
  createCarbonTexture
} from './AircraftTextures.js';

function mat(color, roughness = 0.42, metalness = 0.25, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function texMat(texSet, roughness = 0.4, metalness = 0.28, extra = {}) {
  const params = {
    roughness,
    metalness,
    ...extra
  };
  if (texSet?.map) params.map = texSet.map;
  if (texSet?.bumpMap) {
    params.bumpMap = texSet.bumpMap;
    params.bumpScale = extra.bumpScale ?? 0.04;
  }
  if (texSet?.emissiveMap) {
    params.emissive = new THREE.Color(0xffe0a3);
    params.emissiveMap = texSet.emissiveMap;
    params.emissiveIntensity = extra.emissiveIntensity ?? 0.35;
  }
  return new THREE.MeshStandardMaterial(params);
}

function addBox(parent, w, h, d, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

/**
 * Lofts elliptical/chined fuselage cross-sections along Z (nose -> tail).
 * Each station: [z, rx, ryTop, ryBot, yCenter, chineSharpness?]
 */
function createLoftedFuselageGeometry(stations, radialSegs = 20) {
  const nS = stations.length;
  const ring = radialSegs + 1;
  const pos = [];
  const uv = [];
  const idx = [];

  for (let s = 0; s < nS; s++) {
    const [z, rx, ryTop, ryBot, yC = 0, chine = 0] = stations[s];
    const vCoord = s / Math.max(1, nS - 1);
    for (let t = 0; t <= radialSegs; t++) {
      const u = t / radialSegs;
      const th = u * Math.PI * 2;
      const ct = Math.cos(th);
      const st = Math.sin(th);
      let x = ct * rx;
      let y = yC + st * (st >= 0 ? ryTop : ryBot);
      if (chine > 0) {
        // Pull equator outward into stealth diamond chine edge
        const eq = 1 - Math.abs(st);
        x *= 1 + chine * eq * eq;
      }
      pos.push(x, y, z);
      uv.push(vCoord, 0.5 + st * 0.5);
    }
  }

  for (let s = 0; s < nS - 1; s++) {
    for (let t = 0; t < radialSegs; t++) {
      const p00 = s * ring + t;
      const p01 = (s + 1) * ring + t;
      const p10 = p00 + 1;
      const p11 = p01 + 1;
      idx.push(p00, p10, p01);
      idx.push(p10, p11, p01);
    }
  }

  // Close nose & tail caps
  const addCap = (stationIdx, flip) => {
    const [z, , , , yC = 0] = stations[stationIdx];
    const cIdx = pos.length / 3;
    pos.push(0, yC, z);
    uv.push(0.5, stationIdx === 0 ? 0 : 1);
    const base = stationIdx * ring;
    for (let t = 0; t < radialSegs; t++) {
      if (flip) idx.push(cIdx, base + t + 1, base + t);
      else idx.push(cIdx, base + t, base + t + 1);
    }
  };
  addCap(0, false);
  addCap(nS - 1, true);

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a true cambered NACA-style airfoil wing lofted from root to tip with sweep & dihedral.
 */
function createAirfoilWingGeometry(
  rootChord,
  tipChord,
  span,
  sweepBack = 0,
  dihedral = 0,
  thickRoot = 0.14,
  thickTip = 0.09,
  mirror = false,
  camber = 0.025
) {
  const segs = 12; // points per surface (TE -> LE -> TE)
  const profile = [];
  for (let i = 0; i <= segs; i++) {
    const t = 1 - i / segs; // 1 = trailing edge, 0 = leading edge
    const halfT = 5 * (0.2969 * Math.sqrt(Math.max(0, t)) - 0.126 * t - 0.3516 * t * t + 0.2843 * t * t * t - 0.1015 * t * t * t * t);
    const yc = camber * Math.sin(Math.PI * t);
    profile.push([t, yc + halfT]);
  }
  for (let i = 1; i <= segs; i++) {
    const t = i / segs; // 0 = LE -> 1 = TE
    const halfT = 5 * (0.2969 * Math.sqrt(Math.max(0, t)) - 0.126 * t - 0.3516 * t * t + 0.2843 * t * t * t - 0.1015 * t * t * t * t);
    const yc = camber * Math.sin(Math.PI * t);
    profile.push([t, yc - halfT]);
  }

  const pLen = profile.length;
  const pos = [];
  const uv = [];
  const idx = [];
  const sign = mirror ? -1 : 1;

  for (let s = 0; s <= 1; s++) {
    const chord = s === 0 ? rootChord : tipChord;
    const thick = s === 0 ? thickRoot : thickTip;
    const x = s === 0 ? 0 : sign * span;
    const yOff = s === 0 ? 0 : Math.tan(dihedral) * span;
    const zOff = s === 0 ? 0 : sweepBack;

    for (let i = 0; i < pLen; i++) {
      const [t, py] = profile[i];
      pos.push(x, yOff + py * chord * (thick / 0.12), zOff + (t - 0.25) * chord);
      uv.push(s, t);
    }
  }

  for (let i = 0; i < pLen - 1; i++) {
    const r0 = i;
    const r1 = i + 1;
    const t0 = pLen + i;
    const t1 = pLen + i + 1;
    if (mirror) {
      idx.push(r0, r1, t0);
      idx.push(r1, t1, t0);
    } else {
      idx.push(r0, t0, r1);
      idx.push(r1, t0, t1);
    }
  }

  // Cap wingtip
  const tipCenter = pos.length / 3;
  pos.push(sign * span, Math.tan(dihedral) * span, sweepBack + tipChord * 0.25);
  uv.push(1, 0.5);
  for (let i = 0; i < pLen - 1; i++) {
    if (mirror) idx.push(tipCenter, pLen + i + 1, pLen + i);
    else idx.push(tipCenter, pLen + i, pLen + i + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function addNavAndStrobes(g, leftPos, rightPos, tailPos, beaconTopPos = null, beaconBotPos = null) {
  const red = new THREE.MeshBasicMaterial({ color: 0xff3b30 });
  const green = new THREE.MeshBasicMaterial({ color: 0x2ee59d });
  const whiteMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const strobes = [];

  const ln = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), red);
  ln.position.copy(leftPos);
  g.add(ln);

  const rn = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 8), green);
  rn.position.copy(rightPos);
  g.add(rn);

  const ls = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), whiteMat);
  ls.position.set(leftPos.x, leftPos.y, leftPos.z + 0.14);
  g.add(ls);
  strobes.push({ mesh: ls, phase: 0, type: 'white' });

  const rs = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), whiteMat);
  rs.position.set(rightPos.x, rightPos.y, rightPos.z + 0.14);
  g.add(rs);
  strobes.push({ mesh: rs, phase: 0, type: 'white' });

  if (tailPos) {
    const tn = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), whiteMat);
    tn.position.copy(tailPos);
    g.add(tn);
  }
  if (beaconTopPos) {
    const bt = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 8), red);
    bt.position.copy(beaconTopPos);
    g.add(bt);
    strobes.push({ mesh: bt, phase: 0.5, type: 'red' });
  }
  if (beaconBotPos) {
    const bb = new THREE.Mesh(new THREE.SphereGeometry(0.17, 8, 8), red);
    bb.position.copy(beaconBotPos);
    g.add(bb);
    strobes.push({ mesh: bb, phase: 0.5, type: 'red' });
  }
  return strobes;
}

function addWheelAssembly(parent, x, y, z, radius, width, tireMat, hubMat) {
  const grp = new THREE.Group();
  grp.position.set(x, y, z);
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 18), tireMat);
  tire.rotation.z = Math.PI / 2;
  grp.add(tire);
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.52, radius * 0.52, width + 0.04, 14), hubMat);
  rim.rotation.z = Math.PI / 2;
  grp.add(rim);
  parent.add(grp);
  return grp;
}

function buildDroneModel() {
  const g = new THREE.Group();
  const rotors = [];
  const leds = [];
  const strobes = [];

  const carbonTex = createCarbonTexture();
  const carbon = mat(0x283038, 0.42, 0.45, carbonTex ? { map: carbonTex } : {});
  const alloy = mat(0x8898a8, 0.25, 0.85);
  const copper = mat(0xc8743c, 0.32, 0.82);
  const teal = mat(0x2ee59d, 0.3, 0.42);
  const rubber = mat(0x161a1f, 0.88, 0.08);
  const blurTex = createPropBlurTexture();
  const propBlurMat = new THREE.MeshBasicMaterial({
    color: 0xe6eff5,
    map: blurTex || null,
    transparent: true,
    opacity: blurTex ? 0.62 : 0.3,
    side: THREE.DoubleSide,
    depthWrite: false
  });

  // CNC-chamfered twin-deck carbon X-frame
  addBox(g, 0.46, 0.035, 0.92, carbon, 0, -0.06, 0);
  addBox(g, 0.44, 0.035, 0.88, carbon, 0, 0.08, 0);

  // Anodized teal aluminum standoffs between decks
  for (const [sx, sz] of [[-0.19, -0.34], [0.19, -0.34], [-0.19, 0.34], [0.19, 0.34], [-0.19, 0], [0.19, 0]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.14, 8), teal);
    post.position.set(sx, 0.01, sz);
    g.add(post);
  }

  // Flight controller electronics stack + strapped LiPo battery + action cam
  addBox(g, 0.28, 0.09, 0.28, mat(0x182b24, 0.5, 0.3), 0, 0.01, 0);
  addBox(g, 0.32, 0.18, 0.52, mat(0x1a2028, 0.62, 0.18), 0, 0.18, 0.08);
  addBox(g, 0.34, 0.035, 0.1, teal, 0, 0.18, -0.04); // battery strap
  addBox(g, 0.34, 0.035, 0.1, teal, 0, 0.18, 0.2);

  // Rear VTX lollipop antenna & receiver T-antenna
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 8), rubber);
  stalk.rotation.x = -0.35;
  stalk.position.set(0, 0.16, 0.52);
  g.add(stalk);
  const lollipop = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), mat(0xd6453d, 0.35, 0.2));
  lollipop.position.set(0, 0.28, 0.57);
  g.add(lollipop);
  addBox(g, 0.38, 0.015, 0.015, rubber, 0, 0.06, 0.56);

  // Front 3-axis stabilized gimbal camera + top action cam
  addBox(g, 0.22, 0.19, 0.18, carbon, 0, -0.08, -0.48);
  const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.11, 18), mat(0x18222c, 0.25, 0.8));
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.set(0, -0.08, -0.58);
  g.add(lensBarrel);
  const glassLens = new THREE.Mesh(new THREE.CircleGeometry(0.06, 18), mat(0x1e5c88, 0.05, 0.95));
  glassLens.position.set(0, -0.08, -0.638);
  glassLens.rotation.y = Math.PI;
  g.add(glassLens);
  // Top action cam
  addBox(g, 0.18, 0.14, 0.12, mat(0x20262e, 0.4, 0.4), 0, 0.16, -0.32, -0.38, 0, 0);

  // 4 chamfered arms, ribbed brushless motors with copper stators, 3-blade twisted props, skids & LEDs
  const armOffsets = [
    [-0.82, 0.02, -0.76, 0x2ee59d],
    [0.82, 0.02, -0.76, 0x2ee59d],
    [-0.82, 0.02, 0.76, 0xff453a],
    [0.82, 0.02, 0.76, 0xff453a]
  ];

  for (const [x, y, z, ledColor] of armOffsets) {
    const len = Math.hypot(x, z);
    const arm = addBox(g, len, 0.055, 0.11, carbon, x * 0.5, y - 0.03, z * 0.5);
    arm.rotation.y = -Math.atan2(z, x);

    // Skid landing foot under each motor
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.24, 10), rubber);
    foot.position.set(x, y - 0.14, z);
    g.add(foot);

    // Brushless motor stator (copper coils) + bell cap
    const stator = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.09, 14), copper);
    stator.position.set(x, y + 0.04, z);
    g.add(stator);
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.112, 0.075, 16), alloy);
    bell.position.set(x, y + 0.095, z);
    g.add(bell);
    const propNut = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.07, 10), teal);
    propNut.position.set(x, y + 0.165, z);
    g.add(propNut);

    // 3-blade FPV propeller + blur disc
    const discGroup = new THREE.Group();
    discGroup.position.set(x, y + 0.145, z);
    for (let b = 0; b < 3; b++) {
      const bladePivot = new THREE.Group();
      bladePivot.rotation.y = (b * Math.PI * 2) / 3;
      const blade = addBox(bladePivot, 0.44, 0.014, 0.065, mat(0x28323c, 0.35, 0.25), 0.22, 0, 0, 0.18, 0, 0);
      discGroup.add(bladePivot);
      void blade;
    }
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.46, 26), propBlurMat);
    disc.rotation.x = -Math.PI / 2;
    discGroup.add(disc);
    g.add(discGroup);
    rotors.push(discGroup);

    const led = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.035, 0.05),
      new THREE.MeshBasicMaterial({ color: ledColor })
    );
    led.position.set(x * 0.78, y - 0.06, z * 0.78);
    led.rotation.y = -Math.atan2(z, x);
    g.add(led);
    leds.push(led);
    if (z < 0) strobes.push({ mesh: led, phase: 0, type: 'led' });
  }

  g.userData = {
    rotors,
    leds,
    strobes,
    afterburners: [],
    controlSurfaces: { ailerons: [], elevators: [], rudder: [], flaps: [], airbrakes: [] },
    wingTips: [new THREE.Vector3(-0.9, 0, 0), new THREE.Vector3(0.9, 0, 0)],
    sprayNozzles: []
  };
  return g;
}

function buildCropDusterModel() {
  const g = new THREE.Group();
  const livery = createPanelTexture({
    base: '#f4c430',
    accent: '#162a45',
    accent2: '#f0f4f7',
    reg: 'N802AG',
    weathering: 0.08
  });
  const yellow = texMat(livery, 0.36, 0.2);
  const plainYellow = mat(0xf4c430, 0.36, 0.2);
  const navy = mat(0x162a45, 0.4, 0.3);
  const chrome = mat(0xd2dce4, 0.16, 0.92);
  const darkMetal = mat(0x252b33, 0.45, 0.72);
  const brass = mat(0xb89640, 0.35, 0.78);
  const rubber = mat(0x171b20, 0.88, 0.08);
  const glass = mat(0x1c3144, 0.08, 0.88, { transparent: true, opacity: 0.72 });

  // Sculpted tapered AT-802 turboprop fuselage
  const fuseGeo = createLoftedFuselageGeometry([
    [-5.05, 0.38, 0.36, 0.36, 0.22],
    [-4.3, 0.62, 0.56, 0.62, 0.24],
    [-2.4, 0.78, 0.74, 0.78, 0.28],
    [-0.4, 0.8, 0.82, 0.78, 0.32],
    [1.6, 0.74, 0.76, 0.68, 0.36],
    [3.8, 0.5, 0.54, 0.48, 0.44],
    [5.6, 0.24, 0.36, 0.26, 0.5]
  ], 18);
  g.add(new THREE.Mesh(fuseGeo, yellow));

  // Anti-glare hood, hopper hatch & ventral chin intake scoop
  addBox(g, 0.9, 0.1, 2.2, mat(0x1b2026, 0.9, 0.08), 0, 1.0, -1.6);
  addBox(g, 0.56, 0.12, 0.62, navy, 0, 1.07, -1.2);
  addBox(g, 0.42, 0.32, 0.95, darkMetal, 0, -0.45, -3.55);

  // Twin curved chrome PT6 turboprop exhaust stacks
  for (const side of [-1, 1]) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.85, 10), chrome);
    pipe.rotation.z = side * 1.15;
    pipe.rotation.y = side * 0.45;
    pipe.position.set(side * 0.72, 0.15, -3.7);
    g.add(pipe);
  }

  // High-visibility framed greenhouse canopy + pilot figure inside
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.96, 1.85), glass);
  canopy.position.set(0, 1.24, 0.65);
  g.add(canopy);
  addBox(g, 1.24, 0.1, 1.92, navy, 0, 1.72, 0.65);
  for (const pz of [-0.26, 0.62, 1.54]) {
    for (const side of [-1, 1]) {
      addBox(g, 0.06, 0.96, 0.07, navy, side * 0.59, 1.24, pz);
    }
  }
  // Pilot silhouette & helmet
  addBox(g, 0.36, 0.38, 0.24, mat(0x283440, 0.7, 0.1), 0, 1.12, 0.72);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), mat(0xf0f4f7, 0.25, 0.2));
  helmet.position.set(0, 1.4, 0.72);
  g.add(helmet);

  // True cambered airfoil low wings with upturned winglets
  const ailerons = [];
  const flaps = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    const wGeo = createAirfoilWingGeometry(2.6, 1.55, 8.8, 0.3, 0.055, 0.15, 0.11, mirror, 0.03);
    const wing = new THREE.Mesh(wGeo, plainYellow);
    wing.position.set(sign * 0.55, -0.22, -0.95);
    g.add(wing);

    // Wingtip fence / winglet
    addBox(g, 0.12, 0.92, 1.55, navy, sign * 9.38, 0.45, -0.45, 0.15, 0, -sign * 0.22);
    // Navy leading stripe
    addBox(g, 8.6, 0.04, 0.26, navy, sign * 4.9, 0.18, -0.82, 0, 0, sign * 0.055);

    // Animated trailing aileron & flap
    const ailPivot = new THREE.Group();
    ailPivot.position.set(sign * 7.1, -0.02, 0.78);
    addBox(ailPivot, 3.0, 0.09, 0.42, navy, 0, 0, 0.2);
    g.add(ailPivot);
    ailerons.push({ pivot: ailPivot, sign });

    const flpPivot = new THREE.Group();
    flpPivot.position.set(sign * 3.1, -0.1, 1.05);
    addBox(flpPivot, 3.6, 0.11, 0.52, navy, 0, 0, 0.24);
    g.add(flpPivot);
    flaps.push(flpPivot);
  }

  // Stainless underwing spray booms + 10 brass nozzle drops
  addBox(g, 16.4, 0.075, 0.075, chrome, 0, -0.56, 0.35);
  const sprayNozzles = [];
  for (const sx of [-7.6, -6.0, -4.4, -2.8, -1.5, 1.5, 2.8, 4.4, 6.0, 7.6]) {
    addBox(g, 0.05, 0.34, 0.05, darkMetal, sx, -0.38, 0.35);
    const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.12, 8), brass);
    noz.position.set(sx, -0.62, 0.39);
    noz.rotation.x = 0.55;
    g.add(noz);
    sprayNozzles.push(new THREE.Vector3(sx, -0.66, 0.45));
  }

  // Tail surfaces with animated elevators & rudder
  const elevators = [];
  const rudder = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    const hGeo = createAirfoilWingGeometry(1.5, 0.9, 2.9, 0.35, 0.0, 0.1, 0.08, mirror, 0);
    const hStab = new THREE.Mesh(hGeo, plainYellow);
    hStab.position.set(sign * 0.2, 0.52, 5.1);
    g.add(hStab);

    const elPivot = new THREE.Group();
    elPivot.position.set(sign * 1.65, 0.52, 6.05);
    addBox(elPivot, 2.6, 0.08, 0.38, navy, 0, 0, 0.18);
    g.add(elPivot);
    elevators.push(elPivot);
  }
  addBox(g, 0.18, 2.65, 1.85, plainYellow, 0, 1.72, 5.45, -0.22, 0, 0);
  addBox(g, 0.21, 0.45, 1.65, navy, 0, 2.75, 5.7, -0.22, 0, 0);
  const rudPivot = new THREE.Group();
  rudPivot.position.set(0, 1.65, 6.38);
  addBox(rudPivot, 0.14, 2.35, 0.62, navy, 0, 0, 0.31);
  g.add(rudPivot);
  rudder.push(rudPivot);

  // Heavy taildragger main landing gear with brake hubs + boarding step + tailwheel
  for (const side of [-1, 1]) {
    addBox(g, 0.18, 1.72, 0.24, navy, side * 1.25, -0.95, -1.25, 0, 0, side * 0.32);
    addWheelAssembly(g, side * 1.72, -1.78, -1.25, 0.48, 0.34, rubber, chrome);
    addBox(g, 0.32, 0.05, 0.18, darkMetal, side * 0.92, -0.78, 0.55);
  }
  addWheelAssembly(g, 0, -0.45, 5.88, 0.22, 0.15, rubber, chrome);

  // Spinning 5-blade PT6 turboprop with yellow tips & motion blur texture
  const propGroup = new THREE.Group();
  propGroup.position.set(0, 0.22, -5.18);
  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.85, 20), chrome);
  spinner.rotation.x = -Math.PI / 2;
  spinner.position.z = -0.3;
  propGroup.add(spinner);
  for (let i = 0; i < 5; i++) {
    const bp = new THREE.Group();
    bp.rotation.z = (i * Math.PI * 2) / 5;
    addBox(bp, 0.18, 1.38, 0.045, darkMetal, 0, 0.72, 0, 0, 0.32, 0);
    addBox(bp, 0.185, 0.2, 0.048, plainYellow, 0, 1.38, 0, 0, 0.32, 0);
    propGroup.add(bp);
  }
  const blurTex = createPropBlurTexture();
  const blur = new THREE.Mesh(
    new THREE.CircleGeometry(1.62, 28),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: blurTex || null,
      transparent: true,
      opacity: blurTex ? 0.55 : 0.2,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  propGroup.add(blur);
  g.add(propGroup);

  const strobes = addNavAndStrobes(
    g,
    new THREE.Vector3(-9.35, 0.26, -0.5),
    new THREE.Vector3(9.35, 0.26, -0.5),
    new THREE.Vector3(0, 1.65, 6.6),
    new THREE.Vector3(0, 3.05, 5.75)
  );

  g.userData = {
    rotors: [propGroup],
    spinAxis: 'z',
    strobes,
    afterburners: [],
    controlSurfaces: { ailerons, elevators, rudder, flaps, airbrakes: [] },
    wingTips: [new THREE.Vector3(-9.35, 0.26, -0.5), new THREE.Vector3(9.35, 0.26, -0.5)],
    sprayNozzles
  };
  return g;
}

function buildBushPlaneModel() {
  const g = new THREE.Group();
  const livery = createPanelTexture({
    base: '#f1f5f8',
    accent: '#cf3e36',
    accent2: '#232c35',
    reg: 'N182SR',
    weathering: 0.05
  });
  const white = texMat(livery, 0.34, 0.14);
  const plainWhite = mat(0xf1f5f8, 0.34, 0.14);
  const crimson = mat(0xcf3e36, 0.36, 0.2);
  const chrome = mat(0xcfd9e2, 0.18, 0.9);
  const darkMetal = mat(0x262e36, 0.45, 0.72);
  const rubber = mat(0x161a1f, 0.9, 0.06);
  const glass = mat(0x1c344c, 0.08, 0.88, { transparent: true, opacity: 0.74 });

  // Lofted smooth SkyRanger cabin fuselage
  const fuseGeo = createLoftedFuselageGeometry([
    [-2.78, 0.46, 0.42, 0.4, 0.14],
    [-2.2, 0.68, 0.58, 0.62, 0.16],
    [-1.2, 0.72, 0.92, 0.68, 0.24],
    [0.6, 0.72, 0.92, 0.66, 0.24],
    [2.4, 0.5, 0.54, 0.46, 0.26],
    [4.6, 0.22, 0.34, 0.24, 0.32],
    [5.4, 0.12, 0.2, 0.14, 0.34]
  ], 18);
  g.add(new THREE.Mesh(fuseGeo, white));

  // Nose cooling intakes + twin exhausts + dorsal whip antenna
  addBox(g, 0.28, 0.18, 0.24, darkMetal, -0.26, 0.18, -2.72);
  addBox(g, 0.28, 0.18, 0.24, darkMetal, 0.26, 0.18, -2.72);
  for (const side of [-1, 1]) {
    const exh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.55, 8), chrome);
    exh.rotation.x = 0.4;
    exh.position.set(side * 0.28, -0.45, -2.15);
    g.add(exh);
  }
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.85, 6), darkMetal);
  ant.rotation.x = -0.35;
  ant.position.set(0, 1.38, 1.35);
  g.add(ant);

  // Framed cabin windshield & side windows + pilot inside
  addBox(g, 1.34, 0.56, 1.9, glass, 0, 0.78, -0.42);
  addBox(g, 0.38, 0.34, 0.28, darkMetal, 0, 0.62, -0.4);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), mat(0x283644, 0.4, 0.2));
  helmet.position.set(-0.22, 0.88, -0.42);
  g.add(helmet);

  // True cambered high wing + center wing-box bridge + dual angled struts + jury struts
  addBox(g, 1.32, 0.24, 1.92, plainWhite, 0, 1.18, -0.3);
  const ailerons = [];
  const flaps = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    const wGeo = createAirfoilWingGeometry(1.9, 1.4, 6.2, 0.12, 0.035, 0.14, 0.11, mirror, 0.03);
    const wing = new THREE.Mesh(wGeo, plainWhite);
    wing.position.set(sign * 0.35, 1.15, -0.78);
    g.add(wing);
    addBox(g, 6.0, 0.04, 0.28, crimson, sign * 3.45, 1.34, -0.68, 0, 0, sign * 0.035);
    // Wingtip fairing
    const tipCap = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), crimson);
    tipCap.scale.set(0.6, 0.45, 2.8);
    tipCap.position.set(sign * 6.55, 1.36, -0.4);
    g.add(tipCap);

    // Wing strut + jury strut
    addBox(g, 0.08, 2.65, 0.14, darkMetal, sign * 1.9, 0.38, -0.35, 0, 0, sign * 0.94);
    addBox(g, 0.04, 0.65, 0.05, darkMetal, sign * 2.25, 0.92, -0.35);

    const ailPivot = new THREE.Group();
    ailPivot.position.set(sign * 4.95, 1.32, 0.62);
    addBox(ailPivot, 2.45, 0.08, 0.36, crimson, 0, 0, 0.18);
    g.add(ailPivot);
    ailerons.push({ pivot: ailPivot, sign });

    const flpPivot = new THREE.Group();
    flpPivot.position.set(sign * 2.1, 1.24, 0.72);
    addBox(flpPivot, 2.75, 0.09, 0.44, crimson, 0, 0, 0.22);
    g.add(flpPivot);
    flaps.push(flpPivot);
  }

  // Tail surfaces with dorsal fillet + animated rudder/elevators
  const elevators = [];
  const rudder = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    const hGeo = createAirfoilWingGeometry(1.18, 0.78, 2.25, 0.28, 0, 0.09, 0.07, mirror, 0);
    const hStab = new THREE.Mesh(hGeo, plainWhite);
    hStab.position.set(sign * 0.15, 0.35, 4.75);
    g.add(hStab);
    const elPivot = new THREE.Group();
    elPivot.position.set(sign * 1.28, 0.35, 5.45);
    addBox(elPivot, 2.0, 0.07, 0.3, crimson, 0, 0, 0.15);
    g.add(elPivot);
    elevators.push(elPivot);
  }
  addBox(g, 0.16, 1.98, 1.48, crimson, 0, 1.3, 5.05, -0.25, 0, 0);
  const rudPivot = new THREE.Group();
  rudPivot.position.set(0, 1.28, 5.75);
  addBox(rudPivot, 0.12, 1.85, 0.48, plainWhite, 0, 0, 0.24);
  g.add(rudPivot);
  rudder.push(rudPivot);

  // Oversized Tundra bush tires & shock struts + tailwheel
  for (const side of [-1, 1]) {
    addBox(g, 0.14, 1.48, 0.18, darkMetal, side * 1.05, -0.74, -0.72, 0, 0, side * 0.36);
    addWheelAssembly(g, side * 1.48, -1.32, -0.72, 0.58, 0.42, rubber, chrome);
  }
  addWheelAssembly(g, 0, -0.28, 5.38, 0.2, 0.14, rubber, chrome);

  // Chrome spinner + 2-blade prop + radial blur disc
  const propGroup = new THREE.Group();
  propGroup.position.set(0, 0.16, -2.92);
  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.62, 18), crimson);
  spinner.rotation.x = -Math.PI / 2;
  spinner.position.z = -0.22;
  propGroup.add(spinner);
  for (let i = 0; i < 2; i++) {
    const bp = new THREE.Group();
    bp.rotation.z = i * Math.PI;
    addBox(bp, 0.16, 1.15, 0.04, darkMetal, 0, 0.6, 0, 0, 0.28, 0);
    addBox(bp, 0.165, 0.16, 0.042, crimson, 0, 1.12, 0, 0, 0.28, 0);
    propGroup.add(bp);
  }
  const blurTex = createPropBlurTexture();
  const blur = new THREE.Mesh(
    new THREE.CircleGeometry(1.25, 24),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      map: blurTex || null,
      transparent: true,
      opacity: blurTex ? 0.48 : 0.18,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  propGroup.add(blur);
  g.add(propGroup);

  const strobes = addNavAndStrobes(
    g,
    new THREE.Vector3(-6.55, 1.36, -0.4),
    new THREE.Vector3(6.55, 1.36, -0.4),
    new THREE.Vector3(0, 1.25, 5.98),
    new THREE.Vector3(0, 2.32, 5.2)
  );

  g.userData = {
    rotors: [propGroup],
    spinAxis: 'z',
    strobes,
    afterburners: [],
    controlSurfaces: { ailerons, elevators, rudder, flaps, airbrakes: [] },
    wingTips: [new THREE.Vector3(-6.55, 1.36, -0.4), new THREE.Vector3(6.55, 1.36, -0.4)],
    sprayNozzles: []
  };
  return g;
}

function buildFighterModel() {
  const g = new THREE.Group();
  const stealthTex = createPanelTexture({
    base: '#5a6672',
    secondary: '#3c4652',
    seamColor: 'rgba(12, 16, 22, 0.34)',
    rivetColor: 'rgba(12, 16, 22, 0.2)',
    weathering: 0.1,
    reg: 'AF-22'
  });
  const stealth = texMat(stealthTex, 0.42, 0.58, { bumpScale: 0.05 });
  const plainStealth = mat(0x525e6a, 0.42, 0.58);
  const darkSlate = mat(0x283038, 0.38, 0.72);
  const radomeMat = mat(0x363e48, 0.52, 0.3);
  const titanium = mat(0x8c96a0, 0.28, 0.88);
  const rubber = mat(0x161a1f, 0.88, 0.08);
  const canopyMat = mat(0xd8a84a, 0.06, 0.9, { transparent: true, opacity: 0.72 });

  // Chined stealth lofted fuselage (diamond cross-section)
  const fuseGeo = createLoftedFuselageGeometry([
    [-9.8, 0.12, 0.12, 0.12, 0.0, 0.1],
    [-7.8, 0.65, 0.42, 0.38, 0.04, 0.22],
    [-5.4, 1.15, 0.62, 0.48, 0.06, 0.3],
    [-2.5, 1.55, 0.72, 0.56, 0.08, 0.34],
    [1.5, 1.85, 0.68, 0.56, 0.1, 0.32],
    [4.6, 1.65, 0.58, 0.48, 0.08, 0.25],
    [6.1, 1.25, 0.48, 0.42, 0.08, 0.12]
  ], 20);
  g.add(new THREE.Mesh(fuseGeo, stealth));

  // Sharp radome nose cone & pitot needle
  const radome = new THREE.Mesh(new THREE.ConeGeometry(0.62, 2.5, 16), radomeMat);
  radome.rotation.x = -Math.PI / 2;
  radome.scale.set(1.15, 1, 0.78);
  radome.position.set(0, 0.02, -9.2);
  g.add(radome);
  const pitot = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.028, 1.15, 6), titanium);
  pitot.rotation.x = -Math.PI / 2;
  pitot.position.set(0, 0.02, -10.8);
  g.add(pitot);

  // Angled caret stealth side air intakes with dark ducts & splitter plates
  for (const side of [-1, 1]) {
    addBox(g, 0.92, 0.78, 4.4, plainStealth, side * 1.48, -0.04, -1.65);
    const lip = addBox(g, 0.95, 0.78, 0.28, darkSlate, side * 1.48, -0.04, -3.9, 0, side * 0.28, 0);
    lip.material = mat(0x0c1015, 0.8, 0.2);
    addBox(g, 0.06, 0.76, 1.2, titanium, side * 1.02, -0.04, -3.55);
  }

  // Visible pilot & ejection seat inside translucent gold-tinted bubble canopy
  const seat = addBox(g, 0.42, 0.56, 0.34, darkSlate, 0, 0.62, -2.95, -0.22, 0, 0);
  void seat;
  const pilotHelmet = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), mat(0xdfe6ec, 0.25, 0.2));
  pilotHelmet.position.set(0, 0.88, -3.12);
  g.add(pilotHelmet);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), darkSlate);
  visor.position.set(0, 0.9, -3.22);
  g.add(visor);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(0.95, 20, 14), canopyMat);
  canopy.scale.set(0.84, 0.72, 2.55);
  canopy.position.set(0, 0.76, -3.15);
  g.add(canopy);
  // Canopy sill arch
  addBox(g, 1.56, 0.14, 4.35, darkSlate, 0, 0.48, -3.15);

  // Dorsal hinged airbrake panel
  const airbrakePivot = new THREE.Group();
  airbrakePivot.position.set(0, 0.68, 1.8);
  addBox(airbrakePivot, 1.35, 0.08, 1.85, darkSlate, 0, 0.04, 0.92);
  g.add(airbrakePivot);

  // Swept trapezoidal stealth airfoil wings with animated flaperons
  const ailerons = [];
  const flaps = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    const wGeo = createAirfoilWingGeometry(5.6, 1.55, 5.95, 3.35, -0.02, 0.14, 0.08, mirror, 0.01);
    const wing = new THREE.Mesh(wGeo, plainStealth);
    wing.position.set(sign * 1.15, 0.06, -0.9);
    g.add(wing);

    const ailPivot = new THREE.Group();
    ailPivot.position.set(sign * 5.0, 0.02, 3.32);
    addBox(ailPivot, 2.8, 0.1, 0.56, darkSlate, 0, 0, 0.28, 0, -sign * 0.28, 0);
    g.add(ailPivot);
    ailerons.push({ pivot: ailPivot, sign });

    const flpPivot = new THREE.Group();
    flpPivot.position.set(sign * 2.45, 0.02, 3.45);
    addBox(flpPivot, 2.2, 0.1, 0.6, darkSlate, 0, 0, 0.28);
    g.add(flpPivot);
    flaps.push(flpPivot);
  }

  // Swept all-moving horizontal stabilators (animated elevators)
  const elevators = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    const elPivot = new THREE.Group();
    elPivot.position.set(sign * 1.1, 0.06, 5.1);
    const sGeo = createAirfoilWingGeometry(2.4, 0.85, 3.1, 1.45, 0, 0.1, 0.06, mirror, 0);
    const stab = new THREE.Mesh(sGeo, plainStealth);
    stab.position.set(0, 0, -0.5);
    elPivot.add(stab);
    g.add(elPivot);
    elevators.push(elPivot);
  }

  // Twin canted sculpted vertical fins + animated rudders
  const rudder = [];
  for (const side of [-1, 1]) {
    const finGrp = new THREE.Group();
    finGrp.position.set(side * 1.42, 0.35, 3.9);
    finGrp.rotation.z = -side * 0.42;
    const fGeo = createAirfoilWingGeometry(2.85, 1.1, 2.65, 1.25, 0, 0.09, 0.06, false, 0);
    fGeo.rotateZ(Math.PI / 2);
    const fin = new THREE.Mesh(fGeo, plainStealth);
    fin.position.set(0, 0, -0.3);
    finGrp.add(fin);

    const rudPivot = new THREE.Group();
    rudPivot.position.set(0, 1.25, 1.38);
    addBox(rudPivot, 0.1, 2.0, 0.48, darkSlate, 0, 0, 0.24, -0.25, 0, 0);
    finGrp.add(rudPivot);
    rudder.push(rudPivot);
    g.add(finGrp);
  }

  // Twin 2D thrust-vectoring stealth exhaust nozzles + glowing Mach-diamond afterburners
  const afterburners = [];
  for (const side of [-1, 1]) {
    const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.46, 1.35, 12), titanium);
    noz.rotation.x = Math.PI / 2;
    noz.position.set(side * 0.72, 0.08, 6.2);
    g.add(noz);
    const nozInner = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.4, 0.4, 12), mat(0x161c22, 0.7, 0.4));
    nozInner.rotation.x = Math.PI / 2;
    nozInner.position.set(side * 0.72, 0.08, 6.72);
    g.add(nozInner);

    const flame = new THREE.Group();
    flame.position.set(side * 0.72, 0.08, 6.85);
    const outer = new THREE.Mesh(
      new THREE.ConeGeometry(0.44, 4.8, 16),
      new THREE.MeshBasicMaterial({ color: 0xff7b29, transparent: true, opacity: 0.8 })
    );
    outer.rotation.x = Math.PI / 2;
    outer.position.z = 2.4;
    flame.add(outer);
    const inner = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 3.0, 14),
      new THREE.MeshBasicMaterial({ color: 0xc2ecff, transparent: true, opacity: 0.94 })
    );
    inner.rotation.x = Math.PI / 2;
    inner.position.z = 1.5;
    flame.add(inner);
    flame.scale.set(1, 1, 0.15);
    flame.visible = false;
    g.add(flame);
    afterburners.push(flame);
  }

  // Retractable tricycle gear with oleo struts & wheel hubs
  const gearGroup = new THREE.Group();
  addBox(gearGroup, 0.16, 1.9, 0.2, titanium, 0, -1.05, -5.0);
  addBox(gearGroup, 0.08, 0.55, 0.16, titanium, 0, -1.45, -4.85, 0.5, 0, 0);
  addWheelAssembly(gearGroup, 0, -2.02, -5.0, 0.34, 0.22, rubber, titanium);
  for (const side of [-1, 1]) {
    addBox(gearGroup, 0.2, 1.95, 0.24, titanium, side * 1.95, -1.05, 1.35);
    addBox(gearGroup, 0.34, 0.8, 0.08, plainStealth, side * 2.15, -0.85, 1.35);
    addWheelAssembly(gearGroup, side * 1.95, -2.0, 1.35, 0.46, 0.32, rubber, titanium);
  }
  gearGroup.visible = false;
  g.add(gearGroup);

  const strobes = addNavAndStrobes(
    g,
    new THREE.Vector3(-7.1, 0.02, 2.55),
    new THREE.Vector3(7.1, 0.02, 2.55),
    new THREE.Vector3(0, 0.28, 6.45),
    new THREE.Vector3(2.45, 2.65, 5.15)
  );

  g.userData = {
    rotors: [],
    strobes,
    afterburners,
    gearGroup,
    controlSurfaces: { ailerons, elevators, rudder, flaps, airbrakes: [airbrakePivot] },
    wingTips: [new THREE.Vector3(-7.1, 0.02, 2.55), new THREE.Vector3(7.1, 0.02, 2.55)],
    sprayNozzles: []
  };
  return g;
}

function buildAirlinerModel() {
  const g = new THREE.Group();
  const livery = createPanelTexture({
    base: '#f2f5f8',
    accent: '#1b5a96',
    accent2: '#d9a441',
    windows: true,
    weathering: 0.04
  });
  const fuseMat = texMat(livery, 0.26, 0.16, { bumpScale: 0.025, emissiveIntensity: 0.32 });
  const pearl = mat(0xf2f5f8, 0.25, 0.16);
  const cobalt = mat(0x1b5a96, 0.32, 0.26);
  const chrome = mat(0xd4dce4, 0.18, 0.9);
  const darkMetal = mat(0x28323c, 0.42, 0.72);
  const rubber = mat(0x161a1f, 0.9, 0.06);
  const glass = mat(0x12263a, 0.08, 0.9);

  // Smooth lofted ogive-to-tailcone fuselage
  const fuseGeo = createLoftedFuselageGeometry([
    [-15.6, 0.22, 0.22, 0.22, -0.35],
    [-14.6, 1.05, 0.85, 0.95, -0.25],
    [-12.6, 1.82, 1.65, 1.72, -0.05],
    [-9.0, 1.94, 1.94, 1.88, 0.0],
    [7.5, 1.94, 1.94, 1.88, 0.0],
    [13.2, 1.45, 1.5, 1.28, 0.22],
    [17.6, 0.5, 0.58, 0.45, 0.52],
    [18.8, 0.24, 0.24, 0.22, 0.56] // APU exhaust cone
  ], 24);
  g.add(new THREE.Mesh(fuseGeo, fuseMat));

  // Wraparound 6-pane flight deck cockpit windows + SatCom dome + antennas
  addBox(g, 2.38, 0.56, 1.35, glass, 0, 0.76, -13.65, 0.28, 0, 0);
  const radome = new THREE.Mesh(new THREE.SphereGeometry(0.95, 16, 12), mat(0x222c36, 0.4, 0.2));
  radome.scale.set(0.95, 0.85, 1.15);
  radome.position.set(0, -0.24, -14.85);
  g.add(radome);
  const satcom = new THREE.Mesh(new THREE.SphereGeometry(0.72, 14, 10), pearl);
  satcom.scale.set(0.75, 0.45, 2.2);
  satcom.position.set(0, 2.02, -3.5);
  g.add(satcom);

  // Swept supercritical airfoil wings with split-scimitar winglets, flap track fairings, spoilers & flaps
  const ailerons = [];
  const flaps = [];
  const airbrakes = [];
  const rotors = [];
  const fanTex = createTurbineFanTexture();
  const fanMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    map: fanTex || null
  });

  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    const wGeo = createAirfoilWingGeometry(6.8, 1.65, 15.8, 7.6, 0.08, 0.14, 0.08, mirror, 0.025);
    const wing = new THREE.Mesh(wGeo, pearl);
    wing.position.set(sign * 1.45, -0.58, -1.65);
    g.add(wing);

    // Split-scimitar winglet (upward + ventral)
    addBox(g, 0.22, 2.85, 1.45, cobalt, sign * 17.3, 1.85, 6.95, 0.34, 0, -sign * 0.22);
    addBox(g, 0.16, 1.15, 0.85, cobalt, sign * 17.25, 0.02, 6.75, 0.42, 0, sign * 0.38);

    // Underwing flap track fairings
    for (const fx of [4.8, 8.6, 12.2]) {
      const fz = -1.65 + (fx / 15.8) * 7.6 + 3.2;
      const fy = -0.78 + Math.tan(0.08) * (fx - 1.45);
      const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.08, 2.6, 8), pearl);
      pod.rotation.x = Math.PI / 2;
      pod.position.set(sign * fx, fy, fz);
      g.add(pod);
    }

    // Animated aileron, trailing flap & upper wing spoiler (airbrake)
    const ailPivot = new THREE.Group();
    ailPivot.position.set(sign * 14.2, 0.42, 6.25);
    addBox(ailPivot, 4.4, 0.14, 0.72, pearl, 0, 0, 0.36, 0, -sign * 0.44, 0);
    g.add(ailPivot);
    ailerons.push({ pivot: ailPivot, sign });

    const flpPivot = new THREE.Group();
    flpPivot.position.set(sign * 7.2, -0.15, 3.85);
    addBox(flpPivot, 8.2, 0.18, 1.15, pearl, 0, 0, 0.58, 0, -sign * 0.38, 0);
    g.add(flpPivot);
    flaps.push(flpPivot);

    const spPivot = new THREE.Group();
    spPivot.position.set(sign * 7.0, 0.16, 2.25);
    addBox(spPivot, 5.4, 0.08, 0.85, darkMetal, 0, 0.04, 0.4, 0, -sign * 0.38, 0);
    g.add(spPivot);
    airbrakes.push(spPivot);

    // High-bypass turbofan pod on pylon with chrome intake lip & spinning fan disc
    addBox(g, 0.42, 1.35, 3.6, pearl, sign * 6.0, -1.05, -0.45);
    const nacX = sign * 6.0;
    const nacY = -1.95;
    const nacZ = -1.75;
    const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.05, 4.1, 22), chrome);
    nacelle.rotation.x = Math.PI / 2;
    nacelle.position.set(nacX, nacY, nacZ);
    g.add(nacelle);
    const cowling = new THREE.Mesh(new THREE.CylinderGeometry(1.21, 1.12, 3.2, 22), pearl);
    cowling.rotation.x = Math.PI / 2;
    cowling.position.set(nacX, nacY, nacZ + 0.12);
    g.add(cowling);
    // Spinning compressor fan blades facing forward (-Z)
    const fanGrp = new THREE.Group();
    fanGrp.position.set(nacX, nacY, nacZ - 1.98);
    const fanDisc = new THREE.Mesh(new THREE.CircleGeometry(1.06, 22), fanMat);
    fanDisc.rotation.y = Math.PI;
    fanGrp.add(fanDisc);
    g.add(fanGrp);
    rotors.push(fanGrp);

    // Rear bypass core & titanium exhaust cone
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.42, 1.5, 16), darkMetal);
    core.rotation.x = Math.PI / 2;
    core.position.set(nacX, nacY, nacZ + 2.45);
    g.add(core);
  }

  // Swept horizontal stabilizers & tall cobalt tailfin with animated rudder/elevators
  const elevators = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    const hGeo = createAirfoilWingGeometry(3.5, 1.25, 6.8, 3.1, 0.09, 0.11, 0.07, mirror, 0);
    const hStab = new THREE.Mesh(hGeo, pearl);
    hStab.position.set(sign * 0.4, 0.72, 14.3);
    g.add(hStab);
    const elPivot = new THREE.Group();
    elPivot.position.set(sign * 3.8, 0.96, 17.5);
    addBox(elPivot, 5.4, 0.14, 0.65, pearl, 0, 0, 0.32, 0, -sign * 0.4, 0);
    g.add(elPivot);
    elevators.push(elPivot);
  }
  const vGeo = createAirfoilWingGeometry(5.6, 1.9, 6.6, 3.8, 0, 0.11, 0.07, false, 0);
  vGeo.rotateZ(Math.PI / 2);
  const vFin = new THREE.Mesh(vGeo, cobalt);
  vFin.position.set(0, 1.35, 13.6);
  g.add(vFin);
  const rudPivot = new THREE.Group();
  rudPivot.position.set(0, 4.4, 17.45);
  addBox(rudPivot, 0.24, 5.6, 1.05, cobalt, 0, 0, 0.52, -0.35, 0, 0);
  g.add(rudPivot);

  // Retractable heavy dual-wheel tricycle gear bogies
  const gearGroup = new THREE.Group();
  addBox(gearGroup, 0.3, 2.2, 0.3, chrome, 0, -2.05, -10.8);
  addWheelAssembly(gearGroup, -0.32, -3.15, -10.8, 0.46, 0.26, rubber, chrome);
  addWheelAssembly(gearGroup, 0.32, -3.15, -10.8, 0.46, 0.26, rubber, chrome);
  for (const side of [-1, 1]) {
    addBox(gearGroup, 0.36, 2.45, 0.42, chrome, side * 3.15, -1.85, 0.65);
    addWheelAssembly(gearGroup, side * 3.15 - 0.42, -3.05, 0.65, 0.66, 0.34, rubber, chrome);
    addWheelAssembly(gearGroup, side * 3.15 + 0.42, -3.05, 0.65, 0.66, 0.34, rubber, chrome);
  }
  gearGroup.visible = false;
  g.add(gearGroup);

  const strobes = addNavAndStrobes(
    g,
    new THREE.Vector3(-17.3, 0.85, 6.95),
    new THREE.Vector3(17.3, 0.85, 6.95),
    new THREE.Vector3(0, 0.65, 18.9),
    new THREE.Vector3(0, 2.02, -0.8),
    new THREE.Vector3(0, -1.96, -2.0)
  );

  g.userData = {
    rotors,
    spinAxis: 'z',
    strobes,
    afterburners: [],
    gearGroup,
    controlSurfaces: { ailerons, elevators, rudder: [rudPivot], flaps, airbrakes },
    wingTips: [new THREE.Vector3(-17.3, 1.9, 6.95), new THREE.Vector3(17.3, 1.9, 6.95)],
    sprayNozzles: []
  };
  return g;
}

export function createAircraftModel(id) {
  switch (id) {
    case 'drone':
      return buildDroneModel();
    case 'cropduster':
      return buildCropDusterModel();
    case 'bushplane':
      return buildBushPlaneModel();
    case 'fighter':
      return buildFighterModel();
    case 'airliner':
      return buildAirlinerModel();
    default:
      return buildFighterModel();
  }
}

export function updateAircraftModelVisuals(model, state, dt, input = null) {
  if (!model?.userData) return;
  const { rotors, afterburners, gearGroup, spinAxis, controlSurfaces, strobes } = model.userData;

  model.userData._animTime = (model.userData._animTime || 0) + dt;
  const animTime = model.userData._animTime;

  const spinRate = 14 + (state.throttle || 0) * 46;
  if (rotors && rotors.length) {
    for (let i = 0; i < rotors.length; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      if (spinAxis === 'z') {
        rotors[i].rotation.z += dt * spinRate;
      } else {
        rotors[i].rotation.y += dt * spinRate * dir;
      }
    }
  }

  if (afterburners && afterburners.length) {
    const abActive = Boolean(state.afterburnerActive || state.throttle > 0.82);
    const power = state.afterburnerActive ? 1.0 + Math.random() * 0.22 : (state.throttle - 0.82) * 2.5;
    for (const flame of afterburners) {
      flame.visible = abActive && power > 0.05;
      if (flame.visible) {
        const len = Math.max(0.25, power * 1.2);
        const rad = state.afterburnerActive ? 1.05 : 0.72;
        flame.scale.set(rad, rad, len);
      }
    }
  }

  if (gearGroup) {
    const dep = Math.max(0, Math.min(1, state.gearDeploy ?? 0));
    gearGroup.visible = dep > 0.03;
    if (gearGroup.visible) {
      gearGroup.scale.set(1, dep, 1);
      gearGroup.rotation.x = (1 - dep) * -0.9;
    }
  }

  // Live animated control surfaces (ailerons, elevators, rudder, flaps, spoilers/airbrake)
  if (controlSurfaces) {
    const rollIn = Math.max(-1, Math.min(1, input?.roll ?? 0));
    const pitchIn = Math.max(-1, Math.min(1, input?.pitch ?? 0));
    const yawIn = Math.max(-1, Math.min(1, input?.yaw ?? 0));
    const flapTarget = (state.flapsIndex || 0) * 0.26;
    const brakeTarget = state.airbrake ? 0.65 : 0;

    for (const a of controlSurfaces.ailerons || []) {
      const target = rollIn * 0.38 * a.sign;
      a.pivot.rotation.x += (target - a.pivot.rotation.x) * Math.min(1, dt * 12);
    }
    for (const el of controlSurfaces.elevators || []) {
      const target = -pitchIn * 0.34;
      el.rotation.x += (target - el.rotation.x) * Math.min(1, dt * 12);
    }
    for (const rud of controlSurfaces.rudder || []) {
      const target = -yawIn * 0.38;
      rud.rotation.y += (target - rud.rotation.y) * Math.min(1, dt * 12);
    }
    for (const flp of controlSurfaces.flaps || []) {
      flp.rotation.x += (-flapTarget - flp.rotation.x) * Math.min(1, dt * 5);
    }
    for (const ab of controlSurfaces.airbrakes || []) {
      ab.rotation.x += (-brakeTarget - ab.rotation.x) * Math.min(1, dt * 8);
    }
  }

  // Realistic blinking aviation strobes & red anti-collision beacons
  if (strobes && strobes.length) {
    for (const s of strobes) {
      if (s.type === 'white') {
        const cycle = (animTime + s.phase) % 1.4;
        s.mesh.visible = cycle < 0.08 || (cycle > 0.16 && cycle < 0.23);
      } else if (s.type === 'red') {
        const cycle = (animTime + s.phase) % 1.2;
        s.mesh.visible = cycle < 0.22;
      } else {
        s.mesh.visible = true;
      }
    }
  }
}
