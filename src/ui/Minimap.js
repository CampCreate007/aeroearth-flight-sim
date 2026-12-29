import { formatCoords, getImageryUrl, latLonToTileFrac } from '../geo/projection.js';

export class Minimap {
  constructor(parent, onExpandRequest) {
    this.wrap = document.createElement('button');
    this.wrap.type = 'button';
    this.wrap.className = 'minimap-widget';
    this.wrap.title = 'Open interactive world map (M)';
    this.wrap.setAttribute('aria-label', 'Open interactive world map');

    this.canvas = document.createElement('canvas');
    this.canvas.width = 240;
    this.canvas.height = 240;
    this.wrap.appendChild(this.canvas);

    this.coordsLabel = document.createElement('div');
    this.coordsLabel.className = 'minimap-coords';
    this.wrap.appendChild(this.coordsLabel);

    this.wrap.addEventListener('click', (e) => {
      e.stopPropagation();
      if (onExpandRequest) onExpandRequest();
    });

    parent.appendChild(this.wrap);
    this.ctx = this.canvas.getContext('2d');
    this.tileCache = new Map();
    this.trail = [];
    this.lastTrailTime = 0;
    this.style = 'satellite';
    this.zoom = 11;
  }

  setStyle(style) {
    if (this.style !== style) {
      this.style = style;
      this.tileCache.clear();
    }
  }

  clearTrail() {
    this.trail = [];
  }

  _getTileImage(z, x, y) {
    const n = Math.pow(2, z);
    if (y < 0 || y >= n) return null;
    const wx = ((x % n) + n) % n;
    const key = `${this.style}/${z}/${wx}/${y}`;
    let entry = this.tileCache.get(key);
    if (entry) return entry.loaded ? entry.img : null;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    entry = { img, loaded: false };
    this.tileCache.set(key, entry);
    img.onload = () => { entry.loaded = true; };
    img.src = getImageryUrl(this.style === 'topo' ? 'topo' : 'satellite', z, wx, y);

    if (this.tileCache.size > 48) {
      const oldest = this.tileCache.keys().next().value;
      this.tileCache.delete(oldest);
    }
    return null;
  }

  update(lat, lon, headingDeg, nowMs = performance.now()) {
    if (nowMs - this.lastTrailTime > 900) {
      this.lastTrailTime = nowMs;
      this.trail.push({ lat, lon });
      if (this.trail.length > 80) this.trail.shift();
    }

    const ctx = this.ctx;
    const size = this.canvas.width;
    const half = size * 0.5;
    const tilePx = 128;

    ctx.fillStyle = '#0f1722';
    ctx.fillRect(0, 0, size, size);

    const center = latLonToTileFrac(lat, lon, this.zoom);

    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        const img = this._getTileImage(this.zoom, center.tx + dx, center.ty + dy);
        if (!img) continue;
        const drawX = half + (dx - center.u) * tilePx;
        const drawY = half + (dy - center.v) * tilePx;
        ctx.drawImage(img, drawX, drawY, tilePx, tilePx);
      }
    }

    // Gold breadcrumb flight track
    if (this.trail.length > 1) {
      ctx.beginPath();
      ctx.strokeStyle = '#f4c430';
      ctx.lineWidth = 2.4;
      for (let i = 0; i < this.trail.length; i++) {
        const pt = latLonToTileFrac(this.trail[i].lat, this.trail[i].lon, this.zoom);
        const px = half + (pt.tx + pt.u - (center.tx + center.u)) * tilePx;
        const py = half + (pt.ty + pt.v - (center.ty + center.v)) * tilePx;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }

    // Rotating aircraft chevron
    ctx.save();
    ctx.translate(half, half);
    ctx.rotate((headingDeg * Math.PI) / 180);
    ctx.fillStyle = '#2ee59d';
    ctx.strokeStyle = '#0b1118';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.lineTo(8, 9);
    ctx.lineTo(0, 4);
    ctx.lineTo(-8, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    this.coordsLabel.textContent = formatCoords(lat, lon);
  }

  dispose() {
    this.wrap.remove();
  }
}

export class WorldMapModal {
  constructor(parent, onSelectLocation) {
    this.onSelectLocation = onSelectLocation;
    this.visible = false;
    this.centerLat = 36.0998;
    this.centerLon = -112.1125;
    this.zoom = 5;
    this.dragging = false;
    this.dragMoved = false;
    this.lastX = 0;
    this.lastY = 0;
    this.tileCache = new Map();

    this.backdrop = document.createElement('div');
    this.backdrop.className = 'modal-backdrop hidden';
    this.backdrop.innerHTML = `
      <div class="modal-card map-modal-card">
        <div class="modal-header">
          <div>
            <h2>Global Flight Map</h2>
            <p class="muted">Drag to pan, zoom in/out, or click anywhere on Earth to teleport there</p>
          </div>
          <div class="map-header-actions">
            <button type="button" class="btn-ghost" data-zoom="-1">−</button>
            <span class="map-zoom-label">Z5</span>
            <button type="button" class="btn-ghost" data-zoom="1">+</button>
            <button type="button" class="btn-ghost" data-close>Close</button>
          </div>
        </div>
        <canvas class="world-map-canvas" width="900" height="520"></canvas>
      </div>
    `;
    parent.appendChild(this.backdrop);

    this.canvas = this.backdrop.querySelector('.world-map-canvas');
    this.ctx = this.canvas.getContext('2d');
    this.zoomLabel = this.backdrop.querySelector('.map-zoom-label');

    this.backdrop.querySelector('[data-close]').addEventListener('click', () => this.hide());
    this.backdrop.querySelectorAll('[data-zoom]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.zoom = Math.max(2, Math.min(13, this.zoom + Number(btn.dataset.zoom)));
        this.zoomLabel.textContent = `Z${this.zoom}`;
        this.draw();
      });
    });

    this.canvas.addEventListener('pointerdown', (e) => {
      this.dragging = true;
      this.dragMoved = false;
      this.lastX = e.clientX;
      this.lastY = e.clientY;
      this.canvas.setPointerCapture(e.pointerId);
    });

    this.canvas.addEventListener('pointermove', (e) => {
      if (!this.dragging) return;
      const dx = e.clientX - this.lastX;
      const dy = e.clientY - this.lastY;
      if (Math.hypot(dx, dy) > 3) this.dragMoved = true;
      this.lastX = e.clientX;
      this.lastY = e.clientY;

      const rect = this.canvas.getBoundingClientRect();
      const scale = this.canvas.width / rect.width;
      const tileSize = 256;
      const n = Math.pow(2, this.zoom);
      const frac = latLonToTileFrac(this.centerLat, this.centerLon, this.zoom);
      const nextFx = frac.tx + frac.u - (dx * scale) / tileSize;
      const nextFy = Math.max(0.1, Math.min(n - 0.1, frac.ty + frac.v - (dy * scale) / tileSize));

      this.centerLon = (((nextFx / n) * 360 - 180 + 540) % 360) - 180;
      const mercN = Math.PI - (2 * Math.PI * nextFy) / n;
      this.centerLat = Math.max(-80, Math.min(80, (180 / Math.PI) * Math.atan(0.5 * (Math.exp(mercN) - Math.exp(-mercN)))));
      this.draw();
    });

    this.canvas.addEventListener('pointerup', (e) => {
      if (!this.dragging) return;
      this.dragging = false;
      if (!this.dragMoved) {
        const rect = this.canvas.getBoundingClientRect();
        const cx = ((e.clientX - rect.left) / rect.width) * this.canvas.width;
        const cy = ((e.clientY - rect.top) / rect.height) * this.canvas.height;
        const tileSize = 256;
        const n = Math.pow(2, this.zoom);
        const frac = latLonToTileFrac(this.centerLat, this.centerLon, this.zoom);
        const fx = frac.tx + frac.u + (cx - this.canvas.width * 0.5) / tileSize;
        const fy = Math.max(0.05, Math.min(n - 0.05, frac.ty + frac.v + (cy - this.canvas.height * 0.5) / tileSize));
        const lon = (((fx / n) * 360 - 180 + 540) % 360) - 180;
        const mercN = Math.PI - (2 * Math.PI * fy) / n;
        const lat = Math.max(-80, Math.min(80, (180 / Math.PI) * Math.atan(0.5 * (Math.exp(mercN) - Math.exp(-mercN)))));
        this.hide();
        if (this.onSelectLocation) this.onSelectLocation(lat, lon);
      }
    });

    this.backdrop.addEventListener('click', (e) => {
      if (e.target === this.backdrop) this.hide();
    });
  }

  show(lat, lon) {
    this.centerLat = lat;
    this.centerLon = lon;
    this.visible = true;
    this.zoomLabel.textContent = `Z${this.zoom}`;
    this.backdrop.classList.remove('hidden');
    this.draw();
  }

  hide() {
    this.visible = false;
    this.backdrop.classList.add('hidden');
  }

  _getTile(z, x, y) {
    const n = Math.pow(2, z);
    if (y < 0 || y >= n) return null;
    const wx = ((x % n) + n) % n;
    const key = `${z}/${wx}/${y}`;
    let entry = this.tileCache.get(key);
    if (entry) return entry.loaded ? entry.img : null;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    entry = { img, loaded: false };
    this.tileCache.set(key, entry);
    img.onload = () => {
      entry.loaded = true;
      if (this.visible) this.draw();
    };
    img.src = getImageryUrl('satellite', z, wx, y);
    return null;
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    const tileSize = 256;
    ctx.fillStyle = '#0d1520';
    ctx.fillRect(0, 0, w, h);

    const frac = latLonToTileFrac(this.centerLat, this.centerLon, this.zoom);
    const cols = Math.ceil(w / tileSize) + 2;
    const rows = Math.ceil(h / tileSize) + 2;
    const xStart = -Math.floor(cols / 2);
    const yStart = -Math.floor(rows / 2);

    for (let dy = yStart; dy <= yStart + rows; dy++) {
      for (let dx = xStart; dx <= xStart + cols; dx++) {
        const img = this._getTile(this.zoom, frac.tx + dx, frac.ty + dy);
        const px = w * 0.5 + (dx - frac.u) * tileSize;
        const py = h * 0.5 + (dy - frac.v) * tileSize;
        if (img) ctx.drawImage(img, px, py, tileSize, tileSize);
      }
    }

    // Center crosshair
    ctx.strokeStyle = '#2ee59d';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - 12, h * 0.5);
    ctx.lineTo(w * 0.5 + 12, h * 0.5);
    ctx.moveTo(w * 0.5, h * 0.5 - 12);
    ctx.lineTo(w * 0.5, h * 0.5 + 12);
    ctx.stroke();
  }

  dispose() {
    this.backdrop.remove();
  }
}
