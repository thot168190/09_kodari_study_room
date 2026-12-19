// 고급 박물관 팝업북 스타일 3D 입체 일러스트 스탠디 + 홀로그램 링 & 부유 빛 입자 엔진
// 네모 블록 장난감(BoxGeometry) 전면 퇴출!

import * as THREE from 'three';

const THEME = {
  matrix:      { img: './assets/ch01.jpg', primary: 0x10b981, secondary: 0xd4af6a, label: 'MATRIX → ROBOT SKILLS' },
  ironman:     { img: './assets/ch02.jpg', primary: 0x38bdf8, secondary: 0xf59e0b, label: 'IRON MAN → AI AGENTS' },
  her:         { img: './assets/ch03.jpg', primary: 0xfb923c, secondary: 0xfde68a, label: 'HER → LIVE VOICE AI' },
  minority:    { img: './assets/ch04.jpg', primary: 0x38bdf8, secondary: 0x818cf8, label: 'MINORITY REPORT → SPATIAL UI' },
  walle:       { img: './assets/ch05.jpg', primary: 0xfbbf24, secondary: 0x38bdf8, label: 'WALL-E → AUTOMATION' },
  bladerunner: { img: './assets/ch06.jpg', primary: 0xf472b6, secondary: 0x38bdf8, label: 'BLADE RUNNER → 3D AVATAR' },
  bci:         { img: './assets/ch07.jpg', primary: 0x38bdf8, secondary: 0xd4af6a, label: 'CYBERBRAIN → BCI & MEMORY' },
  map:         { img: './assets/cover.jpg', primary: 0xd4af6a, secondary: 0xb84a27, label: 'I KNOW KUNG FU · 2026–2030' }
};

const texLoader = new THREE.TextureLoader();
const texCache = new Map();

function getTexture(url) {
  if (!texCache.has(url)) {
    const t = texLoader.load(url);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    texCache.set(url, t);
  }
  return texCache.get(url);
}

function makeGlowDiscTexture(hex) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const col = new THREE.Color(hex);
  const r = Math.round(col.r * 255);
  const g = Math.round(col.g * 255);
  const b = Math.round(col.b * 255);
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
  grad.addColorStop(0, `rgba(${r},${g},${b},0.65)`);
  grad.addColorStop(0.55, `rgba(${r},${g},${b},0.22)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function buildHologramStandee(cfg) {
  const g = new THREE.Group();

  // 1. Sleek curved museum pedestal (compact radius so it never covers bullets below!)
  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.74, 0.04, 48),
    new THREE.MeshStandardMaterial({ color: 0x162032, roughness: 0.45, metalness: 0.35 })
  );
  baseDisc.position.y = 0.02;
  baseDisc.receiveShadow = true;
  baseDisc.castShadow = true;
  g.add(baseDisc);

  const goldRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.69, 0.012, 12, 64),
    new THREE.MeshStandardMaterial({ color: 0xd4af6a, roughness: 0.25, metalness: 0.8 })
  );
  goldRing.rotation.x = Math.PI / 2;
  goldRing.position.y = 0.044;
  g.add(goldRing);

  // Soft luminous halo on top of pedestal
  const glowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 1.38),
    new THREE.MeshBasicMaterial({
      map: makeGlowDiscTexture(cfg.primary),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  glowPlane.rotation.x = -Math.PI / 2;
  glowPlane.position.y = 0.052;
  g.add(glowPlane);

  // 2. Back layered paper-cut arch frame (depth layer)
  const backFrame = new THREE.Mesh(
    new THREE.BoxGeometry(1.72, 1.24, 0.03),
    new THREE.MeshStandardMaterial({ color: 0xf4efe5, roughness: 0.72, metalness: 0.05 })
  );
  backFrame.position.set(0, 0.68, -0.14);
  backFrame.castShadow = true;
  g.add(backFrame);

  // Gold metallic bezel around main standee
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(1.62, 1.18, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xd4af6a, roughness: 0.3, metalness: 0.7 })
  );
  bezel.position.set(0, 0.66, 0.0);
  bezel.castShadow = true;
  g.add(bezel);

  // 3. Main High-Res 3D Artwork Standee Card (front + back)
  const artTex = getTexture(cfg.img);
  const artPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.54, 1.11),
    new THREE.MeshStandardMaterial({
      map: artTex,
      roughness: 0.38,
      metalness: 0.08
    })
  );
  artPlane.position.set(0, 0.66, 0.023);
  g.add(artPlane);

  const artBack = new THREE.Mesh(
    new THREE.PlaneGeometry(1.54, 1.11),
    new THREE.MeshStandardMaterial({ color: 0x162032, roughness: 0.6 })
  );
  artBack.rotation.y = Math.PI;
  artBack.position.set(0, 0.66, -0.023);
  g.add(artBack);

  // 4. Orbiting Luminous Hologram Rings (Pixar/Keynote-style sleek glow)
  const holoRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.98, 0.012, 14, 72),
    new THREE.MeshStandardMaterial({
      color: cfg.primary,
      emissive: cfg.primary,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0.78,
      roughness: 0.2
    })
  );
  holoRing1.position.set(0, 0.68, 0.02);
  holoRing1.rotation.x = Math.PI * 0.42;
  g.add(holoRing1);

  const holoRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.84, 0.008, 12, 64),
    new THREE.MeshStandardMaterial({
      color: cfg.secondary,
      emissive: cfg.secondary,
      emissiveIntensity: 0.85,
      transparent: true,
      opacity: 0.65,
      roughness: 0.2
    })
  );
  holoRing2.position.set(0, 0.68, 0.02);
  holoRing2.rotation.x = -Math.PI * 0.36;
  holoRing2.rotation.y = Math.PI * 0.2;
  g.add(holoRing2);

  // 5. Floating Holographic Light Particles
  const count = 42;
  const positions = new Float32Array(count * 3);
  const seeds = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const rad = 0.55 + (i % 5) * 0.14;
    const y = 0.18 + ((i * 37) % 100) / 100 * 1.1;
    positions[i * 3] = Math.cos(angle) * rad;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = Math.sin(angle) * rad * 0.55;
    seeds.push({ angle, rad, baseY: y, phase: i * 0.7 });
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: cfg.primary,
    size: 0.045,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const particles = new THREE.Points(pGeo, pMat);
  g.add(particles);

  // Smooth alive animation synced with Time Slider (level 0..1)
  g.userData.update = (t, level = 0.65) => {
    const spd = 0.6 + level * 1.6;
    // Gentle floating breath of main card
    const floatY = Math.sin(t * 1.8) * 0.025;
    bezel.position.y = 0.66 + floatY;
    artPlane.position.y = 0.66 + floatY;
    artBack.position.y = 0.66 + floatY;

    holoRing1.rotation.z = t * 0.65 * spd;
    holoRing1.rotation.y = Math.sin(t * 0.5) * 0.25;
    holoRing2.rotation.z = -t * 0.85 * spd;
    holoRing2.rotation.x = -Math.PI * 0.36 + Math.cos(t * 0.6) * 0.18;

    const posArr = pGeo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const s = seeds[i];
      const a = s.angle + t * 0.35 * spd;
      posArr[i * 3] = Math.cos(a) * s.rad;
      posArr[i * 3 + 1] = s.baseY + Math.sin(t * 1.6 + s.phase) * 0.06;
      posArr[i * 3 + 2] = Math.sin(a) * s.rad * 0.55;
    }
    pGeo.attributes.position.needsUpdate = true;
  };

  return g;
}

export function createPopupForSpread(spread) {
  if (spread.type === 'map') {
    const g = buildHologramStandee(THEME.map);
    g.position.set(1.48, 0.03, 1.15);
    g.scale.setScalar(0.56);
    return g;
  }
  const cfg = THEME[spread.popupId];
  if (!cfg) return null;
  const g = buildHologramStandee(cfg);
  g.position.set(1.48, 0.03, -0.34);
  g.scale.setScalar(0.72);
  return g;
}
