// 7개 SF 영화별 "단번에 원리가 읽히는" 3D 입체 인포그래픽 팝업 모형
// 각 기술마다 완전히 다른 3D 구조 + 선명한 한국어 3D 입체 라벨 카드 + 동적 흐름 애니메이션

import * as THREE from 'three';

const FONT = '"NanumSquareNeo", "NanumSquareNeoOTF", "Apple SD Gothic Neo", sans-serif';

// Crisp Korean 3D floating label card (always legible on paper stage)
function makeCard(title, sub = '', bg = '#162032', fg = '#F6F2EB', accent = '#D4AF6A', w = 360, h = 128) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d');

  // Rounded pill/card background
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(4, 4, w - 8, h - 8, 22);
  ctx.fill();

  // Accent border & top stripe
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = fg;
  if (sub) {
    ctx.font = `900 38px ${FONT}`;
    ctx.fillText(title, w / 2, h * 0.39);
    ctx.fillStyle = accent;
    ctx.font = `700 25px ${FONT}`;
    ctx.fillText(sub, w / 2, h * 0.74);
  } else {
    ctx.font = `900 40px ${FONT}`;
    ctx.fillText(title, w / 2, h * 0.52);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w / 460, h / 460), mat);
  return mesh;
}

function makeStageBase(accentHex, w = 2.15, d = 1.02) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(w, 0.04, d),
    new THREE.MeshStandardMaterial({ color: 0xeae2d3, roughness: 0.78, metalness: 0.05 })
  );
  base.position.y = 0.02;
  base.receiveShadow = true;
  base.castShadow = true;
  g.add(base);

  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(w + 0.02, 0.015, d + 0.02),
    new THREE.MeshStandardMaterial({ color: accentHex, emissive: accentHex, emissiveIntensity: 0.25, roughness: 0.35 })
  );
  trim.position.y = 0.045;
  g.add(trim);
  return g;
}

// =========================================================================
// 01. 매트릭스: [로봇 1대 학습] -> 금빛 [SKILL 칩 전송] -> [100만 대 3초 복제]
// =========================================================================
function buildMatrix() {
  const g = makeStageBase(0x10b981);

  // Left: 1 Master Robot Pillar
  const master = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.16, 0.52, 24),
    new THREE.MeshStandardMaterial({ color: 0x065f46, emissive: 0x10b981, emissiveIntensity: 0.3, roughness: 0.3 })
  );
  master.position.set(-0.74, 0.31, 0);
  master.castShadow = true;
  g.add(master);

  const lblL = makeCard('로봇 1대 학습', '요리·간호 1회 습득', '#162032', '#F6F2EB', '#34D399', 360, 128);
  lblL.position.set(-0.74, 0.80, 0.04);
  lblL.scale.setScalar(0.86);
  g.add(lblL);

  // Center: Flying Golden SKILL Chip along parabolic arc
  const chip = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.14, 0),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, emissiveIntensity: 0.75, metalness: 0.8, roughness: 0.15 })
  );
  chip.position.set(0, 0.56, 0.05);
  g.add(chip);

  const lblM = makeCard('3초 스킬 복제', '클라우드 즉시 전송', '#064E3B', '#FEF3C7', '#FBBF24', 340, 112);
  lblM.position.set(0, 0.96, 0.06);
  lblM.scale.setScalar(0.76);
  g.add(lblM);

  // Right: Swarm of 6 mini replicated robots (1,000,000 units)
  const swarm = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 3; c++) {
      const bot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.075, 0.34, 16),
        new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.35, roughness: 0.3 })
      );
      bot.position.set(0.54 + c * 0.21, 0.22, -0.14 + r * 0.28);
      bot.castShadow = true;
      g.add(bot);
      swarm.push(bot);
    }
  }
  const lblR = makeCard('100만 대 장착', 'Ctrl+C / Ctrl+V', '#162032', '#F6F2EB', '#FBBF24', 360, 128);
  lblR.position.set(0.75, 0.78, 0.04);
  lblR.scale.setScalar(0.86);
  g.add(lblR);

  // Dotted arc beads
  for (let i = 0; i < 7; i++) {
    const u = i / 6;
    const d = new THREE.Mesh(
      new THREE.SphereGeometry(0.024, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    d.position.set(-0.46 + u * 0.92, 0.44 + Math.sin(u * Math.PI) * 0.24, 0);
    g.add(d);
  }

  g.userData.update = (t, level) => {
    const spd = 0.7 + level * 1.6;
    const u = (t * 0.55 * spd) % 1;
    chip.position.set(-0.46 + u * 0.92, 0.44 + Math.sin(u * Math.PI) * 0.28, 0.06);
    chip.rotation.y = t * 3.0;
    swarm.forEach((b, i) => {
      b.position.y = 0.22 + Math.sin(t * 3.0 + i * 0.5) * 0.03;
    });
  };
  return g;
}

// =========================================================================
// 02. 아이언맨: 중앙 [노트북 1대 · 나] -> 공전하는 4개 AI 팀 [코딩·기획·영상·리서치]
// =========================================================================
function buildIronman() {
  const g = makeStageBase(0x38bdf8);

  // Center holographic core + hub label
  const hub = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.18, 1),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.85, roughness: 0.15 })
  );
  hub.position.set(0, 0.36, 0);
  g.add(hub);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.72, 0.015, 12, 64),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 0.7 })
  );
  ring.rotation.x = Math.PI / 2;
  ring.position.y = 0.36;
  g.add(ring);

  const lblHub = makeCard('나 · 노트북 1대', '말 한마디로 총괄 지휘', '#162032', '#F6F2EB', '#38BDF8', 380, 124);
  lblHub.position.set(0, 0.88, 0.05);
  lblHub.scale.setScalar(0.84);
  g.add(lblHub);

  // 4 orbiting AI agent cards
  const roles = [
    ['코딩 팀', '#0284C7'],
    ['기획 팀', '#D97706'],
    ['영상 팀', '#B84A27'],
    ['리서치 팀', '#2F5D50']
  ];
  const nodes = roles.map(([name, col]) => {
    const card = makeCard(name, '24시간 자동 실행', col, '#FFFFFF', '#FDE68A', 280, 108);
    card.scale.setScalar(0.68);
    g.add(card);
    return card;
  });

  g.userData.update = (t, level) => {
    const spd = 0.45 + level * 1.1;
    hub.rotation.y = t * 1.4;
    nodes.forEach((n, i) => {
      const a = t * 0.7 * spd + (i * Math.PI) / 2;
      n.position.set(Math.cos(a) * 0.78, 0.44 + Math.sin(a) * 0.08, Math.sin(a) * 0.34);
    });
  };
  return g;
}

// =========================================================================
// 03. 허 (Her): 살아 움직이며 대화하는 3D 입체 팝업 시네마 (THREE.VideoTexture + 실제 음성!)
// =========================================================================
function buildHer() {
  const g = makeStageBase(0xfb923c, 2.24, 1.06);

  // Create live HTML5 video element for THREE.VideoTexture
  const video = document.createElement('video');
  video.src = './assets/her_live.mp4?v=20261220v4';
  video.crossOrigin = 'anonymous';
  video.loop = true;
  video.muted = true; // Autoplay-safe until user clicks sound button or screen
  video.playsInline = true;
  video.preload = 'auto';
  video.play().catch(() => {});

  const videoTex = new THREE.VideoTexture(video);
  videoTex.colorSpace = THREE.SRGBColorSpace;
  videoTex.minFilter = THREE.LinearFilter;
  videoTex.magFilter = THREE.LinearFilter;

  // Layered 3D Pop-up Paper Theater Backdrop Arch (compact height so top title is 100% clear!)
  const archBack = new THREE.Mesh(
    new THREE.BoxGeometry(1.98, 1.12, 0.045),
    new THREE.MeshStandardMaterial({ color: 0x162032, roughness: 0.45, metalness: 0.25 })
  );
  archBack.position.set(0, 0.58, -0.08);
  archBack.castShadow = true;
  g.add(archBack);

  // Antique Gold Foil Theater Bezel
  const goldBezel = new THREE.Mesh(
    new THREE.BoxGeometry(1.88, 1.04, 0.055),
    new THREE.MeshStandardMaterial({ color: 0xd4af6a, roughness: 0.25, metalness: 0.78 })
  );
  goldBezel.position.set(0, 0.58, -0.02);
  goldBezel.castShadow = true;
  g.add(goldBezel);

  // Live Moving Cinema Screen (16:9 inside 3D pop-up frame)
  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(1.80, 1.01),
    new THREE.MeshBasicMaterial({ map: videoTex, toneMapped: false })
  );
  screenMesh.position.set(0, 0.58, 0.012);
  screenMesh.name = 'her-live-screen';
  g.add(screenMesh);

  // Side glowing coral soundwave pillars pulsing beside the theater
  const waveBars = [];
  [-1.04, -0.97, 0.97, 1.04].forEach((x, idx) => {
    const bar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.022, 0.30, 6, 12),
      new THREE.MeshStandardMaterial({
        color: idx % 2 === 0 ? 0xfb923c : 0xfde68a,
        emissive: 0xea580c,
        emissiveIntensity: 0.75
      })
    );
    bar.position.set(x, 0.42, 0.08);
    g.add(bar);
    waveBars.push({ mesh: bar, idx });
  });

  // Front pedestal badge (never covers upper page title!)
  const badge = makeCard('LIVE CINEMA · 사만다와 대화', '화면 클릭 또는 하단 버튼으로 음성 ON', '#B84A27', '#FFF7ED', '#FDE68A', 460, 100);
  badge.position.set(0, 0.14, 0.34);
  badge.rotation.x = -0.35;
  badge.scale.setScalar(0.84);
  g.add(badge);

  g.userData.video = video;
  g.userData.screenMesh = screenMesh;
  g.userData.dispose = () => {
    try { video.pause(); video.src = ''; video.load(); } catch {}
    videoTex.dispose();
  };

  g.userData.update = (t, level) => {
    const speaking = !video.muted && !video.paused;
    const amp = speaking ? 1.35 : (0.5 + level * 0.6);
    waveBars.forEach(b => {
      b.mesh.scale.y = 0.45 + Math.abs(Math.sin(t * (speaking ? 6.5 : 2.8) + b.idx * 1.1)) * amp;
    });
  };
  return g;
}

// =========================================================================
// 04. 마이너리티 리포트: 3면 투명 공간 스크린 [손짓 편집] · [시선 추적] · [0.1초 예측]
// =========================================================================
function buildMinority() {
  const g = makeStageBase(0x0284c7);

  const screenSpecs = [
    { x: -0.68, rot: 0.36, z: 0.08, title: '손짓 편집', sub: '장갑 없는 허공 UI' },
    { x: 0,     rot: 0,    z: -0.10, title: '0.1초 예측', sub: '초개인화 AI 추천' },
    { x: 0.68,  rot: -0.36, z: 0.08, title: '시선 추적', sub: '눈빛·맥락 인식' }
  ];

  const panels = screenSpecs.map(s => {
    const grp = new THREE.Group();
    const glass = new THREE.Mesh(
      new THREE.BoxGeometry(0.62, 0.58, 0.025),
      new THREE.MeshStandardMaterial({
        color: 0x0c4a6e, emissive: 0x0284c7, emissiveIntensity: 0.45,
        transparent: true, opacity: 0.75, roughness: 0.15
      })
    );
    grp.add(glass);

    const card = makeCard(s.title, s.sub, '#0C4A6E', '#E0F2FE', '#38BDF8', 320, 128);
    card.scale.setScalar(0.84);
    card.position.z = 0.02;
    grp.add(card);

    grp.position.set(s.x, 0.48, s.z);
    grp.rotation.y = s.rot;
    g.add(grp);
    return grp;
  });

  // Swiping fingertip sensor light
  const finger = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.95 })
  );
  finger.position.set(0, 0.24, 0.28);
  g.add(finger);

  g.userData.update = (t, level) => {
    const spd = 0.8 + level * 1.6;
    finger.position.x = Math.sin(t * 1.8 * spd) * 0.62;
    finger.position.y = 0.24 + Math.cos(t * 3.6 * spd) * 0.06;
    panels.forEach((p, i) => {
      p.position.y = (i === 1 ? 0.54 : 0.46) + Math.sin(t * 2.0 + i) * 0.03;
    });
  };
  return g;
}

// =========================================================================
// 05. 월-E: 낮게 가라앉는 [소비만 하는 99%] vs 높게 솟는 황금 타워 [AI 지휘하는 1%]
// =========================================================================
function buildWalle() {
  const g = makeStageBase(0xf59e0b);

  // Left: Low muted gray platform (Passive 99%)
  const lowBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.24, 0.52),
    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.8 })
  );
  lowBar.position.set(-0.56, 0.16, 0);
  lowBar.castShadow = true;
  g.add(lowBar);

  const lblLow = makeCard('소비만 하는 99%', '의자·도파민 종속', '#334155', '#E2E8F0', '#94A3B8', 360, 128);
  lblLow.position.set(-0.56, 0.54, 0.04);
  lblLow.scale.setScalar(0.84);
  g.add(lblLow);

  // Center VS badge
  const lblVs = makeCard('VS', '', '#B84A27', '#FFFFFF', '#FDE68A', 150, 96);
  lblVs.position.set(0, 0.48, 0.14);
  lblVs.scale.setScalar(0.75);
  g.add(lblVs);

  // Right: Rising Golden Tower (Leading 1%)
  const highBar = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.72, 0.52),
    new THREE.MeshStandardMaterial({ color: 0xd97706, emissive: 0xf59e0b, emissiveIntensity: 0.4, metalness: 0.45, roughness: 0.25 })
  );
  highBar.position.set(0.56, 0.40, 0);
  highBar.castShadow = true;
  g.add(highBar);

  const lblHigh = makeCard('AI 지휘하는 1%', '질문·설계·생각 주권', '#162032', '#FEF3C7', '#FBBF24', 380, 128);
  lblHigh.position.set(0.56, 0.98, 0.04);
  lblHigh.scale.setScalar(0.88);
  g.add(lblHigh);

  g.userData.update = (t, level) => {
    const lift = 0.05 * Math.sin(t * 2.2) + level * 0.12;
    highBar.scale.y = 0.85 + lift;
    highBar.position.y = 0.04 + (0.72 * highBar.scale.y) / 2;
    lblHigh.position.y = 0.26 + 0.72 * highBar.scale.y;
  };
  return g;
}

// =========================================================================
// 06. 블레이드 러너 2049: 3겹 포털 [프롬프트] -> [3D 가우시안] -> [실시간 디지털 휴먼]
// =========================================================================
function buildBladeRunner() {
  const g = makeStageBase(0xec4899);

  const layers = [
    { z: -0.30, col: 0x38bdf8, title: '① 텍스트·음성', sub: '명령 입력' },
    { z: 0.0,   col: 0xa855f7, title: '② 3D 가우시안', sub: '실시간 공간 렌더링' },
    { z: 0.30,  col: 0xec4899, title: '③ 3D AI 아바타', sub: '표정·감정 실시간 대화' }
  ];

  const gates = layers.map((l, i) => {
    const grp = new THREE.Group();
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(0.42 + i * 0.06, 0.018, 12, 48),
      new THREE.MeshStandardMaterial({ color: l.col, emissive: l.col, emissiveIntensity: 0.8 })
    );
    torus.position.y = 0.48;
    grp.add(torus);

    const card = makeCard(l.title, l.sub, '#1E1B4B', '#FDF2F8', i === 2 ? '#F472B6' : '#38BDF8', 350, 116);
    card.scale.setScalar(0.76);
    card.position.set(i === 0 ? -0.62 : i === 2 ? 0.62 : 0, i === 1 ? 0.96 : 0.48, 0.04);
    grp.add(card);

    grp.position.z = l.z;
    g.add(grp);
    return { grp, torus, i };
  });

  g.userData.update = (t, level) => {
    const spd = 0.7 + level * 1.6;
    gates.forEach(item => {
      item.torus.rotation.z = t * (item.i % 2 === 0 ? 0.9 : -1.1) * spd;
    });
  };
  return g;
}

// =========================================================================
// 07. 공각기동대·아바타: [나의 뇌 (망각)] <-> 시냅스 다리 [평생 동기화] <-> [AI 제2의 뇌]
// =========================================================================
function buildBCI() {
  const g = makeStageBase(0xd4af6a);

  const brain = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.20, 1),
    new THREE.MeshStandardMaterial({ color: 0xd4af6a, emissive: 0xb45309, emissiveIntensity: 0.5, metalness: 0.55, roughness: 0.3 })
  );
  brain.position.set(-0.66, 0.36, 0);
  g.add(brain);

  const lblL = makeCard('나의 생물학적 뇌', '기억의 한계·망각', '#451A03', '#FEF3C7', '#D4AF6A', 350, 118);
  lblL.position.set(-0.66, 0.80, 0.04);
  lblL.scale.setScalar(0.82);
  g.add(lblL);

  const cube = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.22, 0),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.75, transparent: true, opacity: 0.88 })
  );
  cube.position.set(0.66, 0.36, 0);
  g.add(cube);

  const lblR = makeCard('AI 제2의 뇌', '평생 경험·지식 기억', '#0C4A6E', '#E0F2FE', '#38BDF8', 350, 118);
  lblR.position.set(0.66, 0.80, 0.04);
  lblR.scale.setScalar(0.82);
  g.add(lblR);

  const lblMid = makeCard('실시간 동기화', 'BCI & 외부 장기기억', '#162032', '#FDE047', '#FBBF24', 320, 102);
  lblMid.position.set(0, 0.96, 0.06);
  lblMid.scale.setScalar(0.72);
  g.add(lblMid);

  const pulses = [];
  for (let i = 0; i < 9; i++) {
    const u = i / 8;
    const p = new THREE.Mesh(
      new THREE.SphereGeometry(0.028, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xeab308, emissiveIntensity: 0.95 })
    );
    p.position.set(-0.42 + u * 0.84, 0.38 + Math.sin(u * Math.PI) * 0.28, 0);
    g.add(p);
    pulses.push({ mesh: p, u });
  }

  g.userData.update = (t, level) => {
    const spd = 0.8 + level * 1.8;
    brain.rotation.y = t * 0.7 * spd;
    cube.rotation.x = t * 0.8 * spd;
    cube.rotation.y = -t * 1.0 * spd;
    pulses.forEach(p => {
      p.mesh.scale.setScalar(Math.max(0.4, 0.65 + Math.sin(t * 4.5 * spd - p.u * 6) * 0.55));
    });
  };
  return g;
}

function buildMapSculpture() {
  const g = new THREE.Group();
  const card = makeCard('7가지 SF 미래 기술', '페이지를 넘겨 체험하세요', '#162032', '#F6F2EB', '#D4AF6A', 420, 128);
  card.position.set(0, 0.36, 0);
  card.scale.setScalar(0.85);
  g.add(card);
  g.userData.update = (t) => {
    card.position.y = 0.36 + Math.sin(t * 2.0) * 0.03;
  };
  return g;
}

export function createPopupForSpread(spread) {
  let g = null;
  if (spread.type === 'map') {
    g = buildMapSculpture();
    g.position.set(1.48, 0.03, 1.18);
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
  g.scale.setScalar(0.88);
  return g;
}
