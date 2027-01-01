import * as THREE from 'three';

function makeSoftDotTexture(innerRGBA, outerRGBA) {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0, innerRGBA);
  g.addColorStop(0.5, innerRGBA);
  g.addColorStop(1, outerRGBA);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

class ParticlePool {
  constructor(scene, maxCount, size, texture, opacity = 0.6) {
    this.maxCount = maxCount;
    this.cursor = 0;
    this.positions = new Float32Array(maxCount * 3);
    this.velocities = new Float32Array(maxCount * 3);
    this.ages = new Float32Array(maxCount);
    this.lifetimes = new Float32Array(maxCount);
    this.ages.fill(999);
    this.lifetimes.fill(1);
    this.positions.fill(-99999);

    this.geo = new THREE.BufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.positions, 3));

    this.mat = new THREE.PointsMaterial({
      map: texture,
      size,
      transparent: true,
      opacity,
      depthWrite: false,
      sizeAttenuation: true
    });
    this.points = new THREE.Points(this.geo, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = 3;
    scene.add(this.points);
  }

  emit(x, y, z, vx, vy, vz, lifetime = 2.4) {
    const i = this.cursor;
    this.cursor = (this.cursor + 1) % this.maxCount;
    this.positions[i * 3] = x;
    this.positions[i * 3 + 1] = y;
    this.positions[i * 3 + 2] = z;
    this.velocities[i * 3] = vx;
    this.velocities[i * 3 + 1] = vy;
    this.velocities[i * 3 + 2] = vz;
    this.ages[i] = 0;
    this.lifetimes[i] = lifetime;
  }

  shiftOrigin(dx, dz) {
    for (let i = 0; i < this.maxCount; i++) {
      if (this.ages[i] < this.lifetimes[i]) {
        this.positions[i * 3] -= dx;
        this.positions[i * 3 + 2] -= dz;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
  }

  update(dt, gravityY = 0) {
    for (let i = 0; i < this.maxCount; i++) {
      if (this.ages[i] < this.lifetimes[i]) {
        this.ages[i] += dt;
        if (this.ages[i] >= this.lifetimes[i]) {
          this.positions[i * 3 + 1] = -99999;
        } else {
          this.positions[i * 3] += this.velocities[i * 3] * dt;
          this.positions[i * 3 + 1] += this.velocities[i * 3 + 1] * dt;
          this.positions[i * 3 + 2] += this.velocities[i * 3 + 2] * dt;
          this.velocities[i * 3 + 1] += gravityY * dt;
        }
      }
    }
    this.geo.attributes.position.needsUpdate = true;
  }

  clear() {
    this.ages.fill(999);
    this.positions.fill(-99999);
    this.geo.attributes.position.needsUpdate = true;
  }

  dispose() {
    this.points.parent?.remove(this.points);
    this.geo.dispose();
    this.mat.dispose();
  }
}

export class EffectsManager {
  constructor(scene, isMobile = false) {
    this.scene = scene;
    this.sprayTex = makeSoftDotTexture('rgba(202, 255, 232, 0.72)', 'rgba(130, 235, 195, 0)');
    this.vaporTex = makeSoftDotTexture('rgba(248, 252, 255, 0.65)', 'rgba(248, 252, 255, 0)');

    this.sprayPool = new ParticlePool(scene, isMobile ? 220 : 420, 3.8, this.sprayTex, 0.42);
    this.contrailPool = new ParticlePool(scene, isMobile ? 220 : 440, 4.4, this.vaporTex, 0.36);

    // Ground swath coverage markers for crop duster
    this.maxSwaths = isMobile ? 160 : 320;
    this.swathCursor = 0;
    this.swathTimer = 0;
    const swathGeo = new THREE.PlaneGeometry(22, 16);
    swathGeo.rotateX(-Math.PI / 2);
    const swathMat = new THREE.MeshBasicMaterial({
      color: 0x2ee59d,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1
    });
    this.swaths = new THREE.InstancedMesh(swathGeo, swathMat, this.maxSwaths);
    this.swaths.frustumCulled = false;
    this.swathData = [];
    this._dummy = new THREE.Object3D();
    for (let i = 0; i < this.maxSwaths; i++) {
      this._dummy.position.set(0, -99999, 0);
      this._dummy.scale.set(0, 0, 0);
      this._dummy.updateMatrix();
      this.swaths.setMatrixAt(i, this._dummy.matrix);
    }
    this.swaths.instanceMatrix.needsUpdate = true;
    scene.add(this.swaths);

    // Mach vapor shockwave ring
    const coneGeo = new THREE.ConeGeometry(8.5, 16, 24, 1, true);
    coneGeo.rotateX(Math.PI / 2);
    this.machCone = new THREE.Mesh(
      coneGeo,
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    this.machCone.visible = false;
    scene.add(this.machCone);
    this.machFlash = 0;
    this.wasSupersonic = false;

    this._tmpVec = new THREE.Vector3();
    this._tmpQuat = new THREE.Quaternion();
  }

  shiftOrigin(dx, dz) {
    this.sprayPool.shiftOrigin(dx, dz);
    this.contrailPool.shiftOrigin(dx, dz);
    let dirty = false;
    for (let i = 0; i < this.swathData.length; i++) {
      const s = this.swathData[i];
      if (!s) continue;
      s.x -= dx;
      s.z -= dz;
      this._dummy.position.set(s.x, s.y, s.z);
      this._dummy.rotation.set(0, s.rotY, 0);
      this._dummy.scale.set(1, 1, 1);
      this._dummy.updateMatrix();
      this.swaths.setMatrixAt(i, this._dummy.matrix);
      dirty = true;
    }
    if (dirty) this.swaths.instanceMatrix.needsUpdate = true;
  }

  clear() {
    this.sprayPool.clear();
    this.contrailPool.clear();
    this.swathData = [];
    this.swathCursor = 0;
    for (let i = 0; i < this.maxSwaths; i++) {
      this._dummy.position.set(0, -99999, 0);
      this._dummy.scale.set(0, 0, 0);
      this._dummy.updateMatrix();
      this.swaths.setMatrixAt(i, this._dummy.matrix);
    }
    this.swaths.instanceMatrix.needsUpdate = true;
    this.wasSupersonic = false;
    this.machFlash = 0;
    this.machCone.visible = false;
  }

  update(dt, state, config, model, windVec, groundElev, onSonicBoom) {
    const q = this._tmpQuat.set(
      state.quaternion.x,
      state.quaternion.y,
      state.quaternion.z,
      state.quaternion.w
    );

    // Crop duster boom spray mist + ground swath painting
    if (config.hasSpray && state.spraying && state.hopperPct > 0 && model?.userData?.sprayNozzles) {
      const nozzles = model.userData.sprayNozzles;
      for (const localNozzle of nozzles) {
        this._tmpVec.copy(localNozzle).applyQuaternion(q);
        this.sprayPool.emit(
          state.position.x + this._tmpVec.x,
          state.position.y + this._tmpVec.y,
          state.position.z + this._tmpVec.z,
          windVec.x + (Math.random() - 0.5) * 4,
          -2.4 - Math.random() * 1.6,
          windVec.z + (Math.random() - 0.5) * 4,
          2.2 + Math.random() * 1.2
        );
      }

      if (state.altitudeAGL >= 2.5 && state.altitudeAGL <= 42 && state.airspeedKts >= 42) {
        this.swathTimer += dt;
        if (this.swathTimer >= 0.14) {
          this.swathTimer = 0;
          const idx = this.swathCursor;
          this.swathCursor = (this.swathCursor + 1) % this.maxSwaths;
          const rotY = (-state.headingDeg * Math.PI) / 180;
          const sy = groundElev + 1.1;
          this.swathData[idx] = { x: state.position.x, y: sy, z: state.position.z, rotY };
          this._dummy.position.set(state.position.x, sy, state.position.z);
          this._dummy.rotation.set(0, rotY, 0);
          this._dummy.scale.set(1, 1, 1);
          this._dummy.updateMatrix();
          this.swaths.setMatrixAt(idx, this._dummy.matrix);
          this.swaths.instanceMatrix.needsUpdate = true;
        }
      }
    }

    // Fighter & Airliner wingtip contrails / high-G vapor
    const showContrail =
      (config.id === 'fighter' && (Math.abs(state.gLoad) > 3.2 || state.altitudeMSL > 6500 || state.afterburnerActive)) ||
      (config.id === 'airliner' && state.altitudeMSL > 5200);

    if (showContrail && model?.userData?.wingTips) {
      for (const tip of model.userData.wingTips) {
        this._tmpVec.copy(tip).applyQuaternion(q);
        this.contrailPool.emit(
          state.position.x + this._tmpVec.x,
          state.position.y + this._tmpVec.y,
          state.position.z + this._tmpVec.z,
          (Math.random() - 0.5) * 1.4,
          (Math.random() - 0.5) * 0.8,
          (Math.random() - 0.5) * 1.4,
          2.6
        );
      }
    }

    // Transonic Mach 1.0 vapor cone burst
    const supersonic = config.hasAfterburner && state.mach >= 1.0;
    if (supersonic && !this.wasSupersonic) {
      this.machFlash = 1.0;
      if (onSonicBoom) onSonicBoom();
    }
    this.wasSupersonic = supersonic;

    if (this.machFlash > 0.01) {
      this.machFlash = Math.max(0, this.machFlash - dt * 1.4);
      this.machCone.visible = true;
      this.machCone.position.set(state.position.x, state.position.y, state.position.z);
      this.machCone.quaternion.copy(q);
      const s = 1.0 + (1.0 - this.machFlash) * 1.4;
      this.machCone.scale.set(s, s, 1);
      this.machCone.material.opacity = this.machFlash * 0.58;
    } else {
      this.machCone.visible = false;
    }

    this.sprayPool.update(dt, -1.2);
    this.contrailPool.update(dt, 0.1);
  }

  emitTouchdownSmoke(pos, windVec = { x: 0, z: 0 }) {
    if (!pos) return;
    const y = pos.y - 1.2;
    for (let i = 0; i < 14; i++) {
      const side = i % 2 === 0 ? -2.2 : 2.2;
      const spreadX = side + (Math.random() - 0.5) * 3.4;
      const spreadZ = (Math.random() - 0.5) * 4.5;
      this.contrailPool.emit(
        pos.x + spreadX,
        y + Math.random() * 0.5,
        pos.z + spreadZ,
        (windVec.x || 0) * 0.4 + (Math.random() - 0.5) * 4.2,
        1.1 + Math.random() * 1.4,
        (windVec.z || 0) * 0.4 + (Math.random() - 0.5) * 4.2,
        1.6 + Math.random() * 0.9
      );
    }
  }

  dispose() {
    this.sprayPool.dispose();
    this.contrailPool.dispose();
    this.sprayTex.dispose();
    this.vaporTex.dispose();
    this.scene.remove(this.swaths);
    this.swaths.geometry.dispose();
    this.swaths.material.dispose();
    this.scene.remove(this.machCone);
    this.machCone.geometry.dispose();
    this.machCone.material.dispose();
  }
}
