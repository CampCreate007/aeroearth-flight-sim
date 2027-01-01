import * as THREE from 'three';
import {
  createPanelTexture,
  createWingTexture,
  createTailTexture,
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
    params.bumpScale = extra.bumpScale ?? 0.035;
  }
  if (texSet?.emissiveMap) {
    params.emissive = new THREE.Color(0xffe0a3);
    params.emissiveMap = texSet.emissiveMap;
    params.emissiveIntensity = extra.emissiveIntensity ?? 0.35;
  }
  return new THREE.MeshStandardMaterial(params);
}

function clearcoatMat(color, roughness = 0.28, metalness = 0.18, clearcoat = 0.85, clearcoatRoughness = 0.1, extra = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness,
    metalness,
    clearcoat,
    clearcoatRoughness,
    reflectivity: 0.9,
    ...extra
  });
}

function clearcoatTexMat(texSet, roughness = 0.3, metalness = 0.2, clearcoat = 0.82, clearcoatRoughness = 0.12, extra = {}) {
  const params = {
    roughness,
    metalness,
    clearcoat,
    clearcoatRoughness,
    reflectivity: 0.9,
    ...extra
  };
  if (texSet?.map) params.map = texSet.map;
  if (texSet?.bumpMap) {
    params.bumpMap = texSet.bumpMap;
    params.bumpScale = extra.bumpScale ?? 0.03;
  }
  if (texSet?.emissiveMap) {
    params.emissive = new THREE.Color(0xffe0a3);
    params.emissiveMap = texSet.emissiveMap;
    params.emissiveIntensity = extra.emissiveIntensity ?? 0.35;
  }
  return new THREE.MeshPhysicalMaterial(params);
}

function glassMat(color, opacity = 0.72, extra = {}) {
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.05,
    metalness: 0.18,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    reflectivity: 0.95,
    transparent: opacity < 1,
    opacity,
    ...extra
  });
}

function addBox(parent, w, h, d, material, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

/**
 * Places a streamlined strut connecting two exact 3D points with zero floating gap.
 */
function addStrutBetween(parent, a, b, radiusX, radiusZ, material) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radiusX, radiusX, len, 10);
  geo.scale(1, 1, radiusZ / Math.max(0.001, radiusX));
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  parent.add(mesh);
  return mesh;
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
 * Exact NACA 4-digit unit half-thickness distribution (peaks at ~0.500 around t=0.30).
 * Multiplying by `thick * chord` produces a true total airfoil thickness of `thick * chord`.
 */
function nacaUnitHalfT(t) {
  return 5 * (
    0.2969 * Math.sqrt(Math.max(0, t)) -
    0.1260 * t -
    0.3516 * t * t +
    0.2843 * t * t * t -
    0.1015 * t * t * t * t
  );
}

/**
 * Lofts a realistic multi-station cambered NACA airfoil wing (and optional curved blended winglet).
 * Station format: { x, y, zLE, chord, thick, camber = 0.02, roll = 0 }
 * UV mapping: u = 0..1 spanwise (root -> tip arc length), v = 0..1 chordwise (LE -> TE).
 */
export function createLoftedWingGeometry(stations, mirror = false, segs = 14) {
  // Cosine-spaced chord profile: upper TE -> LE -> lower TE
  const profile = [];
  for (let i = 0; i <= segs; i++) {
    const theta = (i / segs) * Math.PI;
    const t = 0.5 * (1 + Math.cos(theta)); // 1 (TE) -> 0 (LE)
    profile.push([t, 1]);
  }
  for (let i = 1; i <= segs; i++) {
    const theta = (i / segs) * Math.PI;
    const t = 0.5 * (1 - Math.cos(theta)); // 0 (LE) -> 1 (TE)
    profile.push([t, -1]);
  }

  const pLen = profile.length;
  const nS = stations.length;
  const sign = mirror ? -1 : 1;

  // Cumulative span arc-length for distortion-free wing UVs
  const arc = [0];
  for (let s = 1; s < nS; s++) {
    const dx = stations[s].x - stations[s - 1].x;
    const dy = stations[s].y - stations[s - 1].y;
    arc.push(arc[s - 1] + Math.hypot(dx, dy));
  }
  const totalArc = Math.max(0.001, arc[nS - 1]);

  const pos = [];
  const uv = [];
  const idx = [];

  for (let s = 0; s < nS; s++) {
    const st = stations[s];
    const chord = st.chord;
    const thick = st.thick;
    const camber = st.camber ?? 0.02;
    const roll = st.roll ?? 0;
    const cosR = Math.cos(roll);
    const sinR = Math.sin(roll);
    const uSpan = arc[s] / totalArc;

    for (let i = 0; i < pLen; i++) {
      const [t, sideSign] = profile[i];
      const halfT = nacaUnitHalfT(t) * thick;
      const yc = camber * Math.sin(Math.PI * t);
      const ly = (yc + sideSign * halfT) * chord;
      const px = sign * st.x - sign * ly * sinR;
      const py = st.y + ly * cosR;
      const pz = st.zLE + t * chord;
      pos.push(px, py, pz);
      uv.push(uSpan, t);
    }
  }

  for (let s = 0; s < nS - 1; s++) {
    const rBase = s * pLen;
    const tBase = (s + 1) * pLen;
    for (let i = 0; i < pLen - 1; i++) {
      const r0 = rBase + i;
      const r1 = rBase + i + 1;
      const t0 = tBase + i;
      const t1 = tBase + i + 1;
      if (mirror) {
        idx.push(r0, r1, t0);
        idx.push(r1, t1, t0);
      } else {
        idx.push(r0, t0, r1);
        idx.push(r1, t0, t1);
      }
    }
  }

  // Outward-wound wingtip cap
  const tipBase = (nS - 1) * pLen;
  let cx = 0, cy = 0, cz = 0;
  for (let i = 0; i < pLen; i++) {
    cx += pos[(tipBase + i) * 3];
    cy += pos[(tipBase + i) * 3 + 1];
    cz += pos[(tipBase + i) * 3 + 2];
  }
  const tipCenter = pos.length / 3;
  pos.push(cx / pLen, cy / pLen, cz / pLen);
  uv.push(1, 0.5);
  for (let i = 0; i < pLen - 1; i++) {
    if (mirror) idx.push(tipCenter, tipBase + i, tipBase + i + 1);
    else idx.push(tipCenter, tipBase + i + 1, tipBase + i);
  }

  // Cap root station when wing starts off-centerline (e.g., fuselage-side roots)
  if (stations[0].x > 0.01) {
    let rx = 0, ry = 0, rz = 0;
    for (let i = 0; i < pLen; i++) {
      rx += pos[i * 3];
      ry += pos[i * 3 + 1];
      rz += pos[i * 3 + 2];
    }
    const rootCenter = pos.length / 3;
    pos.push(rx / pLen, ry / pLen, rz / pLen);
    uv.push(0, 0.5);
    for (let i = 0; i < pLen - 1; i++) {
      if (mirror) idx.push(rootCenter, i + 1, i);
      else idx.push(rootCenter, i, i + 1);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Lofts a symmetric NACA airfoil vertical tailfin along +Y with thickness along X.
 * Station format: { y, zLE, chord, thick }
 * UV mapping: u = 0..1 root -> tip (height), v = 0..1 LE -> TE.
 */
export function createLoftedVerticalFinGeometry(stations, segs = 12) {
  const profile = [];
  for (let i = 0; i <= segs; i++) {
    const theta = (i / segs) * Math.PI;
    const t = 0.5 * (1 + Math.cos(theta)); // 1 (TE) -> 0 (LE)
    profile.push([t, 1]);
  }
  for (let i = 1; i <= segs; i++) {
    const theta = (i / segs) * Math.PI;
    const t = 0.5 * (1 - Math.cos(theta)); // 0 (LE) -> 1 (TE)
    profile.push([t, -1]);
  }

  const pLen = profile.length;
  const nS = stations.length;
  const y0 = stations[0].y;
  const ySpan = Math.max(0.001, stations[nS - 1].y - y0);

  const pos = [];
  const uv = [];
  const idx = [];

  for (let s = 0; s < nS; s++) {
    const st = stations[s];
    const uH = (st.y - y0) / ySpan;
    for (let i = 0; i < pLen; i++) {
      const [t, sideSign] = profile[i];
      const px = sideSign * nacaUnitHalfT(t) * st.thick * st.chord;
      const pz = st.zLE + t * st.chord;
      pos.push(px, st.y, pz);
      uv.push(uH, t);
    }
  }

  for (let s = 0; s < nS - 1; s++) {
    const rBase = s * pLen;
    const tBase = (s + 1) * pLen;
    for (let i = 0; i < pLen - 1; i++) {
      const r0 = rBase + i;
      const r1 = rBase + i + 1;
      const t0 = tBase + i;
      const t1 = tBase + i + 1;
      idx.push(r0, r1, t0);
      idx.push(r1, t1, t0);
    }
  }

  // Outward-wound top cap (+Y)
  const tipBase = (nS - 1) * pLen;
  let cx = 0, cy = 0, cz = 0;
  for (let i = 0; i < pLen; i++) {
    cx += pos[(tipBase + i) * 3];
    cy += pos[(tipBase + i) * 3 + 1];
    cz += pos[(tipBase + i) * 3 + 2];
  }
  const tipCenter = pos.length / 3;
  pos.push(cx / pLen, cy / pLen, cz / pLen);
  uv.push(1, 0.5);
  for (let i = 0; i < pLen - 1; i++) {
    idx.push(tipCenter, tipBase + i, tipBase + i + 1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Linearly interpolates wing geometry properties at positive spanwise coordinate x.
 */
function sampleWingAtX(stations, x) {
  if (x <= stations[0].x) {
    const s = stations[0];
    return { ...s, camber: s.camber ?? 0.02, zTE: s.zLE + s.chord };
  }
  for (let i = 0; i < stations.length - 1; i++) {
    const a = stations[i];
    const b = stations[i + 1];
    if (x <= b.x || i === stations.length - 2) {
      const f = Math.max(0, Math.min(1, (x - a.x) / Math.max(0.0001, b.x - a.x)));
      const y = a.y + (b.y - a.y) * f;
      const zLE = a.zLE + (b.zLE - a.zLE) * f;
      const chord = a.chord + (b.chord - a.chord) * f;
      const thick = a.thick + (b.thick - a.thick) * f;
      const camber = (a.camber ?? 0.02) + ((b.camber ?? 0.02) - (a.camber ?? 0.02)) * f;
      return { x, y, zLE, chord, zTE: zLE + chord, thick, camber };
    }
  }
  const s = stations[stations.length - 1];
  return { ...s, camber: s.camber ?? 0.02, zTE: s.zLE + s.chord };
}

function sampleFinAtY(stations, y) {
  if (y <= stations[0].y) {
    const s = stations[0];
    return { ...s, zTE: s.zLE + s.chord };
  }
  for (let i = 0; i < stations.length - 1; i++) {
    const a = stations[i];
    const b = stations[i + 1];
    if (y <= b.y || i === stations.length - 2) {
      const f = Math.max(0, Math.min(1, (y - a.y) / Math.max(0.0001, b.y - a.y)));
      const zLE = a.zLE + (b.zLE - a.zLE) * f;
      const chord = a.chord + (b.chord - a.chord) * f;
      const thick = a.thick + (b.thick - a.thick) * f;
      return { y, zLE, chord, zTE: zLE + chord, thick };
    }
  }
  const s = stations[stations.length - 1];
  return { ...s, zTE: s.zLE + s.chord };
}

function pushQuad(arr, a, b, c, d) {
  arr.push(
    a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2],
    a[0], a[1], a[2], c[0], c[1], c[2], d[0], d[1], d[2]
  );
}

function createHorizontalWedgeGeometry(len, cLeft, cRight, thLeft, thRight, teThick = 0.016) {
  const hw = len * 0.5;
  const htL = thLeft * 0.5;
  const htR = thRight * 0.5;
  const te = teThick * 0.5;
  const front = -0.015;

  const ltf = [-hw, htL, front];
  const lbf = [-hw, -htL, front];
  const ltb = [-hw, te, cLeft + 0.02];
  const lbb = [-hw, -te, cLeft + 0.02];
  const rtf = [hw, htR, front];
  const rbf = [hw, -htR, front];
  const rtb = [hw, te, cRight + 0.02];
  const rbb = [hw, -te, cRight + 0.02];

  const pos = [];
  pushQuad(pos, ltf, ltb, rtb, rtf); // top (+Y)
  pushQuad(pos, lbf, rbf, rbb, lbb); // bottom (-Y)
  pushQuad(pos, lbf, ltf, rtf, rbf); // front (-Z)
  pushQuad(pos, lbb, rbb, rtb, ltb); // back (+Z)
  pushQuad(pos, lbf, lbb, ltb, ltf); // left (-X)
  pushQuad(pos, rbf, rtf, rtb, rbb); // right (+X)

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

function createVerticalWedgeGeometry(len, cBot, cTop, thBot, thTop, teThick = 0.016) {
  const hh = len * 0.5;
  const htB = thBot * 0.5;
  const htT = thTop * 0.5;
  const te = teThick * 0.5;
  const front = -0.015;

  const brf = [htB, -hh, front];
  const blf = [-htB, -hh, front];
  const brb = [te, -hh, cBot + 0.02];
  const blb = [-te, -hh, cBot + 0.02];
  const trf = [htT, hh, front];
  const tlf = [-htT, hh, front];
  const trb = [te, hh, cTop + 0.02];
  const tlb = [-te, hh, cTop + 0.02];

  const pos = [];
  pushQuad(pos, brf, trf, trb, brb); // right (+X)
  pushQuad(pos, blf, blb, tlb, tlf); // left (-X)
  pushQuad(pos, blf, tlf, trf, brf); // front (-Z)
  pushQuad(pos, brb, trb, tlb, blb); // back (+Z)
  pushQuad(pos, blf, brf, brb, blb); // bottom (-Y)
  pushQuad(pos, tlf, tlb, trb, trf); // top (+Y)

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.computeVertexNormals();
  return geo;
}

/**
 * Adds a hinge-aligned tapered wedge control surface sitting flush along a swept wing trailing edge.
 * Returns the pivot Group whose `.rotation.x` deflects smoothly around the true swept hinge line.
 */
function addFlushControlSurface(parent, stations, x0, x1, chordFrac, material, mirror = false) {
  const sign = mirror ? -1 : 1;
  const s0 = sampleWingAtX(stations, x0);
  const s1 = sampleWingAtX(stations, x1);

  const c0 = s0.chord * chordFrac;
  const c1 = s1.chord * chordFrac;
  const th0 = s0.thick * s0.chord * 0.54 + 0.014;
  const th1 = s1.thick * s1.chord * 0.54 + 0.014;

  const p0 = new THREE.Vector3(sign * x0, s0.y + s0.camber * 0.25 * s0.chord, s0.zTE - c0);
  const p1 = new THREE.Vector3(sign * x1, s1.y + s1.camber * 0.25 * s1.chord, s1.zTE - c1);

  // Orient local +X consistently from left to right so pivot.rotation.x deflects TE uniformly
  const pLeft = mirror ? p1 : p0;
  const pRight = mirror ? p0 : p1;
  const cLeft = mirror ? c1 : c0;
  const cRight = mirror ? c0 : c1;
  const thLeft = mirror ? th1 : th0;
  const thRight = mirror ? th0 : th1;

  const mid = new THREE.Vector3().addVectors(pLeft, pRight).multiplyScalar(0.5);
  const ex = new THREE.Vector3().subVectors(pRight, pLeft);
  const len = ex.length();
  ex.normalize();

  const zProj = new THREE.Vector3(0, 0, 1).addScaledVector(ex, -ex.z).normalize();
  const ey = new THREE.Vector3().crossVectors(zProj, ex).normalize();
  const basis = new THREE.Matrix4().makeBasis(ex, ey, zProj);

  const alignGroup = new THREE.Group();
  alignGroup.position.copy(mid);
  alignGroup.quaternion.setFromRotationMatrix(basis);

  const pivot = new THREE.Group();
  const mesh = new THREE.Mesh(
    createHorizontalWedgeGeometry(len, cLeft, cRight, thLeft, thRight, 0.016),
    material
  );
  pivot.add(mesh);
  alignGroup.add(pivot);
  parent.add(alignGroup);
  return pivot;
}

/**
 * Adds a hinge-aligned tapered rudder sitting flush along a swept vertical fin trailing edge.
 */
function addFlushRudder(parent, finStations, y0, y1, chordFrac, material) {
  const s0 = sampleFinAtY(finStations, y0);
  const s1 = sampleFinAtY(finStations, y1);

  const c0 = s0.chord * chordFrac;
  const c1 = s1.chord * chordFrac;
  const th0 = s0.thick * s0.chord * 0.54 + 0.014;
  const th1 = s1.thick * s1.chord * 0.54 + 0.014;

  const pBot = new THREE.Vector3(0, y0, s0.zTE - c0);
  const pTop = new THREE.Vector3(0, y1, s1.zTE - c1);
  const mid = new THREE.Vector3().addVectors(pBot, pTop).multiplyScalar(0.5);

  const ey = new THREE.Vector3().subVectors(pTop, pBot);
  const len = ey.length();
  ey.normalize();
  const ez = new THREE.Vector3(0, 0, 1).addScaledVector(ey, -ey.z).normalize();
  const ex = new THREE.Vector3().crossVectors(ey, ez).normalize();
  const basis = new THREE.Matrix4().makeBasis(ex, ey, ez);

  const alignGroup = new THREE.Group();
  alignGroup.position.copy(mid);
  alignGroup.quaternion.setFromRotationMatrix(basis);

  const pivot = new THREE.Group();
  const mesh = new THREE.Mesh(
    createVerticalWedgeGeometry(len, c0, c1, th0, th1, 0.016),
    material
  );
  pivot.add(mesh);
  alignGroup.add(pivot);
  parent.add(alignGroup);
  return pivot;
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
  const carbon = clearcoatMat(0x283038, 0.34, 0.42, 0.55, 0.22, carbonTex ? { map: carbonTex } : {});
  const alloy = mat(0x8898a8, 0.22, 0.88);
  const copper = mat(0xc8743c, 0.30, 0.84);
  const teal = clearcoatMat(0x2ee59d, 0.26, 0.46, 0.85, 0.12);
  const orange = clearcoatMat(0xff6b2b, 0.26, 0.35, 0.88, 0.12);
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
  addBox(g, 0.46, 0.035, 0.94, carbon, 0, -0.06, 0);
  addBox(g, 0.44, 0.035, 0.90, carbon, 0, 0.08, 0);

  // Sculpted aerodynamic top FPV canopy hood fairing
  const hoodGeo = createLoftedFuselageGeometry([
    [-0.46, 0.16, 0.09, 0.04, 0.10, 0.25],
    [-0.24, 0.21, 0.18, 0.05, 0.12, 0.28],
    [0.10, 0.22, 0.20, 0.05, 0.12, 0.24],
    [0.36, 0.16, 0.13, 0.04, 0.10, 0.18],
    [0.48, 0.08, 0.06, 0.03, 0.08, 0.12]
  ], 14);
  g.add(new THREE.Mesh(hoodGeo, clearcoatMat(0x1c242d, 0.24, 0.38, 0.9, 0.1)));
  addBox(g, 0.12, 0.02, 0.46, teal, 0, 0.295, -0.04); // center racing stripe

  // Anodized teal aluminum standoffs between decks
  for (const [sx, sz] of [[-0.19, -0.34], [0.19, -0.34], [-0.19, 0.34], [0.19, 0.34], [-0.19, 0], [0.19, 0]]) {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.14, 8), teal);
    post.position.set(sx, 0.01, sz);
    g.add(post);
  }

  // Flight controller electronics stack + strapped LiPo battery
  addBox(g, 0.28, 0.09, 0.28, mat(0x182b24, 0.5, 0.3), 0, 0.01, 0);
  addBox(g, 0.32, 0.16, 0.48, mat(0x1a2028, 0.55, 0.22), 0, 0.20, 0.12);
  addBox(g, 0.34, 0.032, 0.09, teal, 0, 0.20, 0.01); // battery strap
  addBox(g, 0.34, 0.032, 0.09, teal, 0, 0.20, 0.23);

  // Rear VTX lollipop antenna & receiver T-antenna
  const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 8), rubber);
  stalk.rotation.x = -0.35;
  stalk.position.set(0, 0.16, 0.52);
  g.add(stalk);
  const lollipop = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), clearcoatMat(0xd6453d, 0.26, 0.24));
  lollipop.position.set(0, 0.28, 0.57);
  g.add(lollipop);
  addBox(g, 0.38, 0.015, 0.015, rubber, 0, 0.06, 0.56);

  // Anodized 25°-uptilted DJI O3 FPV lens cage (aligned with high-speed forward flight attitude)
  const o3Cage = new THREE.Group();
  o3Cage.position.set(0, 0.03, -0.45);
  o3Cage.rotation.x = 0.436; // tilt lens UP 25°
  addBox(o3Cage, 0.24, 0.19, 0.16, alloy, 0, 0, 0);
  addBox(o3Cage, 0.025, 0.22, 0.20, orange, -0.125, 0, -0.02);
  addBox(o3Cage, 0.025, 0.22, 0.20, orange, 0.125, 0, -0.02);
  const lensBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.082, 0.12, 20), mat(0x18222c, 0.22, 0.85));
  lensBarrel.rotation.x = Math.PI / 2;
  lensBarrel.position.set(0, 0, -0.10);
  o3Cage.add(lensBarrel);
  const glassLens = new THREE.Mesh(new THREE.CircleGeometry(0.058, 20), glassMat(0x1e5c88, 0.94, { metalness: 0.45 }));
  glassLens.position.set(0, 0, -0.162);
  glassLens.rotation.y = Math.PI;
  o3Cage.add(glassLens);
  g.add(o3Cage);

  // Compact top action cam tucked flush into the hood brow
  addBox(g, 0.17, 0.12, 0.11, mat(0x20262e, 0.32, 0.45), 0, 0.23, -0.28, 0.42, 0, 0);
  const camBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 14), teal);
  camBezel.rotation.x = Math.PI / 2 + 0.42;
  camBezel.position.set(0, 0.255, -0.34);
  g.add(camBezel);

  // 4 chamfered arms, ribbed brushless motors, protective guard rings, 3-blade twisted orange/teal props, skids & LEDs
  const armOffsets = [
    [-0.82, 0.02, -0.76, 0x2ee59d, true],
    [0.82, 0.02, -0.76, 0x2ee59d, true],
    [-0.82, 0.02, 0.76, 0xff453a, false],
    [0.82, 0.02, 0.76, 0xff453a, false]
  ];

  for (const [x, y, z, ledColor, isFront] of armOffsets) {
    const len = Math.hypot(x, z);
    const arm = addBox(g, len, 0.055, 0.11, carbon, x * 0.5, y - 0.03, z * 0.5);
    arm.rotation.y = -Math.atan2(z, x);

    // Skid landing foot under each motor
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.24, 10), rubber);
    foot.position.set(x, y - 0.14, z);
    g.add(foot);

    // Protective CNC motor-mount guard ring (TorusGeometry)
    const guard = new THREE.Mesh(new THREE.TorusGeometry(0.148, 0.016, 8, 22), isFront ? orange : teal);
    guard.rotation.x = Math.PI / 2;
    guard.position.set(x, y + 0.035, z);
    g.add(guard);

    // Brushless motor stator (copper coils) + bell cap
    const stator = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.09, 14), copper);
    stator.position.set(x, y + 0.04, z);
    g.add(stator);
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.112, 0.075, 16), alloy);
    bell.position.set(x, y + 0.095, z);
    g.add(bell);
    const propNut = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.07, 10), isFront ? orange : teal);
    propNut.position.set(x, y + 0.165, z);
    g.add(propNut);

    // 3-blade twisted FPV propeller with orange front / teal rear tips + blur disc
    const discGroup = new THREE.Group();
    discGroup.position.set(x, y + 0.145, z);
    const tipMat = isFront ? orange : teal;
    for (let b = 0; b < 3; b++) {
      const bladePivot = new THREE.Group();
      bladePivot.rotation.y = (b * Math.PI * 2) / 3;
      addBox(bladePivot, 0.34, 0.014, 0.068, mat(0x28323c, 0.32, 0.25), 0.17, 0, 0, 0.22, 0, 0);
      addBox(bladePivot, 0.13, 0.012, 0.060, tipMat, 0.395, 0, 0, 0.28, 0, 0);
      discGroup.add(bladePivot);
    }
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.47, 26), propBlurMat);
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
  const wingTex = createWingTexture({
    base: '#f4c430',
    leColor: '#1e2833',
    wingWalk: true,
    stripeColor: '#162a45',
    seamColor: 'rgba(20, 28, 38, 0.28)',
    weathering: 0.06
  });
  const tailTex = createTailTexture({
    base: '#f4c430',
    accent: '#162a45',
    accent2: '#f0f4f7',
    style: 'ag',
    code: '802'
  });
  const yellow = clearcoatTexMat(livery, 0.30, 0.16, 0.85, 0.12);
  const wingYellow = clearcoatTexMat(wingTex, 0.30, 0.16, 0.82, 0.14, { bumpScale: 0.025 });
  const tailYellow = clearcoatTexMat(tailTex, 0.30, 0.16, 0.82, 0.14, { bumpScale: 0.025 });
  const plainYellow = clearcoatMat(0xf4c430, 0.30, 0.16, 0.85, 0.12);
  const navy = clearcoatMat(0x162a45, 0.32, 0.24, 0.82, 0.14);
  const chrome = mat(0xd2dce4, 0.14, 0.92);
  const darkMetal = mat(0x252b33, 0.45, 0.65);
  const brass = mat(0xb89640, 0.35, 0.78);
  const rubber = mat(0x171b20, 0.88, 0.08);
  const glass = glassMat(0x1b344a, 0.70);

  // Sculpted tapered AT-802 turboprop fuselage
  const fuseGeo = createLoftedFuselageGeometry([
    [-5.05, 0.36, 0.35, 0.35, 0.22],
    [-4.35, 0.60, 0.54, 0.58, 0.24],
    [-2.45, 0.76, 0.72, 0.76, 0.28],
    [-0.45, 0.78, 0.78, 0.76, 0.32],
    [1.65, 0.70, 0.72, 0.64, 0.36],
    [3.85, 0.46, 0.50, 0.44, 0.44],
    [5.65, 0.20, 0.30, 0.22, 0.50]
  ], 22);
  g.add(new THREE.Mesh(fuseGeo, yellow));

  // Anti-glare hood, hopper hatch & ventral chin intake scoop
  addBox(g, 0.86, 0.08, 2.2, mat(0x1b2026, 0.9, 0.08), 0, 0.97, -1.65);
  addBox(g, 0.54, 0.11, 0.60, navy, 0, 1.03, -1.25);
  addBox(g, 0.40, 0.28, 0.95, darkMetal, 0, -0.44, -3.55);

  // Twin curved bent-tube chrome PT6A turboprop exhaust stacks
  for (const side of [-1, 1]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.48, 0.14, -4.08),
      new THREE.Vector3(side * 0.72, 0.12, -3.96),
      new THREE.Vector3(side * 0.90, 0.10, -3.66),
      new THREE.Vector3(side * 0.96, 0.08, -3.28)
    ]);
    const stackGeo = new THREE.TubeGeometry(curve, 14, 0.105, 12, false);
    g.add(new THREE.Mesh(stackGeo, chrome));
    const lip = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.04, 12), mat(0x14181e, 0.85, 0.3));
    lip.rotation.x = Math.PI / 2;
    lip.position.set(side * 0.96, 0.08, -3.28);
    g.add(lip);
  }

  // Tapered framed greenhouse canopy + sloped windshield + rear turtledeck spine + pilot
  const canopyBaseGeo = createLoftedFuselageGeometry([
    [-0.36, 0.48, 0.08, 0.12, 0.94],
    [0.08, 0.56, 0.62, 0.12, 1.02],
    [0.95, 0.54, 0.62, 0.12, 1.02],
    [1.65, 0.44, 0.44, 0.10, 0.94],
    [2.85, 0.28, 0.16, 0.08, 0.82]
  ], 14);
  const turtledeck = new THREE.Mesh(
    createLoftedFuselageGeometry([
      [1.35, 0.48, 0.52, 0.10, 0.96],
      [2.2, 0.38, 0.34, 0.08, 0.86],
      [3.6, 0.24, 0.16, 0.08, 0.74]
    ], 12),
    plainYellow
  );
  g.add(turtledeck);
  g.add(new THREE.Mesh(canopyBaseGeo, glass));
  // Canopy roof cap & framing mullions
  addBox(g, 0.96, 0.06, 1.12, navy, 0, 1.62, 0.58);
  for (const side of [-1, 1]) {
    addStrutBetween(
      g,
      new THREE.Vector3(side * 0.50, 0.98, -0.32),
      new THREE.Vector3(side * 0.46, 1.60, 0.06),
      0.032, 0.038, navy
    );
    addStrutBetween(
      g,
      new THREE.Vector3(side * 0.54, 0.98, 0.62),
      new THREE.Vector3(side * 0.47, 1.60, 0.62),
      0.028, 0.034, navy
    );
    addStrutBetween(
      g,
      new THREE.Vector3(side * 0.48, 0.98, 1.38),
      new THREE.Vector3(side * 0.46, 1.60, 1.12),
      0.032, 0.038, navy
    );
  }
  addBox(g, 0.34, 0.36, 0.22, mat(0x283440, 0.7, 0.1), 0, 1.10, 0.56);
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), mat(0xf0f4f7, 0.25, 0.2));
  helmet.position.set(0, 1.36, 0.56);
  g.add(helmet);

  // Continuous low agricultural NACA airfoil wing from centerline (18.1m span, crisp 13.5%->10.5% thickness)
  const wingStations = [
    { x: 0.0,  y: -0.26, zLE: -1.75, chord: 2.55, thick: 0.135, camber: 0.028, roll: 0.0 },
    { x: 1.6,  y: -0.24, zLE: -1.75, chord: 2.55, thick: 0.135, camber: 0.028, roll: 0.0 },
    { x: 8.6,  y: 0.19,  zLE: -1.52, chord: 1.80, thick: 0.105, camber: 0.025, roll: 0.0 },
    { x: 9.05, y: 0.56,  zLE: -1.35, chord: 1.35, thick: 0.078, camber: 0.015, roll: 0.68 }
  ];

  const ailerons = [];
  const flaps = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    const wGeo = createLoftedWingGeometry(wingStations, mirror, 14);
    g.add(new THREE.Mesh(wGeo, wingYellow));

    const flpPivot = addFlushControlSurface(g, wingStations, 1.65, 4.85, 0.24, navy, mirror);
    flaps.push(flpPivot);

    const ailPivot = addFlushControlSurface(g, wingStations, 4.95, 8.45, 0.22, navy, mirror);
    ailerons.push({ pivot: ailPivot, sign });
  }

  // Stainless underwing spray booms following wing dihedral + drop brackets touching wing underside
  const sprayNozzles = [];
  for (const side of [-1, 1]) {
    const boomY0 = -0.58;
    const boomY1 = -0.18;
    const boomZ = 0.58;
    addStrutBetween(
      g,
      new THREE.Vector3(side * 1.15, boomY0, boomZ),
      new THREE.Vector3(side * 7.8, boomY1, boomZ + 0.12),
      0.036, 0.036, chrome
    );
  }
  for (const sx of [-7.4, -5.8, -4.2, -2.7, -1.45, 1.45, 2.7, 4.2, 5.8, 7.4]) {
    const ax = Math.abs(sx);
    const f = (ax - 1.15) / (7.8 - 1.15);
    const boomY = -0.58 + (0.40 * Math.max(0, Math.min(1, f)));
    const boomZ = 0.58 + 0.12 * Math.max(0, Math.min(1, f));
    const ws = sampleWingAtX(wingStations, ax);
    const wingBotY = ws.y - ws.thick * ws.chord * 0.28;
    addStrutBetween(
      g,
      new THREE.Vector3(sx, boomY, boomZ),
      new THREE.Vector3(sx, wingBotY, boomZ),
      0.022, 0.035, darkMetal
    );
    const noz = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.024, 0.11, 8), brass);
    noz.position.set(sx, boomY - 0.05, boomZ + 0.04);
    noz.rotation.x = 0.52;
    g.add(noz);
    sprayNozzles.push(new THREE.Vector3(sx, boomY - 0.10, boomZ + 0.08));
  }

  // Thin airfoil tailplane + dorsal-filleted agricultural vertical fin + flush elevators & rudder
  const hStations = [
    { x: 0.0, y: 0.50, zLE: 4.55, chord: 1.42, thick: 0.09, camber: 0.0 },
    { x: 3.0, y: 0.50, zLE: 4.92, chord: 0.88, thick: 0.07, camber: 0.0 }
  ];
  const elevators = [];
  for (const mirror of [false, true]) {
    g.add(new THREE.Mesh(createLoftedWingGeometry(hStations, mirror, 10), plainYellow));
    elevators.push(addFlushControlSurface(g, hStations, 0.28, 2.88, 0.30, navy, mirror));
  }

  const finStations = [
    { y: 0.52, zLE: 3.85, chord: 2.30, thick: 0.085 },
    { y: 0.92, zLE: 4.55, chord: 1.65, thick: 0.090 },
    { y: 2.95, zLE: 5.20, chord: 0.96, thick: 0.065 }
  ];
  g.add(new THREE.Mesh(createLoftedVerticalFinGeometry(finStations, 12), tailYellow));
  const rudder = [addFlushRudder(g, finStations, 0.65, 2.88, 0.32, navy)];

  // Heavy taildragger main landing gear with brake hubs + boarding step + tailwheel
  for (const side of [-1, 1]) {
    addStrutBetween(
      g,
      new THREE.Vector3(side * 0.65, -0.35, -1.25),
      new THREE.Vector3(side * 1.72, -1.78, -1.25),
      0.085, 0.14, navy
    );
    addWheelAssembly(g, side * 1.72, -1.78, -1.25, 0.48, 0.34, rubber, chrome);
    addBox(g, 0.30, 0.04, 0.16, darkMetal, side * 0.90, -0.78, 0.55);
  }
  addStrutBetween(g, new THREE.Vector3(0, 0.35, 5.45), new THREE.Vector3(0, -0.45, 5.88), 0.04, 0.055, darkMetal);
  addWheelAssembly(g, 0, -0.45, 5.88, 0.22, 0.15, rubber, chrome);

  // Spinning 5-blade PT6 turboprop with yellow tips & motion blur texture
  const propGroup = new THREE.Group();
  propGroup.position.set(0, 0.22, -5.18);
  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.84, 20), chrome);
  spinner.rotation.x = -Math.PI / 2;
  spinner.position.z = -0.3;
  propGroup.add(spinner);
  for (let i = 0; i < 5; i++) {
    const bp = new THREE.Group();
    bp.rotation.z = (i * Math.PI * 2) / 5;
    addBox(bp, 0.17, 1.38, 0.042, darkMetal, 0, 0.72, 0, 0, 0.32, 0);
    addBox(bp, 0.175, 0.20, 0.045, plainYellow, 0, 1.38, 0, 0, 0.32, 0);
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
    new THREE.Vector3(-9.05, 0.56, -0.68),
    new THREE.Vector3(9.05, 0.56, -0.68),
    new THREE.Vector3(0, 0.92, 6.22),
    new THREE.Vector3(0, 2.98, 5.65)
  );

  g.userData = {
    rotors: [propGroup],
    spinAxis: 'z',
    strobes,
    afterburners: [],
    controlSurfaces: { ailerons, elevators, rudder, flaps, airbrakes: [] },
    wingTips: [new THREE.Vector3(-9.05, 0.56, -0.68), new THREE.Vector3(9.05, 0.56, -0.68)],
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
  const wingTex = createWingTexture({
    base: '#f2f5f8',
    leColor: '#252c35',
    stripeColor: '#cf3e36',
    seamColor: 'rgba(20, 28, 38, 0.24)',
    weathering: 0.04
  });
  const tailTex = createTailTexture({
    base: '#f2f5f8',
    accent: '#cf3e36',
    accent2: '#232c35',
    style: 'ga',
    code: '182'
  });
  const white = clearcoatTexMat(livery, 0.28, 0.12, 0.88, 0.10);
  const wingWhite = clearcoatTexMat(wingTex, 0.28, 0.12, 0.84, 0.12, { bumpScale: 0.025 });
  const tailWhite = clearcoatTexMat(tailTex, 0.28, 0.12, 0.84, 0.12, { bumpScale: 0.025 });
  const plainWhite = clearcoatMat(0xf1f5f8, 0.28, 0.12, 0.88, 0.10);
  const crimson = clearcoatMat(0xcf3e36, 0.30, 0.16, 0.86, 0.12);
  const chrome = mat(0xcfd9e2, 0.14, 0.92);
  const darkMetal = mat(0x262e36, 0.45, 0.65);
  const rubber = mat(0x161a1f, 0.9, 0.06);
  const glass = glassMat(0x1a334c, 0.72);

  // Lofted smooth SkyRanger cabin fuselage (clean tapered nose & cabin crown)
  const fuseGeo = createLoftedFuselageGeometry([
    [-2.78, 0.44, 0.40, 0.38, 0.14],
    [-2.22, 0.66, 0.56, 0.60, 0.16],
    [-1.45, 0.70, 0.68, 0.64, 0.20],
    [-0.95, 0.72, 0.90, 0.66, 0.24],
    [0.65, 0.70, 0.88, 0.64, 0.24],
    [1.85, 0.54, 0.56, 0.48, 0.26],
    [3.45, 0.34, 0.40, 0.32, 0.30],
    [4.65, 0.20, 0.30, 0.22, 0.33],
    [5.40, 0.10, 0.18, 0.12, 0.35]
  ], 24);
  g.add(new THREE.Mesh(fuseGeo, white));

  // Nose cooling intakes + twin exhausts + dorsal whip antenna
  addBox(g, 0.26, 0.16, 0.22, darkMetal, -0.25, 0.18, -2.70);
  addBox(g, 0.26, 0.16, 0.22, darkMetal, 0.25, 0.18, -2.70);
  for (const side of [-1, 1]) {
    const exh = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.52, 8), chrome);
    exh.rotation.x = 0.4;
    exh.position.set(side * 0.28, -0.44, -2.15);
    g.add(exh);
  }
  const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.82, 6), darkMetal);
  ant.rotation.x = -0.35;
  ant.position.set(0, 1.56, 1.35);
  g.add(ant);

  // Flush contoured cabin windshield & side windows (no sticking-out glass brick!)
  const windshield = new THREE.Mesh(
    createLoftedFuselageGeometry([
      [-1.42, 0.62, 0.12, 0.06, 0.72],
      [-0.92, 0.66, 0.36, 0.04, 0.76],
      [-0.15, 0.69, 0.34, 0.02, 0.76]
    ], 14),
    glass
  );
  windshield.position.y = 0.03;
  g.add(windshield);
  for (const side of [-1, 1]) {
    // Flush side cockpit windows tucked cleanly into fuselage contour
    addBox(g, 0.04, 0.42, 1.38, glass, side * 0.695, 0.74, -0.18, 0, 0, side * 0.10);
    // Dark window center pillar
    addBox(g, 0.048, 0.44, 0.06, darkMetal, side * 0.70, 0.74, -0.12, 0, 0, side * 0.10);
  }
  // Tapered pilot silhouettes visible inside
  const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mat(0x283644, 0.4, 0.2));
  helmet.position.set(-0.22, 0.84, -0.42);
  g.add(helmet);

  // Seamless continuous high NACA airfoil wing spanning right over cabin roof (zero center gap!)
  const wingStations = [
    { x: 0.0,  y: 1.10, zLE: -1.45, chord: 1.72, thick: 0.120, camber: 0.028, roll: 0.0 },
    { x: 2.5,  y: 1.17, zLE: -1.45, chord: 1.72, thick: 0.118, camber: 0.028, roll: 0.0 },
    { x: 5.65, y: 1.28, zLE: -1.24, chord: 1.18, thick: 0.098, camber: 0.022, roll: 0.0 },
    { x: 5.98, y: 1.30, zLE: -1.10, chord: 0.80, thick: 0.065, camber: 0.012, roll: 0.10 }
  ];
  const ailerons = [];
  const flaps = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    g.add(new THREE.Mesh(createLoftedWingGeometry(wingStations, mirror, 14), wingWhite));

    // Rounded wingtip cap fairing
    const tipCap = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), crimson);
    tipCap.scale.set(0.55, 0.34, 3.2);
    tipCap.position.set(sign * 5.98, 1.30, -0.72);
    g.add(tipCap);

    // Exact endpoint-to-endpoint streamlined wing strut + jury strut
    const strutBot = new THREE.Vector3(sign * 0.66, -0.24, -0.58);
    const strutTop = new THREE.Vector3(sign * 2.85, 1.14, -0.58);
    addStrutBetween(g, strutBot, strutTop, 0.032, 0.062, darkMetal);
    const midPt = new THREE.Vector3().lerpVectors(strutBot, strutTop, 0.56);
    addStrutBetween(g, midPt, new THREE.Vector3(midPt.x, 1.15, -0.58), 0.018, 0.028, darkMetal);

    flaps.push(addFlushControlSurface(g, wingStations, 0.85, 3.2, 0.25, crimson, mirror));
    const ailPivot = addFlushControlSurface(g, wingStations, 3.3, 5.55, 0.22, crimson, mirror);
    ailerons.push({ pivot: ailPivot, sign });
  }

  // Thin airfoil horizontal stabilizers + classic Cessna swept vertical fin with dorsal strake
  const hStations = [
    { x: 0.0,  y: 0.36, zLE: 4.32, chord: 1.14, thick: 0.09, camber: 0.0 },
    { x: 2.35, y: 0.36, zLE: 4.65, chord: 0.72, thick: 0.07, camber: 0.0 }
  ];
  const elevators = [];
  for (const mirror of [false, true]) {
    g.add(new THREE.Mesh(createLoftedWingGeometry(hStations, mirror, 10), plainWhite));
    elevators.push(addFlushControlSurface(g, hStations, 0.20, 2.25, 0.32, crimson, mirror));
  }

  const finStations = [
    { y: 0.38, zLE: 3.15, chord: 2.22, thick: 0.075 },
    { y: 0.85, zLE: 4.18, chord: 1.38, thick: 0.090 },
    { y: 2.25, zLE: 4.92, chord: 0.74, thick: 0.065 }
  ];
  g.add(new THREE.Mesh(createLoftedVerticalFinGeometry(finStations, 12), tailWhite));
  const rudder = [addFlushRudder(g, finStations, 0.46, 2.18, 0.34, crimson)];

  // Oversized Tundra bush tires & shock struts + tailwheel
  for (const side of [-1, 1]) {
    addStrutBetween(
      g,
      new THREE.Vector3(side * 0.56, -0.32, -0.72),
      new THREE.Vector3(side * 1.48, -1.32, -0.72),
      0.065, 0.11, darkMetal
    );
    addWheelAssembly(g, side * 1.48, -1.32, -0.72, 0.56, 0.40, rubber, chrome);
  }
  addStrutBetween(g, new THREE.Vector3(0, 0.24, 5.05), new THREE.Vector3(0, -0.28, 5.38), 0.032, 0.045, darkMetal);
  addWheelAssembly(g, 0, -0.28, 5.38, 0.19, 0.13, rubber, chrome);

  // Crimson spinner + 2-blade prop + radial blur disc
  const propGroup = new THREE.Group();
  propGroup.position.set(0, 0.16, -2.92);
  const spinner = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.62, 18), crimson);
  spinner.rotation.x = -Math.PI / 2;
  spinner.position.z = -0.22;
  propGroup.add(spinner);
  for (let i = 0; i < 2; i++) {
    const bp = new THREE.Group();
    bp.rotation.z = i * Math.PI;
    addBox(bp, 0.15, 1.15, 0.038, darkMetal, 0, 0.6, 0, 0, 0.28, 0);
    addBox(bp, 0.155, 0.16, 0.04, crimson, 0, 1.12, 0, 0, 0.28, 0);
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
    new THREE.Vector3(-5.98, 1.30, -0.70),
    new THREE.Vector3(5.98, 1.30, -0.70),
    new THREE.Vector3(0, 0.56, 5.66),
    new THREE.Vector3(0, 2.28, 5.25)
  );

  g.userData = {
    rotors: [propGroup],
    spinAxis: 'z',
    strobes,
    afterburners: [],
    controlSurfaces: { ailerons, elevators, rudder, flaps, airbrakes: [] },
    wingTips: [new THREE.Vector3(-5.98, 1.30, -0.70), new THREE.Vector3(5.98, 1.30, -0.70)],
    sprayNozzles: []
  };
  return g;
}

function buildFighterModel() {
  const g = new THREE.Group();
  const stealthTex = createPanelTexture({
    base: '#8c98a6',
    secondary: '#5c6876',
    seamColor: 'rgba(18, 24, 32, 0.34)',
    rivetColor: 'rgba(18, 24, 32, 0.20)',
    weathering: 0.08,
    reg: 'AF-22'
  });
  const wingTex = createWingTexture({
    base: '#8c98a6',
    secondary: '#5c6876',
    ramColor: '#b8c2cc',
    insignia: 'usaf',
    seamColor: 'rgba(18, 24, 32, 0.30)',
    weathering: 0.06
  });
  const tailTex = createTailTexture({
    base: '#8c98a6',
    accent: '#5c6876',
    ramColor: '#b8c2cc',
    style: 'stealth',
    code: 'FF-22'
  });
  const stealth = clearcoatTexMat(stealthTex, 0.34, 0.44, 0.38, 0.32, { bumpScale: 0.04 });
  const wingStealth = clearcoatTexMat(wingTex, 0.34, 0.44, 0.38, 0.32, { bumpScale: 0.03 });
  const tailStealth = clearcoatTexMat(tailTex, 0.34, 0.44, 0.38, 0.32, { bumpScale: 0.03 });
  const plainStealth = clearcoatMat(0x82909e, 0.34, 0.44, 0.38, 0.32);
  const darkSlate = mat(0x3a4450, 0.40, 0.58);
  const ramTrim = mat(0xb8c2cc, 0.38, 0.40);
  const radomeMat = mat(0x606c7a, 0.46, 0.28);
  const titanium = mat(0x9ca6b0, 0.22, 0.88);
  const rubber = mat(0x161a1f, 0.88, 0.08);
  const canopyMat = glassMat(0xd4a448, 0.68, { metalness: 0.45, clearcoat: 1.0 });

  // Chined stealth F-22 lofted fuselage (diamond cross-section)
  const fuseGeo = createLoftedFuselageGeometry([
    [-9.8, 0.12, 0.12, 0.12, 0.0, 0.1],
    [-7.8, 0.65, 0.42, 0.36, 0.04, 0.22],
    [-5.4, 1.15, 0.60, 0.46, 0.06, 0.32],
    [-2.5, 1.56, 0.70, 0.54, 0.08, 0.36],
    [1.5, 1.88, 0.66, 0.54, 0.10, 0.34],
    [4.6, 1.66, 0.56, 0.46, 0.08, 0.28],
    [6.1, 1.38, 0.44, 0.38, 0.08, 0.18]
  ], 24);
  g.add(new THREE.Mesh(fuseGeo, stealth));

  // Sharp radome nose cone & pitot needle
  const radome = new THREE.Mesh(new THREE.ConeGeometry(0.62, 2.55, 18), radomeMat);
  radome.rotation.x = -Math.PI / 2;
  radome.scale.set(1.16, 1, 0.76);
  radome.position.set(0, 0.02, -9.2);
  g.add(radome);
  const pitot = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.028, 1.1, 6), titanium);
  pitot.rotation.x = -Math.PI / 2;
  pitot.position.set(0, 0.02, -10.8);
  g.add(pitot);

  // Sculpted lofted chined caret stealth intakes + tapered twin tail booms
  for (const side of [-1, 1]) {
    const intakeGeo = createLoftedFuselageGeometry([
      [-3.95, 0.40, 0.34, 0.32, -0.02, 0.42],
      [-2.85, 0.49, 0.39, 0.37, 0.0, 0.38],
      [-0.65, 0.50, 0.40, 0.38, 0.02, 0.36],
      [1.15, 0.36, 0.30, 0.26, 0.04, 0.28]
    ], 12);
    const intakeMesh = new THREE.Mesh(intakeGeo, plainStealth);
    intakeMesh.position.x = side * 1.48;
    intakeMesh.rotation.z = side * 0.18;
    g.add(intakeMesh);

    // Swept dark recessed duct lip & sharp boundary-layer splitter plate
    const duct = addBox(g, 0.78, 0.60, 0.24, mat(0x0c1015, 0.85, 0.15), side * 1.48, -0.02, -3.96, -0.18, side * 0.28, side * 0.18);
    void duct;
    addBox(g, 0.055, 0.66, 1.32, ramTrim, side * 1.05, -0.02, -3.52, 0, side * 0.12, side * 0.16);

    // Tapered lofted outer twin chined tail boom flanking the 2D nozzles
    const boomGeo = createLoftedFuselageGeometry([
      [3.2, 0.36, 0.32, 0.24, 0.10, 0.32],
      [4.9, 0.30, 0.26, 0.22, 0.10, 0.36],
      [6.45, 0.16, 0.16, 0.14, 0.10, 0.28],
      [6.95, 0.05, 0.08, 0.06, 0.10, 0.18]
    ], 10);
    const boomMesh = new THREE.Mesh(boomGeo, plainStealth);
    boomMesh.position.x = side * 1.62;
    g.add(boomMesh);
  }

  // Visible pilot & ejection seat inside sculpted gold-tinted teardrop bubble canopy flowing into dorsal spine
  addBox(g, 0.42, 0.54, 0.34, darkSlate, 0, 0.60, -2.95, -0.22, 0, 0);
  const pilotHelmet = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), mat(0xdfe6ec, 0.25, 0.2));
  pilotHelmet.position.set(0, 0.88, -3.12);
  g.add(pilotHelmet);
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), darkSlate);
  visor.position.set(0, 0.90, -3.22);
  g.add(visor);

  const canopyGeo = createLoftedFuselageGeometry([
    [-5.65, 0.14, 0.10, 0.04, 0.56, 0.12],
    [-4.80, 0.58, 0.48, 0.06, 0.62, 0.08],
    [-3.70, 0.78, 0.74, 0.08, 0.66, 0.06],
    [-2.55, 0.74, 0.70, 0.08, 0.66, 0.08],
    [-1.40, 0.58, 0.48, 0.06, 0.62, 0.14],
    [-0.50, 0.36, 0.24, 0.04, 0.56, 0.22]
  ], 20);
  g.add(new THREE.Mesh(canopyGeo, canopyMat));
  // Smooth dorsal fairing spine merging canopy aft into airbrake deck
  const spineGeo = createLoftedFuselageGeometry([
    [-0.85, 0.44, 0.26, 0.06, 0.58, 0.24],
    [0.55, 0.52, 0.22, 0.06, 0.60, 0.28],
    [1.85, 0.46, 0.12, 0.04, 0.62, 0.26]
  ], 14);
  g.add(new THREE.Mesh(spineGeo, plainStealth));
  addBox(g, 1.56, 0.10, 4.45, darkSlate, 0, 0.48, -3.15);

  // Flush dorsal hinged airbrake panel
  const airbrakePivot = new THREE.Group();
  airbrakePivot.position.set(0, 0.68, 1.8);
  addBox(airbrakePivot, 1.32, 0.06, 1.8, darkSlate, 0, 0.03, 0.9);
  g.add(airbrakePivot);

  // Sleek 4-station F-22 Raptor diamond-trapezoidal stealth wing (5.5% -> 3.6% thickness!)
  const wingStations = [
    { x: 0.72, y: 0.08, zLE: -3.60, chord: 7.30, thick: 0.055, camber: 0.008 },
    { x: 1.85, y: 0.06, zLE: -2.20, chord: 5.90, thick: 0.052, camber: 0.008 },
    { x: 4.40, y: 0.04, zLE: 0.25,  chord: 3.45, thick: 0.044, camber: 0.006 },
    { x: 6.95, y: 0.01, zLE: 2.60,  chord: 1.00, thick: 0.036, camber: 0.004 }
  ];
  const ailerons = [];
  const flaps = [];
  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    g.add(new THREE.Mesh(createLoftedWingGeometry(wingStations, mirror, 14), wingStealth));

    flaps.push(addFlushControlSurface(g, wingStations, 2.0, 4.3, 0.17, darkSlate, mirror));
    const ailPivot = addFlushControlSurface(g, wingStations, 4.4, 6.6, 0.20, darkSlate, mirror);
    ailerons.push({ pivot: ailPivot, sign });
  }

  // Swept thin diamond all-moving horizontal stabilators
  const stabStations = [
    { x: 1.15, y: 0.06, zLE: 4.15, chord: 2.35, thick: 0.045, camber: 0.0 },
    { x: 4.30, y: 0.04, zLE: 6.45, chord: 0.82, thick: 0.032, camber: 0.0 }
  ];
  const elevators = [];
  for (const mirror of [false, true]) {
    const elPivot = new THREE.Group();
    const sMid = 5.3;
    elPivot.position.set(0, 0, sMid);
    const localStations = stabStations.map((st) => ({ ...st, zLE: st.zLE - sMid }));
    elPivot.add(new THREE.Mesh(createLoftedWingGeometry(localStations, mirror, 10), wingStealth));
    g.add(elPivot);
    elevators.push(elPivot);
  }

  // Twin canted (28°) thin stealth vertical fins with flush swept rudders
  const finStations = [
    { y: 0.0,  zLE: 3.10, chord: 2.75, thick: 0.050 },
    { y: 2.45, zLE: 5.15, chord: 0.95, thick: 0.036 }
  ];
  const rudder = [];
  for (const side of [-1, 1]) {
    const finGrp = new THREE.Group();
    finGrp.position.set(side * 1.48, 0.34, 0);
    finGrp.rotation.z = -side * 0.489;
    finGrp.add(new THREE.Mesh(createLoftedVerticalFinGeometry(finStations, 12), tailStealth));
    rudder.push(addFlushRudder(finGrp, finStations, 0.16, 2.34, 0.24, darkSlate));
    g.add(finGrp);
  }

  // Iconic twin 2D rectangular thrust-vectoring stealth nozzles + live-vectoring paddles + afterburners
  const afterburners = [];
  const tvcPaddles = [];
  for (const side of [-1, 1]) {
    const nx = side * 0.72;
    const ny = 0.06;
    // Outer shroud housing
    addBox(g, 1.12, 0.68, 1.05, darkSlate, nx, ny, 6.22);
    // Upper & lower sculpted titanium vectoring paddles (pivoted at nozzle hinge z=6.42)
    const upperPivot = new THREE.Group();
    upperPivot.position.set(nx, ny + 0.26, 6.42);
    addBox(upperPivot, 1.00, 0.10, 0.68, titanium, 0, 0, 0.30, -0.10, 0, 0);
    g.add(upperPivot);
    const lowerPivot = new THREE.Group();
    lowerPivot.position.set(nx, ny - 0.26, 6.42);
    addBox(lowerPivot, 1.00, 0.10, 0.68, titanium, 0, 0, 0.30, 0.10, 0, 0);
    g.add(lowerPivot);
    tvcPaddles.push(upperPivot, lowerPivot);
    // Side sawtooth chevron fairings
    addBox(g, 0.12, 0.56, 0.62, ramTrim, nx - 0.52, ny, 6.62);
    addBox(g, 0.12, 0.56, 0.62, ramTrim, nx + 0.52, ny, 6.62);
    // Recessed dark rectangular exhaust throat
    addBox(g, 0.86, 0.38, 0.22, mat(0x10141a, 0.85, 0.3), nx, ny, 6.66);

    const flame = new THREE.Group();
    flame.position.set(nx, ny, 6.82);
    const outer = new THREE.Mesh(
      new THREE.ConeGeometry(0.38, 4.6, 16),
      new THREE.MeshBasicMaterial({ color: 0xff7b29, transparent: true, opacity: 0.80 })
    );
    outer.rotation.x = Math.PI / 2;
    outer.scale.set(1.25, 1, 0.72);
    outer.position.z = 2.3;
    flame.add(outer);
    const inner = new THREE.Mesh(
      new THREE.ConeGeometry(0.22, 2.9, 14),
      new THREE.MeshBasicMaterial({ color: 0xc2ecff, transparent: true, opacity: 0.94 })
    );
    inner.rotation.x = Math.PI / 2;
    inner.scale.set(1.2, 1, 0.7);
    inner.position.z = 1.45;
    flame.add(inner);
    flame.scale.set(1, 1, 0.15);
    flame.visible = false;
    g.add(flame);
    afterburners.push(flame);
  }

  // Retractable tricycle gear with oleo struts & wheel hubs
  const gearGroup = new THREE.Group();
  addBox(gearGroup, 0.16, 1.9, 0.20, titanium, 0, -1.05, -5.0);
  addBox(gearGroup, 0.08, 0.55, 0.16, titanium, 0, -1.45, -4.85, 0.5, 0, 0);
  addWheelAssembly(gearGroup, 0, -2.02, -5.0, 0.34, 0.22, rubber, titanium);
  for (const side of [-1, 1]) {
    addBox(gearGroup, 0.20, 1.95, 0.24, titanium, side * 1.95, -1.05, 1.35);
    addBox(gearGroup, 0.34, 0.80, 0.08, plainStealth, side * 2.15, -0.85, 1.35);
    addWheelAssembly(gearGroup, side * 1.95, -2.0, 1.35, 0.46, 0.32, rubber, titanium);
  }
  gearGroup.visible = false;
  g.add(gearGroup);

  const strobes = addNavAndStrobes(
    g,
    new THREE.Vector3(-6.95, 0.02, 2.95),
    new THREE.Vector3(6.95, 0.02, 2.95),
    new THREE.Vector3(0, 0.22, 6.45),
    new THREE.Vector3(2.62, 2.55, 5.45)
  );

  g.userData = {
    rotors: [],
    strobes,
    afterburners,
    gearGroup,
    controlSurfaces: { ailerons, elevators, rudder, flaps, airbrakes: [airbrakePivot], tvcPaddles },
    wingTips: [new THREE.Vector3(-6.95, 0.02, 2.95), new THREE.Vector3(6.95, 0.02, 2.95)],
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
  const wingTex = createWingTexture({
    base: '#e4e9ee',
    leColor: '#cfd7df',
    corogard: true,
    seamColor: 'rgba(20, 28, 38, 0.26)',
    weathering: 0.05
  });
  const tailTex = createTailTexture({
    base: '#1b5a96',
    accent: '#d9a441',
    accent2: '#f2f5f8',
    leColor: '#cfd7df',
    style: 'airliner',
    code: '737X'
  });
  const fuseMat = clearcoatTexMat(livery, 0.24, 0.14, 0.88, 0.10, { bumpScale: 0.025, emissiveIntensity: 0.32 });
  const wingMat = clearcoatTexMat(wingTex, 0.28, 0.20, 0.72, 0.16, { bumpScale: 0.03 });
  const tailMat = clearcoatTexMat(tailTex, 0.26, 0.16, 0.85, 0.12, { bumpScale: 0.025 });
  const pearl = clearcoatMat(0xf2f5f8, 0.22, 0.14, 0.90, 0.09);
  const cobalt = clearcoatMat(0x1b5a96, 0.26, 0.20, 0.86, 0.11);
  const chrome = mat(0xd4dce4, 0.12, 0.94);
  const darkMetal = mat(0x28323c, 0.42, 0.65);
  const rubber = mat(0x161a1f, 0.9, 0.06);
  const glass = glassMat(0x12263a, 0.92, { metalness: 0.35 });

  // Smooth lofted ogive-to-tailcone 737 fuselage (32 radial segments)
  const fuseGeo = createLoftedFuselageGeometry([
    [-15.6, 0.22, 0.22, 0.22, -0.35],
    [-14.6, 1.05, 0.85, 0.95, -0.25],
    [-12.6, 1.80, 1.62, 1.70, -0.05],
    [-9.0, 1.92, 1.92, 1.88, 0.0],
    [7.5, 1.92, 1.92, 1.88, 0.0],
    [13.2, 1.44, 1.48, 1.28, 0.22],
    [17.6, 0.50, 0.58, 0.44, 0.52],
    [18.8, 0.24, 0.24, 0.22, 0.56] // APU exhaust cone
  ], 32);
  g.add(new THREE.Mesh(fuseGeo, fuseMat));

  // Sculpted belly wing-to-body fairing canoe
  const bellyGeo = createLoftedFuselageGeometry([
    [-5.4, 0.4, 0.35, 0.35, -1.32],
    [-3.8, 1.88, 0.85, 0.82, -1.25],
    [2.6, 1.88, 0.85, 0.82, -1.25],
    [4.8, 0.5, 0.35, 0.35, -1.32]
  ], 20);
  g.add(new THREE.Mesh(bellyGeo, pearl));

  // Flush contoured multi-pane cockpit windshield visor + 6-pane Boeing 737 mullion ribs
  const visorGeo = createLoftedFuselageGeometry([
    [-13.95, 0.88, 0.32, 0.02, 0.46],
    [-13.30, 1.38, 0.48, 0.02, 0.62],
    [-12.55, 1.66, 0.46, 0.02, 0.72]
  ], 18);
  g.add(new THREE.Mesh(visorGeo, glass));
  const mullionMat = mat(0xdce3ea, 0.32, 0.22);
  // Center windshield post
  addStrutBetween(g, new THREE.Vector3(0, 0.78, -13.96), new THREE.Vector3(0, 1.18, -13.26), 0.032, 0.035, mullionMat);
  for (const side of [-1, 1]) {
    // Left/Right windshield divider posts creating authentic 6-pane brow
    addStrutBetween(g, new THREE.Vector3(side * 0.62, 0.68, -13.84), new THREE.Vector3(side * 0.78, 1.10, -13.22), 0.030, 0.034, mullionMat);
    addStrutBetween(g, new THREE.Vector3(side * 1.12, 0.66, -13.48), new THREE.Vector3(side * 1.24, 1.08, -13.06), 0.030, 0.034, mullionMat);
    addStrutBetween(g, new THREE.Vector3(side * 1.48, 0.72, -12.95), new THREE.Vector3(side * 1.56, 1.10, -12.66), 0.032, 0.034, mullionMat);
  }
  const radome = new THREE.Mesh(new THREE.SphereGeometry(0.92, 18, 14), mat(0x222c36, 0.38, 0.22));
  radome.scale.set(0.92, 0.80, 1.15);
  radome.position.set(0, -0.26, -14.88);
  g.add(radome);
  const satcom = new THREE.Mesh(new THREE.SphereGeometry(0.68, 14, 10), pearl);
  satcom.scale.set(0.75, 0.44, 2.15);
  satcom.position.set(0, 1.98, -3.5);
  g.add(satcom);

  // Seamless 6-station swept supercritical wing with Yehudi kink & integral curved Blended Winglet!
  const wingStations = [
    { x: 0.0,   y: -0.78, zLE: -4.2, chord: 6.40, thick: 0.125, camber: 0.022, roll: 0.0 },
    { x: 1.85,  y: -0.68, zLE: -3.9, chord: 6.10, thick: 0.118, camber: 0.022, roll: 0.0 },
    { x: 5.80,  y: -0.28, zLE: -1.6, chord: 4.50, thick: 0.102, camber: 0.024, roll: 0.0 },
    { x: 15.60, y: 0.67,  zLE: 4.3,  chord: 1.65, thick: 0.084, camber: 0.022, roll: 0.0 },
    { x: 16.35, y: 1.38,  zLE: 5.1,  chord: 1.25, thick: 0.072, camber: 0.015, roll: 0.68 },
    { x: 16.95, y: 2.85,  zLE: 6.1,  chord: 0.78, thick: 0.058, camber: 0.008, roll: 1.35 }
  ];

  const ailerons = [];
  const flaps = [];
  const airbrakes = [];
  const rotors = [];
  const fanTex = createTurbineFanTexture();
  const fanMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    map: fanTex || null
  });

  // Reusable sculpted oval CFM turbofan cowling geometry
  const cowlingGeo = createLoftedFuselageGeometry([
    [-2.05, 1.04, 1.02, 0.90, 0.0],
    [-1.65, 1.22, 1.20, 1.04, 0.0],
    [-0.4,  1.26, 1.24, 1.08, 0.0],
    [1.15,  1.16, 1.15, 1.02, 0.0],
    [2.05,  0.96, 0.96, 0.88, 0.0]
  ], 22);

  // Reusable contoured airfoil engine pylon shape (side YZ profile extruded along X)
  const pylonShape = new THREE.Shape();
  pylonShape.moveTo(-1.1, 0.0);    // front bottom meeting nacelle top
  pylonShape.lineTo(1.7, 0.0);     // aft bottom
  pylonShape.lineTo(2.4, 0.65);    // aft top meeting wing underside
  pylonShape.lineTo(-0.4, 0.65);   // front top sweeping into wing LE
  pylonShape.closePath();
  const pylonGeo = new THREE.ExtrudeGeometry(pylonShape, { depth: 0.36, bevelEnabled: false });
  pylonGeo.center();
  pylonGeo.rotateY(Math.PI / 2); // now shape X maps along local Z? Wait: verify!
  // After rotateY(+PI/2), shape +X maps to -Z! Flip sign via rotateY(-PI/2) so shape +X maps to +Z (aft).
  pylonGeo.rotateY(Math.PI);

  for (const mirror of [false, true]) {
    const sign = mirror ? -1 : 1;
    g.add(new THREE.Mesh(createLoftedWingGeometry(wingStations, mirror, 16), wingMat));

    // Ventral scimitar strake smoothly angled below the winglet elbow
    const strakeStations = [
      { x: 15.62, y: 0.62, zLE: 4.55, chord: 1.32, thick: 0.068, camber: 0.0, roll: -0.95 },
      { x: 16.45, y: -0.22, zLE: 5.45, chord: 0.64, thick: 0.052, camber: 0.0, roll: -1.15 }
    ];
    g.add(new THREE.Mesh(createLoftedWingGeometry(strakeStations, mirror, 8), cobalt));

    // Underwing streamlined flap-track canoes positioned directly from sampled wing geometry
    for (const fx of [4.4, 8.2, 11.8]) {
      const ws = sampleWingAtX(wingStations, fx);
      const podY = ws.y - ws.thick * ws.chord * 0.42 - 0.14;
      const podZ = ws.zTE - 0.35;
      const podGeo = createLoftedFuselageGeometry([
        [-1.35, 0.06, 0.08, 0.08, 0],
        [-0.2,  0.19, 0.22, 0.18, 0],
        [0.95,  0.13, 0.14, 0.12, 0],
        [1.65,  0.04, 0.05, 0.05, 0]
      ], 10);
      const pod = new THREE.Mesh(podGeo, pearl);
      pod.position.set(sign * fx, podY, podZ);
      g.add(pod);
    }

    // Flush swept inboard & outboard trailing flaps + aileron
    flaps.push(addFlushControlSurface(g, wingStations, 2.0, 5.7, 0.21, pearl, mirror));
    flaps.push(addFlushControlSurface(g, wingStations, 5.9, 11.2, 0.23, pearl, mirror));
    const ailPivot = addFlushControlSurface(g, wingStations, 11.4, 15.3, 0.22, pearl, mirror);
    ailerons.push({ pivot: ailPivot, sign });

    // Flush upper-wing spoiler panels (airbrakes) aligned to swept chord
    const sp0 = sampleWingAtX(wingStations, 6.2);
    const sp1 = sampleWingAtX(wingStations, 10.6);
    const spZ0 = sp0.zLE + sp0.chord * 0.56;
    const spZ1 = sp1.zLE + sp1.chord * 0.56;
    const spY0 = sp0.y + (sp0.camber + sp0.thick * 0.44) * sp0.chord + 0.025;
    const spY1 = sp1.y + (sp1.camber + sp1.thick * 0.44) * sp1.chord + 0.025;
    const pL = new THREE.Vector3(mirror ? -10.6 : 6.2, mirror ? spY1 : spY0, mirror ? spZ1 : spZ0);
    const pR = new THREE.Vector3(mirror ? -6.2 : 10.6, mirror ? spY0 : spY1, mirror ? spZ0 : spZ1);
    const spMid = new THREE.Vector3().addVectors(pL, pR).multiplyScalar(0.5);
    const spEx = new THREE.Vector3().subVectors(pR, pL);
    const spLen = spEx.length();
    spEx.normalize();
    const spEz = new THREE.Vector3(0, 0, 1).addScaledVector(spEx, -spEx.z).normalize();
    const spEy = new THREE.Vector3().crossVectors(spEz, spEx).normalize();
    const spAlign = new THREE.Group();
    spAlign.position.copy(spMid);
    spAlign.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(spEx, spEy, spEz));
    const spPivot = new THREE.Group();
    addBox(spPivot, spLen, 0.04, 0.62, darkMetal, 0, 0.01, 0.31);
    spAlign.add(spPivot);
    g.add(spAlign);
    airbrakes.push(spPivot);

    // High-bypass CFM turbofan nacelle mounted forward of wing LE on contoured airfoil pylon
    const nacX = sign * 5.80;
    const nacY = -1.92;
    const nacZ = -3.35;
    const pylon = new THREE.Mesh(pylonGeo, pearl);
    pylon.position.set(nacX, -0.78, -2.15);
    g.add(pylon);

    const cowling = new THREE.Mesh(cowlingGeo, pearl);
    cowling.position.set(nacX, nacY, nacZ);
    g.add(cowling);

    // Polished chrome intake lip ring
    const lip = new THREE.Mesh(new THREE.TorusGeometry(1.03, 0.14, 12, 24), chrome);
    lip.position.set(nacX, nacY, nacZ - 1.98);
    lip.scale.set(1.0, 0.96, 1.0);
    g.add(lip);

    // Recessed spinning compressor fan blades facing forward (-Z)
    const fanGrp = new THREE.Group();
    fanGrp.position.set(nacX, nacY, nacZ - 1.86);
    const fanDisc = new THREE.Mesh(new THREE.CircleGeometry(1.00, 22), fanMat);
    fanDisc.rotation.y = Math.PI;
    fanGrp.add(fanDisc);
    g.add(fanGrp);
    rotors.push(fanGrp);

    // Rear bypass core & titanium exhaust cone
    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.40, 1.55, 16), darkMetal);
    core.rotation.x = Math.PI / 2;
    core.position.set(nacX, nacY, nacZ + 2.42);
    g.add(core);
  }

  // Swept horizontal stabilizers & tall cobalt/gold vertical tailfin with dorsal fillet
  const hStations = [
    { x: 0.35, y: 0.68, zLE: 13.6, chord: 3.35, thick: 0.090, camber: 0.0 },
    { x: 6.90, y: 1.32, zLE: 17.2, chord: 1.15, thick: 0.065, camber: 0.0 }
  ];
  const elevators = [];
  for (const mirror of [false, true]) {
    g.add(new THREE.Mesh(createLoftedWingGeometry(hStations, mirror, 12), pearl));
    elevators.push(addFlushControlSurface(g, hStations, 0.55, 6.72, 0.28, pearl, mirror));
  }

  const finStations = [
    { y: 1.25, zLE: 11.4, chord: 6.40, thick: 0.088 },
    { y: 2.00, zLE: 12.6, chord: 5.00, thick: 0.095 },
    { y: 7.85, zLE: 16.9, chord: 1.75, thick: 0.065 }
  ];
  g.add(new THREE.Mesh(createLoftedVerticalFinGeometry(finStations, 14), tailMat));
  const rudPivot = addFlushRudder(g, finStations, 1.85, 7.65, 0.26, cobalt);

  // Retractable heavy dual-wheel tricycle gear bogies
  const gearGroup = new THREE.Group();
  addBox(gearGroup, 0.30, 2.20, 0.30, chrome, 0, -2.05, -10.8);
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
    new THREE.Vector3(-15.95, 0.88, 4.95),
    new THREE.Vector3(15.95, 0.88, 4.95),
    new THREE.Vector3(0, 0.65, 18.9),
    new THREE.Vector3(0, 2.02, -0.8),
    new THREE.Vector3(0, -2.06, -1.8)
  );

  g.userData = {
    rotors,
    spinAxis: 'z',
    strobes,
    afterburners: [],
    gearGroup,
    controlSurfaces: { ailerons, elevators, rudder: [rudPivot], flaps, airbrakes },
    wingTips: [new THREE.Vector3(-16.95, 2.85, 6.75), new THREE.Vector3(16.95, 2.85, 6.75)],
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
      // Positive rotation.x deflects +Z trailing edge DOWN; right bank (+1) lifts right TE UP (-0.34)
      const target = -rollIn * 0.34 * a.sign;
      a.pivot.rotation.x += (target - a.pivot.rotation.x) * Math.min(1, dt * 12);
    }
    for (const el of controlSurfaces.elevators || []) {
      const target = -pitchIn * 0.32;
      el.rotation.x += (target - el.rotation.x) * Math.min(1, dt * 12);
    }
    for (const rud of controlSurfaces.rudder || []) {
      const target = yawIn * 0.34;
      rud.rotation.y += (target - rud.rotation.y) * Math.min(1, dt * 12);
    }
    for (const flp of controlSurfaces.flaps || []) {
      // Flaps deflect DOWN (+rotation.x)
      flp.rotation.x += (flapTarget - flp.rotation.x) * Math.min(1, dt * 5);
    }
    for (const ab of controlSurfaces.airbrakes || []) {
      ab.rotation.x += (-brakeTarget - ab.rotation.x) * Math.min(1, dt * 8);
    }
    for (const paddle of controlSurfaces.tvcPaddles || []) {
      const target = pitchIn * 0.28;
      paddle.rotation.x += (target - paddle.rotation.x) * Math.min(1, dt * 12);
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
