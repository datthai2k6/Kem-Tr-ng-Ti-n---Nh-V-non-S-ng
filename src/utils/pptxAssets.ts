export interface LoadedImageAsset {
  dataUrl: string;
  width: number;
  height: number;
}

export interface RectInches {
  x: number;
  y: number;
  w: number;
  h: number;
}

const imageElementCache = new Map<string, Promise<HTMLImageElement>>();
const processedDataCache = new Map<string, Promise<LoadedImageAsset>>();

function loadImageElement(src: string): Promise<HTMLImageElement> {
  const existing = imageElementCache.get(src);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image asset: ${src}`));
    img.src = src;
  });

  imageElementCache.set(src, promise);
  return promise;
}

export interface ImageTransformOptions {
  mode?: 'contain' | 'cover';
  targetAspect?: number;
  focusX?: number;
  focusY?: number;
  cropRect?: {
    x: number;
    y: number;
    w: number;
    h: number;
  };
  grayscale?: boolean;
  knockoutWhite?: boolean;
  knockoutBlack?: boolean;
  trimTransparent?: boolean;
  opacity?: number;
  borderRadiusPx?: number;
  maxDimension?: number;
}

export async function preparePptxImage(
  src: string,
  options: ImageTransformOptions = {}
): Promise<LoadedImageAsset> {
  const cacheKey = JSON.stringify({ src, ...options });
  const existing = processedDataCache.get(cacheKey);
  if (existing) return existing;

  const task = (async () => {
    const img = await loadImageElement(src);
    const natW = img.naturalWidth || img.width || 800;
    const natH = img.naturalHeight || img.height || 600;

    const mode = options.mode ?? 'contain';
    const maxDim = options.maxDimension ?? 1400;

    let sx = 0;
    let sy = 0;
    let sw = natW;
    let sh = natH;

    if (options.cropRect) {
      sx = Math.max(0, Math.round(natW * options.cropRect.x));
      sy = Math.max(0, Math.round(natH * options.cropRect.y));
      sw = Math.max(1, Math.min(natW - sx, Math.round(natW * options.cropRect.w)));
      sh = Math.max(1, Math.min(natH - sy, Math.round(natH * options.cropRect.h)));
    }

    if (mode === 'cover' && options.targetAspect && options.targetAspect > 0) {
      const natAspect = sw / sh;
      const targetAspect = options.targetAspect;
      const focusX = options.focusX ?? 0.5;
      const focusY = options.focusY ?? 0.5;

      if (natAspect > targetAspect) {
        const nextSw = Math.round(sh * targetAspect);
        sx += Math.round((sw - nextSw) * focusX);
        sw = nextSw;
      } else if (natAspect < targetAspect) {
        const nextSh = Math.round(sw / targetAspect);
        sy += Math.round((sh - nextSh) * focusY);
        sh = nextSh;
      }
    }

    const scale = Math.min(1, maxDim / Math.max(sw, sh));
    const outW = Math.max(1, Math.round(sw * scale));
    const outH = Math.max(1, Math.round(sh * scale));

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('2D Canvas context unavailable for PPTX export.');
    }

    if (options.borderRadiusPx && options.borderRadiusPx > 0) {
      const r = Math.min(options.borderRadiusPx, outW / 2, outH / 2);
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(outW - r, 0);
      ctx.quadraticCurveTo(outW, 0, outW, r);
      ctx.lineTo(outW, outH - r);
      ctx.quadraticCurveTo(outW, outH, outW - r, outH);
      ctx.lineTo(r, outH);
      ctx.quadraticCurveTo(0, outH, 0, outH - r);
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.closePath();
      ctx.clip();
    }

    ctx.globalAlpha = options.opacity ?? 1;
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);

    if (options.grayscale || options.knockoutWhite || options.knockoutBlack) {
      const imgData = ctx.getImageData(0, 0, outW, outH);
      const data = imgData.data;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        if (options.knockoutWhite && a > 0) {
          const minCh = Math.min(r, g, b);
          if (minCh >= 242) {
            data[i + 3] = 0;
            continue;
          } else if (minCh >= 225) {
            const factor = (242 - minCh) / 17;
            data[i + 3] = Math.round(a * Math.max(0, Math.min(1, factor)));
          }
        }

        if (options.knockoutBlack && a > 0) {
          const maxCh = Math.max(r, g, b);
          if (maxCh <= 24) {
            data[i + 3] = 0;
            continue;
          } else if (maxCh < 120) {
            const factor = (maxCh - 24) / 96;
            data[i + 3] = Math.round(a * Math.max(0, Math.min(1, factor)));
            data[i] = 255;
            data[i + 1] = 255;
            data[i + 2] = 255;
          } else {
            data[i] = 255;
            data[i + 1] = 255;
            data[i + 2] = 255;
          }
        }

        if (options.grayscale) {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const contrasted = Math.max(
            0,
            Math.min(255, Math.round((lum - 128) * 1.12 + 128))
          );
          data[i] = contrasted;
          data[i + 1] = contrasted;
          data[i + 2] = contrasted;
        }
      }

      ctx.putImageData(imgData, 0, 0);
    }

    if (options.trimTransparent) {
      const imgData = ctx.getImageData(0, 0, outW, outH);
      const data = imgData.data;
      let minX = outW;
      let minY = outH;
      let maxX = -1;
      let maxY = -1;
      for (let y = 0; y < outH; y++) {
        for (let x = 0; x < outW; x++) {
          const a = data[(y * outW + x) * 4 + 3];
          if (a > 12) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX >= minX && maxY >= minY) {
        const trimW = maxX - minX + 1;
        const trimH = maxY - minY + 1;
        const trimmed = document.createElement('canvas');
        trimmed.width = trimW;
        trimmed.height = trimH;
        const tCtx = trimmed.getContext('2d');
        if (tCtx) {
          tCtx.drawImage(canvas, minX, minY, trimW, trimH, 0, 0, trimW, trimH);
          return {
            dataUrl: trimmed.toDataURL('image/png'),
            width: trimW,
            height: trimH,
          };
        }
      }
    }

    return {
      dataUrl: canvas.toDataURL('image/png'),
      width: outW,
      height: outH,
    };
  })();

  processedDataCache.set(cacheKey, task);
  return task;
}

export function fitContainRect(
  box: RectInches,
  assetWidth: number,
  assetHeight: number
): RectInches {
  const imgAspect = assetWidth / Math.max(1, assetHeight);
  const boxAspect = box.w / Math.max(0.001, box.h);

  if (imgAspect > boxAspect) {
    const w = box.w;
    const h = w / imgAspect;
    return {
      x: box.x,
      y: box.y + (box.h - h) / 2,
      w,
      h,
    };
  }

  const h = box.h;
  const w = h * imgAspect;
  return {
    x: box.x + (box.w - w) / 2,
    y: box.y,
    w,
    h,
  };
}

let cachedBackdropDataUrl: Promise<string> | null = null;

export function getHanoiBackdropPng(): Promise<string> {
  if (cachedBackdropDataUrl) return cachedBackdropDataUrl;

  cachedBackdropDataUrl = new Promise<string>((resolve, reject) => {
    const svgMarkup = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 220" width="1920" height="293">
        <g fill="none" stroke="#1F2419" stroke-opacity="0.09" stroke-width="1.8">
          <path d="M0 210 H1440" />
          <path d="M40 210 V95 L80 65 L120 95 V210 M55 120 H105 V165 H55 Z M65 180 H95 V210" />
          <path d="M135 210 V75 H265 V210 M135 110 H265 M155 88 H185 V105 H155 Z M215 88 H245 V105 H215 Z" />
          <path d="M155 130 A14 14 0 0 1 183 130 V168 H155 Z M190 130 A14 14 0 0 1 218 130 V168 H190 Z M225 130 A14 14 0 0 1 253 130 V168 H225 Z" />
          <path d="M290 210 V100 L335 78 L380 100 V210 M310 125 H360 V175 H310 Z" />
          <path d="M420 210 V82 H590 V210 M420 116 H590 M442 135 A16 16 0 0 1 474 135 V178 H442 Z M490 135 A16 16 0 0 1 522 135 V178 H490 Z M538 135 A16 16 0 0 1 570 135 V178 H538 Z" />
          <path d="M620 210 V105 H740 V210 M645 125 H715 V165 H645 Z" />
          <path d="M770 210 V70 L830 50 L890 70 V210 M795 95 H865 V140 H795 Z M805 160 H855 V210" />
          <path d="M920 210 V92 H1090 V210 M920 125 H1090 M945 142 H985 V182 H945 Z M1025 142 H1065 V182 H1025 Z" />
          <path d="M1125 210 V85 L1185 60 L1245 85 V210 M1150 108 H1220 V152 H1150 Z" />
          <path d="M1275 210 V100 H1410 V210 M1295 125 H1390 V170 H1295 Z" />
        </g>
      </svg>
    `.trim();

    const svgBlob = new Blob([svgMarkup], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 1920;
      canvas.height = 293;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        URL.revokeObjectURL(url);
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.drawImage(img, 0, 0);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to render backdrop SVG'));
    };
    img.src = url;
  });

  return cachedBackdropDataUrl;
}
