import * as THREE from 'three';

function createSnowflakeTexture() {
  const size = 32;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 1, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,0.95)');
  g.addColorStop(0.55, 'rgba(235,244,255,0.65)');
  g.addColorStop(1, 'rgba(235,244,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export class WeatherManager {
  constructor(scene, isMobile = false) {
    this.scene = scene;
    this.isMobile = isMobile;
    this.mode = 'clear';
    this.boxSize = 95;
    this.flashIntensity = 0;
    this.nextLightningSec = 5.5;
    this.boltTimer = 0;

    // Rain streaks (LineSegments)
    this.rainCount = isMobile ? 420 : 900;
    this.rainCoords = new Float32Array(this.rainCount * 3);
    this.rainPositions = new Float32Array(this.rainCount * 6);
    for (let i = 0; i < this.rainCount; i++) {
      this.rainCoords[i * 3] = (Math.random() - 0.5) * this.boxSize;
      this.rainCoords[i * 3 + 1] = (Math.random() - 0.5) * this.boxSize;
      this.rainCoords[i * 3 + 2] = (Math.random() - 0.5) * this.boxSize;
    }
    const rainGeo = new THREE.BufferGeometry();
    rainGeo.setAttribute('position', new THREE.BufferAttribute(this.rainPositions, 3));
    const rainMat = new THREE.LineBasicMaterial({
      color: 0xc2d8f0,
      transparent: true,
      opacity: 0.42,
      depthWrite: false
    });
    this.rainLines = new THREE.LineSegments(rainGeo, rainMat);
    this.rainLines.frustumCulled = false;
    this.rainLines.visible = false;
    this.rainLines.renderOrder = 6;
    this.scene.add(this.rainLines);

    // Snowflakes (Points)
    this.snowCount = isMobile ? 420 : 880;
    this.snowPositions = new Float32Array(this.snowCount * 3);
    this.snowDrift = new Float32Array(this.snowCount);
    for (let i = 0; i < this.snowCount; i++) {
      this.snowPositions[i * 3] = (Math.random() - 0.5) * this.boxSize;
      this.snowPositions[i * 3 + 1] = (Math.random() - 0.5) * this.boxSize;
      this.snowPositions[i * 3 + 2] = (Math.random() - 0.5) * this.boxSize;
      this.snowDrift[i] = Math.random() * Math.PI * 2;
    }
    this.snowTex = createSnowflakeTexture();
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(this.snowPositions, 3));
    const snowMat = new THREE.PointsMaterial({
      map: this.snowTex,
      size: 0.65,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    this.snowPoints = new THREE.Points(snowGeo, snowMat);
    this.snowPoints.frustumCulled = false;
    this.snowPoints.visible = false;
    this.snowPoints.renderOrder = 6;
    this.scene.add(this.snowPoints);

    // Procedural 3D Lightning Bolt
    this.boltPositions = new Float32Array(14 * 3);
    const boltGeo = new THREE.BufferGeometry();
    boltGeo.setAttribute('position', new THREE.BufferAttribute(this.boltPositions, 3));
    const boltMat = new THREE.LineBasicMaterial({
      color: 0xe6f3ff,
      transparent: true,
      opacity: 0.95
    });
    this.boltLine = new THREE.Line(boltGeo, boltMat);
    this.boltLine.visible = false;
    this.boltLine.frustumCulled = false;
    this.scene.add(this.boltLine);

    // Directional flash light boost during storm lightning
    this.flashLight = new THREE.DirectionalLight(0xd9ebff, 0);
    this.scene.add(this.flashLight);
  }

  setMode(mode) {
    this.mode = ['clear', 'rain', 'snow', 'storm'].includes(mode) ? mode : 'clear';
    this.rainLines.visible = this.mode === 'rain' || this.mode === 'storm';
    this.snowPoints.visible = this.mode === 'snow';
    this.rainLines.material.opacity = this.mode === 'storm' ? 0.56 : 0.36;
    if (this.mode !== 'storm') {
      this.boltLine.visible = false;
      this.flashIntensity = 0;
      this.flashLight.intensity = 0;
    }
  }

  _spawnLightning(aircraftPos) {
    const angle = Math.random() * Math.PI * 2;
    const dist = 550 + Math.random() * 1400;
    const bx = aircraftPos.x + Math.cos(angle) * dist;
    const bz = aircraftPos.z + Math.sin(angle) * dist;
    const topY = aircraftPos.y + 1650;
    const botY = Math.max(0, aircraftPos.y - 800);

    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      const jitter = i === 0 || i === 13 ? 0 : (Math.random() - 0.5) * 140;
      this.boltPositions[i * 3] = bx + jitter;
      this.boltPositions[i * 3 + 1] = topY + (botY - topY) * t;
      this.boltPositions[i * 3 + 2] = bz + (i === 0 || i === 13 ? 0 : (Math.random() - 0.5) * 140);
    }
    this.boltLine.geometry.attributes.position.needsUpdate = true;
    this.boltLine.visible = true;
    this.boltTimer = 0.24;
    this.flashIntensity = 2.8;
    this.flashLight.position.set(bx, topY, bz);
  }

  update(dt, elapsedSec, cameraPos, aircraftPos, aircraftVel, windVec, onThunder) {
    const half = this.boxSize * 0.5;
    const wrap = (v, center) => {
      let d = v - center;
      if (d > half) d -= this.boxSize;
      else if (d < -half) d += this.boxSize;
      return center + d;
    };

    if (this.rainLines.visible) {
      const fallVy = this.mode === 'storm' ? -42 : -30;
      const rvx = (windVec.x - (aircraftVel.x || 0) * 0.16);
      const rvy = fallVy - (aircraftVel.y || 0) * 0.16;
      const rvz = (windVec.z - (aircraftVel.z || 0) * 0.16);
      const lenScale = 0.055;

      for (let i = 0; i < this.rainCount; i++) {
        let rx = this.rainCoords[i * 3] + rvx * dt;
        let ry = this.rainCoords[i * 3 + 1] + rvy * dt;
        let rz = this.rainCoords[i * 3 + 2] + rvz * dt;
        rx = wrap(rx, cameraPos.x);
        ry = wrap(ry, cameraPos.y);
        rz = wrap(rz, cameraPos.z);
        this.rainCoords[i * 3] = rx;
        this.rainCoords[i * 3 + 1] = ry;
        this.rainCoords[i * 3 + 2] = rz;

        const p = i * 6;
        this.rainPositions[p] = rx;
        this.rainPositions[p + 1] = ry;
        this.rainPositions[p + 2] = rz;
        this.rainPositions[p + 3] = rx - rvx * lenScale;
        this.rainPositions[p + 4] = ry - rvy * lenScale;
        this.rainPositions[p + 5] = rz - rvz * lenScale;
      }
      this.rainLines.geometry.attributes.position.needsUpdate = true;
    }

    if (this.snowPoints.visible) {
      for (let i = 0; i < this.snowCount; i++) {
        const phase = this.snowDrift[i] + elapsedSec * 1.4;
        let sx = this.snowPositions[i * 3] + (windVec.x * 0.35 + Math.sin(phase) * 2.2) * dt;
        let sy = this.snowPositions[i * 3 + 1] - 4.2 * dt;
        let sz = this.snowPositions[i * 3 + 2] + (windVec.z * 0.35 + Math.cos(phase * 0.8) * 2.2) * dt;
        this.snowPositions[i * 3] = wrap(sx, cameraPos.x);
        this.snowPositions[i * 3 + 1] = wrap(sy, cameraPos.y);
        this.snowPositions[i * 3 + 2] = wrap(sz, cameraPos.z);
      }
      this.snowPoints.geometry.attributes.position.needsUpdate = true;
    }

    if (this.mode === 'storm') {
      this.nextLightningSec -= dt;
      if (this.nextLightningSec <= 0) {
        this._spawnLightning(aircraftPos);
        this.nextLightningSec = 4.2 + Math.random() * 6.5;
        if (onThunder) onThunder();
      }
      if (this.boltTimer > 0) {
        this.boltTimer -= dt;
        if (this.boltTimer <= 0) this.boltLine.visible = false;
      }
      if (this.flashIntensity > 0.01) {
        this.flashIntensity = Math.max(0, this.flashIntensity - dt * 8.5);
        this.flashLight.intensity = this.flashIntensity;
      }
    }
  }

  getWeatherTurbulence(elapsedSec) {
    if (this.mode === 'storm') {
      return {
        x: Math.sin(elapsedSec * 1.7) * 5.2,
        y: Math.cos(elapsedSec * 2.3) * 1.8,
        z: Math.cos(elapsedSec * 1.3) * 4.5
      };
    }
    if (this.mode === 'rain') {
      return { x: Math.sin(elapsedSec * 0.9) * 2.2, y: 0, z: Math.cos(elapsedSec * 0.7) * 1.8 };
    }
    return { x: 0, y: 0, z: 0 };
  }

  dispose() {
    this.rainLines.geometry.dispose();
    this.rainLines.material.dispose();
    this.snowPoints.geometry.dispose();
    this.snowPoints.material.dispose();
    this.snowTex.dispose();
    this.boltLine.geometry.dispose();
    this.boltLine.material.dispose();
    this.scene.remove(this.rainLines, this.snowPoints, this.boltLine, this.flashLight);
  }
}
