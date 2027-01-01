import * as THREE from 'three';
import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import { latLonToTile } from '../geo/projection.js';

const OSM_ZOOM = 14;
const TILEJSON_URL = 'https://tiles.openfreemap.org/planet';

export function pickBuildingHeight(props = {}) {
  const raw = Number(props.render_height ?? props.height ?? 0);
  if (Number.isFinite(raw) && raw > 1) return Math.min(560, raw);
  const levels = Number(props.levels ?? props['building:levels'] ?? 0);
  if (Number.isFinite(levels) && levels > 0) return Math.min(420, levels * 3.6);
  return 10;
}

export function pickBuildingColor(props = {}, height = 10) {
  if (typeof props.colour === 'string' && /^#[0-9a-fA-F]{6}$/.test(props.colour)) {
    const c = new THREE.Color(props.colour);
    return [c.r, c.g, c.b];
  }
  if (height > 90) return [0.46, 0.56, 0.68]; // Supertall glass curtain wall
  if (height > 45) return [0.58, 0.64, 0.72]; // High-rise steel & glass
  if (height > 20) return [0.74, 0.73, 0.70]; // Mid-rise stone/concrete
  return [0.78, 0.75, 0.71]; // Low-rise urban/residential
}

function hashSeed(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function createWindowTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cctx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bctx = bumpCanvas.getContext('2d');

  const emitCanvas = document.createElement('canvas');
  emitCanvas.width = size;
  emitCanvas.height = size;
  const ectx = emitCanvas.getContext('2d');

  // Concrete/stone mullions & spandrel bands (matte roughness ~0.85)
  cctx.fillStyle = '#c8cfd8';
  cctx.fillRect(0, 0, size, size);
  rctx.fillStyle = '#d8d8d8';
  rctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#a0a0a0';
  bctx.fillRect(0, 0, size, size);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, size, size);

  const cols = 8;
  const rows = 8;
  const cellW = size / cols;
  const cellH = size / rows;

  // Floor slab spandrel bands
  for (let r = 0; r < rows; r++) {
    const sy = r * cellH;
    cctx.fillStyle = '#aab4c0';
    cctx.fillRect(0, sy, size, 10);
    bctx.fillStyle = '#c0c0c0';
    bctx.fillRect(0, sy, size, 10);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const rnd = hashSeed(r * 17 + c * 31 + 1.3);
      const x = c * cellW + 7;
      const y = r * cellH + 13;
      const w = cellW - 14;
      const h = cellH - 20;

      // Subtle architectural curtain-wall tint variation + interior blind shading
      const grad = cctx.createLinearGradient(x, y, x, y + h);
      if (rnd > 0.55) {
        grad.addColorStop(0, '#5a728c');
        grad.addColorStop(0.6, '#394c60');
        grad.addColorStop(1, '#2a3848');
      } else if (rnd > 0.25) {
        grad.addColorStop(0, '#495d70');
        grad.addColorStop(1, '#2c3a46');
      } else {
        grad.addColorStop(0, '#6a7a8a');
        grad.addColorStop(1, '#44505e');
      }
      cctx.fillStyle = grad;
      cctx.fillRect(x, y, w, h);

      // Subtle vertical window mullion
      cctx.fillStyle = '#9aa4b0';
      cctx.fillRect(x + w * 0.5 - 1, y, 2, h);

      // Low roughness (~0.14) on reflective glass panes
      rctx.fillStyle = '#242424';
      rctx.fillRect(x, y, w, h);

      // Recessed window bump depth
      bctx.fillStyle = '#505050';
      bctx.fillRect(x, y, w, h);

      if (rnd > 0.58) {
        ectx.fillStyle = rnd > 0.82 ? '#ffe4aa' : '#ffd080';
        ectx.fillRect(x + 2, y + 2, w - 4, h - 4);
      }
    }
  }

  const mk = (canvas, srgb = true) => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  };

  return {
    map: mk(colorCanvas, true),
    roughnessMap: mk(roughCanvas, false),
    bumpMap: mk(bumpCanvas, false),
    emissiveMap: mk(emitCanvas, true)
  };
}

function createRunwayTexture() {
  const w = 256;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Asphalt base
  ctx.fillStyle = '#25292e';
  ctx.fillRect(0, 0, w, h);

  // Subtle asphalt grain stripes
  for (let i = 0; i < 400; i++) {
    const gx = Math.random() * w;
    const gy = Math.random() * h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(gx, gy, 4 + Math.random() * 6, 8 + Math.random() * 14);
  }

  // Side edge stripes
  ctx.fillStyle = '#e7edf2';
  ctx.fillRect(10, 0, 6, h);
  ctx.fillRect(w - 16, 0, 6, h);

  // Threshold piano keys (both ends)
  for (let end = 0; end < 2; end++) {
    const y = end === 0 ? 18 : h - 86;
    for (let k = 0; k < 6; k++) {
      const kx = 28 + k * 34;
      ctx.fillRect(kx, y, 20, 68);
    }
    // Touchdown zone bars
    const tzY = end === 0 ? 148 : h - 208;
    ctx.fillRect(46, tzY, 36, 60);
    ctx.fillRect(w - 82, tzY, 36, 60);
  }

  // Dashed centerline
  ctx.fillStyle = '#f0f4f7';
  for (let y = 110; y < h - 110; y += 64) {
    ctx.fillRect(w * 0.5 - 4, y, 8, 36);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

function mergeColoredParts(parts) {
  const totalLen = parts.reduce((acc, p) => acc + p.pos.length, 0);
  const totalUvLen = parts.reduce((acc, p) => acc + p.uv.length, 0);
  const pos = new Float32Array(totalLen);
  const norm = new Float32Array(totalLen);
  const col = new Float32Array(totalLen);
  const uv = new Float32Array(totalUvLen);
  let off = 0;
  let uvOff = 0;
  for (const p of parts) {
    pos.set(p.pos, off);
    norm.set(p.norm, off);
    col.set(p.col, off);
    uv.set(p.uv, uvOff);
    off += p.pos.length;
    uvOff += p.uv.length;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geo;
}

function pushColoredGeom(parts, geom, r, g, b, tx = 0, ty = 0, tz = 0) {
  const g2 = geom.index ? geom.toNonIndexed() : geom.clone();
  g2.translate(tx, ty, tz);
  const pos = g2.attributes.position.array;
  const norm = g2.attributes.normal.array;
  const srcUv = g2.attributes.uv?.array;
  const uv = new Float32Array((pos.length / 3) * 2);
  if (srcUv && srcUv.length === uv.length) {
    uv.set(srcUv);
  } else {
    for (let i = 0, j = 0; i < pos.length; i += 3, j += 2) {
      uv[j] = pos[i] * 0.14;
      uv[j + 1] = pos[i + 1] * 0.14 + pos[i + 2] * 0.14;
    }
  }
  const col = new Float32Array(pos.length);
  for (let i = 0; i < pos.length; i += 3) {
    col[i] = r;
    col[i + 1] = g;
    col[i + 2] = b;
  }
  parts.push({ pos, norm, col, uv });
  g2.dispose();
  geom.dispose();
}

function createTreeGeometry() {
  // Organic 4-tier conifer with slightly tapered trunk & layered shaded boughs
  const parts = [];
  pushColoredGeom(parts, new THREE.CylinderGeometry(0.38, 0.78, 5.2, 7), 0.42, 0.30, 0.20, 0, 2.6, 0);
  pushColoredGeom(parts, new THREE.ConeGeometry(4.8, 7.0, 9), 0.56, 0.70, 0.54, 0.15, 6.8, -0.1);
  pushColoredGeom(parts, new THREE.ConeGeometry(4.0, 6.6, 9), 0.66, 0.80, 0.62, -0.12, 9.8, 0.12);
  pushColoredGeom(parts, new THREE.ConeGeometry(3.0, 5.8, 8), 0.76, 0.90, 0.72, 0.08, 12.6, -0.05);
  pushColoredGeom(parts, new THREE.ConeGeometry(1.9, 4.6, 7), 0.86, 0.98, 0.80, 0, 15.0, 0);
  return mergeColoredParts(parts);
}

function createDeciduousTreeGeometry() {
  // Natural multi-cluster broad-leaf park/valley tree
  const parts = [];
  pushColoredGeom(parts, new THREE.CylinderGeometry(0.35, 0.68, 5.4, 7), 0.46, 0.34, 0.24, 0, 2.7, 0);
  pushColoredGeom(parts, new THREE.IcosahedronGeometry(3.8, 1), 0.70, 0.84, 0.62, 0.0, 7.6, 0.0);
  pushColoredGeom(parts, new THREE.IcosahedronGeometry(2.8, 1), 0.78, 0.92, 0.68, 2.0, 6.9, 1.0);
  pushColoredGeom(parts, new THREE.IcosahedronGeometry(2.7, 1), 0.62, 0.76, 0.56, -1.9, 6.8, -1.2);
  pushColoredGeom(parts, new THREE.IcosahedronGeometry(2.5, 1), 0.84, 0.98, 0.72, -0.4, 9.2, 0.5);
  return mergeColoredParts(parts);
}

function createRockGeometry() {
  // Faceted granite boulder / outcrop mesh for natural terrain & canyon passes
  const g = new THREE.DodecahedronGeometry(3.6, 1);
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const n = 0.78 + 0.38 * hashSeed(Math.round(x * 13) * 19 + Math.round(y * 17) * 23 + Math.round(z * 11) * 31);
    pos.setXYZ(i, x * n * 1.25, y * n * 0.72, z * n * 1.1);
  }
  g.computeVertexNormals();
  const non = g.toNonIndexed();
  g.dispose();
  const pArr = non.attributes.position.array;
  const pLen = pArr.length;
  const col = new Float32Array(pLen);
  const uv = new Float32Array((pLen / 3) * 2);
  for (let i = 0, j = 0; i < pLen; i += 3, j += 2) {
    const px = pArr[i], py = pArr[i + 1], pz = pArr[i + 2];
    const shade = 0.58 + Math.max(0, Math.min(0.28, (py + 2) * 0.06));
    col[i] = shade * 1.02;
    col[i + 1] = shade * 0.99;
    col[i + 2] = shade * 0.95;
    uv[j] = (px + pz) * 0.12;
    uv[j + 1] = py * 0.14;
  }
  non.setAttribute('color', new THREE.BufferAttribute(col, 3));
  non.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return non;
}

function pointInRing(px, py, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i].x, yi = ring[i].y;
    const xj = ring[j].x, yj = ring[j].y;
    const intersect = yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

export class OsmWorldManager {
  constructor(scene, origin, terrainManager, { isMobile = false } = {}) {
    this.scene = scene;
    this.origin = origin;
    this.terrain = terrainManager;
    this.isMobile = isMobile;
    this.enabled = true;

    this.group = new THREE.Group();
    this.group.name = 'OsmWorld';
    this.scene.add(this.group);

    this.curatedGroup = new THREE.Group();
    this.curatedGroup.name = 'CuratedRunway';
    this.group.add(this.curatedGroup);

    this.tileTemplate = null;
    this.templatePromise = null;
    this.tiles = new Map();
    this.maxCache = isMobile ? 20 : 32;
    this.activeFetches = 0;
    this.maxConcurrent = 6;
    this.frameCounter = 0;
    this.lastUpdate = -Infinity;
    this.curatedRunway = null;
    this.osmRunways = [];

    // Shared PBR architectural facade materials & textures
    const winTex = createWindowTextures();
    this.buildingMat = new THREE.MeshStandardMaterial({
      map: winTex.map,
      roughnessMap: winTex.roughnessMap,
      bumpMap: winTex.bumpMap,
      bumpScale: 0.35,
      emissive: new THREE.Color(0xffd285),
      emissiveMap: winTex.emissiveMap,
      emissiveIntensity: 0.08,
      vertexColors: true,
      roughness: 1.0,
      metalness: 0.32,
      envMapIntensity: 0.9
    });

    this.runwayTex = createRunwayTexture();
    this.runwayMat = new THREE.MeshStandardMaterial({
      map: this.runwayTex,
      roughness: 0.88,
      metalness: 0.05,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2
    });
    this.apronMat = new THREE.MeshStandardMaterial({
      color: 0x333940,
      roughness: 0.92,
      metalness: 0.04,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });

    this.treeGeo = createTreeGeometry();
    this.deciduousGeo = createDeciduousTreeGeometry();
    this.rockGeo = createRockGeometry();
    this.treeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.88,
      metalness: 0.0
    });
    this.rockMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.94,
      metalness: 0.02
    });

    this.lightBulbGeo = new THREE.SphereGeometry(0.95, 6, 6);
    this.edgeLightMat = new THREE.MeshBasicMaterial({ color: 0xfff0b3 });
    this.redLightMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 });
    this.whiteLightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    this._ensureTileTemplate();
    this._loadAiTextures();
  }

  _loadAiTextures() {
    if (typeof window === 'undefined' || typeof Image === 'undefined') return;
    const loader = new THREE.TextureLoader();
    loader.load(
      './ai-assets/tex/facade-glass.webp',
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.anisotropy = 4;
        const old = this.buildingMat.map;
        this.buildingMat.map = tex;
        this.buildingMat.needsUpdate = true;
        old?.dispose();
      },
      undefined,
      () => {}
    );
    loader.load(
      './ai-assets/tex/runway-asphalt.webp',
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        const old = this.runwayMat.map;
        this.runwayMat.map = tex;
        this.runwayTex = tex;
        this.runwayMat.needsUpdate = true;
        old?.dispose();
      },
      undefined,
      () => {}
    );
    loader.load(
      './ai-assets/tex/foliage-canopy.webp',
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.anisotropy = 4;
        const old = this.treeMat.map;
        this.treeMat.map = tex;
        this.treeMat.needsUpdate = true;
        old?.dispose();
      },
      undefined,
      () => {}
    );
    loader.load(
      './ai-assets/tex/cliff-rock.webp',
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.anisotropy = 4;
        const old = this.rockMat.map;
        this.rockMat.map = tex;
        this.rockMat.needsUpdate = true;
        old?.dispose();
      },
      undefined,
      () => {}
    );
  }

  setBiome(biome) {
    if (!biome) return;
    if (typeof biome.rockColor === 'string') {
      this.rockMat.color.set(biome.rockColor);
    }
    if (Array.isArray(biome.foliageTint) && biome.foliageTint.length >= 3) {
      this.treeMat.color.setRGB(biome.foliageTint[0], biome.foliageTint[1], biome.foliageTint[2]);
    }
  }

  async _ensureTileTemplate() {
    if (this.tileTemplate) return this.tileTemplate;
    if (this.templatePromise) return this.templatePromise;

    this.templatePromise = (async () => {
      try {
        const res = await fetch(TILEJSON_URL, { mode: 'cors' });
        if (!res.ok) return null;
        const json = await res.json();
        const url = json?.tiles?.[0];
        if (typeof url === 'string' && url.includes('{z}')) {
          this.tileTemplate = url;
          return url;
        }
      } catch {
        // Offline / blocked — gracefully keep curated runways only
      }
      return null;
    })();
    return this.templatePromise;
  }

  setEnabled(enabled) {
    this.enabled = Boolean(enabled);
    this.group.visible = this.enabled;
  }

  setNightFactor(factor) {
    const f = Math.max(0, Math.min(1, factor));
    this.buildingMat.emissiveIntensity = 0.05 + f * 1.15;
    this.edgeLightMat.color.setHex(f > 0.3 ? 0xffe488 : 0xfff3d1);
  }

  clearAll() {
    for (const entry of this.tiles.values()) {
      this._disposeEntry(entry);
    }
    this.tiles.clear();
    this.osmRunways = [];
    this.clearCuratedRunway();
  }

  clearCuratedRunway() {
    while (this.curatedGroup.children.length > 0) {
      const child = this.curatedGroup.children.pop();
      child.geometry?.dispose();
      if (child.material && child.material !== this.runwayMat && child.material !== this.apronMat && child.material !== this.edgeLightMat && child.material !== this.redLightMat && child.material !== this.whiteLightMat) {
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
      }
    }
    this.curatedRunway = null;
  }

  _sampleRunwayDeckElev(r, fallbackElev = 0) {
    const hdgRad = (r.headingDeg * Math.PI) / 180;
    const fwdX = Math.sin(hdgRad);
    const fwdZ = -Math.cos(hdgRad);
    const len = r.lengthM || 3200;
    const pStart = this.origin.latLonToLocal(r.lat, r.lon, fallbackElev);
    const e0 = this.terrain.getElevationAt(r.lat, r.lon);
    if (!e0.loaded) return { loaded: false, elevation: fallbackElev };
    const startElev = e0.elevation;

    const llMid = this.origin.localToLatLon(pStart.x + fwdX * (len * 0.5), pStart.z + fwdZ * (len * 0.5));
    const eMid = this.terrain.getElevationAt(llMid.lat, llMid.lon);
    const midElev = eMid.loaded ? eMid.elevation : startElev;

    const llEnd = this.origin.localToLatLon(pStart.x + fwdX * len, pStart.z + fwdZ * len);
    const eEnd = this.terrain.getElevationAt(llEnd.lat, llEnd.lon);
    const endElev = eEnd.loaded ? eEnd.elevation : startElev;

    return {
      loaded: true,
      elevation: Math.min(startElev + 25, Math.max(startElev, midElev, endElev))
    };
  }

  buildCuratedRunway(runwaySpec, fallbackElev = 0) {
    this.clearCuratedRunway();
    if (!runwaySpec) return;

    const elevInfo = this._sampleRunwayDeckElev(runwaySpec, fallbackElev);
    const elev = elevInfo.loaded ? elevInfo.elevation : fallbackElev;
    const len = runwaySpec.lengthM || 3200;
    const wid = runwaySpec.widthM || 56;
    const hdgRad = (-runwaySpec.headingDeg * Math.PI) / 180;

    const local = this.origin.latLonToLocal(runwaySpec.lat, runwaySpec.lon, elev);
    const rwyGroup = new THREE.Group();
    rwyGroup.position.set(local.x, elev + 0.85, local.z);
    rwyGroup.rotation.y = hdgRad;

    // Runway starts at threshold (z = 0) and runs forward along -Z
    const stripGeo = new THREE.PlaneGeometry(wid, len);
    stripGeo.rotateX(-Math.PI / 2);
    const strip = new THREE.Mesh(stripGeo, this.runwayMat);
    strip.position.set(0, 0, -len * 0.5);
    rwyGroup.add(strip);

    // Shoulder apron around runway
    const shoulderGeo = new THREE.PlaneGeometry(wid + 36, len + 120);
    shoulderGeo.rotateX(-Math.PI / 2);
    const shoulder = new THREE.Mesh(shoulderGeo, this.apronMat);
    shoulder.position.set(0, -0.25, -len * 0.5);
    rwyGroup.add(shoulder);

    // Runway edge lights
    const countPerSide = Math.max(8, Math.floor(len / 120));
    const lights = new THREE.InstancedMesh(this.lightBulbGeo, this.edgeLightMat, countPerSide * 2);
    const dummy = new THREE.Object3D();
    let idx = 0;
    for (let i = 0; i < countPerSide; i++) {
      const z = -i * (len / (countPerSide - 1));
      for (const side of [-1, 1]) {
        dummy.position.set(side * (wid * 0.5 + 2.5), 0.9, z);
        dummy.scale.setScalar(1);
        dummy.updateMatrix();
        lights.setMatrixAt(idx++, dummy.matrix);
      }
    }
    lights.instanceMatrix.needsUpdate = true;
    rwyGroup.add(lights);

    // PAPI glide-slope lights (2 white + 2 red near threshold left)
    for (let p = 0; p < 4; p++) {
      const bulb = new THREE.Mesh(this.lightBulbGeo, p < 2 ? this.whiteLightMat : this.redLightMat);
      bulb.position.set(-wid * 0.5 - 12 - p * 6, 1.3, -240);
      bulb.scale.setScalar(1.3);
      rwyGroup.add(bulb);
    }

    // Small Air Traffic Control Tower off to the right side of runway
    const towerMat = new THREE.MeshStandardMaterial({ color: 0xc9d1da, roughness: 0.5 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x264866, roughness: 0.1, metalness: 0.85, emissive: 0x1a3852, emissiveIntensity: 0.45 });
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(10, 34, 10), towerMat);
    shaft.position.set(wid * 0.5 + 78, 17, -len * 0.35);
    rwyGroup.add(shaft);
    const cab = new THREE.Mesh(new THREE.CylinderGeometry(9.5, 7, 7, 8), glassMat);
    cab.position.set(wid * 0.5 + 78, 37.5, -len * 0.35);
    rwyGroup.add(cab);
    const roof = new THREE.Mesh(new THREE.CylinderGeometry(10.5, 10.5, 1.6, 8), towerMat);
    roof.position.set(wid * 0.5 + 78, 41.8, -len * 0.35);
    rwyGroup.add(roof);

    this.curatedGroup.add(rwyGroup);
    this.curatedRunway = {
      ...runwaySpec,
      elevation: elev,
      group: rwyGroup,
      lengthM: len,
      widthM: wid
    };
  }

  _disposeEntry(entry) {
    entry.abort?.abort();
    if (entry.group) {
      this.group.remove(entry.group);
      entry.group.traverse((obj) => {
        if (
          obj.geometry &&
          obj.geometry !== this.treeGeo &&
          obj.geometry !== this.deciduousGeo &&
          obj.geometry !== this.rockGeo &&
          obj.geometry !== this.lightBulbGeo
        ) {
          obj.geometry.dispose();
        }
      });
      entry.group = null;
    }
    entry.colliders = null;
    this.osmRunways = this.osmRunways.filter((r) => r.tileKey !== entry.key);
  }

  repositionAll(origin) {
    this.origin = origin;
    if (this.curatedRunway?.group) {
      const p = this.origin.latLonToLocal(this.curatedRunway.lat, this.curatedRunway.lon, this.curatedRunway.elevation);
      this.curatedRunway.group.position.set(p.x, this.curatedRunway.elevation + 0.85, p.z);
    }
    for (const entry of this.tiles.values()) {
      if (!entry.group || !entry.boundsRef) continue;
      const b = this.origin.tileBoundsLocal(OSM_ZOOM, entry.x, entry.y);
      entry.group.position.set(b.centerX, 0, b.centerZ);
      entry.tileCenter = { x: b.centerX, z: b.centerZ };
    }
  }

  isInsideRunwayCorridor(wx, wz, padAlong = 220, padAcross = 55) {
    if (!this.curatedRunway) return false;
    const r = this.curatedRunway;
    const p = this.origin.latLonToLocal(r.lat, r.lon, r.elevation || 0);
    const dx = wx - p.x;
    const dz = wz - p.z;
    const hdgRad = (r.headingDeg * Math.PI) / 180;
    const fwdX = Math.sin(hdgRad);
    const fwdZ = -Math.cos(hdgRad);
    const rightX = Math.cos(hdgRad);
    const rightZ = Math.sin(hdgRad);
    const along = dx * fwdX + dz * fwdZ;
    const across = dx * rightX + dz * rightZ;
    return along >= -padAlong && along <= r.lengthM + padAlong && Math.abs(across) <= r.widthM * 0.5 + padAcross;
  }

  /**
   * Checks sphere-vs-building AABB collisions & rooftop landing across loaded nearby OSM tiles.
   * Returns { hit, onRoof, roofY, pushX, pushZ, normalX, normalZ } or null.
   */
  checkBuildingCollision(wx, wy, wz, radius = 1.6, gearHeight = 0.5) {
    if (!this.enabled) return null;
    let bestRoof = null;
    let hitRes = null;
    const feetY = wy - gearHeight;

    for (const entry of this.tiles.values()) {
      if (!entry.colliders?.length || !entry.tileCenter) continue;
      const lx = wx - entry.tileCenter.x;
      const lz = wz - entry.tileCenter.z;
      // Fast tile rejection (> 1.8km away)
      if (Math.abs(lx) > 1800 || Math.abs(lz) > 1800) continue;

      for (let i = 0; i < entry.colliders.length; i++) {
        const c = entry.colliders[i];
        if (
          lx + radius < c.minX ||
          lx - radius > c.maxX ||
          lz + radius < c.minZ ||
          lz - radius > c.maxZ
        ) {
          continue;
        }
        // Rooftop landing band
        if (lx >= c.minX - 0.5 && lx <= c.maxX + 0.5 && lz >= c.minZ - 0.5 && lz <= c.maxZ + 0.5) {
          if (feetY >= c.topY - 2.6 && feetY <= c.topY + 1.8) {
            if (!bestRoof || c.topY > bestRoof) bestRoof = c.topY;
            continue;
          }
        }
        // Wall side collision
        if (wy < c.topY - 1.2 && wy > c.baseY - 2.0) {
          const dLeft = lx + radius - c.minX;
          const dRight = c.maxX - (lx - radius);
          const dNorth = lz + radius - c.minZ;
          const dSouth = c.maxZ - (lz - radius);
          const minD = Math.min(dLeft, dRight, dNorth, dSouth);
          if (minD === dLeft) hitRes = { hit: true, pushX: -dLeft, pushZ: 0, normalX: -1, normalZ: 0 };
          else if (minD === dRight) hitRes = { hit: true, pushX: dRight, pushZ: 0, normalX: 1, normalZ: 0 };
          else if (minD === dNorth) hitRes = { hit: true, pushX: 0, pushZ: -dNorth, normalX: 0, normalZ: -1 };
          else hitRes = { hit: true, pushX: 0, pushZ: dSouth, normalX: 0, normalZ: 1 };
        }
      }
    }
    if (bestRoof !== null) {
      return { hit: false, onRoof: true, roofY: bestRoof, pushX: 0, pushZ: 0, normalX: 0, normalZ: 1 };
    }
    return hitRes;
  }

  getRunwayInfoAt(x, z) {
    if (this.curatedRunway) {
      const r = this.curatedRunway;
      const p = this.origin.latLonToLocal(r.lat, r.lon, r.elevation);
      const dx = x - p.x;
      const dz = z - p.z;
      const hdgRad = (r.headingDeg * Math.PI) / 180;
      // Rotate delta into runway frame (along = distance forward along heading)
      const fwdX = Math.sin(hdgRad);
      const fwdZ = -Math.cos(hdgRad);
      const rightX = Math.cos(hdgRad);
      const rightZ = Math.sin(hdgRad);
      const along = dx * fwdX + dz * fwdZ;
      const across = dx * rightX + dz * rightZ;
      if (along >= -150 && along <= r.lengthM + 180 && Math.abs(across) <= r.widthM * 0.85) {
        return {
          onRunway: true,
          elevation: r.elevation + 0.85,
          headingDeg: r.headingDeg,
          label: `${r.icao} ${r.rwyName}`
        };
      }
    }
    if (this.osmRunways?.length) {
      for (const seg of this.osmRunways) {
        const sx = seg.x1 - seg.x0;
        const sz = seg.z1 - seg.z0;
        const segLen = Math.hypot(sx, sz);
        if (segLen < 8) continue;
        const ux = sx / segLen;
        const uz = sz / segLen;
        const dx = x - seg.x0;
        const dz = z - seg.z0;
        const along = dx * ux + dz * uz;
        const across = Math.abs(-dx * uz + dz * ux);
        if (along >= -40 && along <= segLen + 40 && across <= 34) {
          const hdg = ((Math.atan2(ux, -uz) * 180) / Math.PI + 360) % 360;
          return {
            onRunway: true,
            elevation: seg.elev,
            headingDeg: hdg,
            label: 'OSM RWY'
          };
        }
      }
    }
    return { onRunway: false, elevation: 0, headingDeg: 0, label: '' };
  }

  update(aircraftPos, lat, lon, aglMeters, nowMs = performance.now()) {
    if (!this.enabled) return;
    this.frameCounter += 1;
    if (nowMs - this.lastUpdate < 450) return;
    this.lastUpdate = nowMs;

    // Update curated runway elevation once real terrain finishes streaming
    if (this.curatedRunway) {
      const ground = this._sampleRunwayDeckElev(this.curatedRunway, this.curatedRunway.elevation);
      if (ground.loaded && Math.abs(ground.elevation - this.curatedRunway.elevation) > 1.5) {
        this.curatedRunway.elevation = ground.elevation;
        const p = this.origin.latLonToLocal(this.curatedRunway.lat, this.curatedRunway.lon, ground.elevation);
        this.curatedRunway.group.position.set(p.x, ground.elevation + 0.85, p.z);
      }
    }

    if (!this.tileTemplate || aglMeters > 3800) return;

    const center = latLonToTile(lat, lon, OSM_ZOOM);
    const radius = this.isMobile ? 1 : 2;
    const wanted = [];
    for (let dy = -radius; dy <= radius; dy++) {
      for (let dx = -radius; dx <= radius; dx++) {
        const dist = Math.hypot(dx, dy);
        if (!this.isMobile && dist > 2.05) continue;
        wanted.push({ x: center.x + dx, y: center.y + dy, dist });
      }
    }
    wanted.sort((a, b) => a.dist - b.dist);

    for (const w of wanted) {
      const n = Math.pow(2, OSM_ZOOM);
      if (w.y < 0 || w.y >= n) continue;
      const wx = ((w.x % n) + n) % n;
      const key = `${OSM_ZOOM}/${wx}/${w.y}`;
      const existing = this.tiles.get(key);
      if (existing) {
        existing.lastUsed = this.frameCounter;
        continue;
      }
      if (this.activeFetches >= this.maxConcurrent) break;

      const bounds = this.origin.tileBoundsLocal(OSM_ZOOM, wx, w.y);
      const centerLL = this.origin.localToLatLon(bounds.centerX, bounds.centerZ);
      const elevCheck = this.terrain.getElevationAt(centerLL.lat, centerLL.lon);
      if (!elevCheck.loaded) continue;

      const entry = {
        key,
        x: wx,
        y: w.y,
        lastUsed: this.frameCounter,
        abort: new AbortController(),
        group: null,
        colliders: null,
        tileCenter: { x: bounds.centerX, z: bounds.centerZ },
        boundsRef: bounds
      };
      this.tiles.set(key, entry);
      this._fetchTile(entry);
    }

    // Evict stale OSM tiles
    if (this.tiles.size > this.maxCache) {
      const victims = Array.from(this.tiles.values())
        .filter((e) => e.lastUsed < this.frameCounter - 3)
        .sort((a, b) => a.lastUsed - b.lastUsed);
      while (this.tiles.size > this.maxCache && victims.length > 0) {
        const v = victims.shift();
        this._disposeEntry(v);
        this.tiles.delete(v.key);
      }
    }
  }

  async _fetchTile(entry) {
    this.activeFetches += 1;
    try {
      const url = this.tileTemplate
        .replace('{z}', String(OSM_ZOOM))
        .replace('{x}', String(entry.x))
        .replace('{y}', String(entry.y));
      const res = await fetch(url, { mode: 'cors', signal: entry.abort.signal });
      if (!res.ok) return;
      const buf = await res.arrayBuffer();
      if (entry.abort.signal.aborted || this.tiles.get(entry.key) !== entry) return;

      const vt = new VectorTile(new PbfReader(new Uint8Array(buf)));
      const tileGroup = this._buildTileGroup(vt, entry);
      if (!tileGroup) return;
      entry.group = tileGroup;
      this.group.add(tileGroup);
    } catch {
      // Ignore network/abort errors gracefully
    } finally {
      this.activeFetches -= 1;
    }
  }

  _buildTileGroup(vt, entry) {
    const b = this.origin.tileBoundsLocal(OSM_ZOOM, entry.x, entry.y);
    const tileGroup = new THREE.Group();
    tileGroup.position.set(b.centerX, 0, b.centerZ);
    entry.tileCenter = { x: b.centerX, z: b.centerZ };
    const colliders = [];

    const toLocalTile = (pt, extent) => ({
      x: (pt.x / extent - 0.5) * b.width,
      z: (pt.y / extent - 0.5) * b.depth
    });

    const sampleGroundWorld = (lx, lz) => {
      const ll = this.origin.localToLatLon(b.centerX + lx, b.centerZ + lz);
      return this.terrain.getElevationAt(ll.lat, ll.lon).elevation;
    };

    const runwaySegments = [];
    const buildingPolys = [];

    // 1. OSM Aeroway Runways & Aprons
    if (vt.layers.aeroway) {
      const layer = vt.layers.aeroway;
      for (let i = 0; i < layer.length; i++) {
        const f = layer.feature(i);
        const cls = f.properties.class;
        if (cls !== 'runway' && cls !== 'taxiway' && cls !== 'apron') continue;
        const geom = f.loadGeometry();
        if (f.type === 2 && cls === 'runway') {
          for (const line of geom) {
            if (line.length < 2) continue;
            for (let k = 0; k < line.length - 1; k++) {
              const p0 = toLocalTile(line[k], f.extent);
              const p1 = toLocalTile(line[k + 1], f.extent);
              const segLen = Math.hypot(p1.x - p0.x, p1.z - p0.z);
              if (segLen < 8) continue;
              const mx = (p0.x + p1.x) * 0.5;
              const mz = (p0.z + p1.z) * 0.5;
              const y = sampleGroundWorld(mx, mz) + 0.65;
              const geo = new THREE.PlaneGeometry(46, segLen + 2);
              geo.rotateX(-Math.PI / 2);
              const mesh = new THREE.Mesh(geo, this.runwayMat);
              mesh.position.set(mx, y, mz);
              mesh.rotation.y = Math.atan2(p1.x - p0.x, p1.z - p0.z);
              tileGroup.add(mesh);
              runwaySegments.push([p0, p1]);
              this.osmRunways.push({
                tileKey: entry.key,
                x0: b.centerX + p0.x,
                z0: b.centerZ + p0.z,
                x1: b.centerX + p1.x,
                z1: b.centerZ + p1.z,
                elev: y
              });
            }
          }
        } else if (f.type === 3 && (cls === 'apron' || cls === 'runway')) {
          const ring = geom[0];
          if (!ring || ring.length < 4) continue;
          const pts = ring.slice(0, -1).map((pt) => toLocalTile(pt, f.extent));
          const c2d = pts.map((p) => new THREE.Vector2(p.x, p.z));
          const tris = THREE.ShapeUtils.triangulateShape(c2d, []);
          if (!tris.length) continue;
          const pos = new Float32Array(tris.length * 9);
          let ptr = 0;
          const baseY = sampleGroundWorld(pts[0].x, pts[0].z) + 0.45;
          for (const [a, c, d] of tris) {
            for (const idx of [a, d, c]) {
              pos[ptr++] = pts[idx].x;
              pos[ptr++] = baseY;
              pos[ptr++] = pts[idx].z;
            }
          }
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
          g.computeVertexNormals();
          tileGroup.add(new THREE.Mesh(g, cls === 'runway' ? this.runwayMat : this.apronMat));
        }
      }
    }

    // 2. Merged 3D City Buildings + Rooftop Mechanical Penthouses (1 draw call per tile!)
    if (vt.layers.building) {
      const layer = vt.layers.building;
      const items = [];
      for (let i = 0; i < layer.length; i++) {
        const f = layer.feature(i);
        if (f.type !== 3 || f.properties.hide_3d) continue;
        const height = pickBuildingHeight(f.properties);
        items.push({ f, height });
      }
      items.sort((a, b2) => b2.height - a.height);
      const cap = this.isMobile ? 360 : 820;
      const chosen = items.slice(0, cap);

      const posArr = [];
      const normArr = [];
      const uvArr = [];
      const colArr = [];

      const pushQuad = (a, b2, c, d, nx, ny, nz, cr, cg, cb, uMax = 1, vMax = 1) => {
        const verts = [
          [a[0], a[1], a[2], 0, 0],
          [b2[0], b2[1], b2[2], uMax, 0],
          [c[0], c[1], c[2], uMax, vMax],
          [a[0], a[1], a[2], 0, 0],
          [c[0], c[1], c[2], uMax, vMax],
          [d[0], d[1], d[2], 0, vMax]
        ];
        for (const [vx, vy, vz, uu, vv] of verts) {
          posArr.push(vx, vy, vz);
          normArr.push(nx, ny, nz);
          uvArr.push(uu, vv);
          colArr.push(cr, cg, cb);
        }
      };

      for (const { f, height } of chosen) {
        const geom = f.loadGeometry();
        const outer = geom[0];
        if (!outer || outer.length < 4) continue;
        const pts = outer.slice(0, -1).map((pt) => toLocalTile(pt, f.extent));
        if (pts.length < 3) continue;

        let cx = 0, cz = 0;
        let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
        for (const p of pts) {
          cx += p.x;
          cz += p.z;
          if (p.x < minX) minX = p.x;
          if (p.x > maxX) maxX = p.x;
          if (p.z < minZ) minZ = p.z;
          if (p.z > maxZ) maxZ = p.z;
        }
        cx /= pts.length;
        cz /= pts.length;
        const spanW = maxX - minX;
        const spanD = maxZ - minZ;
        const bboxArea = spanW * spanD;
        const minH = Number(f.properties.render_min_height) || 0;

        // Filter thin/floating OSM bridge slivers (e.g., Golden Gate vertical parts artifact)
        if ((bboxArea < 16 && height > 30) || (minH > height * 0.6 && bboxArea < 180)) {
          continue;
        }

        // Keep curated runway approach/departure corridor completely free of buildings & colliders
        if (
          this.isInsideRunwayCorridor(b.centerX + cx, b.centerZ + cz) ||
          this.isInsideRunwayCorridor(b.centerX + minX, b.centerZ + minZ) ||
          this.isInsideRunwayCorridor(b.centerX + maxX, b.centerZ + minZ) ||
          this.isInsideRunwayCorridor(b.centerX + minX, b.centerZ + maxZ) ||
          this.isInsideRunwayCorridor(b.centerX + maxX, b.centerZ + maxZ)
        ) {
          continue;
        }

        const baseElev = sampleGroundWorld(cx, cz);
        // Filter detached floating bridge/road segments over open bay water (e.g. Golden Gate slivers)
        if ((baseElev <= 1.2 && minH > 3) || (baseElev <= 0.5 && bboxArea < 2400 && height < 90)) {
          continue;
        }
        const yBot = minH > 0 ? baseElev + minH : baseElev - 6;
        const yTop = baseElev + height;
        const [cr, cg, cb] = pickBuildingColor(f.properties, height);

        buildingPolys.push({ cx, cz, pts: outer });
        colliders.push({
          minX,
          maxX,
          minZ,
          maxZ,
          baseY: baseElev,
          topY: yTop
        });

        // Side walls
        for (let k = 0; k < pts.length; k++) {
          const p0 = pts[k];
          const p1 = pts[(k + 1) % pts.length];
          const ex = p1.x - p0.x;
          const ez = p1.z - p0.z;
          const elen = Math.hypot(ex, ez);
          if (elen < 0.5) continue;
          const nx = ez / elen;
          const nz = -ex / elen;
          const uMax = elen / 22;
          const vMax = (yTop - yBot) / 22;
          pushQuad(
            [p0.x, yBot, p0.z],
            [p1.x, yBot, p1.z],
            [p1.x, yTop, p1.z],
            [p0.x, yTop, p0.z],
            nx, 0, nz, cr, cg, cb, uMax, vMax
          );
        }

        // Roof triangulation
        const c2d = pts.map((p) => new THREE.Vector2(p.x, p.z));
        let tris = [];
        try {
          tris = THREE.ShapeUtils.triangulateShape(c2d, []);
        } catch {
          tris = [];
        }
        for (const [i0, i1, i2] of tris) {
          for (const idx of [i0, i2, i1]) {
            const pt = pts[idx];
            posArr.push(pt.x, yTop, pt.z);
            normArr.push(0, 1, 0);
            uvArr.push(0.02, 0.02);
            colArr.push(cr * 0.78, cg * 0.78, cb * 0.82);
          }
        }

        // Rooftop mechanical penthouse / parapet trim on taller structures
        if (height > 18 && spanW > 9 && spanD > 9) {
          const pw = Math.min(spanW * 0.42, 22);
          const pd = Math.min(spanD * 0.42, 22);
          const ph = Math.min(9, 2.8 + height * 0.03);
          const px0 = cx - pw * 0.5, px1 = cx + pw * 0.5;
          const pz0 = cz - pd * 0.5, pz1 = cz + pd * 0.5;
          const pr = cr * 0.74, pg = cg * 0.74, pb = cb * 0.78;
          pushQuad([px0, yTop, pz1], [px1, yTop, pz1], [px1, yTop + ph, pz1], [px0, yTop + ph, pz1], 0, 0, 1, pr, pg, pb, 0.5, 0.25);
          pushQuad([px1, yTop, pz0], [px0, yTop, pz0], [px0, yTop + ph, pz0], [px1, yTop + ph, pz0], 0, 0, -1, pr, pg, pb, 0.5, 0.25);
          pushQuad([px0, yTop, pz0], [px0, yTop, pz1], [px0, yTop + ph, pz1], [px0, yTop + ph, pz0], -1, 0, 0, pr, pg, pb, 0.5, 0.25);
          pushQuad([px1, yTop, pz1], [px1, yTop, pz0], [px1, yTop + ph, pz0], [px1, yTop + ph, pz1], 1, 0, 0, pr, pg, pb, 0.5, 0.25);
          pushQuad([px0, yTop + ph, pz1], [px1, yTop + ph, pz1], [px1, yTop + ph, pz0], [px0, yTop + ph, pz0], 0, 1, 0, pr * 0.9, pg * 0.9, pb * 0.92, 0.02, 0.02);
        }
      }

      if (posArr.length > 0) {
        const bGeo = new THREE.BufferGeometry();
        bGeo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
        bGeo.setAttribute('normal', new THREE.Float32BufferAttribute(normArr, 3));
        bGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvArr, 2));
        bGeo.setAttribute('color', new THREE.Float32BufferAttribute(colArr, 3));
        const mesh = new THREE.Mesh(bGeo, this.buildingMat);
        tileGroup.add(mesh);
      }
    }
    entry.colliders = colliders;

    // 3. Natural Layered Conifer & Broad-Leaf Trees + Granite Rock Boulders
    const maxTrees = this.isMobile ? 200 : 420;
    const coniferMatrices = [];
    const coniferColors = [];
    const leafMatrices = [];
    const leafColors = [];
    const dummy = new THREE.Object3D();

    const scatterLayer = (layer) => {
      if (!layer) return;
      for (let i = 0; i < layer.length && coniferMatrices.length + leafMatrices.length < maxTrees; i++) {
        const f = layer.feature(i);
        const cls = f.properties.class;
        const isPark = cls === 'park' || f.layer === 'park';
        if (f.type !== 3 || (cls !== 'wood' && cls !== 'forest' && !isPark)) {
          continue;
        }
        const geom = f.loadGeometry();
        const ring = geom[0];
        if (!ring || ring.length < 4) continue;
        let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
        for (const p of ring) {
          if (p.x < minX) minX = p.x;
          if (p.x > maxX) maxX = p.x;
          if (p.y < minY) minY = p.y;
          if (p.y > maxY) maxY = p.y;
        }
        const areaFrac = ((maxX - minX) * (maxY - minY)) / (f.extent * f.extent);
        const attempts = Math.min(56, Math.max(5, Math.round(areaFrac * 220)));

        for (let k = 0; k < attempts && coniferMatrices.length + leafMatrices.length < maxTrees; k++) {
          const rx = minX + hashSeed(i * 97 + k * 13 + entry.x) * (maxX - minX);
          const ry = minY + hashSeed(i * 53 + k * 29 + entry.y) * (maxY - minY);
          if (!pointInRing(rx, ry, ring)) continue;

          const lp = toLocalTile({ x: rx, y: ry }, f.extent);
          const wx = b.centerX + lp.x;
          const wz = b.centerZ + lp.z;
          const elev = sampleGroundWorld(lp.x, lp.z);
          if (elev < 3 || elev > 2800) continue;

          if (this.getRunwayInfoAt(wx, wz).onRunway) continue;
          let nearRwy = false;
          for (const [a, c] of runwaySegments) {
            if (Math.hypot((a.x + c.x) * 0.5 - lp.x, (a.z + c.z) * 0.5 - lp.z) < 95) {
              nearRwy = true;
              break;
            }
          }
          if (nearRwy) continue;
          if (buildingPolys.some((bp) => Math.hypot(bp.cx - lp.x, bp.cz - lp.z) < 22)) continue;

          const sc = 0.8 + hashSeed(i * 19 + k * 41) * 1.2;
          dummy.position.set(lp.x, elev - 1.0, lp.z);
          dummy.rotation.set(0, hashSeed(k * 71) * Math.PI * 2, 0);
          dummy.scale.set(sc, sc * (0.85 + hashSeed(k * 17) * 0.5), sc);
          dummy.updateMatrix();
          const tint = 0.82 + hashSeed(i + k * 7) * 0.34;
          const useLeaf = isPark || hashSeed(i * 31 + k * 19) > 0.62;
          if (useLeaf) {
            leafMatrices.push(dummy.matrix.clone());
            leafColors.push(new THREE.Color(tint, tint * 1.04, tint * 0.90));
          } else {
            coniferMatrices.push(dummy.matrix.clone());
            coniferColors.push(new THREE.Color(tint * 0.95, tint * 1.06, tint * 0.94));
          }
        }
      }
    };

    scatterLayer(vt.layers.landcover);
    scatterLayer(vt.layers.park);

    if (coniferMatrices.length > 0) {
      const trees = new THREE.InstancedMesh(this.treeGeo, this.treeMat, coniferMatrices.length);
      for (let i = 0; i < coniferMatrices.length; i++) {
        trees.setMatrixAt(i, coniferMatrices[i]);
        trees.setColorAt(i, coniferColors[i]);
      }
      trees.instanceMatrix.needsUpdate = true;
      if (trees.instanceColor) trees.instanceColor.needsUpdate = true;
      tileGroup.add(trees);
    }

    if (leafMatrices.length > 0) {
      const leaves = new THREE.InstancedMesh(this.deciduousGeo, this.treeMat, leafMatrices.length);
      for (let i = 0; i < leafMatrices.length; i++) {
        leaves.setMatrixAt(i, leafMatrices[i]);
        leaves.setColorAt(i, leafColors[i]);
      }
      leaves.instanceMatrix.needsUpdate = true;
      if (leaves.instanceColor) leaves.instanceColor.needsUpdate = true;
      tileGroup.add(leaves);
    }

    // 4. Natural Granite Boulders / Outcrops on rocky/non-urban natural terrain
    const maxRocks = this.isMobile ? 28 : 56;
    if (colliders.length < 25) {
      const rockMatrices = [];
      for (let r = 0; r < maxRocks; r++) {
        const lx = (hashSeed(entry.x * 41 + r * 17) - 0.5) * b.width * 0.9;
        const lz = (hashSeed(entry.y * 59 + r * 23) - 0.5) * b.depth * 0.9;
        const ll = this.origin.localToLatLon(b.centerX + lx, b.centerZ + lz);
        const gi = this.terrain.getElevationAt(ll.lat, ll.lon);
        if (!gi.loaded || gi.elevation < 15) continue;
        // Favor canyon slopes / alpine terrain (skip flat lawns & runways)
        if (gi.normal.y > 0.96 && gi.elevation < 1200) continue;
        if (this.getRunwayInfoAt(b.centerX + lx, b.centerZ + lz).onRunway) continue;
        const sc = 0.7 + hashSeed(r * 83 + entry.x) * 2.1;
        dummy.position.set(lx, gi.elevation - sc * 0.9, lz);
        dummy.rotation.set(hashSeed(r * 13) * 0.4, hashSeed(r * 29) * Math.PI * 2, hashSeed(r * 37) * 0.4);
        dummy.scale.set(sc * (0.9 + hashSeed(r) * 0.5), sc * 0.8, sc);
        dummy.updateMatrix();
        rockMatrices.push(dummy.matrix.clone());
      }
      if (rockMatrices.length > 0) {
        const rocks = new THREE.InstancedMesh(this.rockGeo, this.rockMat, rockMatrices.length);
        for (let i = 0; i < rockMatrices.length; i++) rocks.setMatrixAt(i, rockMatrices[i]);
        rocks.instanceMatrix.needsUpdate = true;
        tileGroup.add(rocks);
      }
    }

    return tileGroup;
  }

  dispose() {
    this.clearAll();
    this.buildingMat.map?.dispose();
    this.buildingMat.roughnessMap?.dispose();
    this.buildingMat.bumpMap?.dispose();
    this.buildingMat.emissiveMap?.dispose();
    this.buildingMat.dispose();
    this.runwayTex.dispose();
    this.runwayMat.dispose();
    this.apronMat.dispose();
    this.treeGeo.dispose();
    this.deciduousGeo.dispose();
    this.rockGeo.dispose();
    this.treeMat.map?.dispose();
    this.treeMat.dispose();
    this.rockMat.map?.dispose();
    this.rockMat.dispose();
    this.lightBulbGeo.dispose();
    this.edgeLightMat.dispose();
    this.redLightMat.dispose();
    this.whiteLightMat.dispose();
    this.scene.remove(this.group);
  }
}
