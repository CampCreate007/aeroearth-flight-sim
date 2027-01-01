const M_TO_FT = 3.28084;
const CARDINALS = { 0: 'N', 90: 'E', 180: 'S', 270: 'W', 360: 'N' };

export class HudCanvas {
  constructor(parent) {
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'hud-canvas';
    parent.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.visible = true;
    this.resize();
    window.addEventListener('resize', this._onResize);
  }

  _onResize = () => this.resize();

  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.canvas.width = Math.max(1, Math.floor(w * dpr));
    this.canvas.height = Math.max(1, Math.floor(h * dpr));
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    this.w = w;
    this.h = h;
    this.dpr = dpr;
  }

  setVisible(visible) {
    this.visible = visible;
    this.canvas.style.opacity = visible ? '1' : '0';
  }

  render(state, config, challengeStatus, uiFlags = {}) {
    const ctx = this.ctx;
    const w = this.w;
    const h = this.h;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    if (!this.visible) return;

    const compact = w < 640;
    const shortLandscape = h < 440;
    const cx = w * 0.5;
    const cy = shortLandscape ? h * 0.54 : h * 0.48;

    // Subtle high-G vignette for supersonic fighter turns
    if (config.id === 'fighter' && state.gLoad > 6.4) {
      const intensity = Math.min(0.65, (state.gLoad - 6.4) * 0.22);
      const vg = ctx.createRadialGradient(cx, cy, h * 0.2, cx, cy, Math.max(w, h) * 0.7);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, `rgba(6,10,16,${intensity})`);
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, w, h);
    }

    const hudColor = state.terrainWarning || state.stalling ? '#ff7066' : '#2ee59d';
    ctx.strokeStyle = hudColor;
    ctx.fillStyle = hudColor;
    ctx.lineWidth = compact ? 1.4 : 1.75;
    ctx.shadowColor = 'rgba(0, 0, 0, 0.72)';
    ctx.shadowBlur = 4;
    ctx.font = `600 ${compact ? 10.5 : 12}px "JetBrains Mono", ui-monospace, SFMono-Regular, monospace`;
    ctx.textBaseline = 'middle';

    // 1. Artificial Horizon & Pitch Ladder
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    const ladderR = shortLandscape ? 76 : compact ? 86 : 145;
    const ladderH = shortLandscape ? 58 : ladderR * 0.85;
    ctx.rect(-ladderR, -ladderH, ladderR * 2, ladderH * 2);
    ctx.clip();

    const rollRad = (-state.rollDeg * Math.PI) / 180;
    const pxPerDeg = shortLandscape ? 2.4 : compact ? 3.0 : 4.4;
    ctx.rotate(rollRad);

    for (let deg = -40; deg <= 40; deg += 10) {
      const y = (state.pitchDeg - deg) * pxPerDeg;
      if (Math.abs(y) > ladderH * 1.15) continue;

      if (deg === 0) {
        ctx.beginPath();
        ctx.moveTo(-ladderR * 0.9, y);
        ctx.lineTo(-22, y);
        ctx.moveTo(22, y);
        ctx.lineTo(ladderR * 0.9, y);
        ctx.stroke();
      } else {
        const half = deg > 0 ? 44 : 38;
        ctx.beginPath();
        if (deg < 0) ctx.setLineDash([5, 4]);
        ctx.moveTo(-half, y);
        ctx.lineTo(-16, y);
        ctx.moveTo(16, y);
        ctx.lineTo(half, y);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.textAlign = 'right';
        ctx.fillText(`${deg}`, -half - 4, y);
        ctx.textAlign = 'left';
        ctx.fillText(`${deg}`, half + 4, y);
      }
    }
    ctx.restore();

    // Fixed aircraft boresight reticle
    ctx.beginPath();
    ctx.moveTo(cx - 24, cy);
    ctx.lineTo(cx - 8, cy);
    ctx.lineTo(cx - 4, cy + 5);
    ctx.moveTo(cx + 24, cy);
    ctx.lineTo(cx + 8, cy);
    ctx.lineTo(cx + 4, cy + 5);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 2, 0, Math.PI * 2);
    ctx.fill();

    // 2. Top Heading Compass Ribbon
    const hdgY = shortLandscape ? 54 : compact ? 64 : 74;
    const hdgW = compact ? 156 : 260;
    const pxPerHdg = hdgW / 60;
    ctx.save();
    ctx.beginPath();
    ctx.rect(cx - hdgW * 0.5, hdgY - 18, hdgW, 34);
    ctx.clip();

    const hdg = state.headingDeg;
    const startTick = Math.floor((hdg - 35) / 5) * 5;
    ctx.textAlign = 'center';
    for (let t = startTick; t <= hdg + 35; t += 5) {
      const x = cx + (t - hdg) * pxPerHdg;
      const major = t % 10 === 0;
      ctx.beginPath();
      ctx.moveTo(x, hdgY + (major ? 4 : 8));
      ctx.lineTo(x, hdgY + 13);
      ctx.stroke();
      if (t % 30 === 0) {
        const norm = ((t % 360) + 360) % 360;
        const lbl = CARDINALS[norm] || String(norm).padStart(3, '0');
        ctx.fillText(lbl, x, hdgY - 5);
      }
    }
    ctx.restore();

    // Numeric heading box
    ctx.fillStyle = 'rgba(11, 17, 24, 0.72)';
    ctx.fillRect(cx - 24, hdgY + 15, 48, 19);
    ctx.strokeRect(cx - 24, hdgY + 15, 48, 19);
    ctx.fillStyle = hudColor;
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(hdg).toString().padStart(3, '0')}°`, cx, hdgY + 25);

    // 3. Left Airspeed Box (KTS + MACH)
    const boxW = compact ? 68 : 76;
    const spdRightEdge = compact ? cx - Math.min(92, w * 0.24) : cx - 172;
    const spdLeft = Math.max(8, spdRightEdge - boxW);
    this._drawReadoutBox(ctx, spdLeft, cy - 15, boxW, 30, `${Math.round(state.airspeedKts)}`, 'KTS', 'right', hudColor);
    ctx.textAlign = 'right';
    if (state.mach >= 0.4) {
      ctx.fillText(`M ${state.mach.toFixed(2)}`, spdLeft + boxW, cy + 28);
    }
    ctx.fillText(`THR ${Math.round(state.throttle * 100)}%`, spdLeft + boxW, cy + (state.mach >= 0.4 ? 44 : 28));
    if (state.afterburnerActive) {
      ctx.fillStyle = '#ff9944';
      ctx.fillText('AFTERBURNER', spdLeft + boxW, cy - 28);
      ctx.fillStyle = hudColor;
    } else if (state.airbrake) {
      ctx.fillStyle = '#f4c430';
      ctx.fillText('AIRBRAKE', spdLeft + boxW, cy - 28);
      ctx.fillStyle = hudColor;
    }

    // 4. Right Altitude Box (FT MSL + AGL + VSI)
    const altLeft = compact ? Math.min(w - boxW - 8, cx + Math.min(92, w * 0.24)) : cx + 172;
    const altFt = Math.round(state.altitudeMSL * M_TO_FT);
    const aglFt = Math.round(state.altitudeAGL * M_TO_FT);
    this._drawReadoutBox(ctx, altLeft, cy - 15, boxW, 30, `${altFt}`, 'FT', 'left', hudColor);
    ctx.textAlign = 'left';
    ctx.fillText(`AGL ${aglFt}`, altLeft, cy + 28);
    const vsSign = state.verticalSpeedFpm >= 0 ? '+' : '';
    ctx.fillText(`${vsSign}${Math.round(state.verticalSpeedFpm)} FPM`, altLeft, cy + 44);
    ctx.fillText(`${state.gLoad.toFixed(1)} G`, altLeft, cy - 28);

    // 5. Contextual Aircraft Status Pill (lifted above Replay bar, hidden in Cockpit where gauges live)
    const statusY = uiFlags.isReplay ? h - 86 : shortLandscape ? h - 72 : h - (compact ? 268 : 62);
    const parts = [];
    if (state.autopilot) {
      parts.push(`AP · ${Math.round(state.apTargetAlt * M_TO_FT)} FT · ${Math.round(state.apTargetHdg).toString().padStart(3, '0')}°`);
    }
    if (config.retractableGear) {
      parts.push(state.gearDown ? 'GEAR DN' : 'GEAR UP');
    }
    if (state.onRunway) {
      parts.push('ON RWY');
    }
    if (config.hasSpray) {
      const bandOk = state.altitudeAGL >= 3 && state.altitudeAGL <= 42;
      parts.push(`${state.spraying ? 'SPRAY ON' : 'SPRAY OFF'} · ${Math.round(state.hopperPct)}% · ${state.acresSprayed.toFixed(1)} AC${bandOk ? ' · OPTIMAL' : ''}`);
    } else if (config.type === 'multicopter') {
      parts.push(`${state.droneHoverMode ? 'GPS HOVER' : 'FPV ACRO'}`);
    } else if (config.flapSteps?.length && !state.autopilot) {
      parts.push(`FLAPS ${config.flapSteps[state.flapsIndex] || 0}°`);
    }

    let badgeText = parts.join(' · ');
    if (challengeStatus) {
      const timer = challengeStatus.elapsedSec.toFixed(1);
      badgeText = challengeStatus.completed
        ? `RINGS COMPLETE · ${timer}s`
        : `RING ${challengeStatus.current + 1}/${challengeStatus.total} · ${timer}s`;
    }

    if (badgeText && !(uiFlags.isCockpit && config.cockpitStyle !== 'drone')) {
      ctx.font = `600 ${compact ? 10 : 11.5}px "JetBrains Mono", ui-monospace, monospace`;
      const tw = ctx.measureText(badgeText).width + 20;
      ctx.fillStyle = 'rgba(11, 17, 24, 0.72)';
      ctx.fillRect(cx - tw * 0.5, statusY - 12, tw, 24);
      ctx.strokeRect(cx - tw * 0.5, statusY - 12, tw, 24);
      ctx.fillStyle = state.autopilot || (config.hasSpray && state.spraying) ? '#2ee59d' : '#e8f1f5';
      ctx.textAlign = 'center';
      ctx.fillText(badgeText, cx, statusY);
    }

    // 6. High-visibility Stall / GPWS / Gear Warning Banner
    if (state.terrainWarning || state.stalling || state.gearWarning) {
      const msg = state.terrainWarning
        ? 'TERRAIN — PULL UP'
        : state.gearWarning
          ? 'DEPLOY GEAR (G)'
          : 'STALL WARNING';
      const blink = Math.floor(performance.now() / 220) % 2 === 0;
      if (blink) {
        ctx.font = `700 ${compact ? 13 : 16.5}px "JetBrains Mono", ui-monospace, monospace`;
        const mw = ctx.measureText(msg).width + 28;
        ctx.fillStyle = 'rgba(140, 22, 18, 0.85)';
        ctx.fillRect(cx - mw * 0.5, cy - 66, mw, 32);
        ctx.strokeStyle = '#ff7066';
        ctx.strokeRect(cx - mw * 0.5, cy - 66, mw, 32);
        ctx.fillStyle = '#fff1ef';
        ctx.textAlign = 'center';
        ctx.fillText(msg, cx, cy - 50);
      }
    } else if (state.onGround && config.type === 'fixed-wing' && !uiFlags.isReplay) {
      let hint = '';
      if (state.throttle < 0.2 && state.airspeedKts < 12) {
        hint = 'RUNWAY READY · HOLD SHIFT / THROTTLE TO TAKE OFF';
      } else if (state.throttle >= 0.45 && state.airspeedKts >= config.stallKts * 0.80) {
        hint = `ROTATE · ${uiFlags.invertPitch ? 'S / ↓' : 'W / ↑'}`;
      } else if (state.throttle < 0.15 && state.airspeedKts > 18) {
        hint = 'ROLLOUT · HOLD B TO BRAKE';
      }
      if (hint) {
        ctx.font = `600 ${compact ? 10.5 : 12}px "JetBrains Mono", ui-monospace, monospace`;
        const mw = ctx.measureText(hint).width + 26;
        ctx.fillStyle = 'rgba(10, 24, 34, 0.78)';
        ctx.fillRect(cx - mw * 0.5, cy - 66, mw, 26);
        ctx.strokeStyle = '#2ee59d';
        ctx.strokeRect(cx - mw * 0.5, cy - 66, mw, 26);
        ctx.fillStyle = '#e8fff6';
        ctx.textAlign = 'center';
        ctx.fillText(hint, cx, cy - 53);
      }
    }
  }

  _drawReadoutBox(ctx, x, y, w, h, value, unit, align, color) {
    ctx.fillStyle = 'rgba(11, 17, 24, 0.72)';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = color;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = color;
    ctx.font = '700 13.5px "JetBrains Mono", ui-monospace, monospace';
    ctx.textAlign = align === 'right' ? 'right' : 'left';
    ctx.fillText(value, align === 'right' ? x + w - 7 : x + 7, y + h * 0.5);
    ctx.font = '600 9px "JetBrains Mono", ui-monospace, monospace';
    ctx.fillStyle = 'rgba(232, 241, 245, 0.72)';
    ctx.textAlign = align === 'right' ? 'left' : 'right';
    ctx.fillText(unit, align === 'right' ? x + 5 : x + w - 5, y + h * 0.5);
  }

  dispose() {
    window.removeEventListener('resize', this._onResize);
    this.canvas.remove();
  }
}
