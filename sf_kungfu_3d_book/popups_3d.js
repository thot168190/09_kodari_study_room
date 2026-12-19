// 7개 SF 영화별 완전히 다른 고유 3D 조형물 (매끈한 유리·금속·발광 홀로그램 스타일)
// - 네모 블록(BoxGeometry) & 동일 액자 복사 전면 배제
// - 컴팩트 단상(r=0.62, z=-0.34)으로 하단 글자 가림 0%

import * as THREE from 'three';

function makeGlowTex(hex) {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const col = new THREE.Color(hex);
  const r = Math.round(col.r * 255), g = Math.round(col.g * 255), b = Math.round(col.b * 255);
  const gr = ctx.createRadialGradient(128, 128, 8, 128, 128, 122);
  gr.addColorStop(0, `rgba(${r},${g},${b},0.72)`);
  gr.addColorStop(0.5, `rgba(${r},${g},${b},0.22)`);
  gr.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeBase(glowHex, radius = 0.62) {
  const g = new THREE.Group();
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius + 0.05, 0.04, 48),
    new THREE.MeshStandardMaterial({ color: 0x162032, roughness: 0.4, metalness: 0.4 })
  );
  disc.position.y = 0.02;
  disc.castShadow = true;
  disc.receiveShadow = true;
  g.add(disc);

  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(radius + 0.01, 0.012, 12, 64),
    new THREE.MeshStandardMaterial({ color: 0xd4af6a, roughness: 0.22, metalness: 0.85 })
  );
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.044;
  g.add(rim);

  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(radius * 2.1, radius * 2.1),
    new THREE.MeshBasicMaterial({ map: makeGlowTex(glowHex), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.048;
  g.add(halo);
  return g;
}

// 01. 매트릭스: 에메랄드 아치 포털 + 회전 금빛 크리스탈 스킬 칩 + 하강 디지털 코드 비
function buildMatrix() {
  const g = makeBase(0x10b981);
  // Half-torus emerald portal arch
  const arch1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.56, 0.036, 16, 48, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x064e3b, emissive: 0x10b981, emissiveIntensity: 0.55, metalness: 0.5, roughness: 0.25 })
  );
  arch1.position.set(0, 0.05, -0.06);
  g.add(arch1);

  const arch2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.44, 0.018, 14, 48, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.9, roughness: 0.2 })
  );
  arch2.position.set(0, 0.05, 0.04);
  g.add(arch2);

  // Floating Golden Skill Crystal (Octahedron + wire ring)
  const chip = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.18, 0),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.65, metalness: 0.8, roughness: 0.15 })
  );
  chip.position.set(0, 0.42, 0.08);
  chip.castShadow = true;
  g.add(chip);

  // Falling green code rain droplets
  const drops = [];
  for (let i = 0; i < 24; i++) {
    const d = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.012, 0.07, 4, 8),
      new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.8 })
    );
    const x = ((i % 6) - 2.5) * 0.18;
    const z = (Math.floor(i / 6) - 1.5) * 0.14;
    const y0 = 0.15 + (i * 0.13) % 0.85;
    d.position.set(x, y0, z);
    g.add(d);
    drops.push({ mesh: d, speed: 0.25 + (i % 4) * 0.12 });
  }

  g.userData.update = (t, level) => {
    const spd = 0.7 + level * 1.8;
    chip.rotation.y = t * 1.6 * spd;
    chip.rotation.x = Math.sin(t * 1.2) * 0.35;
    chip.position.y = 0.42 + Math.sin(t * 2.4) * 0.05;
    drops.forEach(d => {
      d.mesh.position.y -= 0.012 * d.speed * spd;
      if (d.mesh.position.y < 0.08) d.mesh.position.y = 0.95;
    });
  };
  return g;
}

// 02. 아이언맨: 자이로 3중 홀로그램 링 + 중심 아크 코어 + 공전하는 AI 에이전트 4구체
function buildIronman() {
  const g = makeBase(0x38bdf8);
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.14, 2),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 1.0, roughness: 0.1 })
  );
  core.position.y = 0.56;
  g.add(core);

  const r1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.018, 16, 64),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.85, metalness: 0.6 })
  );
  r1.position.y = 0.56;
  g.add(r1);

  const r2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.014, 14, 56),
    new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.75, metalness: 0.8 })
  );
  r2.position.y = 0.56;
  r2.rotation.x = Math.PI / 3;
  g.add(r2);

  const r3 = new THREE.Mesh(
    new THREE.TorusGeometry(0.24, 0.011, 12, 48),
    new THREE.MeshStandardMaterial({ color: 0xe07a5f, emissive: 0xb84a27, emissiveIntensity: 0.7 })
  );
  r3.position.y = 0.56;
  r3.rotation.y = Math.PI / 4;
  g.add(r3);

  const agents = [0x38bdf8, 0xfbbf24, 0xf472b6, 0x34d399].map(c => {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 18, 18),
      new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.65, roughness: 0.2 })
    );
    g.add(m);
    return m;
  });

  g.userData.update = (t, level) => {
    const spd = 0.7 + level * 1.9;
    r1.rotation.x = t * 0.7 * spd;
    r1.rotation.y = t * 0.5 * spd;
    r2.rotation.y = -t * 1.1 * spd;
    r2.rotation.z = t * 0.6 * spd;
    r3.rotation.x = -t * 1.4 * spd;
    core.scale.setScalar(1 + Math.sin(t * 3.5) * 0.08);
    agents.forEach((a, i) => {
      const ang = t * 1.2 * spd + (i * Math.PI) / 2;
      a.position.set(Math.cos(ang) * 0.54, 0.56 + Math.sin(ang * 2) * 0.14, Math.sin(ang) * 0.38);
    });
  };
  return g;
}

// 03. 허 (Her): 숨 쉬는 대형 진주빛 음성 구체 + 6겹 동심원 코랄 음파 링
function buildHer() {
  const g = makeBase(0xfb923c);
  const orb = new THREE.Mesh(
    new THREE.SphereGeometry(0.25, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0xfff7ed, emissive: 0xfb923c, emissiveIntensity: 0.65, roughness: 0.18, metalness: 0.1 })
  );
  orb.position.y = 0.54;
  orb.castShadow = true;
  g.add(orb);

  const rings = [];
  for (let i = 0; i < 6; i++) {
    const rad = 0.24 + i * 0.085;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(rad, 0.012, 12, 56),
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xfb923c : 0xfde68a,
        emissive: 0xea580c,
        emissiveIntensity: 0.45,
        transparent: true,
        opacity: 0.85 - i * 0.1
      })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.12 + i * 0.07;
    g.add(ring);
    rings.push({ mesh: ring, baseY: 0.12 + i * 0.07, idx: i });
  }

  g.userData.update = (t, level) => {
    const spd = 1.0 + level * 1.8;
    orb.scale.setScalar(1 + Math.sin(t * 2.2 * spd) * 0.09);
    orb.position.y = 0.54 + Math.sin(t * 1.6) * 0.04;
    rings.forEach(r => {
      const wave = Math.sin(t * 2.8 * spd - r.idx * 0.7);
      r.mesh.scale.setScalar(1 + wave * 0.12);
      r.mesh.position.y = r.baseY + wave * 0.03;
    });
  };
  return g;
}

// 04. 마이너리티 리포트: 반원형 곡면 투명 글래스 스크린 3장 + 스와이프 빛 아크
function buildMinority() {
  const g = makeBase(0x38bdf8);
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.48,
    transparent: true, opacity: 0.48, roughness: 0.1, metalness: 0.2, side: THREE.DoubleSide
  });

  // 3 curved arc screens arranged in semi-circle
  const screens = [-0.75, 0, 0.75].map((ang, i) => {
    const arc = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.46, 24, 1, true, -0.32, 0.64),
      glassMat
    );
    arc.position.set(0, 0.42 + (i === 1 ? 0.06 : 0), 0.18);
    arc.rotation.y = Math.PI + ang;
    g.add(arc);
    return arc;
  });

  // Swiping fingertip light orb + trail ring
  const swipeOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.95 })
  );
  swipeOrb.position.set(0, 0.42, 0.18);
  g.add(swipeOrb);

  g.userData.update = (t, level) => {
    const spd = 0.8 + level * 1.8;
    const sweep = Math.sin(t * 1.6 * spd);
    swipeOrb.position.set(sweep * 0.34, 0.42 + Math.cos(t * 3.2) * 0.07, 0.22 - Math.abs(sweep) * 0.12);
    screens.forEach((s, i) => {
      s.position.y = (i === 1 ? 0.48 : 0.42) + Math.sin(t * 2.0 + i) * 0.03;
    });
  };
  return g;
}

// 05. 월-E: 미래형 유리 돔 도시 + 궤도 순환 캡슐 3대 + 중심 황금 첨탑
function buildWalle() {
  const g = makeBase(0xfbbf24);
  // Translucent utopia glass dome
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.54, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.5),
    new THREE.MeshStandardMaterial({
      color: 0xe0f2fe, emissive: 0x38bdf8, emissiveIntensity: 0.18,
      transparent: true, opacity: 0.28, roughness: 0.1, side: THREE.DoubleSide
    })
  );
  dome.position.y = 0.05;
  g.add(dome);

  // Sleek cylindrical futuristic spire towers inside dome
  [[0, 0.48, 0.08, 0xfbbf24], [-0.2, 0.32, 0.06, 0xf8fafc], [0.22, 0.36, 0.06, 0x38bdf8], [0.05, 0.26, 0.05, 0xe2e8f0]].forEach(([x, h, r, c], idx) => {
    const t = new THREE.Mesh(
      new THREE.CylinderGeometry(r * 0.65, r, h, 20),
      new THREE.MeshStandardMaterial({ color: c, roughness: 0.3, metalness: 0.5 })
    );
    t.position.set(x, 0.05 + h / 2, idx === 3 ? 0.18 : -0.05);
    t.castShadow = true;
    g.add(t);
  });

  // Orbiting hover sky-track ring + 3 floating capsules
  const track = new THREE.Mesh(
    new THREE.TorusGeometry(0.58, 0.01, 10, 56),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.5 })
  );
  track.rotation.x = Math.PI / 2;
  track.position.y = 0.24;
  g.add(track);

  const pods = [0, 1, 2].map(() => {
    const p = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.032, 0.06, 6, 12),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x38bdf8, emissiveIntensity: 0.55 })
    );
    p.rotation.z = Math.PI / 2;
    g.add(p);
    return p;
  });

  g.userData.update = (t, level) => {
    const spd = 0.7 + level * 1.8;
    pods.forEach((p, i) => {
      const a = t * 1.1 * spd + (i * Math.PI * 2) / 3;
      p.position.set(Math.cos(a) * 0.58, 0.24 + Math.sin(a * 2) * 0.02, Math.sin(a) * 0.58);
      p.rotation.y = -a;
    });
  };
  return g;
}

// 06. 블레이드 러너 2049: 네온 마젠타·시안 세로 아치 + 이중 나선(Helix) 홀로그램 빛기둥
function buildBladeRunner() {
  const g = makeBase(0xf472b6);
  // Sleek vertical neon portal torus
  const portal = new THREE.Mesh(
    new THREE.TorusGeometry(0.46, 0.022, 16, 56),
    new THREE.MeshStandardMaterial({ color: 0xf472b6, emissive: 0xec4899, emissiveIntensity: 0.9, roughness: 0.2 })
  );
  portal.position.y = 0.52;
  g.add(portal);

  // Double-helix rising holographic light beads
  const helix = new THREE.Group();
  for (let i = 0; i < 20; i++) {
    const u = i / 19;
    const ang = u * Math.PI * 3.5;
    const y = 0.12 + u * 0.78;
    const r = 0.16 * Math.sin(u * Math.PI) + 0.05;
    [0, Math.PI].forEach((offset, k) => {
      const b = new THREE.Mesh(
        new THREE.SphereGeometry(0.026, 12, 12),
        new THREE.MeshStandardMaterial({
          color: k === 0 ? 0xf472b6 : 0x38bdf8,
          emissive: k === 0 ? 0xec4899 : 0x0ea5e9,
          emissiveIntensity: 0.9
        })
      );
      b.position.set(Math.cos(ang + offset) * r, y, Math.sin(ang + offset) * r);
      helix.add(b);
    });
  }
  g.add(helix);

  g.userData.update = (t, level) => {
    const spd = 0.8 + level * 1.8;
    helix.rotation.y = t * 1.4 * spd;
    portal.rotation.y = Math.sin(t * 0.7) * 0.25;
  };
  return g;
}

// 07. 공각기동대·아바타: 황금 신경 구체(뇌) ↔ 푸른 크리스탈 정십이면체(기억) + 시냅스 빛 다리
function buildBCI() {
  const g = makeBase(0x38bdf8);
  const brain = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.20, 1),
    new THREE.MeshStandardMaterial({ color: 0xd4af6a, emissive: 0xb45309, emissiveIntensity: 0.55, wireframe: false, metalness: 0.65, roughness: 0.25 })
  );
  brain.position.set(-0.34, 0.44, 0);
  g.add(brain);

  const memCore = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.20, 0),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.7, transparent: true, opacity: 0.85, roughness: 0.15 })
  );
  memCore.position.set(0.34, 0.44, 0);
  g.add(memCore);

  // Luminous synapse pulse beads arching between them
  const pulses = [];
  for (let i = 0; i < 9; i++) {
    const u = i / 8;
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xeab308, emissiveIntensity: 0.95 })
    );
    p.position.set(-0.26 + u * 0.52, 0.44 + Math.sin(u * Math.PI) * 0.24, 0);
    g.add(p);
    pulses.push({ mesh: p, u });
  }

  g.userData.update = (t, level) => {
    const spd = 0.9 + level * 1.8;
    brain.rotation.y = t * 0.8 * spd;
    memCore.rotation.x = t * 0.9 * spd;
    memCore.rotation.y = -t * 1.1 * spd;
    pulses.forEach(p => {
      const s = 0.65 + Math.sin(t * 4.5 * spd - p.u * 6) * 0.55;
      p.mesh.scale.setScalar(Math.max(0.35, s));
    });
  };
  return g;
}

// Map spread: 7 colorful floating milestone gems in an ascending arc
function buildMapSculpture() {
  const g = makeBase(0xd4af6a, 0.54);
  const cols = [0x10b981, 0x38bdf8, 0xfb923c, 0x0ea5e9, 0xfbbf24, 0xf472b6, 0xd4af6a];
  const gems = cols.map((c, i) => {
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.065, 0),
      new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.55, metalness: 0.6, roughness: 0.2 })
    );
    const a = ((i / 6) - 0.5) * Math.PI * 1.1;
    m.position.set(Math.sin(a) * 0.42, 0.22 + i * 0.055, -Math.cos(a) * 0.22 + 0.14);
    g.add(m);
    return { mesh: m, baseY: m.position.y, idx: i };
  });
  g.userData.update = (t) => {
    gems.forEach(d => {
      d.mesh.rotation.y = t * 1.4 + d.idx;
      d.mesh.position.y = d.baseY + Math.sin(t * 2.2 + d.idx * 0.7) * 0.03;
    });
  };
  return g;
}

export function createPopupForSpread(spread) {
  let g = null;
  if (spread.type === 'map') {
    g = buildMapSculpture();
    g.position.set(1.48, 0.03, 1.24);
    g.scale.setScalar(0.82);
    return g;
  }
  switch (spread.popupId) {
    case 'matrix':      g = buildMatrix(); break;
    case 'ironman':     g = buildIronman(); break;
    case 'her':         g = buildHer(); break;
    case 'minority':    g = buildMinority(); break;
    case 'walle':       g = buildWalle(); break;
    case 'bladerunner': g = buildBladeRunner(); break;
    case 'bci':         g = buildBCI(); break;
    default: return null;
  }
  g.position.set(1.48, 0.03, -0.34);
  g.scale.setScalar(0.84);
  return g;
}
