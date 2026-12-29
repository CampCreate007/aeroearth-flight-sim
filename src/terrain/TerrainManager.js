import * as THREE from 'three';
import {
  latLonToTile,
  latLonToTileFrac,
  tileMetersWidth
} from '../geo/projection.js';
import { ELEV_TILE_SIZE, TileLoader } from './TileLoader.js';

export const Z_BASE = 10;

function sampleElevBilinear(elevData, px, py) {
  const x = Math.max(0, Math.min(255, px));
  const y = Math.max(0, Math.min(255, py));
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = Math.min(255, x0 + 1);
  const y1 = Math.min(255, y0 + 1);
  const fx = x - x0;
  const fy = y - y0;

  const h00 = elevData[y0 * ELEV_TILE_SIZE + x0];
  const h10 = elevData[y0 * ELEV_TILE_SIZE + x1];
  const h01 = elevData[y1 * ELEV_TILE_SIZE + x0];
  const h11 = elevData[y1 * ELEV_TILE_SIZE + x1];

  const h0 = h00 + (h10 - h00) * fx;
  const h1 = h01 + (h11 - h01) * fx;
  return h0 + (h1 - h0) * fy;
}

/**
 * Builds an explicit BufferGeometry grid (+4-sided skirts) with row=0 North (-depth/2, uv.y=1)
 * and row=segments South (+depth/2, uv.y=0), upward CCW triangle winding.
 */
export function buildTerrainGeometry(elevData, width, depth, segments, skirtDepth) {
  const side = segments + 1;
  const gridVerts = side * side;
  const skirtVerts = side * 4;
  const totalVerts = gridVerts + skirtVerts;

  const positions = new Float32Array(totalVerts * 3);
  const normals = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);

  const stepX = width / 255;
  const stepZ = depth / 255;

  for (let row = 0; row <= segments; row++) {
    const v = row / segments;
    const py = v * 255;
    const z = (v - 0.5) * depth;

    for (let col = 0; col <= segments; col++) {
      const u = col / segments;
      const px = u * 255;
      const x = (u - 0.5) * width;

      const elev = sampleElevBilinear(elevData, px, py);
      const y = Math.max(-2.5, elev);

      const idx = row * side + col;
      positions[idx * 3] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;

      uvs[idx * 2] = u;
      uvs[idx * 2 + 1] = 1 - v;

      // Analytical central-difference normal
      const hL = sampleElevBilinear(elevData, px - 1, py);
      const hR = sampleElevBilinear(elevData, px + 1, py);
      const hU = sampleElevBilinear(elevData, px, py - 1);
      const hD = sampleElevBilinear(elevData, px, py + 1);

      const dhdx = (hR - hL) / (2 * stepX);
      const dhdz = (hD - hU) / (2 * stepZ);
      let nx = -dhdx;
      let ny = 1.0;
      let nz = -dhdz;
      const invLen = 1 / Math.hypot(nx, ny, nz);
      normals[idx * 3] = nx * invLen;
      normals[idx * 3 + 1] = ny * invLen;
      normals[idx * 3 + 2] = nz * invLen;
    }
  }

  const gridTris = segments * segments * 2;
  const skirtTris = segments * 4 * 2;
  const indices = new Uint32Array((gridTris + skirtTris) * 3);
  let ptr = 0;

  for (let row = 0; row < segments; row++) {
    for (let col = 0; col < segments; col++) {
      const i00 = row * side + col;
      const i10 = i00 + 1;
      const i01 = i00 + side;
      const i11 = i01 + 1;

      indices[ptr++] = i00;
      indices[ptr++] = i01;
      indices[ptr++] = i10;

      indices[ptr++] = i10;
      indices[ptr++] = i01;
      indices[ptr++] = i11;
    }
  }

  // Append 4 perimeter skirts downward by skirtDepth to prevent LOD seam cracks
  const appendSkirt = (getEdgeIdx, flipWinding) => {
    const skirtStart = gridVerts + appendSkirt.offset;
    appendSkirt.offset += side;
    for (let i = 0; i < side; i++) {
      const src = getEdgeIdx(i);
      const dst = skirtStart + i;
      positions[dst * 3] = positions[src * 3];
      positions[dst * 3 + 1] = positions[src * 3 + 1] - skirtDepth;
      positions[dst * 3 + 2] = positions[src * 3 + 2];

      normals[dst * 3] = normals[src * 3];
      normals[dst * 3 + 1] = normals[src * 3 + 1];
      normals[dst * 3 + 2] = normals[src * 3 + 2];

      uvs[dst * 2] = uvs[src * 2];
      uvs[dst * 2 + 1] = uvs[src * 2 + 1];
    }

    for (let i = 0; i < segments; i++) {
      const t0 = getEdgeIdx(i);
      const t1 = getEdgeIdx(i + 1);
      const b0 = skirtStart + i;
      const b1 = skirtStart + i + 1;
      if (flipWinding) {
        indices[ptr++] = t0;
        indices[ptr++] = b0;
        indices[ptr++] = t1;
        indices[ptr++] = t1;
        indices[ptr++] = b0;
        indices[ptr++] = b1;
      } else {
        indices[ptr++] = t0;
        indices[ptr++] = t1;
        indices[ptr++] = b0;
        indices[ptr++] = t1;
        indices[ptr++] = b1;
        indices[ptr++] = b0;
      }
    }
  };
  appendSkirt.offset = 0;

  // North (row 0, col 0..seg) -> outward -Z
  appendSkirt((i) => i, false);
  // South (row seg, col 0..seg) -> outward +Z
  appendSkirt((i) => segments * side + i, true);
  // West (col 0, row 0..seg) -> outward -X
  appendSkirt((i) => i * side, true);
  // East (col seg, row 0..seg) -> outward +X
  appendSkirt((i) => i * side + segments, false);

  const colors = new Float32Array(totalVerts * 3);
  for (let i = 0; i < totalVerts; i++) {
    const ny = normals[i * 3 + 1];
    const y = positions[i * 3 + 1];
    let r = 1.0, g = 1.0, b = 1.0;
    if (ny < 0.78) {
      const cliff = Math.min(1, (0.78 - ny) * 2.2);
      const shade = 1.0 - cliff * 0.24;
      r = shade * 1.02;
      g = shade * 0.96;
      b = shade * 0.92;
    }
    if (y > 2900) {
      const snow = Math.min(1, (y - 2900) / 1400) * Math.max(0, (ny - 0.55) * 2);
      r += (1.1 - r) * snow * 0.45;
      g += (1.12 - g) * snow * 0.45;
      b += (1.16 - b) * snow * 0.45;
    }
    colors[i * 3] = Math.min(1, r);
    colors[i * 3 + 1] = Math.min(1, g);
    colors[i * 3 + 2] = Math.min(1, b);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeBoundingSphere();
  return geo;
}

function createTerrainBumpTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const hash = (x, y) => {
    const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return h - Math.floor(h);
  };
  const vnoise = (x, y, period) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    const fx = x - xi, fy = y - yi;
    const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
    const x0 = ((xi % period) + period) % period;
    const x1 = (x0 + 1) % period;
    const y0 = ((yi % period) + period) % period;
    const y1 = (y0 + 1) % period;
    const a = hash(x0, y0), b = hash(x1, y0);
    const c = hash(x0, y1), e = hash(x1, y1);
    return (a + (b - a) * ux) + ((c - a) + (a - b - c + e) * ux) * uy;
  };
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const n =
        vnoise((x / size) * 8, (y / size) * 8, 8) * 0.5 +
        vnoise((x / size) * 16, (y / size) * 16, 16) * 0.3 +
        vnoise((x / size) * 32, (y / size) * 32, 32) * 0.2;
      const val = Math.max(0, Math.min(255, Math.round(n * 255)));
      const p = (y * size + x) * 4;
      d[p] = val;
      d[p + 1] = val;
      d[p + 2] = val;
      d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.needsUpdate = true;
  return tex;
}

export class TerrainManager {
  constructor(scene, origin, { isMobile = false, maxAnisotropy = 4 } = {}) {
    this.scene = scene;
    this.origin = origin;
    this.isMobile = isMobile;
    this.maxAnisotropy = maxAnisotropy;
    this.segments = isMobile ? 32 : 44;
    this.highSegments = isMobile ? 36 : 64;
    this.maxCacheSize = isMobile ? 96 : 180;
    this.imageryStyle = 'satellite';
    this.bumpTex = createTerrainBumpTexture();

    this.group = new THREE.Group();
    this.group.name = 'AeroEarthTerrain';
    this.scene.add(this.group);

    this.loader = new TileLoader(isMobile);
    this.tiles = new Map();
    this.frameCounter = 0;
    this.lastUpdateTime = -Infinity;
    this.lastCameraPos = new THREE.Vector3();
    this.readyCount = 0;
  }

  _tileKey(z, x, y) {
    return `${z}/${x}/${y}`;
  }

  _wrapTileX(z, x) {
    const n = Math.pow(2, z);
    return ((x % n) + n) % n;
  }

  _disposeTile(entry) {
    if (entry.abort) {
      entry.abort.abort();
      entry.abort = null;
    }
    if (entry.mesh) {
      this.group.remove(entry.mesh);
      entry.mesh.geometry?.dispose();
      entry.mesh.material?.map?.dispose();
      entry.mesh.material?.dispose();
      entry.mesh = null;
    }
    entry.elev = null;
    entry.ready = false;
  }

  _getOrCreateTile(z, x, y, priority = 100) {
    const n = Math.pow(2, z);
    if (y < 0 || y >= n) return null;
    const wx = this._wrapTileX(z, x);
    const key = this._tileKey(z, wx, y);
    let entry = this.tiles.get(key);
    if (entry) {
      entry.lastUsed = this.frameCounter;
      return entry;
    }

    const abort = new AbortController();
    entry = {
      key,
      z,
      x: wx,
      y,
      elev: null,
      mesh: null,
      ready: false,
      loading: true,
      style: this.imageryStyle,
      lastUsed: this.frameCounter,
      abort,
      baseWidth: 1,
      baseDepth: 1
    };
    this.tiles.set(key, entry);
    this._fetchTile(entry, priority);
    return entry;
  }

  async _fetchTile(entry, priority = 100) {
    const signal = entry.abort.signal;
    const requestedStyle = this.imageryStyle;
    try {
      const [elevRes, imgRes] = await Promise.all([
        this.loader.loadElevationTile(entry.z, entry.x, entry.y, signal, priority),
        this.loader.loadImageryTexture(
          requestedStyle,
          entry.z,
          entry.x,
          entry.y,
          this.maxAnisotropy,
          null,
          signal,
          priority
        )
      ]);
      if (signal.aborted || this.tiles.get(entry.key) !== entry) {
        imgRes.texture?.dispose();
        return;
      }
      const { elev } = elevRes;
      const { texture } = imgRes;
      entry.elev = elev;

      const bounds = this.origin.tileBoundsLocal(entry.z, entry.x, entry.y);
      const skirtDepth = Math.max(120, bounds.width * 0.06);
      const segs = entry.z >= 13 ? this.highSegments : this.segments;
      const geometry = buildTerrainGeometry(
        elev,
        bounds.width,
        bounds.depth,
        segs,
        skirtDepth
      );
      const material = new THREE.MeshStandardMaterial({
        map: texture,
        bumpMap: this.bumpTex,
        bumpScale: entry.z >= 13 ? 3.0 : 1.5,
        vertexColors: true,
        roughness: 0.92,
        metalness: 0.02
      });

      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(bounds.centerX, 0, bounds.centerZ);
      mesh.visible = false;
      mesh.matrixAutoUpdate = true;

      entry.baseWidth = bounds.width;
      entry.baseDepth = bounds.depth;
      entry.mesh = mesh;
      entry.style = requestedStyle;
      entry.ready = true;
      entry.loading = false;
      this.group.add(mesh);
    } catch (err) {
      if (err?.name !== 'AbortError') {
        entry.loading = false;
      }
    }
  }

  async _reloadTileImagery(entry) {
    const requestedStyle = this.imageryStyle;
    if (!entry.elev || entry.style === requestedStyle) return;
    entry.style = requestedStyle;
    try {
      const { texture } = await this.loader.loadImageryTexture(
        requestedStyle,
        entry.z,
        entry.x,
        entry.y,
        this.maxAnisotropy,
        entry.elev,
        entry.abort?.signal
      );
      if (entry.style !== requestedStyle || !entry.mesh) {
        texture.dispose();
        return;
      }
      const oldMap = entry.mesh.material.map;
      entry.mesh.material.map = texture;
      entry.mesh.material.needsUpdate = true;
      oldMap?.dispose();
    } catch {
      // Ignore canceled imagery reload
    }
  }

  setImageryStyle(style) {
    if (style === this.imageryStyle) return;
    this.imageryStyle = style;
    for (const entry of this.tiles.values()) {
      if (entry.ready) {
        this._reloadTileImagery(entry);
      }
    }
  }

  repositionAllTiles(origin) {
    this.origin = origin;
    for (const entry of this.tiles.values()) {
      if (!entry.mesh) continue;
      const bounds = this.origin.tileBoundsLocal(entry.z, entry.x, entry.y);
      entry.mesh.position.set(bounds.centerX, 0, bounds.centerZ);
      entry.mesh.scale.set(bounds.width / entry.baseWidth, 1, bounds.depth / entry.baseDepth);
    }
  }

  clearAll() {
    for (const entry of this.tiles.values()) {
      this._disposeTile(entry);
    }
    this.tiles.clear();
    this.readyCount = 0;
  }

  _getMaxZoom(aglMeters) {
    if (this.isMobile) {
      return aglMeters < 1500 ? 13 : 12;
    }
    if (aglMeters < 1200) return 14;
    if (aglMeters < 4500) return 13;
    return 12;
  }

  update(aircraftPos, lat, lon, aglMeters, nowMs = performance.now()) {
    this.frameCounter += 1;
    const distMoved = Math.hypot(
      aircraftPos.x - this.lastCameraPos.x,
      aircraftPos.z - this.lastCameraPos.z
    );
    if (nowMs - this.lastUpdateTime < 180 && distMoved < 120) {
      return;
    }
    this.lastUpdateTime = nowMs;
    this.lastCameraPos.copy(aircraftPos);

    // Hide all loaded meshes first, then mark active visible LOD leaves
    for (const entry of this.tiles.values()) {
      if (entry.mesh) entry.mesh.visible = false;
    }

    const maxZoom = this._getMaxZoom(Math.max(0, aglMeters));
    const baseTile = latLonToTile(lat, lon, Z_BASE);
    const splitFactor = this.isMobile ? 1.45 : 1.75;
    const visibleLeaves = [];

    const visit = (z, x, y, priority = 50) => {
      const entry = this._getOrCreateTile(z, x, y, priority);
      if (!entry) return false;
      entry.lastUsed = this.frameCounter;

      const bounds = this.origin.tileBoundsLocal(entry.z, entry.x, entry.y);
      const dist = Math.hypot(aircraftPos.x - bounds.centerX, aircraftPos.z - bounds.centerZ);
      const shouldSplit = z < maxZoom && dist < bounds.width * splitFactor;

      if (shouldSplit) {
        const cx = entry.x * 2;
        const cy = entry.y * 2;
        const childCoords = [
          [z + 1, cx, cy],
          [z + 1, cx + 1, cy],
          [z + 1, cx, cy + 1],
          [z + 1, cx + 1, cy + 1]
        ];
        const children = childCoords
          .map(([cz, tx, ty]) => {
            const cb = this.origin.tileBoundsLocal(cz, tx, ty);
            const cDist = Math.hypot(aircraftPos.x - cb.centerX, aircraftPos.z - cb.centerZ);
            return this._getOrCreateTile(cz, tx, ty, Math.round(cDist * 0.01) + (cz - Z_BASE) * 5);
          })
          .filter(Boolean);

        const allReady = children.length > 0 && children.every((c) => c.ready);
        if (allReady) {
          for (const child of children) {
            visit(child.z, child.x, child.y, priority + 5);
          }
          return true;
        }
        // Keep parent visible while children load; mark children as actively requested
        for (const child of children) {
          child.lastUsed = this.frameCounter;
        }
      }

      if (entry.ready && entry.mesh) {
        entry.mesh.visible = true;
        visibleLeaves.push(entry);
      }
      return entry.ready;
    };

    const gridRadius = 2;
    const baseCoords = [];
    for (let dy = -gridRadius; dy <= gridRadius; dy++) {
      for (let dx = -gridRadius; dx <= gridRadius; dx++) {
        baseCoords.push({ dx, dy, ring: Math.hypot(dx, dy) });
      }
    }
    baseCoords.sort((a, b) => a.ring - b.ring);
    for (const { dx, dy, ring } of baseCoords) {
      visit(Z_BASE, baseTile.x + dx, baseTile.y + dy, Math.round(ring * 40));
    }

    this.readyCount = visibleLeaves.length;

    // LRU eviction preserving memory budget on iPhone Safari
    if (this.tiles.size > this.maxCacheSize) {
      const candidates = Array.from(this.tiles.values())
        .filter((e) => e.lastUsed < this.frameCounter - 4)
        .sort((a, b) => a.lastUsed - b.lastUsed);

      while (this.tiles.size > this.maxCacheSize && candidates.length > 0) {
        const victim = candidates.shift();
        this._disposeTile(victim);
        this.tiles.delete(victim.key);
      }
    }
  }

  getStats() {
    let loaded = 0;
    let loading = 0;
    for (const e of this.tiles.values()) {
      if (e.ready) loaded += 1;
      else if (e.loading) loading += 1;
    }
    return {
      cached: this.tiles.size,
      loaded,
      loading,
      visible: this.readyCount,
      tileSizeMeters: tileMetersWidth(this.origin.lat, this._getMaxZoom(300))
    };
  }

  /**
   * Queries exact bilinearly interpolated terrain elevation (MSL meters) at lat/lon
   * from the highest-zoom loaded tile covering that coordinate.
   */
  getElevationAt(lat, lon) {
    for (let z = 14; z >= Z_BASE; z--) {
      const frac = latLonToTileFrac(lat, lon, z);
      const key = this._tileKey(z, frac.tx, frac.ty);
      const entry = this.tiles.get(key);
      if (entry?.elev) {
        const px = frac.u * 255;
        const py = frac.v * 255;
        const elevation = Math.max(0, sampleElevBilinear(entry.elev, px, py));
        const step = tileMetersWidth(lat, z) / 255;
        const dhdx = (sampleElevBilinear(entry.elev, px + 1, py) - sampleElevBilinear(entry.elev, px - 1, py)) / (2 * step);
        const dhdz = (sampleElevBilinear(entry.elev, px, py + 1) - sampleElevBilinear(entry.elev, px, py - 1)) / (2 * step);
        const len = Math.hypot(-dhdx, 1, -dhdz);
        return {
          elevation,
          loaded: true,
          normal: { x: -dhdx / len, y: 1 / len, z: -dhdz / len }
        };
      }
    }
    return { elevation: 0, loaded: false, normal: { x: 0, y: 1, z: 0 } };
  }

  dispose() {
    this.clearAll();
    this.bumpTex?.dispose();
    this.scene.remove(this.group);
  }
}
