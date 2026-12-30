import * as THREE from 'three';

const textureCache = new Map();

function canUseCanvas() {
  return typeof document !== 'undefined' && typeof document.createElement === 'function';
}

function makeCanvas(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return { canvas, ctx: canvas.getContext('2d') };
}

function finishTexture(canvas, { srgb = true, repeat = false } = {}) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  if (repeat) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
  } else {
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
  }
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates procedural 512x512 aircraft skin panel texture set ({ map, bumpMap, emissiveMap? }).
 * Returns null textures gracefully under Node/Vitest where document is absent.
 */
export function createPanelTexture(opts = {}) {
  const key = `panel:${JSON.stringify(opts)}`;
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canUseCanvas()) return { map: null, bumpMap: null, emissiveMap: null };

  const {
    base = '#d9dfe6',
    secondary = null,
    accent = '#1f5c99',
    accent2 = null,
    seamColor = 'rgba(20, 28, 38, 0.24)',
    rivetColor = 'rgba(20, 28, 38, 0.16)',
    weathering = 0.08,
    reg = '',
    windows = false,
    cockpitStripe = false
  } = opts;

  const size = 512;
  const { canvas, ctx } = makeCanvas(size, size);
  const { canvas: bumpCanvas, ctx: bctx } = makeCanvas(size, size);
  let emitCanvas = null;
  let ectx = null;

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Subtle two-tone metallic panel shading (e.g. stealth fighter camouflage patches)
  if (secondary) {
    ctx.fillStyle = secondary;
    ctx.fillRect(0, 0, size * 0.5, size * 0.35);
    ctx.fillRect(size * 0.35, size * 0.48, size * 0.65, size * 0.28);
    ctx.beginPath();
    ctx.moveTo(0, size * 0.72);
    ctx.lineTo(size * 0.48, size * 0.65);
    ctx.lineTo(size * 0.38, size);
    ctx.lineTo(0, size);
    ctx.closePath();
    ctx.fill();
  }

  // Subtle horizontal & vertical weathering streaks
  if (weathering > 0) {
    for (let i = 0; i < 65; i++) {
      const y = (i * 73) % size;
      const h = 4 + (i * 19) % 16;
      ctx.fillStyle = i % 2 === 0
        ? `rgba(255,255,255,${weathering * 0.45})`
        : `rgba(18,24,32,${weathering * 0.6})`;
      ctx.fillRect(0, y, size, h);
    }
  }

  // Livery cheatlines / stripes
  if (accent && !secondary) {
    ctx.fillStyle = accent;
    ctx.fillRect(0, Math.round(size * 0.47), size, Math.round(size * 0.08));
    if (accent2) {
      ctx.fillStyle = accent2;
      ctx.fillRect(0, Math.round(size * 0.56), size, Math.round(size * 0.025));
    }
  }

  if (cockpitStripe) {
    ctx.fillStyle = 'rgba(20, 26, 32, 0.85)';
    ctx.fillRect(0, Math.round(size * 0.14), size, 28);
  }

  // Crisp riveted panel seams (both color map and bump map)
  const cols = 8;
  const rows = 8;
  const cw = size / cols;
  const ch = size / rows;
  ctx.strokeStyle = seamColor;
  ctx.lineWidth = 1.4;
  bctx.strokeStyle = '#404040';
  bctx.lineWidth = 2;

  for (let i = 0; i <= cols; i++) {
    const x = Math.round(i * cw);
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, size); ctx.stroke();
    bctx.beginPath(); bctx.moveTo(x, 0); bctx.lineTo(x, size); bctx.stroke();
  }
  for (let j = 0; j <= rows; j++) {
    const y = Math.round(j * ch);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
    bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(size, y); bctx.stroke();
  }

  // Fine rivets along horizontal seams
  ctx.fillStyle = rivetColor;
  bctx.fillStyle = '#5e5e5e';
  for (let j = 1; j < rows; j++) {
    const y = j * ch;
    for (let x = 8; x < size; x += 16) {
      ctx.fillRect(x, y - 4, 1.5, 1.5);
      ctx.fillRect(x, y + 3, 1.5, 1.5);
      bctx.fillRect(x, y - 4, 1.5, 1.5);
      bctx.fillRect(x, y + 3, 1.5, 1.5);
    }
  }

  // Airliner passenger window row + emissive night map
  if (windows) {
    const em = makeCanvas(size, size);
    emitCanvas = em.canvas;
    ectx = em.ctx;
    ectx.fillStyle = '#000000';
    ectx.fillRect(0, 0, size, size);

    const wy = Math.round(size * 0.38);
    // Doors at ends
    ctx.strokeStyle = 'rgba(25, 35, 48, 0.5)';
    ctx.lineWidth = 2;
    for (const dx of [34, 456]) {
      ctx.strokeRect(dx, wy - 10, 22, 46);
      ctx.fillStyle = 'rgba(25, 42, 62, 0.78)';
      ctx.fillRect(dx + 7, wy - 2, 8, 12);
    }
    for (let x = 76; x < 436; x += 18) {
      ctx.fillStyle = '#1b2c3e';
      ctx.beginPath();
      ctx.roundRect(x, wy, 10, 14, 4);
      ctx.fill();
      if (x % 36 !== 0) {
        ectx.fillStyle = '#ffe5ad';
        ectx.beginPath();
        ectx.roundRect(x + 1, wy + 1, 8, 12, 3);
        ectx.fill();
      }
    }
  }

  // Registration stencil text
  if (reg) {
    ctx.fillStyle = secondary ? 'rgba(220, 228, 236, 0.55)' : 'rgba(22, 34, 48, 0.75)';
    ctx.font = 'bold 26px ui-monospace, SFMono-Regular, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(reg, size * 0.5, size * 0.72);
  }

  const out = {
    map: finishTexture(canvas, { srgb: true, repeat: true }),
    bumpMap: finishTexture(bumpCanvas, { srgb: false, repeat: true }),
    emissiveMap: emitCanvas ? finishTexture(emitCanvas, { srgb: true, repeat: true }) : null
  };
  textureCache.set(key, out);
  return out;
}

export function createPropBlurTexture() {
  const key = 'propBlur';
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canUseCanvas()) return null;

  const size = 256;
  const { canvas, ctx } = makeCanvas(size, size);
  const cx = size / 2;
  const cy = size / 2;

  ctx.clearRect(0, 0, size, size);

  // Faint radial motion disk
  const baseGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, cx - 2);
  baseGrad.addColorStop(0, 'rgba(30, 36, 42, 0.45)');
  baseGrad.addColorStop(0.7, 'rgba(215, 228, 238, 0.16)');
  baseGrad.addColorStop(0.92, 'rgba(244, 196, 48, 0.45)');
  baseGrad.addColorStop(1, 'rgba(244, 196, 48, 0)');
  ctx.fillStyle = baseGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, cx - 2, 0, Math.PI * 2);
  ctx.fill();

  // Motion-blurred blade arcs
  for (let i = 0; i < 4; i++) {
    const start = i * (Math.PI / 2);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(start);
    const arcGrad = ctx.createLinearGradient(0, -30, 0, 30);
    arcGrad.addColorStop(0, 'rgba(28, 34, 42, 0)');
    arcGrad.addColorStop(0.5, 'rgba(28, 34, 42, 0.46)');
    arcGrad.addColorStop(1, 'rgba(28, 34, 42, 0)');
    ctx.fillStyle = arcGrad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, cx - 10, -0.26, 0.26);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  const tex = finishTexture(canvas, { srgb: true, repeat: false });
  textureCache.set(key, tex);
  return tex;
}

export function createTurbineFanTexture() {
  const key = 'turbineFan';
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canUseCanvas()) return null;

  const size = 256;
  const { canvas, ctx } = makeCanvas(size, size);
  const cx = size / 2;
  const cy = size / 2;

  ctx.fillStyle = '#121820';
  ctx.fillRect(0, 0, size, size);

  const blades = 24;
  for (let i = 0; i < blades; i++) {
    const a0 = (i / blades) * Math.PI * 2;
    const a1 = a0 + (Math.PI * 2) / blades * 0.52;
    ctx.fillStyle = i % 2 === 0 ? '#4e5d6b' : '#2d3742';
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, cx - 8, a0, a1);
    ctx.closePath();
    ctx.fill();
  }

  // Spinner cone & white spiral swirl
  ctx.fillStyle = '#181e24';
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#f2f6fa';
  ctx.lineWidth = 6;
  ctx.beginPath();
  for (let t = 0; t <= 1; t += 0.05) {
    const r = 4 + t * 26;
    const a = t * Math.PI * 2.2;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r;
    if (t === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.stroke();

  const tex = finishTexture(canvas, { srgb: true, repeat: false });
  textureCache.set(key, tex);
  return tex;
}

export function createCarbonTexture() {
  const key = 'carbon';
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canUseCanvas()) return null;

  const size = 128;
  const { canvas, ctx } = makeCanvas(size, size);
  ctx.fillStyle = '#161b20';
  ctx.fillRect(0, 0, size, size);

  const step = 16;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const alt = ((x + y) / step) % 2 === 0;
      const g = ctx.createLinearGradient(x, y, x + step, y + step);
      g.addColorStop(0, alt ? '#2e3640' : '#1b2128');
      g.addColorStop(0.5, alt ? '#3f4a56' : '#262d36');
      g.addColorStop(1, alt ? '#1f252c' : '#14181d');
      ctx.fillStyle = g;
      ctx.fillRect(x, y, step, step);
    }
  }

  const tex = finishTexture(canvas, { srgb: true, repeat: true });
  tex.repeat.set(3, 3);
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates procedural 512x512 aircraft wing texture set ({ map, bumpMap }).
 * UV mapping: u = 0..1 spanwise (root -> tip), v = 0..1 chordwise (LE -> TE).
 * Returns null textures gracefully under Node/Vitest where document is absent.
 */
export function createWingTexture(opts = {}) {
  const key = `wing:${JSON.stringify(opts)}`;
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canUseCanvas()) return { map: null, bumpMap: null };

  const {
    base = '#e4e9ee',
    secondary = null,
    leColor = null,
    ramColor = null,
    corogard = false,
    wingWalk = false,
    stripeColor = null,
    insignia = null,
    reg = '',
    seamColor = 'rgba(20, 28, 38, 0.24)',
    rivetColor = 'rgba(20, 28, 38, 0.16)',
    weathering = 0.06
  } = opts;

  const size = 512;
  const { canvas, ctx } = makeCanvas(size, size);
  const { canvas: bumpCanvas, ctx: bctx } = makeCanvas(size, size);

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);

  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  // Note: CanvasTexture defaults to flipY = true, so UV v=0 is bottom (y=size) and v=1 is top (y=0).
  // Helper converts normalized chord fraction v (0 = LE, 1 = TE) to canvas Y.
  const cy = (v) => Math.round((1 - v) * size);
  const fillBand = (u0, v0, u1, v1, color, target = ctx) => {
    const x = Math.round(u0 * size);
    const w = Math.round((u1 - u0) * size);
    const yTop = cy(v1);
    const h = Math.max(1, cy(v0) - yTop);
    target.fillStyle = color;
    target.fillRect(x, yTop, w, h);
  };

  // Polygonal stealth camo patches
  if (secondary) {
    ctx.fillStyle = secondary;
    ctx.beginPath();
    ctx.moveTo(0, cy(0.08));
    ctx.lineTo(size * 0.42, cy(0.18));
    ctx.lineTo(size * 0.34, cy(0.76));
    ctx.lineTo(0, cy(0.84));
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(size * 0.54, cy(0.16));
    ctx.lineTo(size * 0.88, cy(0.32));
    ctx.lineTo(size * 0.82, cy(0.78));
    ctx.lineTo(size * 0.48, cy(0.64));
    ctx.closePath();
    ctx.fill();
  }

  // Subtle spanwise weathering & airflow streaks along chord
  if (weathering > 0) {
    for (let i = 0; i < 64; i++) {
      const x = (i * 47) % size;
      const w = 3 + (i * 13) % 10;
      ctx.fillStyle = i % 2 === 0
        ? `rgba(255,255,255,${weathering * 0.35})`
        : `rgba(18,24,32,${weathering * 0.5})`;
      ctx.fillRect(x, 0, w, size);
    }
  }

  // Airliner dark-grey corogard structural center wing box + red NO STEP outline
  if (corogard) {
    fillBand(0.03, 0.24, 0.82, 0.68, '#7e8894');
    ctx.strokeStyle = 'rgba(204, 48, 42, 0.85)';
    ctx.lineWidth = 3;
    const bx = Math.round(0.05 * size);
    const bw = Math.round(0.75 * size);
    const byTop = cy(0.66);
    const bh = cy(0.26) - byTop;
    ctx.strokeRect(bx, byTop, bw, bh);

    // Subtle NO STEP hash marks along aft edge of box
    ctx.fillStyle = 'rgba(204, 48, 42, 0.72)';
    ctx.font = 'bold 12px ui-monospace, SFMono-Regular, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const u of [0.22, 0.44, 0.66]) {
      ctx.fillText('NO STEP', size * u, cy(0.69));
    }
  }

  // Non-slip black wing-walk strip near fuselage root
  if (wingWalk) {
    fillBand(0.01, 0.28, 0.19, 0.84, 'rgba(24, 28, 34, 0.86)');
    ctx.strokeStyle = 'rgba(244, 196, 48, 0.8)';
    ctx.lineWidth = 2;
    const wx = Math.round(0.01 * size);
    const ww = Math.round(0.18 * size);
    const wyTop = cy(0.84);
    const wh = cy(0.28) - wyTop;
    ctx.strokeRect(wx, wyTop, ww, wh);
  }

  // Optional accent stripe near wingtip / chordwise
  if (stripeColor) {
    fillBand(0.78, 0.0, 0.86, 1.0, stripeColor);
    fillBand(0.0, 0.11, 0.96, 0.15, stripeColor);
  }

  // Metallic leading-edge slat or dark de-ice boot
  if (leColor) {
    fillBand(0.0, 0.0, 1.0, 0.11, leColor);
  }

  // Stealth RAM edge tape around LE, TE, and wingtip
  if (ramColor) {
    fillBand(0.0, 0.0, 1.0, 0.075, ramColor);
    fillBand(0.0, 0.92, 1.0, 1.0, ramColor);
    fillBand(0.93, 0.0, 1.0, 1.0, ramColor);
    // Sawtooth access diamond along mid-wing
    ctx.strokeStyle = ramColor;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(size * 0.25, cy(0.32));
    ctx.lineTo(size * 0.34, cy(0.42));
    ctx.lineTo(size * 0.25, cy(0.52));
    ctx.lineTo(size * 0.16, cy(0.42));
    ctx.closePath();
    ctx.stroke();
  }

  // Crisp spanwise spar/slat/hinge seams (v = 0.20, 0.74) & 8 chordwise panel ribs
  ctx.strokeStyle = seamColor;
  ctx.lineWidth = 1.6;
  bctx.strokeStyle = '#404040';
  bctx.lineWidth = 2;

  for (const v of [0.11, 0.20, 0.45, 0.74]) {
    const y = cy(v);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
    bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(size, y); bctx.stroke();
  }
  const ribs = 8;
  for (let i = 0; i <= ribs; i++) {
    const x = Math.round((i / ribs) * size);
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, size); ctx.stroke();
    bctx.beginPath(); bctx.moveTo(x, 0); bctx.lineTo(x, size); bctx.stroke();
  }

  // Fine rivets along spars and ribs
  ctx.fillStyle = rivetColor;
  bctx.fillStyle = '#5e5e5e';
  for (const v of [0.20, 0.45, 0.74]) {
    const y = cy(v);
    for (let x = 8; x < size; x += 14) {
      ctx.fillRect(x, y - 4, 1.5, 1.5);
      ctx.fillRect(x, y + 3, 1.5, 1.5);
      bctx.fillRect(x, y - 4, 1.5, 1.5);
      bctx.fillRect(x, y + 3, 1.5, 1.5);
    }
  }

  // Fuel cap inspection circles
  for (const u of [0.28, 0.56]) {
    const fx = size * u;
    const fy = cy(0.36);
    ctx.strokeStyle = seamColor;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(fx, fy, 7, 0, Math.PI * 2); ctx.stroke();
    bctx.strokeStyle = '#484848';
    bctx.beginPath(); bctx.arc(fx, fy, 7, 0, Math.PI * 2); bctx.stroke();
  }

  // Low-vis USAF star-and-bar insignia for stealth fighter
  if (insignia === 'usaf') {
    const ix = size * 0.65;
    const iy = cy(0.48);
    ctx.save();
    ctx.translate(ix, iy);
    ctx.fillStyle = 'rgba(42, 50, 60, 0.55)';
    ctx.fillRect(-38, -7, 76, 14);
    ctx.fillStyle = 'rgba(182, 192, 204, 0.55)';
    ctx.fillRect(-36, -3, 72, 6);
    ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.fillStyle = 'rgba(42, 50, 60, 0.68)'; ctx.fill();
    // 5-point star
    ctx.fillStyle = 'rgba(196, 206, 218, 0.72)';
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? 13 : 5;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  if (reg) {
    ctx.fillStyle = secondary ? 'rgba(218, 226, 236, 0.45)' : 'rgba(22, 34, 48, 0.72)';
    ctx.font = 'bold 28px ui-monospace, SFMono-Regular, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(reg, size * 0.42, cy(0.52));
  }

  const out = {
    map: finishTexture(canvas, { srgb: true, repeat: false }),
    bumpMap: finishTexture(bumpCanvas, { srgb: false, repeat: false })
  };
  textureCache.set(key, out);
  return out;
}

/**
 * Generates procedural 512x512 vertical tailfin texture set ({ map, bumpMap }).
 * UV mapping: u = 0..1 root -> tip (height), v = 0..1 leading edge -> trailing edge.
 */
export function createTailTexture(opts = {}) {
  const key = `tail:${JSON.stringify(opts)}`;
  if (textureCache.has(key)) return textureCache.get(key);
  if (!canUseCanvas()) return { map: null, bumpMap: null };

  const {
    base = '#1b5a96',
    accent = '#d9a441',
    accent2 = '#f2f5f8',
    leColor = null,
    ramColor = null,
    style = 'airliner',
    code = '',
    seamColor = 'rgba(18, 24, 34, 0.28)'
  } = opts;

  const size = 512;
  const { canvas, ctx } = makeCanvas(size, size);
  const { canvas: bumpCanvas, ctx: bctx } = makeCanvas(size, size);

  const cy = (v) => Math.round((1 - v) * size);
  const fillBand = (u0, v0, u1, v1, color) => {
    const x = Math.round(u0 * size);
    const w = Math.round((u1 - u0) * size);
    const yTop = cy(v1);
    const h = Math.max(1, cy(v0) - yTop);
    ctx.fillStyle = color;
    ctx.fillRect(x, yTop, w, h);
  };

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, size, size);

  if (style === 'airliner') {
    // Sweeping gold & white dynamic airline graphic
    ctx.fillStyle = accent2;
    ctx.beginPath();
    ctx.moveTo(0, cy(0.32));
    ctx.lineTo(size, cy(0.18));
    ctx.lineTo(size, cy(0.32));
    ctx.lineTo(0, cy(0.56));
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(0, cy(0.52));
    ctx.lineTo(size, cy(0.32));
    ctx.lineTo(size, cy(0.42));
    ctx.lineTo(0, cy(0.68));
    ctx.closePath();
    ctx.fill();
  } else if (style === 'stealth') {
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.moveTo(0, cy(0.12));
    ctx.lineTo(size * 0.72, cy(0.28));
    ctx.lineTo(size * 0.65, cy(0.82));
    ctx.lineTo(0, cy(0.76));
    ctx.closePath();
    ctx.fill();
  } else if (style === 'ga' || style === 'ag') {
    fillBand(0.0, 0.0, 0.24, 1.0, accent);
    fillBand(0.78, 0.0, 0.94, 1.0, accent);
    if (accent2) fillBand(0.72, 0.0, 0.78, 1.0, accent2);
  }

  if (leColor) fillBand(0.0, 0.0, 1.0, 0.12, leColor);
  if (ramColor) {
    fillBand(0.0, 0.0, 1.0, 0.08, ramColor);
    fillBand(0.0, 0.92, 1.0, 1.0, ramColor);
    fillBand(0.92, 0.0, 1.0, 1.0, ramColor);
  }

  // Rudder hinge seam at v = 0.74 & panel ribs
  ctx.strokeStyle = seamColor;
  ctx.lineWidth = 2;
  bctx.strokeStyle = '#3c3c3c';
  bctx.lineWidth = 2.5;
  for (const v of [0.14, 0.42, 0.74]) {
    const y = cy(v);
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(size, y); ctx.stroke();
    bctx.beginPath(); bctx.moveTo(0, y); bctx.lineTo(size, y); bctx.stroke();
  }
  for (let i = 1; i < 6; i++) {
    const x = Math.round((i / 6) * size);
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, size); ctx.stroke();
    bctx.beginPath(); bctx.moveTo(x, 0); bctx.lineTo(x, size); bctx.stroke();
  }

  if (code) {
    ctx.save();
    ctx.translate(size * 0.46, cy(0.50));
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = style === 'stealth' ? 'rgba(220, 228, 238, 0.58)' : 'rgba(245, 248, 252, 0.88)';
    ctx.font = 'bold 40px ui-monospace, SFMono-Regular, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(code, 0, 0);
    ctx.restore();
  }

  const out = {
    map: finishTexture(canvas, { srgb: true, repeat: false }),
    bumpMap: finishTexture(bumpCanvas, { srgb: false, repeat: false })
  };
  textureCache.set(key, out);
  return out;
}

