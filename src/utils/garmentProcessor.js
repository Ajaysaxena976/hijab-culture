import {
  SHEET_FRONT_W,
  SHEET_SIDE_W,
  TARGET_GARMENT_SHEET_H,
} from '../constants/products.js';

export function buildProcessedViews(img, piece) {
  const workW = 540;
  const workH = Math.round((img.naturalHeight / img.naturalWidth) * workW) || 720;

  const workCanvas = document.createElement('canvas');
  workCanvas.width = workW;
  workCanvas.height = workH;
  const ctx = workCanvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, workW, workH);

  const imgData = ctx.getImageData(0, 0, workW, workH);
  const data = imgData.data;

  // Average background color from the four corners
  const corners = [
    2 * workW + 2,
    2 * workW + (workW - 3),
    (workH - 3) * workW + 2,
    (workH - 3) * workW + (workW - 3),
  ];
  let bgR = 0;
  let bgG = 0;
  let bgB = 0;
  for (let i = 0; i < corners.length; i++) {
    const idx = corners[i] * 4;
    bgR += data[idx];
    bgG += data[idx + 1];
    bgB += data[idx + 2];
  }
  bgR /= 4;
  bgG /= 4;
  bgB /= 4;

  const isBgLike = (pIdx) => {
    const o = pIdx * 4;
    const r = data[o];
    const g = data[o + 1];
    const b = data[o + 2];
    const dr = r - bgR;
    const dg = g - bgG;
    const db = b - bgB;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    return dist < 24 && luma > 224 && chroma < 18;
  };

  // Edge-connected BFS flood fill so white interior details on ivory pieces stay intact
  const bgMask = new Uint8Array(workW * workH);
  const queue = new Int32Array(workW * workH);
  let head = 0;
  let tail = 0;

  const tryPush = (x, y) => {
    if (x < 0 || x >= workW || y < 0 || y >= workH) return;
    const p = y * workW + x;
    if (bgMask[p]) return;
    if (isBgLike(p)) {
      bgMask[p] = 1;
      queue[tail++] = p;
    }
  };

  for (let x = 0; x < workW; x++) {
    tryPush(x, 0);
    tryPush(x, workH - 1);
  }
  for (let y = 1; y < workH - 1; y++) {
    tryPush(0, y);
    tryPush(workW - 1, y);
  }

  // Also clear small enclosed pockets inside the brass hook arc / hanger neck
  const hookMinX = Math.floor(workW * 0.43);
  const hookMaxX = Math.ceil(workW * 0.57);
  const hookMaxY = Math.floor(workH * 0.2);
  for (let y = Math.floor(workH * 0.04); y < hookMaxY; y++) {
    for (let x = hookMinX; x < hookMaxX; x++) {
      const p = y * workW + x;
      if (!bgMask[p]) {
        const o = p * 4;
        const dr = data[o] - bgR;
        const dg = data[o + 1] - bgG;
        const db = data[o + 2] - bgB;
        const dist = Math.sqrt(dr * dr + dg * dg + db * db);
        const luma = 0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2];
        const chroma =
          Math.max(data[o], data[o + 1], data[o + 2]) -
          Math.min(data[o], data[o + 1], data[o + 2]);
        if (dist < 14 && luma > 236 && chroma < 10) {
          bgMask[p] = 1;
          queue[tail++] = p;
        }
      }
    }
  }

  while (head < tail) {
    const p = queue[head++];
    const x = p % workW;
    const y = (p - x) / workW;
    if (x > 0) tryPush(x - 1, y);
    if (x < workW - 1) tryPush(x + 1, y);
    if (y > 0) tryPush(x, y - 1);
    if (y < workH - 1) tryPush(x, y + 1);
  }

  // Apply transparency and 1px soft alpha feather on silhouette edges
  for (let y = 0; y < workH; y++) {
    for (let x = 0; x < workW; x++) {
      const p = y * workW + x;
      const o = p * 4;
      if (bgMask[p]) {
        data[o + 3] = 0;
      } else {
        let bgNeighbors = 0;
        if (x > 0 && bgMask[p - 1]) bgNeighbors++;
        if (x < workW - 1 && bgMask[p + 1]) bgNeighbors++;
        if (y > 0 && bgMask[p - workW]) bgNeighbors++;
        if (y < workH - 1 && bgMask[p + workW]) bgNeighbors++;
        if (bgNeighbors > 0) {
          data[o + 3] = Math.round(255 * (1 - bgNeighbors * 0.16));
        }
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);

  // Measure hook tip (topY), hook center (hookX), and garment bottom (bottomY)
  let topY = workH;
  let bottomY = 0;
  let minX = workW;
  let maxX = 0;

  for (let y = 0; y < workH; y++) {
    for (let x = 0; x < workW; x++) {
      const a = data[(y * workW + x) * 4 + 3];
      if (a > 60) {
        if (y < topY && x >= workW * 0.38 && x <= workW * 0.62) topY = y;
        if (y > bottomY) bottomY = y;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }

  if (topY >= bottomY) {
    topY = 0;
    bottomY = workH - 1;
  }

  let hookSumX = 0;
  let hookCount = 0;
  const hookScanEnd = Math.min(workH - 1, topY + Math.round(workH * 0.04));
  for (let y = topY; y <= hookScanEnd; y++) {
    for (let x = Math.floor(workW * 0.42); x <= Math.ceil(workW * 0.58); x++) {
      if (data[(y * workW + x) * 4 + 3] > 60) {
        hookSumX += x;
        hookCount++;
      }
    }
  }
  const hookX = hookCount > 0 ? hookSumX / hookCount : workW / 2;

  // Normalize garment height into virtual sheet coordinates (h ~ 885)
  const rawSpanH = Math.max(100, bottomY - topY);
  const normScale = TARGET_GARMENT_SHEET_H / rawSpanH;
  const frontW = SHEET_FRONT_W;
  const sheetH = TARGET_GARMENT_SHEET_H + 6;

  // 1. FRONT VIEW CANVAS
  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = frontW;
  frontCanvas.height = sheetH;
  const fCtx = frontCanvas.getContext('2d');
  const drawW = workW * normScale;
  const drawH = workH * normScale;
  const drawX = frontW / 2 - hookX * normScale;
  const drawY = -topY * normScale;
  fCtx.drawImage(workCanvas, drawX, drawY, drawW, drawH);

  // 2. BACK VIEW CANVAS (tailored couture rear drape with high-collar back closure)
  const backCanvas = document.createElement('canvas');
  backCanvas.width = frontW;
  backCanvas.height = sheetH;
  const bCtx = backCanvas.getContext('2d');
  bCtx.save();
  bCtx.translate(frontW, 0);
  bCtx.scale(-1, 1);
  bCtx.drawImage(frontCanvas, 0, 0);
  bCtx.restore();

  bCtx.save();
  bCtx.globalCompositeOperation = 'source-atop';
  const backNeckGrad = bCtx.createRadialGradient(
    frontW / 2,
    82,
    8,
    frontW / 2,
    92,
    56
  );
  backNeckGrad.addColorStop(0, 'rgba(18, 14, 12, 0.24)');
  backNeckGrad.addColorStop(1, 'rgba(18, 14, 12, 0)');
  bCtx.fillStyle = backNeckGrad;
  bCtx.fillRect(frontW / 2 - 70, 52, 140, 120);

  const seamGrad = bCtx.createLinearGradient(frontW / 2 - 14, 0, frontW / 2 + 14, 0);
  seamGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  seamGrad.addColorStop(0.47, 'rgba(15, 12, 10, 0.14)');
  seamGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
  seamGrad.addColorStop(0.53, 'rgba(15, 12, 10, 0.14)');
  seamGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  bCtx.fillStyle = seamGrad;
  bCtx.fillRect(frontW / 2 - 14, 95, 28, sheetH - 110);
  bCtx.restore();

  // 3. SIDE-ON VIEW CANVAS (strict edge-on drape hanging on dark walnut hanger + brass hook)
  const sideCanvas = document.createElement('canvas');
  sideCanvas.width = SHEET_SIDE_W;
  sideCanvas.height = sheetH;
  const sCtx = sideCanvas.getContext('2d');
  const cx = SHEET_SIDE_W / 2;

  const sampleSrcX = frontW / 2 - 58;
  const sampleSrcW = 116;
  const drapeTop = 74;
  const drapeH = TARGET_GARMENT_SHEET_H - drapeTop - 4;
  const profileW = piece.drapeWidth || 64;

  sCtx.save();
  sCtx.beginPath();
  sCtx.moveTo(cx - profileW * 0.24, drapeTop);
  sCtx.bezierCurveTo(
    cx - profileW * 0.52,
    drapeTop + drapeH * 0.25,
    cx - profileW * 0.56,
    drapeTop + drapeH * 0.72,
    cx - profileW * 0.46,
    drapeTop + drapeH
  );
  sCtx.quadraticCurveTo(
    cx,
    drapeTop + drapeH + 5,
    cx + profileW * 0.46,
    drapeTop + drapeH
  );
  sCtx.bezierCurveTo(
    cx + profileW * 0.54,
    drapeTop + drapeH * 0.72,
    cx + profileW * 0.48,
    drapeTop + drapeH * 0.25,
    cx + profileW * 0.24,
    drapeTop
  );
  sCtx.closePath();
  sCtx.clip();

  sCtx.drawImage(
    frontCanvas,
    sampleSrcX,
    drapeTop + 16,
    sampleSrcW,
    drapeH - 16,
    cx - profileW * 0.56,
    drapeTop,
    profileW * 1.12,
    drapeH + 6
  );

  const foldShade = sCtx.createLinearGradient(
    cx - profileW * 0.54,
    0,
    cx + profileW * 0.54,
    0
  );
  foldShade.addColorStop(0, 'rgba(18, 14, 11, 0.28)');
  foldShade.addColorStop(0.28, 'rgba(255, 252, 246, 0.08)');
  foldShade.addColorStop(0.55, 'rgba(18, 14, 11, 0.12)');
  foldShade.addColorStop(0.82, 'rgba(255, 250, 242, 0.06)');
  foldShade.addColorStop(1, 'rgba(18, 14, 11, 0.34)');
  sCtx.fillStyle = foldShade;
  sCtx.fillRect(cx - profileW * 0.6, drapeTop, profileW * 1.2, drapeH + 10);
  sCtx.restore();

  // Brass hook stem + curve
  sCtx.strokeStyle = '#B89A64';
  sCtx.lineWidth = 3.2;
  sCtx.lineCap = 'round';
  sCtx.beginPath();
  sCtx.arc(cx, 13, 10.5, Math.PI * 0.92, Math.PI * 2.15, false);
  sCtx.stroke();

  sCtx.beginPath();
  sCtx.moveTo(cx, 23.5);
  sCtx.lineTo(cx, 44);
  sCtx.stroke();

  sCtx.strokeStyle = 'rgba(248, 235, 198, 0.72)';
  sCtx.lineWidth = 1.1;
  sCtx.beginPath();
  sCtx.arc(cx - 0.8, 12.5, 9.6, Math.PI * 1.05, Math.PI * 1.8, false);
  sCtx.stroke();

  // Slim side-profile dark walnut wooden hanger bar
  const woodGrad = sCtx.createLinearGradient(cx - 13, 44, cx + 13, 80);
  woodGrad.addColorStop(0, '#5A3A28');
  woodGrad.addColorStop(0.5, '#3E2518');
  woodGrad.addColorStop(1, '#26150D');
  sCtx.fillStyle = woodGrad;
  sCtx.beginPath();
  sCtx.roundRect(cx - 10, 42, 20, 36, 6);
  sCtx.fill();

  return {
    frontUrl: frontCanvas.toDataURL('image/png'),
    backUrl: backCanvas.toDataURL('image/png'),
    sideUrl: sideCanvas.toDataURL('image/png'),
    height: TARGET_GARMENT_SHEET_H,
  };
}

export function loadSingleGarment(piece) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = async () => {
      try {
        if (img.decode) await img.decode();
      } catch {
        // decode fallback
      }
      resolve(buildProcessedViews(img, piece));
    };
    img.onerror = () => {
      resolve({
        frontUrl: piece.src,
        backUrl: piece.src,
        sideUrl: piece.src,
        height: TARGET_GARMENT_SHEET_H,
      });
    };
    img.src = piece.src;
  });
}
