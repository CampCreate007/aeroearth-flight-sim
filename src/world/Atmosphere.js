import * as THREE from 'three';

export const TIME_PRESETS = {
  golden: {
    label: 'Golden',
    zenith: 0x265996,
    horizon: 0xf4c295,
    groundTint: 0x4b3e38,
    sunColor: 0xffe0b2,
    sunDir: new THREE.Vector3(-0.78, 0.28, -0.56).normalize(),
    sunIntensity: 2.45,
    hemiSky: 0xfff0d9,
    hemiGround: 0x5c5347,
    hemiIntensity: 1.25,
    fogColor: 0xdcc0a8,
    fogDensity: 0.000013,
    stars: 0.0,
    oceanDeep: 0x0b2a44,
    oceanShallow: 0x1a5674
  },
  noon: {
    label: 'Noon',
    zenith: 0x2060a8,
    horizon: 0xb8d7ef,
    groundTint: 0x566c7d,
    sunColor: 0xffffff,
    sunDir: new THREE.Vector3(0.32, 0.88, -0.35).normalize(),
    sunIntensity: 2.55,
    hemiSky: 0xd9ecff,
    hemiGround: 0x59624f,
    hemiIntensity: 1.15,
    fogColor: 0xbcd6eb,
    fogDensity: 0.000014,
    stars: 0.0,
    oceanDeep: 0x08345d,
    oceanShallow: 0x1b6d94
  },
  dawn: {
    label: 'Dawn',
    zenith: 0x1f2b59,
    horizon: 0xf2a799,
    groundTint: 0x332b38,
    sunColor: 0xffbfa3,
    sunDir: new THREE.Vector3(0.85, 0.16, -0.5).normalize(),
    sunIntensity: 1.9,
    hemiSky: 0xf7cbbd,
    hemiGround: 0x3a3240,
    hemiIntensity: 0.88,
    fogColor: 0xb78b90,
    fogDensity: 0.000022,
    stars: 0.12,
    oceanDeep: 0x0c213b,
    oceanShallow: 0x244c6b
  },
  dusk: {
    label: 'Dusk',
    zenith: 0x131d3d,
    horizon: 0xd46b57,
    groundTint: 0x221a28,
    sunColor: 0xff8b5c,
    sunDir: new THREE.Vector3(-0.88, 0.09, 0.45).normalize(),
    sunIntensity: 1.5,
    hemiSky: 0xd88875,
    hemiGround: 0x23202a,
    hemiIntensity: 0.65,
    fogColor: 0x705060,
    fogDensity: 0.000024,
    stars: 0.45,
    oceanDeep: 0x08172b,
    oceanShallow: 0x193854
  },
  night: {
    label: 'Night',
    zenith: 0x050914,
    horizon: 0x122238,
    groundTint: 0x06090e,
    sunColor: 0x99b8e6,
    sunDir: new THREE.Vector3(0.35, 0.65, 0.65).normalize(),
    sunIntensity: 0.62,
    hemiSky: 0x2b4162,
    hemiGround: 0x11151d,
    hemiIntensity: 0.45,
    fogColor: 0x0d1726,
    fogDensity: 0.00002,
    stars: 1.0,
    oceanDeep: 0x020812,
    oceanShallow: 0x081d33
  }
};

function createCloudTexture() {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  const puffs = [
    [64, 64, 42, 0.58],
    [40, 68, 30, 0.44],
    [88, 70, 32, 0.46],
    [55, 48, 28, 0.42],
    [76, 52, 26, 0.4]
  ];
  for (const [x, y, r, a] of puffs) {
    const grad = ctx.createRadialGradient(x, y, 2, x, y, r);
    grad.addColorStop(0, `rgba(255, 255, 255, ${a})`);
    grad.addColorStop(0.55, `rgba(242, 246, 252, ${a * 0.55})`);
    grad.addColorStop(1, 'rgba(240, 244, 250, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export class Atmosphere {
  constructor(scene, isMobile = false) {
    this.scene = scene;
    this.isMobile = isMobile;
    this.presetKey = 'golden';
    this.cloudDensity = 'scattered';
    this.cloudWrapRadius = 32000;
    this.pmremGenerator = null;
    this.envRenderTarget = null;

    this.scene.fog = new THREE.FogExp2(0xcda48d, 0.000018);

    // Directional Sunlight & Hemisphere Fill
    this.sunLight = new THREE.DirectionalLight(0xffd29d, 2.35);
    this.sunLight.castShadow = false;
    this.scene.add(this.sunLight);
    this.scene.add(this.sunLight.target);

    this.hemiLight = new THREE.HemisphereLight(0xffe4c4, 0x4b4238, 1.05);
    this.scene.add(this.hemiLight);

    // Custom GLSL Sky Dome
    this.skyUniforms = {
      uZenith: { value: new THREE.Color(0x1b3c6e) },
      uHorizon: { value: new THREE.Color(0xe8a87c) },
      uGround: { value: new THREE.Color(0x3b2f2f) },
      uSunColor: { value: new THREE.Color(0xffd29d) },
      uSunDir: { value: new THREE.Vector3(-0.78, 0.24, -0.58).normalize() },
      uStars: { value: 0.0 },
      uTime: { value: 0.0 }
    };

    const skyGeo = new THREE.SphereGeometry(140000, 32, 20);
    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: /* glsl */ `
        varying vec3 vWorldDir;
        void main() {
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec3 uZenith;
        uniform vec3 uHorizon;
        uniform vec3 uGround;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uStars;
        uniform float uTime;
        varying vec3 vWorldDir;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
        }

        void main() {
          vec3 dir = normalize(vWorldDir);
          float h = dir.y;
          vec3 col;
          if (h >= 0.0) {
            float t = pow(clamp(h, 0.0, 1.0), 0.48);
            col = mix(uHorizon, uZenith, t);
            // Soft Rayleigh horizon veil & natural Mie solar corona
            float horizonBand = exp(-h * 7.5);
            col = mix(col, uHorizon * 1.06, horizonBand * 0.32);
            float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
            col += uSunColor * pow(sunAmt, 6.0) * 0.22;
            col += uSunColor * pow(sunAmt, 42.0) * 0.55;
            col += mix(uSunColor, vec3(1.0), 0.65) * smoothstep(0.9986, 0.99975, sunAmt) * 2.1;
          } else {
            float t = clamp(-h * 4.5, 0.0, 1.0);
            col = mix(uHorizon, uGround, t);
          }

          if (uStars > 0.01 && h > 0.03) {
            vec2 starUv = floor(dir.xz / (h + 0.12) * 180.0);
            float n = hash(starUv);
            if (n > 0.9965) {
              float twinkle = 0.65 + 0.35 * sin(uTime * 1.8 + n * 420.0);
              col += vec3(0.88, 0.92, 1.0) * uStars * twinkle * smoothstep(0.03, 0.28, h);
            }
          }

          gl_FragColor = vec4(col, 1.0);
        }
      `
    });
    this.skyDome = new THREE.Mesh(skyGeo, skyMat);
    this.skyDome.frustumCulled = false;
    this.skyDome.renderOrder = -10;
    this.scene.add(this.skyDome);

    // Animated Sea-Level Ocean Plane (y = 0) with dual-octave scrolling wave normal map
    const flatNormalPx = new Uint8Array([128, 128, 255, 255]);
    this.waterFallbackTex = new THREE.DataTexture(flatNormalPx, 1, 1);
    this.waterFallbackTex.needsUpdate = true;
    this.oceanUniforms = {
      uTime: { value: 0.0 },
      uSunDir: { value: new THREE.Vector3(-0.78, 0.24, -0.58).normalize() },
      uSunColor: { value: new THREE.Color(0xffd29d) },
      uDeep: { value: new THREE.Color(0x0b2a44) },
      uShallow: { value: new THREE.Color(0x1a5674) },
      uHorizon: { value: new THREE.Color(0xe8a87c) },
      uCamPos: { value: new THREE.Vector3() },
      uWaterNormal: { value: this.waterFallbackTex },
      uWaterNormalReady: { value: 0.0 }
    };
    const oceanGeo = new THREE.PlaneGeometry(180000, 180000, 1, 1);
    oceanGeo.rotateX(-Math.PI / 2);
    const oceanMat = new THREE.ShaderMaterial({
      uniforms: this.oceanUniforms,
      transparent: true,
      depthWrite: true,
      polygonOffset: true,
      polygonOffsetFactor: 1,
      polygonOffsetUnits: 1,
      vertexShader: /* glsl */ `
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        uniform vec3 uDeep;
        uniform vec3 uShallow;
        uniform vec3 uHorizon;
        uniform vec3 uCamPos;
        uniform sampler2D uWaterNormal;
        uniform float uWaterNormalReady;
        varying vec3 vWorldPos;

        void main() {
          vec3 V = normalize(uCamPos - vWorldPos);
          float dist = length(uCamPos - vWorldPos);
          float w1 = sin(vWorldPos.x * 0.018 + uTime * 1.1) * cos(vWorldPos.z * 0.015 - uTime * 0.8);
          vec3 N;
          if (uWaterNormalReady > 0.5) {
            vec2 uv1 = vWorldPos.xz * 0.0055 + vec2(uTime * 0.018, -uTime * 0.012);
            vec2 uv2 = vWorldPos.xz * 0.017 + vec2(-uTime * 0.026, uTime * 0.021);
            vec3 n1 = texture2D(uWaterNormal, uv1).rgb * 2.0 - 1.0;
            vec3 n2 = texture2D(uWaterNormal, uv2).rgb * 2.0 - 1.0;
            float nearFade = 1.0 - smoothstep(4000.0, 32000.0, dist);
            vec2 chop = (n1.xy * 0.6 + n2.xy * 0.4) * (0.28 + 0.36 * nearFade);
            N = normalize(vec3(chop.x, 1.0, chop.y));
          } else {
            float w2 = sin(vWorldPos.x * 0.043 - vWorldPos.z * 0.031 + uTime * 1.7);
            N = normalize(vec3((w1 + w2 * 0.5) * 0.016, 1.0, (w1 - w2 * 0.5) * 0.016));
          }

          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 4.0);
          float waveCrest = clamp(0.25 + 0.15 * w1 + length(N.xz) * 0.65, 0.0, 1.0);
          vec3 base = mix(uDeep, uShallow, waveCrest);
          vec3 col = mix(base, uHorizon, fresnel * 0.68);

          vec3 H = normalize(normalize(uSunDir) + V);
          float spec = pow(max(dot(N, H), 0.0), 140.0);
          float broadSpec = pow(max(dot(N, H), 0.0), 28.0);
          col += uSunColor * (spec * 1.45 + broadSpec * 0.16);

          float fogFactor = 1.0 - exp(-pow(dist * 0.000018, 2.0));
          col = mix(col, uHorizon, clamp(fogFactor, 0.0, 0.92));

          gl_FragColor = vec4(col, 0.92);
        }
      `
    });
    this.ocean = new THREE.Mesh(oceanGeo, oceanMat);
    this.ocean.position.y = 0;
    this.ocean.renderOrder = 1;
    this.scene.add(this.ocean);

    // Instanced 3D Layered Volumetric Cumulus Cloud Deck (dual offset horizontal puffs in 1 draw call)
    this.cloudCount = isMobile ? 65 : 115;
    this.cloudData = [];
    this.cloudTex = createCloudTexture();
    const buildCloudGeo = () => {
      const p1 = new THREE.PlaneGeometry(1, 1);
      p1.rotateX(-Math.PI / 2);
      const p2 = new THREE.PlaneGeometry(0.76, 0.72);
      p2.rotateX(-Math.PI / 2);
      p2.rotateY(Math.PI * 0.42);
      p2.translate(0.06, 110, -0.04);
      const p1n = p1.toNonIndexed();
      const p2n = p2.toNonIndexed();
      const pos1 = p1n.attributes.position.array;
      const pos2 = p2n.attributes.position.array;
      const uv1 = p1n.attributes.uv.array;
      const uv2 = p2n.attributes.uv.array;
      const pos = new Float32Array(pos1.length + pos2.length);
      pos.set(pos1, 0);
      pos.set(pos2, pos1.length);
      const uv = new Float32Array(uv1.length + uv2.length);
      uv.set(uv1, 0);
      uv.set(uv2, uv1.length);
      p1.dispose(); p2.dispose(); p1n.dispose(); p2n.dispose();
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      return g;
    };
    const cloudGeo = buildCloudGeo();
    const cloudMat = new THREE.MeshBasicMaterial({
      map: this.cloudTex,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    this.clouds = new THREE.InstancedMesh(cloudGeo, cloudMat, this.cloudCount);
    this.clouds.frustumCulled = false;
    this.clouds.renderOrder = 2;
    this._dummy = new THREE.Object3D();

    for (let i = 0; i < this.cloudCount; i++) {
      this.cloudData.push({
        x: (Math.random() - 0.5) * this.cloudWrapRadius * 2,
        y: 1900 + Math.random() * 2400,
        z: (Math.random() - 0.5) * this.cloudWrapRadius * 2,
        sx: 1200 + Math.random() * 3200,
        sz: 900 + Math.random() * 2600,
        rot: Math.random() * Math.PI * 2,
        drift: 8 + Math.random() * 14
      });
    }
    this.scene.add(this.clouds);
    this._updateCloudMatrices();

    this.setTimePreset('golden');
    this.setCloudDensity('scattered');
    this._loadAiCloudTexture();
    this._loadAiOceanTexture();
  }

  _loadAiOceanTexture() {
    if (typeof window === 'undefined' || typeof Image === 'undefined') return;
    const loader = new THREE.TextureLoader();
    loader.load(
      './ai-assets/tex/water-normal.webp',
      (tex) => {
        tex.colorSpace = THREE.NoColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.anisotropy = 4;
        this.waterNormalTex = tex;
        this.oceanUniforms.uWaterNormal.value = tex;
        this.oceanUniforms.uWaterNormalReady.value = 1.0;
      },
      undefined,
      () => {}
    );
  }

  _loadAiCloudTexture() {
    if (typeof window === 'undefined' || typeof Image === 'undefined') return;
    const loader = new THREE.TextureLoader();
    loader.load(
      './ai-assets/tex/cloud-puff.webp',
      (tex) => {
        tex.colorSpace = THREE.SRGBColorSpace;
        const old = this.cloudTex;
        this.cloudTex = tex;
        this.clouds.material.map = tex;
        this.clouds.material.opacity = 0.68;
        this.clouds.material.alphaTest = 0.01;
        this.clouds.material.needsUpdate = true;
        old?.dispose();
      },
      undefined,
      () => {}
    );
  }

  setTimePreset(key) {
    const preset = TIME_PRESETS[key] || TIME_PRESETS.golden;
    this.presetKey = key in TIME_PRESETS ? key : 'golden';

    this.skyUniforms.uZenith.value.setHex(preset.zenith);
    this.skyUniforms.uHorizon.value.setHex(preset.horizon);
    this.skyUniforms.uGround.value.setHex(preset.groundTint);
    this.skyUniforms.uSunColor.value.setHex(preset.sunColor);
    this.skyUniforms.uSunDir.value.copy(preset.sunDir);
    this.skyUniforms.uStars.value = preset.stars;

    this.oceanUniforms.uSunDir.value.copy(preset.sunDir);
    this.oceanUniforms.uSunColor.value.setHex(preset.sunColor);
    this.oceanUniforms.uDeep.value.setHex(preset.oceanDeep);
    this.oceanUniforms.uShallow.value.setHex(preset.oceanShallow);
    this.oceanUniforms.uHorizon.value.setHex(preset.horizon);

    this.sunLight.color.setHex(preset.sunColor);
    this.sunLight.intensity = preset.sunIntensity;
    this.hemiLight.color.setHex(preset.hemiSky);
    this.hemiLight.groundColor.setHex(preset.hemiGround);
    this.hemiLight.intensity = preset.hemiIntensity;

    this.scene.fog.color.setHex(preset.fogColor);
    this.scene.fog.density = preset.fogDensity;

    const cloudTint = new THREE.Color(preset.horizon).lerp(new THREE.Color(0xffffff), 0.58);
    if (this.presetKey === 'night') cloudTint.setHex(0x283548);
    this.clouds.material.color.copy(cloudTint);

    if (this.pmremGenerator) {
      this._updateEnvironment(preset);
    }
  }

  initEnvironment(renderer) {
    if (!renderer || typeof document === 'undefined') return;
    if (this.pmremGenerator) return;
    this.pmremGenerator = new THREE.PMREMGenerator(renderer);
    this.pmremGenerator.compileEquirectangularShader?.();
    this._updateEnvironment(TIME_PRESETS[this.presetKey] || TIME_PRESETS.golden);
  }

  _updateEnvironment(preset) {
    if (!this.pmremGenerator || typeof document === 'undefined') return;
    const w = 256;
    const h = 128;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');

    const zenith = new THREE.Color(preset.zenith);
    const horizon = new THREE.Color(preset.horizon);
    const ground = new THREE.Color(preset.groundTint).lerp(new THREE.Color(preset.hemiGround), 0.45);
    const sunCol = new THREE.Color(preset.sunColor);

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0.0, `#${zenith.getHexString()}`);
    grad.addColorStop(0.46, `#${horizon.getHexString()}`);
    grad.addColorStop(0.54, `#${horizon.clone().lerp(ground, 0.55).getHexString()}`);
    grad.addColorStop(1.0, `#${ground.getHexString()}`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Add soft bright sun lobe along preset sunDir for realistic specular metallic sheen
    const dir = preset.sunDir.clone().normalize();
    const u = 0.5 + Math.atan2(dir.z, dir.x) / (Math.PI * 2);
    const v = Math.acos(Math.max(-1, Math.min(1, dir.y))) / Math.PI;
    const sx = u * w;
    const sy = v * h;
    const sunR = this.presetKey === 'night' ? 18 : 34;
    const sunGrad = ctx.createRadialGradient(sx, sy, 2, sx, sy, sunR);
    sunGrad.addColorStop(0.0, `rgba(255, 255, 255, ${this.presetKey === 'night' ? 0.5 : 0.95})`);
    sunGrad.addColorStop(
      0.35,
      `rgba(${Math.round(sunCol.r * 255)}, ${Math.round(sunCol.g * 255)}, ${Math.round(sunCol.b * 255)}, 0.55)`
    );
    sunGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, sunR, 0, Math.PI * 2);
    ctx.fill();

    const eqTex = new THREE.CanvasTexture(canvas);
    eqTex.mapping = THREE.EquirectangularReflectionMapping;
    eqTex.colorSpace = THREE.SRGBColorSpace;
    eqTex.needsUpdate = true;

    const nextTarget = this.pmremGenerator.fromEquirectangular(eqTex);
    eqTex.dispose();

    if (this.envRenderTarget) this.envRenderTarget.dispose();
    this.envRenderTarget = nextTarget;
    this.scene.environment = this.envRenderTarget.texture;
    this.scene.environmentIntensity = this.presetKey === 'night' ? 0.38 : 0.85;
  }

  setCloudDensity(density) {
    this.cloudDensity = density;
    if (density === 'clear') {
      this.clouds.visible = false;
    } else if (density === 'overcast') {
      this.clouds.visible = true;
      this.clouds.material.opacity = 0.78;
      this.clouds.count = this.cloudCount;
    } else {
      this.clouds.visible = true;
      this.clouds.material.opacity = 0.5;
      this.clouds.count = Math.floor(this.cloudCount * 0.65);
    }
  }

  shiftOrigin(dx, dz) {
    for (let i = 0; i < this.cloudData.length; i++) {
      this.cloudData[i].x -= dx;
      this.cloudData[i].z -= dz;
    }
  }

  _updateCloudMatrices() {
    for (let i = 0; i < this.clouds.count; i++) {
      const c = this.cloudData[i];
      this._dummy.position.set(c.x, c.y, c.z);
      this._dummy.rotation.set(0, c.rot, 0);
      this._dummy.scale.set(c.sx, 1, c.sz);
      this._dummy.updateMatrix();
      this.clouds.setMatrixAt(i, this._dummy.matrix);
    }
    this.clouds.instanceMatrix.needsUpdate = true;
  }

  update(dt, elapsedSec, cameraPos, aircraftPos) {
    this.skyUniforms.uTime.value = elapsedSec;
    this.oceanUniforms.uTime.value = elapsedSec;
    this.oceanUniforms.uCamPos.value.copy(cameraPos);

    this.skyDome.position.copy(cameraPos);
    this.ocean.position.x = aircraftPos.x;
    this.ocean.position.z = aircraftPos.z;

    // Anchor sunlight relative to aircraft for crisp directional shading everywhere
    const preset = TIME_PRESETS[this.presetKey];
    this.sunLight.position.set(
      aircraftPos.x + preset.sunDir.x * 20000,
      aircraftPos.y + preset.sunDir.y * 20000,
      aircraftPos.z + preset.sunDir.z * 20000
    );
    this.sunLight.target.position.copy(aircraftPos);
    this.sunLight.target.updateMatrixWorld();

    if (this.clouds.visible) {
      const r = this.cloudWrapRadius;
      for (let i = 0; i < this.cloudData.length; i++) {
        const c = this.cloudData[i];
        c.x += c.drift * dt;
        if (c.x - aircraftPos.x > r) c.x -= r * 2;
        if (c.x - aircraftPos.x < -r) c.x += r * 2;
        if (c.z - aircraftPos.z > r) c.z -= r * 2;
        if (c.z - aircraftPos.z < -r) c.z += r * 2;
      }
      this._updateCloudMatrices();
    }
  }

  applyBiomeHaze(biome) {
    if (!biome || !this.scene.fog) return;
    const preset = TIME_PRESETS[this.presetKey] || TIME_PRESETS.golden;
    const scale = Number.isFinite(biome.hazeScale) ? Math.max(0.55, Math.min(1.45, biome.hazeScale)) : 1.0;
    this.scene.fog.density = preset.fogDensity * (0.78 + 0.32 * scale);
    if (typeof biome.hazeColor === 'string' && this.presetKey !== 'night') {
      const baseFog = new THREE.Color(preset.fogColor);
      baseFog.lerp(new THREE.Color(biome.hazeColor), 0.22);
      this.scene.fog.color.copy(baseFog);
    }
  }

  dispose() {
    this.skyDome.geometry.dispose();
    this.skyDome.material.dispose();
    this.ocean.geometry.dispose();
    this.ocean.material.dispose();
    this.waterNormalTex?.dispose();
    this.waterFallbackTex?.dispose();
    this.clouds.geometry.dispose();
    this.clouds.material.dispose();
    this.cloudTex.dispose();
    if (this.envRenderTarget) {
      this.envRenderTarget.dispose();
      this.envRenderTarget = null;
    }
    if (this.pmremGenerator) {
      this.pmremGenerator.dispose();
      this.pmremGenerator = null;
    }
  }
}
