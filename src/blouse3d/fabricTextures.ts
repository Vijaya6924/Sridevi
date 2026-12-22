import * as THREE from 'three';
import type {
  BorderFinishId,
  FabricId,
  SleeveBorderPatternId,
} from './types';

export interface FabricTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  metalnessMap: THREE.CanvasTexture;
  alphaMap: THREE.CanvasTexture | null;
  dispose: () => void;
}

function hash2d(x: number, y: number): number {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function makeCanvas(width = 512, height = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  anisotropy: number,
  repeatX = 2.8,
  repeatY = 2.8
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = Math.min(8, Math.max(1, anisotropy));
  tex.needsUpdate = true;
  return tex;
}

function drawJaalMotif(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  strokeStyle: string,
  fillStyle: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = strokeStyle;
  ctx.fillStyle = fillStyle;
  ctx.lineWidth = Math.max(1.3, r * 0.085);

  // Diamond vine frame
  ctx.beginPath();
  ctx.moveTo(0, -r * 1.45);
  ctx.quadraticCurveTo(r * 0.9, -r * 0.6, r * 1.45, 0);
  ctx.quadraticCurveTo(r * 0.9, r * 0.6, 0, r * 1.45);
  ctx.quadraticCurveTo(-r * 0.9, r * 0.6, -r * 1.45, 0);
  ctx.quadraticCurveTo(-r * 0.9, -r * 0.6, 0, -r * 1.45);
  ctx.stroke();

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.34, r * 0.16, r * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.15, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 2 + Math.PI / 4);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.78, r * 0.09, r * 0.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

/**
 * Generates physically based 512x512 CanvasTexture maps tailored to all 7 Indian fabrics.
 * Organza produces an alphaMap for genuine airy translucency.
 */
export function generateFabricTextures(
  fabricId: FabricId,
  colorHex: string,
  anisotropy: number
): FabricTextureSet {
  const size = 512;
  const [albedoC, aCtx] = makeCanvas(size, size);
  const [bumpC, bCtx] = makeCanvas(size, size);
  const [roughC, rCtx] = makeCanvas(size, size);
  const [metalC, mCtx] = makeCanvas(size, size);

  let alphaC: HTMLCanvasElement | null = null;
  let alCtx: CanvasRenderingContext2D | null = null;
  if (fabricId === 'organza') {
    [alphaC, alCtx] = makeCanvas(size, size);
    alCtx.fillStyle = 'rgb(122,122,122)';
    alCtx.fillRect(0, 0, size, size);
  }

  const baseColor = new THREE.Color(colorHex);
  const rBase = Math.round(baseColor.r * 255);
  const gBase = Math.round(baseColor.g * 255);
  const bBase = Math.round(baseColor.b * 255);

  aCtx.fillStyle = colorHex;
  aCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = 'rgb(128,128,128)';
  bCtx.fillRect(0, 0, size, size);

  const baseRoughGray =
    fabricId === 'velvet'
      ? 244
      : fabricId === 'raw-silk'
        ? 224
        : fabricId === 'cotton-silk'
          ? 186
          : fabricId === 'kanchipuram-silk'
            ? 84
            : fabricId === 'banarasi-silk'
              ? 94
              : fabricId === 'organza'
                ? 112
                : 102;
  rCtx.fillStyle = `rgb(${baseRoughGray},${baseRoughGray},${baseRoughGray})`;
  rCtx.fillRect(0, 0, size, size);

  mCtx.fillStyle = 'rgb(0,0,0)';
  mCtx.fillRect(0, 0, size, size);

  if (fabricId === 'kanchipuram-silk') {
    // Rich silk twill sheen lines + crisp diamond zari checks and gold buttis
    for (let y = 0; y < size; y += 2) {
      const lum = Math.sin(y * 0.6) * 9 + (hash2d(y, 1) - 0.5) * 9;
      aCtx.fillStyle = `rgba(${lum > 0 ? 255 : 0},${lum > 0 ? 248 : 0},${lum > 0 ? 230 : 0},${Math.abs(lum) / 210})`;
      aCtx.fillRect(0, y, size, 1);

      const bv = Math.round(128 + lum * 1.5);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(0, y, size, 1);
    }
    // Delicate thin gold zari warp threads giving unmistakable Kanchipuram richness
    for (let x = 0; x < size; x += 64) {
      aCtx.fillStyle = 'rgba(223,185,98,0.28)';
      aCtx.fillRect(x, 0, 1.5, size);
      mCtx.fillStyle = 'rgb(165,165,165)';
      mCtx.fillRect(x, 0, 1.5, size);
      rCtx.fillStyle = 'rgb(52,52,52)';
      rCtx.fillRect(x, 0, 1.5, size);
    }
    for (let y = 0; y < size; y += 64) {
      aCtx.fillStyle = 'rgba(223,185,98,0.24)';
      aCtx.fillRect(0, y, size, 1.5);
      mCtx.fillStyle = 'rgb(150,150,150)';
      mCtx.fillRect(0, y, size, 1.5);
    }
    // Gleaming small woven gold buttis
    const step = 64;
    for (let y = step / 2; y < size; y += step) {
      for (let x = step / 2; x < size; x += step) {
        const ox = ((Math.floor(y / step) % 2) * step) / 2;
        const cx = (x + ox) % size;
        aCtx.fillStyle = 'rgba(232,196,112,0.72)';
        aCtx.beginPath();
        aCtx.moveTo(cx, y - 5.5);
        aCtx.lineTo(cx + 4.5, y);
        aCtx.lineTo(cx, y + 5.5);
        aCtx.lineTo(cx - 4.5, y);
        aCtx.closePath();
        aCtx.fill();

        mCtx.fillStyle = 'rgb(225,225,225)';
        mCtx.beginPath();
        mCtx.arc(cx, y, 4.8, 0, Math.PI * 2);
        mCtx.fill();

        rCtx.fillStyle = 'rgb(48,48,48)';
        rCtx.beginPath();
        rCtx.arc(cx, y, 4.8, 0, Math.PI * 2);
        rCtx.fill();

        bCtx.fillStyle = 'rgb(220,220,220)';
        bCtx.beginPath();
        bCtx.arc(cx, y, 4.4, 0, Math.PI * 2);
        bCtx.fill();
      }
    }
  } else if (fabricId === 'soft-silk') {
    // Ultra-fine luminous satin weave
    for (let y = 0; y < size; y += 2) {
      const wave = Math.sin(y * 0.18) * 5;
      aCtx.fillStyle = `rgba(255,250,244,${0.025 + Math.max(0, wave) * 0.005})`;
      aCtx.fillRect(0, y, size, 1);
      const bv = Math.round(128 + wave * 0.9);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(0, y, size, 1);
    }
    const grad = aCtx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, 'rgba(255,255,255,0.08)');
    grad.addColorStop(0.5, 'rgba(0,0,0,0.03)');
    grad.addColorStop(1, 'rgba(255,255,255,0.08)');
    aCtx.fillStyle = grad;
    aCtx.fillRect(0, 0, size, size);
  } else if (fabricId === 'raw-silk') {
    // Tactile matte horizontal Tussar slubbing
    for (let y = 0; y < size; y += 2) {
      const rowNoise = hash2d(y, 11);
      aCtx.fillStyle =
        rowNoise > 0.5
          ? `rgba(255,245,228,${(rowNoise - 0.5) * 0.22})`
          : `rgba(18,12,10,${(0.5 - rowNoise) * 0.24})`;
      aCtx.fillRect(0, y, size, 2);

      const bv = Math.round(80 + rowNoise * 96);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(0, y, size, 2);
    }
    for (let i = 0; i < 520; i++) {
      const sx = hash2d(i, 2) * size;
      const sy = hash2d(i, 7) * size;
      const sw = 18 + hash2d(i, 19) * 95;
      const sh = 1.2 + hash2d(i, 23) * 2.4;
      const bright = hash2d(i, 29) > 0.42;
      aCtx.fillStyle = bright
        ? `rgba(${Math.min(255, rBase + 46)},${Math.min(255, gBase + 40)},${Math.min(255, bBase + 32)},0.4)`
        : `rgba(${Math.max(0, rBase - 38)},${Math.max(0, gBase - 35)},${Math.max(0, bBase - 30)},0.4)`;
      aCtx.fillRect(sx, sy, sw, sh);

      bCtx.fillStyle = bright ? 'rgb(220,220,220)' : 'rgb(60,60,60)';
      bCtx.fillRect(sx, sy, sw, sh);
    }
  } else if (fabricId === 'banarasi-silk') {
    // Rich silk ground with ornate gleaming gold zari jaal floral diamonds
    for (let y = 0; y < size; y += 2) {
      bCtx.fillStyle = y % 4 === 0 ? 'rgb(140,140,140)' : 'rgb(116,116,116)';
      bCtx.fillRect(0, y, size, 1);
    }
    const cell = 128;
    for (let row = -1; row <= 4; row++) {
      for (let col = -1; col <= 4; col++) {
        const cx = col * cell + (row % 2 === 0 ? 0 : cell / 2);
        const cy = row * (cell * 0.75);
        drawJaalMotif(aCtx, cx, cy, 38, 'rgba(227,191,104,0.78)', 'rgba(238,205,118,0.82)');
        drawJaalMotif(bCtx, cx, cy, 38, 'rgb(224,224,224)', 'rgb(242,242,242)');
        drawJaalMotif(mCtx, cx, cy, 38, 'rgb(235,235,235)', 'rgb(248,248,248)');
        drawJaalMotif(rCtx, cx, cy, 38, 'rgb(54,54,54)', 'rgb(44,44,44)');
      }
    }
  } else if (fabricId === 'cotton-silk') {
    // Crisp balanced handloom warp/weft cross-hatch
    for (let i = 0; i < size; i += 4) {
      const warpLight = hash2d(i, 41) > 0.5;
      aCtx.fillStyle = warpLight ? 'rgba(255,250,238,0.12)' : 'rgba(22,18,16,0.10)';
      aCtx.fillRect(i, 0, 2, size);
      bCtx.fillStyle = warpLight ? 'rgb(162,162,162)' : 'rgb(96,96,96)';
      bCtx.fillRect(i, 0, 2, size);

      const weftLight = hash2d(i, 53) > 0.5;
      aCtx.fillStyle = weftLight ? 'rgba(255,250,238,0.10)' : 'rgba(22,18,16,0.09)';
      aCtx.fillRect(0, i, size, 2);
      bCtx.fillStyle = weftLight ? 'rgb(154,154,154)' : 'rgb(100,100,100)';
      bCtx.fillRect(0, i, size, 2);
    }
  } else if (fabricId === 'velvet') {
    // Deep plush light-absorbing micro-pile velvet texture with subtle directional brush
    const imgData = aCtx.getImageData(0, 0, size, size);
    const bData = bCtx.getImageData(0, 0, size, size);
    const d = imgData.data;
    const bd = bData.data;
    for (let i = 0; i < d.length; i += 4) {
      const px = (i / 4) % size;
      const py = Math.floor(i / 4 / size);
      const n = hash2d(px, py) - 0.5;
      const brush = Math.sin((px + py * 0.4) * 0.032) * 0.09;
      const factor = 0.78 + brush + n * 0.16;
      d[i] = Math.max(0, Math.min(255, d[i] * factor));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] * factor));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] * factor));

      const bv = Math.max(0, Math.min(255, Math.round(128 + n * 95)));
      bd[i] = bv;
      bd[i + 1] = bv;
      bd[i + 2] = bv;
      bd[i + 3] = 255;
    }
    aCtx.putImageData(imgData, 0, 0);
    bCtx.putImageData(bData, 0, 0);
  } else if (fabricId === 'organza' && alCtx) {
    // Delicate translucent woven organza grid + dainty embroidered shimmer dots
    aCtx.fillStyle = colorHex;
    aCtx.fillRect(0, 0, size, size);
    for (let i = 0; i < size; i += 6) {
      aCtx.fillStyle = 'rgba(255,250,245,0.16)';
      aCtx.fillRect(i, 0, 1, size);
      aCtx.fillRect(0, i, size, 1);

      alCtx.fillStyle = 'rgb(215,215,215)';
      alCtx.fillRect(i, 0, 1.5, size);
      alCtx.fillRect(0, i, size, 1.5);

      bCtx.fillStyle = 'rgb(156,156,156)';
      bCtx.fillRect(i, 0, 1, size);
      bCtx.fillRect(0, i, size, 1);
    }
    for (let y = 32; y < size; y += 64) {
      for (let x = 32; x < size; x += 64) {
        const cx = x + ((Math.floor(y / 64) % 2) * 32);
        aCtx.fillStyle = 'rgba(244,218,162,0.55)';
        aCtx.beginPath();
        aCtx.arc(cx % size, y, 3, 0, Math.PI * 2);
        aCtx.fill();

        alCtx.fillStyle = 'rgb(255,255,255)';
        alCtx.beginPath();
        alCtx.arc(cx % size, y, 3.6, 0, Math.PI * 2);
        alCtx.fill();

        mCtx.fillStyle = 'rgb(190,190,190)';
        mCtx.beginPath();
        mCtx.arc(cx % size, y, 3.6, 0, Math.PI * 2);
        mCtx.fill();
      }
    }
  }

  const repeat = fabricId === 'banarasi-silk' ? 2.2 : fabricId === 'organza' ? 3.8 : 3.0;
  const map = configureTexture(albedoC, true, anisotropy, repeat, repeat);
  const bumpMap = configureTexture(bumpC, false, anisotropy, repeat, repeat);
  const roughnessMap = configureTexture(roughC, false, anisotropy, repeat, repeat);
  const metalnessMap = configureTexture(metalC, false, anisotropy, repeat, repeat);
  const alphaMap = alphaC ? configureTexture(alphaC, false, anisotropy, repeat, repeat) : null;

  return {
    map,
    bumpMap,
    roughnessMap,
    metalnessMap,
    alphaMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
      roughnessMap.dispose();
      metalnessMap.dispose();
      alphaMap?.dispose();
    },
  };
}

export function generateBorderTexture(
  border: BorderFinishId,
  pattern: SleeveBorderPatternId,
  anisotropy: number
): THREE.CanvasTexture {
  const width = 512;
  const height = 128;
  const [canvas, ctx] = makeCanvas(width, height);

  const primary =
    border === 'silver' ? '#D6DBE2' : border === 'temple-gold' ? '#C79B3B' : '#DFB962';
  const secondary = border === 'silver' ? '#8F97A3' : '#7D581B';

  const grad = ctx.createLinearGradient(0, 0, 0, height);
  grad.addColorStop(0, secondary);
  grad.addColorStop(0.2, primary);
  grad.addColorStop(0.5, '#FFF3CC');
  grad.addColorStop(0.8, primary);
  grad.addColorStop(1, secondary);
  ctx.fillStyle = border === 'silver' ? '#C2C9D2' : grad;
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = 'rgba(0,0,0,0.16)';
  ctx.fillRect(0, 10, width, 4);
  ctx.fillRect(0, height - 14, width, 4);

  if (pattern === 'temple' || border === 'temple-gold') {
    ctx.fillStyle = secondary;
    for (let x = 0; x < width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, height - 18);
      ctx.lineTo(x + 16, 20);
      ctx.lineTo(x + 32, height - 18);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = '#FFF5D6';
    ctx.lineWidth = 2;
    for (let x = 0; x < width; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x + 5, height - 22);
      ctx.lineTo(x + 16, 36);
      ctx.lineTo(x + 27, height - 22);
      ctx.stroke();
    }
  } else if (pattern === 'floral') {
    for (let x = 32; x < width; x += 64) {
      drawJaalMotif(ctx, x, height / 2, 22, secondary, '#FFF0C2');
    }
  } else if (pattern === 'zari-line') {
    ctx.fillStyle = secondary;
    ctx.fillRect(0, 34, width, 6);
    ctx.fillRect(0, height - 40, width, 6);
    ctx.fillStyle = '#FFF6DA';
    for (let x = 12; x < width; x += 24) {
      ctx.beginPath();
      ctx.arc(x, height / 2, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(3, 1);
  tex.anisotropy = Math.min(8, Math.max(1, anisotropy));
  tex.needsUpdate = true;
  return tex;
}

export function generateSheerNetTexture(anisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  ctx.fillStyle = 'rgb(96,96,96)';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgb(225,225,225)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < size; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgb(255,255,255)';
  for (let y = 16; y < size; y += 32) {
    for (let x = 16; x < size; x += 32) {
      ctx.beginPath();
      ctx.arc(x + ((y / 32) % 2) * 16, y, 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  tex.anisotropy = Math.min(8, Math.max(1, anisotropy));
  tex.needsUpdate = true;
  return tex;
}

export function generateContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const [canvas, ctx] = makeCanvas(size, size);
  const g = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.04,
    size / 2,
    size / 2,
    size * 0.48
  );
  g.addColorStop(0, 'rgba(35,21,24,0.34)');
  g.addColorStop(0.45, 'rgba(35,21,24,0.14)');
  g.addColorStop(1, 'rgba(35,21,24,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
