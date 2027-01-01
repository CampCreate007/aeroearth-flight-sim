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
      // Sink sea-level / tidal flats below y=0 ocean plane to eliminate coastal Z-fighting
      const y = elev <= 0.15
        ? -8.0
        : elev < 1.5
          ? -8.0 + ((elev - 0.15) / 1.35) * 9.5
          : elev;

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

function createTerrainDetailNormalMap() {
  if (typeof document === 'undefined') return null;
  const size = 256;
  const heights = new Float32Array(size * size);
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
      heights[y * size + x] =
        vnoise((x / size) * 8, (y / size) * 8, 8) * 0.44 +
        vnoise((x / size) * 16, (y / size) * 16, 16) * 0.28 +
        vnoise((x / size) * 32, (y / size) * 32, 32) * 0.18 +
        vnoise((x / size) * 64, (y / size) * 64, 64) * 0.10;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const strength = 5.2;

  for (let y = 0; y < size; y++) {
    const ym = (y + size - 1) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x + size - 1) % size;
      const xp = (x + 1) % size;
      const dx = (heights[y * size + xp] - heights[y * size + xm]) * strength;
      const dy = (heights[yp * size + x] - heights[ym * size + x]) * strength;
      const len = Math.hypot(-dx, -dy, 1.0);
      const p = (y * size + x) * 4;
      d[p] = Math.round(((-dx / len) * 0.5 + 0.5) * 255);
      d[p + 1] = Math.round(((-dy / len) * 0.5 + 0.5) * 255);
      d[p + 2] = Math.round(((1.0 / len) * 0.5 + 0.5) * 255);
      d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.needsUpdate = true;
  return tex;
}

function applyTerrainDetailShader(material, u) {
  material.customProgramCacheKey = () => 'aeroearth-terrain-v40';
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCliffTex = u.uCliffTex;
    shader.uniforms.uCliffReady = u.uCliffReady;
    shader.uniforms.uGroundTex = u.uGroundTex;
    shader.uniforms.uGroundReady = u.uGroundReady;
    shader.uniforms.uSnowTex = u.uSnowTex;
    shader.uniforms.uSnowReady = u.uSnowReady;
    shader.uniforms.uSunDir = u.uSunDir;
    shader.uniforms.uSnowLine = u.uSnowLine;
    shader.uniforms.uCliffTint = u.uCliffTint;
    shader.uniforms.uGroundTint = u.uGroundTint;
    shader.uniforms.uHazeColor = u.uHazeColor;
    shader.uniforms.uHazeScale = u.uHazeScale;
    shader.uniforms.uDetailStrength = u.uDetailStrength;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNormal;`
      )
      .replace(
        '#include <worldpos_vertex>',
        `#include <worldpos_vertex>
        vTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vTerrainWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uCliffTex;
        uniform float uCliffReady;
        uniform sampler2D uGroundTex;
        uniform float uGroundReady;
        uniform sampler2D uSnowTex;
        uniform float uSnowReady;
        uniform vec3 uSunDir;
        uniform float uSnowLine;
        uniform vec3 uCliffTint;
        uniform vec3 uGroundTint;
        uniform vec3 uHazeColor;
        uniform float uHazeScale;
        uniform float uDetailStrength;
        varying vec3 vTerrainWorldPos;
        varying vec3 vTerrainWorldNormal;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 twN = normalize(vTerrainWorldNormal);
        float twDist = length(vTerrainWorldPos - cameraPosition);
        float twMacroFade = 1.0 - smoothstep(1400.0, 6800.0, twDist);
        float twMicroFade = 1.0 - smoothstep(320.0, 1800.0, twDist);
        float twSlope = 1.0 - clamp(twN.y, 0.0, 1.0);
        float twMicro1 = sin(vTerrainWorldPos.x * 0.24 + vTerrainWorldPos.z * 0.17) * cos(vTerrainWorldPos.z * 0.29 - vTerrainWorldPos.x * 0.13);
        float twMicro2 = sin(vTerrainWorldPos.x * 1.15 - vTerrainWorldPos.z * 0.92) * 0.5;
        diffuseColor.rgb *= (1.0 + (twMicro1 * 0.03 + twMicro2 * 0.02) * twMicroFade);

        // Dual-scale ground biome micro-detail over satellite photography
        if (twSlope < 0.55 && vTerrainWorldPos.y > 2.0) {
          float flatMask = (1.0 - smoothstep(0.18, 0.55, twSlope)) * twMacroFade;
          if (uGroundReady > 0.5) {
            vec3 gMacro = texture2D(uGroundTex, vTerrainWorldPos.xz * 0.014).rgb;
            vec3 gMicro = texture2D(uGroundTex, vTerrainWorldPos.xz * 0.068).rgb;
            vec3 gBlend = mix(gMacro, gMicro, 0.42 * twMicroFade);
            vec3 gMod = clamp(gBlend * 1.45, 0.62, 1.32) * uGroundTint;
            diffuseColor.rgb *= mix(vec3(1.0), gMod, flatMask * 0.46 * uDetailStrength);
          } else {
            diffuseColor.rgb *= mix(vec3(1.0), uGroundTint, flatMask * 0.22);
          }
        }

        // True tri-planar cliff strata projection (crisp on every compass face)
        if (twSlope > 0.16) {
          float cliffMask = smoothstep(0.16, 0.52, twSlope) * twMacroFade;
          if (uCliffReady > 0.5) {
            vec2 triW = abs(twN.xz);
            triW /= max(0.001, triW.x + triW.y);
            vec3 cZYm = texture2D(uCliffTex, vTerrainWorldPos.zy * 0.0045).rgb;
            vec3 cXYm = texture2D(uCliffTex, vTerrainWorldPos.xy * 0.0045).rgb;
            vec3 cMacro = cZYm * triW.x + cXYm * triW.y;
            vec3 cZYf = texture2D(uCliffTex, vTerrainWorldPos.zy * 0.017).rgb;
            vec3 cXYf = texture2D(uCliffTex, vTerrainWorldPos.xy * 0.017).rgb;
            vec3 cMicro = cZYf * triW.x + cXYf * triW.y;
            vec3 rockSample = mix(cMacro, cMicro, 0.42 * twMicroFade);
            vec3 rockDetail = mix(vec3(1.0), clamp(rockSample * 1.36, 0.52, 1.28) * uCliffTint, cliffMask * 0.78 * uDetailStrength);
            diffuseColor.rgb *= rockDetail;
          } else {
            float strata = sin(vTerrainWorldPos.y * 0.22 + twMicro1 * 1.4) * 0.5 + 0.5;
            float fineStrata = sin(vTerrainWorldPos.y * 0.85 + vTerrainWorldPos.x * 0.03) * 0.5 + 0.5;
            vec3 rockTint = mix(vec3(0.72, 0.67, 0.62), vec3(0.98, 0.92, 0.84), strata * 0.7 + fineStrata * 0.3) * uCliffTint;
            diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * rockTint, cliffMask * 0.58 * uDetailStrength);
          }
        }

        // Dynamic alpine snow & glacier sastrugi splatting
        float snowMask = smoothstep(uSnowLine - 180.0, uSnowLine + 520.0, vTerrainWorldPos.y) * smoothstep(0.32, 0.68, twN.y);
        if (snowMask > 0.01) {
          vec3 sCol = uSnowReady > 0.5
            ? texture2D(uSnowTex, vTerrainWorldPos.xz * 0.009).rgb
            : vec3(0.93, 0.96, 1.0);
          float sparkle = pow(max(dot(twN, normalize(uSunDir)), 0.0), 6.0) * 0.12;
          vec3 snowRgb = clamp(sCol * 1.08 + vec3(sparkle), 0.78, 1.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, snowRgb, snowMask * 0.84);
        }

        // Topographic sun-slope relief & valley aerial perspective
        float sunDot = clamp(dot(twN, normalize(uSunDir)), 0.0, 1.0);
        diffuseColor.rgb *= (0.93 + 0.14 * sunDot);
        float valleyHaze = smoothstep(3200.0, 22000.0, twDist) * exp(-max(0.0, vTerrainWorldPos.y) * 0.00028) * 0.28 * uHazeScale;
        diffuseColor.rgb = mix(diffuseColor.rgb, uHazeColor, clamp(valleyHaze, 0.0, 0.36));`
      );
  };
}

export class TerrainManager {
  constructor(scene, origin, { isMobile = false, maxAnisotropy = 8 } = {}) {
    this.scene = scene;
    this.origin = origin;
    this.isMobile = isMobile;
    this.maxAnisotropy = maxAnisotropy;
    this.segments = isMobile ? 36 : 48;
    this.highSegments = isMobile ? 44 : 72;
    this.maxCacheSize = isMobile ? 130 : 240;
    this.imageryStyle = 'satellite';
    this.detailNormalTex = createTerrainDetailNormalMap();

    const fallbackPx = new Uint8Array([255, 255, 255, 255]);
    this.cliffFallbackTex = new THREE.DataTexture(fallbackPx, 1, 1);
    this.cliffFallbackTex.needsUpdate = true;
    this.terrainUniforms = {
      uCliffTex: { value: this.cliffFallbackTex },
      uCliffReady: { value: 0.0 },
      uGroundTex: { value: this.cliffFallbackTex },
      uGroundReady: { value: 0.0 },
      uSnowTex: { value: this.cliffFallbackTex },
      uSnowReady: { value: 0.0 },
      uSunDir: { value: new THREE.Vector3(-0.78, 0.28, -0.56).normalize() },
      uSnowLine: { value: 2900.0 },
      uCliffTint: { value: new THREE.Color(1, 1, 1) },
      uGroundTint: { value: new THREE.Color(1, 1, 1) },
      uHazeColor: { value: new THREE.Color(0xdcc0a8) },
      uHazeScale: { value: 0.75 },
      uDetailStrength: { value: 0.85 }
    };
    this.cliffUniforms = this.terrainUniforms;
    this._loadAiTextures();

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

  _loadAiTextures() {
    if (typeof window === 'undefined' || typeof Image === 'undefined') return;
    const loader = new THREE.TextureLoader();
    const bindTex = (url, prop, uniformTex, uniformReady, aniso = 4) => {
      loader.load(
        url,
        (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.wrapS = THREE.RepeatWrapping;
          tex.wrapT = THREE.RepeatWrapping;
          tex.anisotropy = aniso;
          this[prop] = tex;
          this.terrainUniforms[uniformTex].value = tex;
          this.terrainUniforms[uniformReady].value = 1.0;
        },
        undefined,
        () => {}
      );
    };
    bindTex('./ai-assets/tex/cliff-rock.webp', 'cliffTex', 'uCliffTex', 'uCliffReady', 4);
    bindTex('./ai-assets/tex/ground-biome.webp', 'groundTex', 'uGroundTex', 'uGroundReady', 4);
    bindTex('./ai-assets/tex/alpine-snow.webp', 'snowTex', 'uSnowTex', 'uSnowReady', 4);
  }

  setBiome(biome) {
    if (!biome) return;
    const u = this.terrainUniforms;
    if (Number.isFinite(biome.snowLineM)) u.uSnowLine.value = biome.snowLineM;
    if (Array.isArray(biome.cliffTint) && biome.cliffTint.length >= 3) {
      u.uCliffTint.value.setRGB(biome.cliffTint[0], biome.cliffTint[1], biome.cliffTint[2]);
    }
    if (Array.isArray(biome.groundTint) && biome.groundTint.length >= 3) {
      u.uGroundTint.value.setRGB(biome.groundTint[0], biome.groundTint[1], biome.groundTint[2]);
    }
    if (typeof biome.hazeColor === 'string') u.uHazeColor.value.set(biome.hazeColor);
    if (Number.isFinite(biome.hazeScale)) u.uHazeScale.value = biome.hazeScale;
    if (Number.isFinite(biome.detailStrength)) u.uDetailStrength.value = biome.detailStrength;
  }

  setSunDir(dirVec) {
    if (!dirVec) return;
    this.terrainUniforms.uSunDir.value.copy(dirVec).normalize();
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
        normalMap: this.detailNormalTex,
        normalScale: new THREE.Vector2(entry.z >= 14 ? 0.9 : 0.55, entry.z >= 14 ? 0.9 : 0.55),
        vertexColors: true,
        roughness: 0.90,
        metalness: 0.02,
        envMapIntensity: 0.22
      });
      applyTerrainDetailShader(material, this.cliffUniforms);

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
    if (this.imageryStyle === 'topo') {
      return Math.min(15, this.isMobile ? 14 : 15);
    }
    if (this.imageryStyle === 'sentinel') {
      return 14;
    }
    if (this.isMobile) {
      if (aglMeters < 240) return 15;
      if (aglMeters < 850) return 14;
      if (aglMeters < 2800) return 13;
      return 12;
    }
    if (aglMeters < 260) return 16;
    if (aglMeters < 780) return 15;
    if (aglMeters < 2100) return 14;
    if (aglMeters < 5200) return 13;
    return 12;
  }

  update(aircraftPos, lat, lon, aglMeters, nowMs = performance.now()) {
    this.frameCounter += 1;
    const distMoved = Math.hypot(
      aircraftPos.x - this.lastCameraPos.x,
      aircraftPos.z - this.lastCameraPos.z
    );
    if (nowMs - this.lastUpdateTime < 160 && distMoved < 60) {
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
    const splitFactor = this.isMobile ? 1.65 : 2.05;
    const visibleLeaves = [];

    const visit = (z, x, y) => {
      const bounds = this.origin.tileBoundsLocal(z, x, y);
      const dist = Math.hypot(aircraftPos.x - bounds.centerX, aircraftPos.z - bounds.centerZ);
      // Strict distance-first priority so center high-zoom tiles load before outer Z10 horizon
      const entry = this._getOrCreateTile(z, x, y, Math.round(dist * 0.05));
      if (!entry) return false;
      entry.lastUsed = this.frameCounter;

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
            return this._getOrCreateTile(cz, tx, ty, Math.round(cDist * 0.05));
          })
          .filter(Boolean);

        const allReady = children.length > 0 && children.every((c) => c.ready);
        if (allReady) {
          for (const child of children) {
            visit(child.z, child.x, child.y);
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
    for (const { dx, dy } of baseCoords) {
      visit(Z_BASE, baseTile.x + dx, baseTile.y + dy);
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
      tileSizeMeters: tileMetersWidth(this.origin.lat, this._getMaxZoom(200))
    };
  }

  /**
   * Queries exact bilinearly interpolated terrain elevation (MSL meters) at lat/lon
   * from the highest-zoom loaded tile covering that coordinate.
   */
  getElevationAt(lat, lon) {
    for (let z = 16; z >= Z_BASE; z--) {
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
    this.detailNormalTex?.dispose();
    this.cliffTex?.dispose();
    this.groundTex?.dispose();
    this.snowTex?.dispose();
    this.cliffFallbackTex?.dispose();
    this.scene.remove(this.group);
  }
}
