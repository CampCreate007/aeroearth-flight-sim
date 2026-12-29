import * as THREE from 'three';

export class ChallengeManager {
  constructor(scene) {
    this.scene = scene;
    this.group = new THREE.Group();
    this.group.name = 'SkyRingsCourse';
    this.scene.add(this.group);

    this.active = false;
    this.rings = [];
    this.currentIndex = 0;
    this.elapsedSec = 0;
    this.completed = false;

    this.ringGeo = new THREE.TorusGeometry(48, 3.2, 12, 36);
    this.activeMat = new THREE.MeshStandardMaterial({
      color: 0x2ee59d,
      emissive: 0x19b879,
      emissiveIntensity: 0.75,
      roughness: 0.3,
      metalness: 0.2
    });
    this.pendingMat = new THREE.MeshStandardMaterial({
      color: 0xf4c430,
      emissive: 0xaa7e08,
      emissiveIntensity: 0.38,
      roughness: 0.4,
      metalness: 0.3,
      transparent: true,
      opacity: 0.72
    });
    this.doneMat = new THREE.MeshStandardMaterial({
      color: 0x5c7585,
      transparent: true,
      opacity: 0.2,
      roughness: 0.6
    });
  }

  startCourse(origin, aircraftPos, headingDeg, terrainManager, aircraftType = 'fixed-wing') {
    this.clear();
    this.active = true;
    this.currentIndex = 0;
    this.elapsedSec = 0;
    this.completed = false;

    const ringCount = 10;
    const isDrone = aircraftType === 'multicopter';
    const isSlow = aircraftType === 'cropduster' || aircraftType === 'bushplane';
    const spacing = isDrone ? 190 : isSlow ? 520 : 1200;
    const scale = isDrone ? 0.42 : isSlow ? 0.85 : 1.35;
    const radius = 48 * scale;

    const headingRad = (headingDeg * Math.PI) / 180;
    let cx = aircraftPos.x;
    let cz = aircraftPos.z;
    let dir = headingRad;

    for (let i = 0; i < ringCount; i++) {
      // Gentle slalom curve along the route ahead
      dir += Math.sin(i * 0.85) * 0.16;
      cx += Math.sin(dir) * spacing;
      cz -= Math.cos(dir) * spacing;

      const ll = origin.localToLatLon(cx, cz);
      const ground = terrainManager.getElevationAt(ll.lat, ll.lon);
      const baseAlt = ground.loaded ? ground.elevation : aircraftPos.y - 120;
      const targetAGL = isDrone
        ? 60 + Math.sin(i * 1.1) * 28
        : isSlow
          ? 110 + Math.cos(i * 0.9) * 45
          : 260 + Math.sin(i * 0.7) * 140;
      const cy = Math.max(aircraftPos.y - 120, baseAlt + targetAGL);

      const mesh = new THREE.Mesh(this.ringGeo, i === 0 ? this.activeMat : this.pendingMat);
      mesh.position.set(cx, cy, cz);
      mesh.rotation.y = -dir;
      mesh.scale.setScalar(scale);
      this.group.add(mesh);

      this.rings.push({
        mesh,
        lat: ll.lat,
        lon: ll.lon,
        alt: cy,
        radius: radius * 1.35,
        passed: false
      });
    }
  }

  reposition(origin) {
    for (const r of this.rings) {
      const p = origin.latLonToLocal(r.lat, r.lon, r.alt);
      r.mesh.position.set(p.x, p.y, p.z);
    }
  }

  clear() {
    for (const r of this.rings) {
      this.group.remove(r.mesh);
    }
    this.rings = [];
    this.active = false;
    this.currentIndex = 0;
    this.completed = false;
  }

  update(dt, aircraftPos, onRingPass) {
    if (!this.active || this.completed) return;
    this.elapsedSec += dt;

    const target = this.rings[this.currentIndex];
    if (!target) return;

    // Gentle rotation animation for active beacon ring
    target.mesh.rotation.z += dt * 0.7;

    const dist = aircraftPos.distanceTo(target.mesh.position);
    if (dist <= target.radius) {
      target.passed = true;
      target.mesh.material = this.doneMat;
      this.currentIndex += 1;

      if (this.currentIndex >= this.rings.length) {
        this.completed = true;
      } else {
        this.rings[this.currentIndex].mesh.material = this.activeMat;
      }
      if (onRingPass) {
        onRingPass(this.currentIndex, this.rings.length, this.completed, this.elapsedSec);
      }
    }
  }

  getStatus() {
    if (!this.active) return null;
    return {
      current: this.currentIndex,
      total: this.rings.length,
      elapsedSec: this.elapsedSec,
      completed: this.completed
    };
  }

  dispose() {
    this.clear();
    this.ringGeo.dispose();
    this.activeMat.dispose();
    this.pendingMat.dispose();
    this.doneMat.dispose();
    this.scene.remove(this.group);
  }
}
