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
  const size = 256;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cctx = colorCanvas.getContext('2d');

  const emitCanvas = document.createElement('canvas');
  emitCanvas.width = size;
  emitCanvas.height = size;
  const ectx = emitCanvas.getContext('2d');

  cctx.fillStyle = '#c8ced6';
  cctx.fillRect(0, 0, size, size);
  ectx.fillStyle = '#000000';
  ectx.fillRect(0, 0, size, size);

  const cols = 8;
  const rows = 8;
  const cellW = size / cols;
  const cellH = size / rows;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const rnd = hashSeed(r * 17 + c * 31 + 1.3);
      const x = c * cellW + 5;
      const y = r * cellH + 6;
      const w = cellW - 10;
      const h = cellH - 12;
      cctx.fillStyle = rnd > 0.35 ? '#4e6278' : '#3d4d5e';
      cctx.fillRect(x, y, w, h);

      if (rnd > 0.56) {
        ectx.fillStyle = rnd > 0.8 ? '#ffe2a3' : '#ffd285';
        ectx.fillRect(x + 1, y + 1, w - 2, h - 2);
      }
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.anisotropy = 2;

  const emissiveMap = new THREE.CanvasTexture(emitCanvas);
  emissiveMap.colorSpace = THREE.SRGBColorSpace;
  emissiveMap.wrapS = THREE.RepeatWrapping;
  emissiveMap.wrapT = THREE.RepeatWrapping;

  return { map, emissiveMap };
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

function createTreeGeometry() {
  // Single merged low-poly conifer (brown trunk + 2 green cone tiers) via vertex colors
  const parts = [];
  const pushGeom = (geom, r, g, b, ty = 0) => {
    const g2 = geom.index ? geom.toNonIndexed() : geom.clone();
    g2.translate(0, ty, 0);
    const pos = g2.attributes.position.array;
    const norm = g2.attributes.normal.array;
    const col = new Float32Array(pos.length);
    for (let i = 0; i < pos.length; i += 3) {
      col[i] = r;
      col[i + 1] = g;
      col[i + 2] = b;
    }
    parts.push({ pos, norm, col });
    g2.dispose();
    geom.dispose();
  };

  pushGeom(new THREE.CylinderGeometry(0.45, 0.72, 4.5, 5), 0.34, 0.24, 0.16, 2.25);
  pushGeom(new THREE.ConeGeometry(4.2, 8.8, 6), 0.18, 0.38, 0.20, 7.6);
  pushGeom(new THREE.ConeGeometry(3.0, 6.8, 6), 0.24, 0.48, 0.25, 11.4);

  const totalLen = parts.reduce((acc, p) => acc + p.pos.length, 0);
  const pos = new Float32Array(totalLen);
  const norm = new Float32Array(totalLen);
  const col = new Float32Array(totalLen);
  let off = 0;
  for (const p of parts) {
    pos.set(p.pos, off);
    norm.set(p.norm, off);
    col.set(p.col, off);
    off += p.pos.length;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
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
    this.maxCache = isMobile ? 18 : 30;
    this.activeFetches = 0;
    this.maxConcurrent = 4;
    this.frameCounter = 0;
    this.lastUpdate = -Infinity;
    this.curatedRunway = null;
    this.osmRunways = [];

    // Shared materials & textures
    const winTex = createWindowTextures();
    this.buildingMat = new THREE.MeshStandardMaterial({
      map: winTex.map,
      emissive: new THREE.Color(0xffd285),
      emissiveMap: winTex.emissiveMap,
      emissiveIntensity: 0.08,
      vertexColors: true,
      roughness: 0.58,
      metalness: 0.28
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
    this.treeMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.9,
      metalness: 0.0
    });

    this.lightBulbGeo = new THREE.SphereGeometry(0.95, 6, 6);
    this.edgeLightMat = new THREE.MeshBasicMaterial({ color: 0xfff0b3 });
    this.redLightMat = new THREE.MeshBasicMaterial({ color: 0xff3b30 });
    this.whiteLightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

    this._ensureTileTemplate();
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

  buildCuratedRunway(runwaySpec, fallbackElev = 0) {
    this.clearCuratedRunway();
    if (!runwaySpec) return;

    const elevInfo = this.terrain.getElevationAt(runwaySpec.lat, runwaySpec.lon);
    const elev = elevInfo.loaded ? elevInfo.elevation : fallbackElev;
    const len = runwaySpec.lengthM || 3200;
    const wid = runwaySpec.widthM || 56;
    const hdgRad = (-runwaySpec.headingDeg * Math.PI) / 180;

    const local = this.origin.latLonToLocal(runwaySpec.lat, runwaySpec.lon, elev);
    const rwyGroup = new THREE.Group();
    rwyGroup.position.set(local.x, elev + 0.75, local.z);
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
        if (obj.geometry && obj.geometry !== this.treeGeo && obj.geometry !== this.lightBulbGeo) {
          obj.geometry.dispose();
        }
      });
      entry.group = null;
    }
    this.osmRunways = this.osmRunways.filter((r) => r.tileKey !== entry.key);
  }

  repositionAll(origin) {
    this.origin = origin;
    if (this.curatedRunway?.group) {
      const p = this.origin.latLonToLocal(this.curatedRunway.lat, this.curatedRunway.lon, this.curatedRunway.elevation);
      this.curatedRunway.group.position.set(p.x, this.curatedRunway.elevation + 0.75, p.z);
    }
    for (const entry of this.tiles.values()) {
      if (!entry.group || !entry.boundsRef) continue;
      const b = this.origin.tileBoundsLocal(OSM_ZOOM, entry.x, entry.y);
      entry.group.position.set(b.centerX, 0, b.centerZ);
    }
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
      if (along >= -80 && along <= r.lengthM + 80 && Math.abs(across) <= r.widthM * 0.65) {
        return {
          onRunway: true,
          elevation: r.elevation + 0.75,
          headingDeg: r.headingDeg,
          label: `${r.icao} ${r.rwyName}`
        };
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
      const ground = this.terrain.getElevationAt(this.curatedRunway.lat, this.curatedRunway.lon);
      if (ground.loaded && Math.abs(ground.elevation - this.curatedRunway.elevation) > 1.5) {
        this.curatedRunway.elevation = ground.elevation;
        const p = this.origin.latLonToLocal(this.curatedRunway.lat, this.curatedRunway.lon, ground.elevation);
        this.curatedRunway.group.position.set(p.x, ground.elevation + 0.75, p.z);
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

    // 2. Merged 3D City Buildings (1 draw call per tile!)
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
      const cap = this.isMobile ? 220 : 480;
      const chosen = items.slice(0, cap);

      const posArr = [];
      const normArr = [];
      const uvArr = [];
      const colArr = [];

      for (const { f, height } of chosen) {
        const geom = f.loadGeometry();
        const outer = geom[0];
        if (!outer || outer.length < 4) continue;
        const pts = outer.slice(0, -1).map((pt) => toLocalTile(pt, f.extent));
        if (pts.length < 3) continue;

        let cx = 0, cz = 0;
        for (const p of pts) { cx += p.x; cz += p.z; }
        cx /= pts.length;
        cz /= pts.length;

        const baseElev = sampleGroundWorld(cx, cz);
        const minH = Number(f.properties.render_min_height) || 0;
        const yBot = minH > 0 ? baseElev + minH : baseElev - 6;
        const yTop = baseElev + height;
        const [cr, cg, cb] = pickBuildingColor(f.properties, height);

        buildingPolys.push({ cx, cz, pts: outer });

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
          const uMax = elen / 18;
          const vMax = (yTop - yBot) / 18;

          // Two triangles per wall quad
          const v = [
            [p0.x, yBot, p0.z, 0, 0],
            [p1.x, yBot, p1.z, uMax, 0],
            [p1.x, yTop, p1.z, uMax, vMax],
            [p0.x, yBot, p0.z, 0, 0],
            [p1.x, yTop, p1.z, uMax, vMax],
            [p0.x, yTop, p0.z, 0, vMax]
          ];
          for (const [vx, vy, vz, uu, vv] of v) {
            posArr.push(vx, vy, vz);
            normArr.push(nx, 0, nz);
            uvArr.push(uu, vv);
            colArr.push(cr, cg, cb);
          }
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
            uvArr.push(0.05, 0.05);
            colArr.push(cr * 0.85, cg * 0.85, cb * 0.88);
          }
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

    // 3. Procedural Trees from OSM landcover woods/forest & parks
    const maxTrees = this.isMobile ? 140 : 320;
    const treeMatrices = [];
    const treeColors = [];
    const dummy = new THREE.Object3D();

    const scatterLayer = (layer) => {
      if (!layer) return;
      for (let i = 0; i < layer.length && treeMatrices.length < maxTrees; i++) {
        const f = layer.feature(i);
        const cls = f.properties.class;
        if (f.type !== 3 || (cls !== 'wood' && cls !== 'forest' && cls !== 'park' && f.layer !== 'park')) {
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
        const attempts = Math.min(48, Math.max(4, Math.round(areaFrac * 180)));

        for (let k = 0; k < attempts && treeMatrices.length < maxTrees; k++) {
          const rx = minX + hashSeed(i * 97 + k * 13 + entry.x) * (maxX - minX);
          const ry = minY + hashSeed(i * 53 + k * 29 + entry.y) * (maxY - minY);
          if (!pointInRing(rx, ry, ring)) continue;

          const lp = toLocalTile({ x: rx, y: ry }, f.extent);
          const wx = b.centerX + lp.x;
          const wz = b.centerZ + lp.z;
          const elev = sampleGroundWorld(lp.x, lp.z);
          if (elev < 3 || elev > 2800) continue;

          // Keep trees off curated runways
          if (this.getRunwayInfoAt(wx, wz).onRunway) continue;
          // Keep trees clear of OSM runway segments
          let nearRwy = false;
          for (const [a, c] of runwaySegments) {
            if (Math.hypot((a.x + c.x) * 0.5 - lp.x, (a.z + c.z) * 0.5 - lp.z) < 95) {
              nearRwy = true;
              break;
            }
          }
          if (nearRwy) continue;
          // Avoid clipping into dense building footprints
          if (buildingPolys.some((bp) => Math.hypot(bp.cx - lp.x, bp.cz - lp.z) < 22)) continue;

          const sc = 0.85 + hashSeed(i * 19 + k * 41) * 1.15;
          dummy.position.set(lp.x, elev - 0.8, lp.z);
          dummy.rotation.set(0, hashSeed(k * 71) * Math.PI * 2, 0);
          dummy.scale.set(sc, sc * (0.9 + hashSeed(k * 17) * 0.45), sc);
          dummy.updateMatrix();
          treeMatrices.push(dummy.matrix.clone());

          const tint = 0.82 + hashSeed(i + k * 7) * 0.34;
          treeColors.push(new THREE.Color(tint, tint * 1.05, tint * 0.92));
        }
      }
    };

    scatterLayer(vt.layers.landcover);
    scatterLayer(vt.layers.park);

    if (treeMatrices.length > 0) {
      const trees = new THREE.InstancedMesh(this.treeGeo, this.treeMat, treeMatrices.length);
      for (let i = 0; i < treeMatrices.length; i++) {
        trees.setMatrixAt(i, treeMatrices[i]);
        trees.setColorAt(i, treeColors[i]);
      }
      trees.instanceMatrix.needsUpdate = true;
      if (trees.instanceColor) trees.instanceColor.needsUpdate = true;
      tileGroup.add(trees);
    }

    return tileGroup;
  }

  dispose() {
    this.clearAll();
    this.buildingMat.map?.dispose();
    this.buildingMat.emissiveMap?.dispose();
    this.buildingMat.dispose();
    this.runwayTex.dispose();
    this.runwayMat.dispose();
    this.apronMat.dispose();
    this.treeGeo.dispose();
    this.treeMat.dispose();
    this.lightBulbGeo.dispose();
    this.edgeLightMat.dispose();
    this.redLightMat.dispose();
    this.whiteLightMat.dispose();
    this.scene.remove(this.group);
  }
}
