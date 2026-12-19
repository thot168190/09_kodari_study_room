// 1024x1360 고해상도 화보집 종이 텍스처 렌더러 (NanumSquareNeo + 실제 일러스트 인쇄)
import * as THREE from 'three';

const FONT = '"NanumSquareNeo", "NanumSquareNeoOTF", "Apple SD Gothic Neo", -apple-system, sans-serif';
const imgCache = new Map();

export function preloadImages(spreads) {
  const urls = new Set();
  spreads.forEach(s => {
    if (s.left?.image) urls.add(s.left.image);
  });
  return Promise.all([...urls].map(url => new Promise(resolve => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => { imgCache.set(url, img); resolve(); };
    img.onerror = () => resolve();
    img.src = url;
  })));
}

function drawPaperBase(ctx, W, H, isLeft) {
  const grad = ctx.createLinearGradient(0, 0, W, 0);
  if (isLeft) {
    grad.addColorStop(0, '#F7F3EB');
    grad.addColorStop(0.88, '#F4EFE5');
    grad.addColorStop(1, '#E2DACB');
  } else {
    grad.addColorStop(0, '#E2DACB');
    grad.addColorStop(0.12, '#F4EFE5');
    grad.addColorStop(1, '#F7F3EB');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle gold inner border frame
  ctx.strokeStyle = 'rgba(197, 155, 73, 0.42)';
  ctx.lineWidth = 3;
  ctx.strokeRect(42, 42, W - 84, H - 84);

  // Corner ticks
  ctx.strokeStyle = 'rgba(22, 32, 50, 0.16)';
  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, W - 104, H - 104);
}

function wrapText(ctx, text, x, y, maxW, lineH) {
  const words = text.split(' ');
  let line = '';
  let curY = y;
  for (let i = 0; i < words.length; i++) {
    const test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, curY);
      line = words[i];
      curY += lineH;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, curY);
    curY += lineH;
  }
  return curY;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function renderCoverTexture(meta) {
  const W = 1024, H = 1360;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');

  // Deep Indigo Hardcover
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#1B2840');
  bg.addColorStop(0.5, '#131D30');
  bg.addColorStop(1, '#0D1524');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Gold foil double border
  ctx.strokeStyle = '#C59B49';
  ctx.lineWidth = 6;
  ctx.strokeRect(58, 58, W - 116, H - 116);
  ctx.lineWidth = 2;
  ctx.strokeRect(76, 76, W - 152, H - 152);

  // Top series kicker
  ctx.fillStyle = '#D4AF6A';
  ctx.font = `700 26px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(meta.series, W / 2, 162);

  // Center geometric emblem (Matrix/Skill rings + diamond)
  const cx = W / 2, cy = 490;
  ctx.strokeStyle = 'rgba(197, 155, 73, 0.78)';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(cx, cy, 175, 0, Math.PI * 2); ctx.stroke();
  ctx.lineWidth = 2;
  ctx.setLineDash([10, 10]);
  ctx.beginPath(); ctx.arc(cx, cy, 140, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  // Diamond core
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  ctx.strokeStyle = '#E6C27A';
  ctx.lineWidth = 5;
  ctx.strokeRect(-72, -72, 144, 144);
  ctx.fillStyle = 'rgba(184, 74, 39, 0.28)';
  ctx.fillRect(-52, -52, 104, 104);
  ctx.restore();

  // Emblem center text
  ctx.fillStyle = '#F6F2EB';
  ctx.font = `900 34px ${FONT}`;
  ctx.fillText('2026', cx, cy - 4);
  ctx.fillStyle = '#D4AF6A';
  ctx.font = `700 22px ${FONT}`;
  ctx.fillText('SF → TECH', cx, cy + 32);

  // Main Gold Foil Title
  ctx.fillStyle = '#F6F2EB';
  ctx.font = `900 84px ${FONT}`;
  ctx.fillText(meta.title, W / 2, 815);

  ctx.fillStyle = '#D4AF6A';
  ctx.font = `800 38px ${FONT}`;
  ctx.fillText(meta.subtitle, W / 2, 895);

  // Divider
  ctx.fillStyle = '#B84A27';
  ctx.fillRect(W / 2 - 90, 945, 180, 6);

  // Tap hint
  ctx.fillStyle = 'rgba(246, 242, 235, 0.72)';
  ctx.font = `700 28px ${FONT}`;
  ctx.fillText('표지를 클릭하거나 [책 열기]를 눌러 펼치세요', W / 2, 1055);

  ctx.fillStyle = '#C59B49';
  ctx.font = `700 24px ${FONT}`;
  ctx.fillText(`${meta.vol} · ${meta.years}`, W / 2, 1215);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function renderLeftPage(spread, pageNum) {
  const W = 1024, H = 1360;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  drawPaperBase(ctx, W, H, true);

  const L = spread.left;
  if (!L) {
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Top meta
  ctx.fillStyle = '#78716C';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText(L.kicker || '', 84, 114);
  ctx.textAlign = 'right';
  ctx.fillText(L.year || '', W - 84, 114);

  // Title
  ctx.textAlign = 'left';
  ctx.fillStyle = '#162032';
  ctx.font = `900 58px ${FONT}`;
  ctx.fillText(L.title, 84, 198);

  // Quote
  ctx.fillStyle = '#B84A27';
  ctx.font = `800 30px ${FONT}`;
  const afterQuote = wrapText(ctx, L.quote || '', 84, 256, W - 168, 42);

  // Artwork Frame (4:3 large print)
  const imgX = 84, imgY = Math.max(316, afterQuote + 18);
  const imgW = W - 168, imgH = Math.round(imgW * 0.72);
  ctx.save();
  drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 18);
  ctx.clip();
  const img = imgCache.get(L.image);
  if (img) {
    const scale = Math.max(imgW / img.width, imgH / img.height);
    const dw = img.width * scale;
    const dh = img.height * scale;
    ctx.drawImage(img, imgX + (imgW - dw) / 2, imgY + (imgH - dh) / 2, dw, dh);
  } else {
    ctx.fillStyle = '#162032';
    ctx.fillRect(imgX, imgY, imgW, imgH);
  }
  ctx.restore();

  // Crisp editorial border around artwork
  ctx.strokeStyle = '#162032';
  ctx.lineWidth = 4;
  drawRoundedRect(ctx, imgX, imgY, imgW, imgH, 18);
  ctx.stroke();

  // Description below artwork
  const descY = imgY + imgH + 56;
  ctx.fillStyle = '#292524';
  ctx.font = `600 30px ${FONT}`;
  wrapText(ctx, L.desc || L.caption || '', 84, descY, W - 168, 46);

  // Page footer
  ctx.fillStyle = '#78716C';
  ctx.font = `700 22px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText('1%의 미래 설계도 · I KNOW KUNG FU', 84, H - 72);
  ctx.textAlign = 'right';
  ctx.fillText(`PAGE ${String(pageNum).padStart(2, '0')}`, W - 84, H - 72);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function renderRightPage(spread, pageNum) {
  const W = 1024, H = 1360;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');
  drawPaperBase(ctx, W, H, false);

  const R = spread.right;
  if (!R) {
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  // Top kicker
  ctx.fillStyle = '#2F5D50';
  ctx.font = `800 24px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText(R.kicker || '', 84, 114);

  // Title
  ctx.fillStyle = '#162032';
  ctx.font = `900 46px ${FONT}`;
  const afterTitle = wrapText(ctx, R.title, 84, 188, W - 168, 58);

  if (spread.type === 'map') {
    let curY = afterTitle + 28;
    R.items.forEach(([num, mov, tech]) => {
      ctx.fillStyle = '#B84A27';
      ctx.font = `900 28px ${FONT}`;
      ctx.fillText(num, 84, curY);
      ctx.fillStyle = '#162032';
      ctx.font = `800 28px ${FONT}`;
      ctx.fillText(mov, 144, curY);
      ctx.fillStyle = '#2F5D50';
      ctx.font = `600 24px ${FONT}`;
      ctx.fillText('→ ' + tech, 144, curY + 36);
      curY += 98;
    });

    // Bottom tip
    ctx.fillStyle = 'rgba(197, 155, 73, 0.16)';
    drawRoundedRect(ctx, 84, H - 235, W - 168, 118, 14);
    ctx.fill();
    ctx.fillStyle = '#162032';
    ctx.font = `700 25px ${FONT}`;
    wrapText(ctx, R.tip, 110, H - 186, W - 220, 38);
  } else {
    // Subtitle
    ctx.fillStyle = '#2F5D50';
    ctx.font = `700 27px ${FONT}`;
    const afterSub = wrapText(ctx, R.sub || '', 84, afterTitle + 6, W - 168, 38);

    // 3D POP-UP STAGE ZONE (Reserved clear paper plinth in upper-middle so 3D popup never covers bottom text!)
    const zoneY = Math.max(296, afterSub + 22);
    const zoneH = 420;
    ctx.fillStyle = 'rgba(22, 32, 50, 0.04)';
    drawRoundedRect(ctx, 84, zoneY, W - 168, zoneH, 16);
    ctx.fill();
    ctx.strokeStyle = 'rgba(197, 155, 73, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([10, 8]);
    drawRoundedRect(ctx, 84, zoneY, W - 168, zoneH, 16);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(120, 113, 108, 0.65)';
    ctx.font = `700 20px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText('3D POP-UP DIORAMA STAGE', W / 2, zoneY + zoneH - 22);
    ctx.textAlign = 'left';

    // Bullets below the 3D stage
    let curY = zoneY + zoneH + 54;
    (R.bullets || []).forEach((b, i) => {
      ctx.fillStyle = i === 1 ? '#B84A27' : '#162032';
      ctx.font = i === 1 ? `800 27px ${FONT}` : `600 26px ${FONT}`;
      curY = wrapText(ctx, '• ' + b, 84, curY, W - 168, 38) + 12;
    });

    // Editorial Highlight Quote Box at bottom
    const tipY = H - 220;
    ctx.fillStyle = 'rgba(197, 155, 73, 0.18)';
    drawRoundedRect(ctx, 84, tipY, W - 168, 108, 12);
    ctx.fill();
    ctx.fillStyle = '#B84A27';
    ctx.fillRect(84, tipY, 8, 108);
    ctx.fillStyle = '#162032';
    ctx.font = `800 26px ${FONT}`;
    wrapText(ctx, R.tip || '', 112, tipY + 44, W - 216, 36);
  }

  // Page footer
  ctx.fillStyle = '#78716C';
  ctx.font = `700 22px ${FONT}`;
  ctx.textAlign = 'right';
  ctx.fillText(`PAGE ${String(pageNum).padStart(2, '0')}`, W - 84, H - 72);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
