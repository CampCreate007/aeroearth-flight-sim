import * as THREE from 'three';
import {
  decodeTerrariumRGB,
  getElevationUrl,
  getElevationFallbackUrl,
  getImageryUrl
} from '../geo/projection.js';

export const ELEV_TILE_SIZE = 256;
export const MAX_DEM_ZOOM = 15;

/**
 * Extracts a bilinearly interpolated 256x256 quadrant sub-tile from a parent DEM tile.
 * Used when imagery zooms past MAX_DEM_ZOOM (e.g., Esri Z=16 over Terrarium Z=15).
 */
export function extractDemSubTile(parentElev, subX, subY, dz = 1) {
  const scale = 1 / Math.pow(2, dz);
  const xOff = subX * scale * (ELEV_TILE_SIZE - 1);
  const yOff = subY * scale * (ELEV_TILE_SIZE - 1);
  const span = scale * (ELEV_TILE_SIZE - 1);
  const out = new Float32Array(ELEV_TILE_SIZE * ELEV_TILE_SIZE);

  for (let py = 0; py < ELEV_TILE_SIZE; py++) {
    const sy = Math.min(ELEV_TILE_SIZE - 1, Math.max(0, yOff + (py / (ELEV_TILE_SIZE - 1)) * span));
    const y0 = Math.floor(sy);
    const y1 = Math.min(ELEV_TILE_SIZE - 1, y0 + 1);
    const fy = sy - y0;
    const row0 = y0 * ELEV_TILE_SIZE;
    const row1 = y1 * ELEV_TILE_SIZE;

    for (let px = 0; px < ELEV_TILE_SIZE; px++) {
      const sx = Math.min(ELEV_TILE_SIZE - 1, Math.max(0, xOff + (px / (ELEV_TILE_SIZE - 1)) * span));
      const x0 = Math.floor(sx);
      const x1 = Math.min(ELEV_TILE_SIZE - 1, x0 + 1);
      const fx = sx - x0;

      const h00 = parentElev[row0 + x0];
      const h10 = parentElev[row0 + x1];
      const h01 = parentElev[row1 + x0];
      const h11 = parentElev[row1 + x1];
      const h0 = h00 + (h10 - h00) * fx;
      const h1 = h01 + (h11 - h01) * fx;
      out[py * ELEV_TILE_SIZE + px] = h0 + (h1 - h0) * fy;
    }
  }
  return out;
}

class RequestQueue {
  constructor(maxConcurrent = 6) {
    this.maxConcurrent = maxConcurrent;
    this.active = 0;
    this.queue = [];
  }

  enqueue(task, signal, priority = 100) {
    return new Promise((resolve, reject) => {
      if (signal?.aborted) {
        reject(new DOMException('Aborted', 'AbortError'));
        return;
      }

      const item = { task, resolve, reject, signal, priority, aborted: false };
      if (signal) {
        const onAbort = () => {
          item.aborted = true;
          const idx = this.queue.indexOf(item);
          if (idx !== -1) {
            this.queue.splice(idx, 1);
            reject(new DOMException('Aborted', 'AbortError'));
          }
        };
        signal.addEventListener('abort', onAbort, { once: true });
      }

      this.queue.push(item);
      this.queue.sort((a, b) => a.priority - b.priority);
      this._drain();
    });
  }

  _drain() {
    while (this.active < this.maxConcurrent && this.queue.length > 0) {
      const item = this.queue.shift();
      if (item.aborted || item.signal?.aborted) {
        item.reject(new DOMException('Aborted', 'AbortError'));
        continue;
      }
      this.active += 1;
      Promise.resolve()
        .then(() => item.task())
        .then(item.resolve, item.reject)
        .finally(() => {
          this.active -= 1;
          this._drain();
        });
    }
  }
}

function syntheticElevation(z, tx, ty) {
  const data = new Float32Array(ELEV_TILE_SIZE * ELEV_TILE_SIZE);
  const scale = Math.pow(2, z);
  for (let py = 0; py < ELEV_TILE_SIZE; py++) {
    for (let px = 0; px < ELEV_TILE_SIZE; px++) {
      const wx = (tx + px / 255) / scale;
      const wy = (ty + py / 255) / scale;
      const ridge =
        Math.sin(wx * 900) * Math.cos(wy * 850) * 180 +
        Math.sin(wx * 2100 + wy * 1600) * 75 +
        Math.cos(wx * 4300 - wy * 3800) * 28;
      data[py * ELEV_TILE_SIZE + px] = Math.max(20, 260 + ridge);
    }
  }
  return data;
}

function createProceduralTexture(elevData, style) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const buf = img.data;

  for (let y = 0; y < size; y++) {
    const sy = Math.min(255, Math.floor((y / (size - 1)) * 255));
    for (let x = 0; x < size; x++) {
      const sx = Math.min(255, Math.floor((x / (size - 1)) * 255));
      const h = elevData ? elevData[sy * 256 + sx] : 200;
      let r = 84;
      let g = 108;
      let b = 76;

      if (style === 'topo') {
        const band = Math.floor(h / 150) % 2;
        if (h <= 2) {
          r = 95; g = 148; b = 186;
        } else if (h < 900) {
          r = band ? 196 : 210; g = band ? 212 : 222; b = band ? 168 : 182;
        } else if (h < 2200) {
          r = band ? 204 : 188; g = band ? 192 : 176; b = band ? 148 : 134;
        } else {
          r = 228; g = 232; b = 236;
        }
      } else if (h <= 1) {
        r = 20; g = 58; b = 92;
      } else if (h < 400) {
        r = 68; g = 98; b = 58;
      } else if (h < 1400) {
        r = 108; g = 104; b = 72;
      } else if (h < 2600) {
        r = 128; g = 114; b = 98;
      } else {
        r = 216; g = 222; b = 228;
      }

      const idx = (y * size + x) * 4;
      buf[idx] = r;
      buf[idx + 1] = g;
      buf[idx + 2] = b;
      buf[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

export class TileLoader {
  constructor(isMobile = false) {
    this.isMobile = isMobile;
    this.elevQueue = new RequestQueue(isMobile ? 10 : 16);
    this.imgQueue = new RequestQueue(isMobile ? 10 : 18);
    this.decodeCanvas = document.createElement('canvas');
    this.decodeCanvas.width = ELEV_TILE_SIZE;
    this.decodeCanvas.height = ELEV_TILE_SIZE;
    this.decodeCtx = this.decodeCanvas.getContext('2d', { willReadFrequently: true });
    this.rawElevCache = new Map();
    this.maxRawElevCache = isMobile ? 160 : 280;
  }

  async _decodeBlobToImageData(blob) {
    if (typeof createImageBitmap === 'function') {
      try {
        const bitmap = await createImageBitmap(blob, { colorSpaceConversion: 'none' });
        this.decodeCtx.clearRect(0, 0, ELEV_TILE_SIZE, ELEV_TILE_SIZE);
        this.decodeCtx.drawImage(bitmap, 0, 0, ELEV_TILE_SIZE, ELEV_TILE_SIZE);
        bitmap.close();
        return this.decodeCtx.getImageData(0, 0, ELEV_TILE_SIZE, ELEV_TILE_SIZE);
      } catch {
        // Fall through to Image fallback (older Safari / WebP quirks)
      }
    }
    return this._decodeBlobWithImage(blob);
  }

  _decodeBlobWithImage(blob) {
    return new Promise((resolve, reject) => {
      const objUrl = URL.createObjectURL(blob);
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          this.decodeCtx.clearRect(0, 0, ELEV_TILE_SIZE, ELEV_TILE_SIZE);
          this.decodeCtx.drawImage(img, 0, 0, ELEV_TILE_SIZE, ELEV_TILE_SIZE);
          const imageData = this.decodeCtx.getImageData(0, 0, ELEV_TILE_SIZE, ELEV_TILE_SIZE);
          resolve(imageData);
        } catch (err) {
          reject(err);
        } finally {
          URL.revokeObjectURL(objUrl);
        }
      };
      img.onerror = (err) => {
        URL.revokeObjectURL(objUrl);
        reject(err);
      };
      img.src = objUrl;
    });
  }

  _decodeTerrariumImageData(imageData) {
    const src = imageData.data;
    const elev = new Float32Array(ELEV_TILE_SIZE * ELEV_TILE_SIZE);
    for (let i = 0; i < ELEV_TILE_SIZE * ELEV_TILE_SIZE; i++) {
      const p = i * 4;
      const h = decodeTerrariumRGB(src[p], src[p + 1], src[p + 2]);
      elev[i] = Number.isFinite(h) ? Math.max(-500, Math.min(9000, h)) : 0;
    }
    return elev;
  }

  _cacheElev(key, data) {
    if (this.rawElevCache.has(key)) this.rawElevCache.delete(key);
    this.rawElevCache.set(key, data);
    if (this.rawElevCache.size > this.maxRawElevCache) {
      const oldest = this.rawElevCache.keys().next().value;
      this.rawElevCache.delete(oldest);
    }
  }

  async loadElevationTile(z, x, y, signal, priority = 100) {
    // Subsample from MAX_DEM_ZOOM when imagery zooms deeper (prevents 404 fetches at Z=16)
    if (z > MAX_DEM_ZOOM) {
      const dz = z - MAX_DEM_ZOOM;
      const px = x >> dz;
      const py = y >> dz;
      const mask = (1 << dz) - 1;
      const parent = await this.loadElevationTile(MAX_DEM_ZOOM, px, py, signal, priority);
      if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
      return {
        elev: extractDemSubTile(parent.elev, x & mask, y & mask, dz),
        synthetic: parent.synthetic
      };
    }

    const key = `${z}/${x}/${y}`;
    if (this.rawElevCache.has(key)) {
      const cached = this.rawElevCache.get(key);
      this.rawElevCache.delete(key);
      this.rawElevCache.set(key, cached);
      return { elev: cached, synthetic: false };
    }

    return this.elevQueue.enqueue(async () => {
      const urls = [getElevationUrl(z, x, y), getElevationFallbackUrl(z, x, y)];
      for (const url of urls) {
        try {
          const res = await fetch(url, { mode: 'cors', signal });
          if (!res.ok) continue;
          const blob = await res.blob();
          if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');
          const imgData = await this._decodeBlobToImageData(blob);
          const elev = this._decodeTerrariumImageData(imgData);
          this._cacheElev(key, elev);
          return { elev, synthetic: false };
        } catch (err) {
          if (err?.name === 'AbortError') throw err;
        }
      }
      return { elev: syntheticElevation(z, x, y), synthetic: true };
    }, signal, priority);
  }

  async loadImageryTexture(style, z, x, y, maxAnisotropy, elevData, signal, priority = 100) {
    return this.imgQueue.enqueue(async () => {
      const url = getImageryUrl(style, z, x, y);
      try {
        const res = await fetch(url, { mode: 'cors', signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const blob = await res.blob();
        if (signal?.aborted) throw new DOMException('Aborted', 'AbortError');

        let tex;
        if (typeof createImageBitmap === 'function') {
          try {
            const bitmap = await createImageBitmap(blob, { imageOrientation: 'flipY' });
            if (signal?.aborted) {
              bitmap.close();
              throw new DOMException('Aborted', 'AbortError');
            }
            tex = new THREE.Texture(bitmap);
            tex.flipY = false;
            tex.userData = { bitmap };
            tex.addEventListener('dispose', () => {
              if (tex.userData?.bitmap) {
                try {
                  tex.userData.bitmap.close();
                } catch {
                  // Ignore already closed bitmap
                }
                tex.userData.bitmap = null;
              }
            });
          } catch (err) {
            if (err?.name === 'AbortError') throw err;
          }
        }

        if (!tex) {
          const img = await new Promise((resolve, reject) => {
            const objUrl = URL.createObjectURL(blob);
            const el = new Image();
            el.crossOrigin = 'anonymous';
            el.onload = () => {
              URL.revokeObjectURL(objUrl);
              resolve(el);
            };
            el.onerror = (err) => {
              URL.revokeObjectURL(objUrl);
              reject(err);
            };
            el.src = objUrl;
          });
          tex = new THREE.Texture(img);
          tex.flipY = true;
        }

        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.anisotropy = Math.min(8, Math.max(1, maxAnisotropy || 1));
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.generateMipmaps = true;
        tex.needsUpdate = true;
        return { texture: tex, fallback: false };
      } catch (err) {
        if (err?.name === 'AbortError') throw err;
        return { texture: createProceduralTexture(elevData, style), fallback: true };
      }
    }, signal, priority);
  }
}
