/**
 * Client-side selective HSL fabric recolorer.
 * Shifts ONLY the dyed saree fabric hue band while preserving:
 * - Natural Indian skin tones (warm amber-brown hues ~14°–42°)
 * - Metallic gold zari weave & borders (warm gold ~38°–56°)
 * - Neutral off-white ivory studio backgrounds (low saturation)
 * - Dark hair, eyes, and silver stone-work highlights
 *
 * Results are cached in memory per (baseSrc + colorKey) so switching
 * colour thumbnails is instantaneous after the first render.
 */

export interface FabricRecolorSpec {
  /** Center hue of the saree fabric in the base studio photo (0–360) */
  sourceHue: number;
  /** Half-width of the fabric hue band (degrees) */
  hueWindow: number;
  /** Soft feather margin outside the hue window (degrees) */
  hueFeather: number;
  /** Target hue in degrees (0–360) */
  targetHue: number;
  /** Multiplier or target override for fabric saturation (0–2.2) */
  satScale: number;
  /** Target minimum saturation clamp for rich dyes (optional 0–1) */
  targetSat?: number;
  /** Strength to blend hue towards targetSat instead of pure scaling (0–1) */
  satMix?: number;
  /** Brightness / lightness multiplier (0.25–1.9) */
  lightScale: number;
  /** Minimum pixel saturation required to be treated as dyed fabric (protects ivory BG & silver) */
  minSat?: number;
  /** Maximum lightness allowed to be treated as fabric (protects white highlights) */
  maxLight?: number;
  /** Minimum lightness allowed (protects hair/shadows) */
  minLight?: number;
  /** Skip recoloring and use the pristine original studio image */
  isOriginal?: boolean;
}

const dataUrlCache = new Map<string, string>();
const inFlightCache = new Map<string, Promise<string>>();
const imageElementCache = new Map<string, Promise<HTMLImageElement>>();

function rgbToHsl(r: number, g: number, b: number): [number, number, number] {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) {
    return [0, 0, l];
  }
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h = 0;
  switch (max) {
    case r:
      h = (g - b) / d + (g < b ? 6 : 0);
      break;
    case g:
      h = (b - r) / d + 2;
      break;
    default:
      h = (r - g) / d + 4;
      break;
  }
  h *= 60;
  return [h, s, l];
}

function hue2rgb(p: number, q: number, t: number): number {
  let tt = t;
  if (tt < 0) tt += 1;
  if (tt > 1) tt -= 1;
  if (tt < 1 / 6) return p + (q - p) * 6 * tt;
  if (tt < 1 / 2) return q;
  if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
  return p;
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const hn = ((h % 360) + 360) % 360 / 360;
  if (s === 0) {
    return [l, l, l];
  }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    hue2rgb(p, q, hn + 1 / 3),
    hue2rgb(p, q, hn),
    hue2rgb(p, q, hn - 1 / 3),
  ];
}

function hueDistance(a: number, b: number): number {
  const diff = Math.abs(a - b) % 360;
  return diff > 180 ? 360 - diff : diff;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  const existing = imageElementCache.get(src);
  if (existing) return existing;

  const promise = new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = (err) => {
      imageElementCache.delete(src);
      reject(err);
    };
    img.src = src;
  });
  imageElementCache.set(src, promise);
  return promise;
}

function buildCacheKey(baseSrc: string, colorKey: string, spec?: FabricRecolorSpec): string {
  if (!spec) return `${baseSrc}::${colorKey}`;
  return `${baseSrc}::${colorKey}::${spec.targetHue}_${spec.targetSat ?? "x"}_${spec.satScale}_${spec.lightScale}`;
}

export function getCachedRecoloredUrl(
  baseSrc: string,
  colorKey: string,
  spec?: FabricRecolorSpec
): string | undefined {
  return dataUrlCache.get(buildCacheKey(baseSrc, colorKey, spec));
}

export async function recolorSareeImage(
  baseSrc: string,
  colorKey: string,
  spec: FabricRecolorSpec
): Promise<string> {
  if (spec.isOriginal) {
    return baseSrc;
  }

  const cacheKey = buildCacheKey(baseSrc, colorKey, spec);
  const cached = dataUrlCache.get(cacheKey);
  if (cached) return cached;

  const pending = inFlightCache.get(cacheKey);
  if (pending) return pending;

  const task = (async () => {
    try {
      const img = await loadImage(baseSrc);
      const maxDim = 920;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
      const width = Math.max(1, Math.round(img.naturalWidth * scale));
      const height = Math.max(1, Math.round(img.naturalHeight * scale));

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return baseSrc;

      ctx.drawImage(img, 0, 0, width, height);
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;

      const minSat = spec.minSat ?? 0.14;
      const maxLight = spec.maxLight ?? 0.88;
      const minLight = spec.minLight ?? 0.05;
      const satMix = spec.satMix ?? 0.55;

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i] / 255;
        const g = data[i + 1] / 255;
        const b = data[i + 2] / 255;

        const [h, s, l] = rgbToHsl(r, g, b);

        // Quick rejection for studio ivory background, black hair, and bright white highlights
        if (s < minSat * 0.7 || l > maxLight + 0.06 || l < minLight * 0.6) {
          continue;
        }

        const dist = hueDistance(h, spec.sourceHue);
        if (dist > spec.hueWindow + spec.hueFeather) {
          continue;
        }

        // Smooth feather mask across hue boundary
        const hueMask =
          dist <= spec.hueWindow
            ? 1
            : 1 - smoothstep(spec.hueWindow, spec.hueWindow + spec.hueFeather, dist);

        // Smooth saturation mask so desaturated border threads & stone-work edges stay natural
        const satMask = smoothstep(minSat * 0.7, minSat * 1.45, s);

        // Protect bright metallic gold zari & sheer ivory fringes
        const lightMask =
          smoothstep(minLight * 0.6, minLight * 1.6, l) *
          (1 - smoothstep(maxLight - 0.1, maxLight + 0.06, l));

        const weight = hueMask * satMask * lightMask;
        if (weight <= 0.01) continue;

        // Calculate target fabric HSL while preserving weave shading & silk sheen
        const relHueShift = ((h - spec.sourceHue + 540) % 360) - 180;
        const newH = (spec.targetHue + relHueShift * 0.25 + 360) % 360;

        let newS = s * spec.satScale;
        if (typeof spec.targetSat === "number") {
          newS = newS * (1 - satMix) + spec.targetSat * satMix;
        }
        newS = Math.max(0, Math.min(0.95, newS));

        // Preserve relative highlights and deep pleat folds with a gentle luminance curve
        let newL = l * spec.lightScale;
        // Prevent extreme washout or crushed black folds
        if (spec.lightScale > 1.05) {
          newL = Math.min(0.9, l + (newL - l) * (1 - l * 0.45));
        } else if (spec.lightScale < 0.95) {
          newL = Math.max(0.06, newL);
        }

        const [nr, ng, nb] = hslToRgb(newH, newS, newL);
        const rr = r * (1 - weight) + nr * weight;
        const gg = g * (1 - weight) + ng * weight;
        const bb = b * (1 - weight) + nb * weight;

        data[i] = Math.round(Math.max(0, Math.min(255, rr * 255)));
        data[i + 1] = Math.round(Math.max(0, Math.min(255, gg * 255)));
        data[i + 2] = Math.round(Math.max(0, Math.min(255, bb * 255)));
      }

      ctx.putImageData(imageData, 0, 0);
      const url = canvas.toDataURL("image/jpeg", 0.88);
      dataUrlCache.set(cacheKey, url);
      return url;
    } catch {
      return baseSrc;
    } finally {
      inFlightCache.delete(cacheKey);
    }
  })();

  inFlightCache.set(cacheKey, task);
  return task;
}
