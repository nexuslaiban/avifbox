import type { Gamut, ToneMode } from './types';

// HDR (PQ / HLG) to 8-bit SDR.
//
// 1. Transfer function -> absolute display light in nits.
// 2. Source primaries -> output gamut (sRGB or Display P3), colours outside it pulled toward grey.
// 3. Highlights compressed with the BT.2390 knee so the image's own peak lands on SDR white
//    (203 nits, BT.2408). Everything below the knee is left exactly as mastered.
// 4. sRGB transfer curve, 8 bits.

export const SDR_WHITE = 203;
const HLG_PEAK = 1000;
const HLG_GAMMA = 1.2;

export interface HdrImage {
  /** RGBA, 16 bits per channel, still encoded with the source transfer function. */
  data: Uint16Array;
  width: number;
  height: number;
  transfer: 'pq' | 'hlg';
  /** CICP colour primaries of the source. */
  primaries: number;
}

// ---- transfer functions ----

const PQ_M1 = 2610 / 16384;
const PQ_M2 = (2523 / 4096) * 128;
const PQ_C1 = 3424 / 4096;
const PQ_C2 = (2413 / 4096) * 32;
const PQ_C3 = (2392 / 4096) * 32;

/** SMPTE ST 2084 EOTF: signal in [0, 1] to nits. */
export function pqToNits(signal: number): number {
  const p = Math.max(signal, 0) ** (1 / PQ_M2);
  return 10000 * (Math.max(p - PQ_C1, 0) / (PQ_C2 - PQ_C3 * p)) ** (1 / PQ_M1);
}

export function nitsToPq(nits: number): number {
  const y = (Math.max(nits, 0) / 10000) ** PQ_M1;
  return ((PQ_C1 + PQ_C2 * y) / (1 + PQ_C3 * y)) ** PQ_M2;
}

const HLG_A = 0.17883277;
const HLG_B = 0.28466892;
const HLG_C = 0.55991073;

/** BT.2100 HLG inverse OETF: signal to scene light in [0, 1]. */
function hlgToScene(signal: number): number {
  return signal <= 0.5 ? (signal * signal) / 3 : (Math.exp((signal - HLG_C) / HLG_A) + HLG_B) / 12;
}

/** HLG signal to display light on a 1000-nit display (BT.2100 OOTF, system gamma 1.2). */
export function hlgToNits(r: number, g: number, b: number): [number, number, number] {
  const scene = [hlgToScene(r), hlgToScene(g), hlgToScene(b)];
  const [wr, wg, wb] = luminanceWeights(PRIMARIES.bt2020);
  const gain = HLG_PEAK * (wr * scene[0] + wg * scene[1] + wb * scene[2]) ** (HLG_GAMMA - 1);
  return [scene[0] * gain, scene[1] * gain, scene[2] * gain];
}

// ---- colour spaces ----

type Matrix = number[]; // 3x3, row-major
type Chromaticities = readonly [number, number, number, number, number, number];

const D65 = [0.3127, 0.329] as const;
const PRIMARIES = {
  bt709: [0.64, 0.33, 0.3, 0.6, 0.15, 0.06],
  p3: [0.68, 0.32, 0.265, 0.69, 0.15, 0.06],
  bt2020: [0.708, 0.292, 0.17, 0.797, 0.131, 0.046],
} as const satisfies Record<string, Chromaticities>;

function multiply(a: Matrix, b: Matrix): Matrix {
  const out = new Array<number>(9).fill(0);
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) for (let k = 0; k < 3; k++) out[r * 3 + c] += a[r * 3 + k] * b[k * 3 + c];
  return out;
}

function invert(m: Matrix): Matrix {
  const [a, b, c, d, e, f, g, h, i] = m;
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  return [
    e * i - f * h,
    c * h - b * i,
    b * f - c * e,
    f * g - d * i,
    a * i - c * g,
    c * d - a * f,
    d * h - e * g,
    b * g - a * h,
    a * e - b * d,
  ].map((v) => v / det);
}

/** Linear RGB -> CIE XYZ for a D65 colour space given by its primaries. */
function rgbToXyz([xr, yr, xg, yg, xb, yb]: Chromaticities): Matrix {
  const xyz = (x: number, y: number): number[] => [x / y, 1, (1 - x - y) / y];
  const [r, g, b] = [xyz(xr, yr), xyz(xg, yg), xyz(xb, yb)];
  const primaries = [r[0], g[0], b[0], r[1], g[1], b[1], r[2], g[2], b[2]];
  const white = xyz(D65[0], D65[1]);
  const inverse = invert(primaries);
  const scale = [0, 1, 2].map(
    (row) => inverse[row * 3] * white[0] + inverse[row * 3 + 1] * white[1] + inverse[row * 3 + 2] * white[2],
  );
  return primaries.map((v, index) => v * scale[index % 3]);
}

function luminanceWeights(primaries: Chromaticities): number[] {
  return rgbToXyz(primaries).slice(3, 6);
}

/** HDR files that do not say otherwise are BT.2020; DCI-P3 (11) is read as Display P3 (12). */
function sourcePrimaries(cicp: number): Chromaticities {
  if (cicp === 1) return PRIMARIES.bt709;
  if (cicp === 11 || cicp === 12) return PRIMARIES.p3;
  return PRIMARIES.bt2020;
}

// ---- tone mapping ----

/**
 * BT.2390 EETF from a source peak down to SDR white, applied in PQ space: the identity up to a
 * knee, then a Hermite roll-off that reaches SDR white exactly at the peak.
 */
export function toneCurve(peak: number): (nits: number) => number {
  if (peak <= SDR_WHITE) return (nits) => Math.min(Math.max(nits, 0), SDR_WHITE);
  const source = nitsToPq(peak);
  const target = nitsToPq(SDR_WHITE) / source;
  const knee = 1.5 * target - 0.5;
  return (nits) => {
    const safe = Math.max(nits, 0);
    const e = Math.min(nitsToPq(safe) / source, 1);
    if (e < knee) return safe;
    const t = (e - knee) / (1 - knee);
    const t2 = t * t;
    const t3 = t2 * t;
    const rolled = (2 * t3 - 3 * t2 + 1) * knee + (t3 - 2 * t2 + t) * (1 - knee) + (-2 * t3 + 3 * t2) * target;
    return pqToNits(rolled * source);
  };
}

/** Brightest content level in nits: the 99.9th percentile, so a few stray pixels cannot set it. */
export function measurePeak(image: HdrImage): number {
  const histogram = new Uint32Array(65536);
  const { data } = image;
  for (let p = 0; p < data.length; p += 4) histogram[Math.max(data[p], data[p + 1], data[p + 2])]++;
  let allowed = (data.length / 4) * 0.001;
  let code = 65535;
  while (code > 0 && allowed >= histogram[code]) allowed -= histogram[code--];
  const signal = code / 65535;
  const nits = image.transfer === 'pq' ? pqToNits(signal) : hlgToNits(signal, signal, signal)[0];
  return Math.max(nits, SDR_WHITE);
}

const CURVE_STEPS = 4096;
const OETF_STEPS = 16384;
const HLG_GAIN_STEPS = 16384;

const SRGB_OETF = (() => {
  const lut = new Uint8Array(OETF_STEPS + 1);
  for (let i = 0; i <= OETF_STEPS; i++) {
    const l = i / OETF_STEPS;
    lut[i] = Math.round(255 * (l <= 0.0031308 ? 12.92 * l : 1.055 * l ** (1 / 2.4) - 0.055));
  }
  return lut;
})();

let pqEotfCache: Float32Array | null = null;
let hlgSceneCache: Float32Array | null = null;
let hlgGainCache: Float32Array | null = null;

function pqEotfLut(): Float32Array {
  if (!pqEotfCache) {
    const lut = new Float32Array(65536);
    for (let i = 0; i < 65536; i++) lut[i] = pqToNits(i / 65535);
    pqEotfCache = lut;
  }
  return pqEotfCache;
}

function hlgSceneLut(): Float32Array {
  if (!hlgSceneCache) {
    const lut = new Float32Array(65536);
    for (let i = 0; i < 65536; i++) lut[i] = hlgToScene(i / 65535);
    hlgSceneCache = lut;
  }
  return hlgSceneCache;
}

/**
 * `HLG_PEAK * y^(HLG_GAMMA - 1)` indexed by `sqrt(y)`: within 1.4% relative error above `sy = 3.7e-9`
 * (below that, output light is far under one 8-bit sRGB step; max 8-bit output difference vs exact pow is ≤ 1 level).
 */
function hlgGainLut(): Float32Array {
  if (!hlgGainCache) {
    const lut = new Float32Array(HLG_GAIN_STEPS + 1);
    const exp = 2 * (HLG_GAMMA - 1);
    for (let i = 0; i <= HLG_GAIN_STEPS; i++) lut[i] = HLG_PEAK * (i / HLG_GAIN_STEPS) ** exp;
    hlgGainCache = lut;
  }
  return hlgGainCache;
}

/**
 * Tone-maps to 8-bit RGBA in the requested gamut.
 *
 * `colour` scales all three channels by one factor chosen from the brightest channel, so hue and
 * saturation survive and saturated highlights get darker. `brightness` chooses the factor from
 * luminance, keeps luminance, and lets highlights that no longer fit fade toward white.
 */
export function toneMap(image: HdrImage, mode: ToneMode, gamut: Gamut): Uint8ClampedArray {
  const { data } = image;
  const out = new Uint8ClampedArray(data.length);
  const isPq = image.transfer === 'pq';
  const source = sourcePrimaries(image.primaries);
  const target = gamut === 'display-p3' ? PRIMARIES.p3 : PRIMARIES.bt709;
  // Source and output in the same primaries: no matrix, and no colour can fall outside the gamut.
  const sameGamut = source === target;
  const [m0, m1, m2, m3, m4, m5, m6, m7, m8] = multiply(invert(rgbToXyz(target)), rgbToXyz(source));
  const [wr, wg, wb] = luminanceWeights(target);
  const [sr, sg, sb] = luminanceWeights(source);

  const eotf = isPq ? pqEotfLut() : hlgSceneLut();
  const hlgGain = isPq ? null : hlgGainLut();

  // Scale factor (including the division by SDR white) indexed by the 4th root of level / peak.
  const peak = measurePeak(image);
  const invPeak = 1 / peak;
  const curve = toneCurve(peak);
  const scales = new Float32Array(CURVE_STEPS + 1);
  for (let i = 0; i <= CURVE_STEPS; i++) {
    const u = i / CURVE_STEPS;
    const u2 = u * u;
    const level = peak * u2 * u2;
    scales[i] = level > 0 ? curve(level) / level / SDR_WHITE : 1 / SDR_WHITE;
  }

  const isColour = mode === 'colour';
  const srgbLut = SRGB_OETF;
  const len = data.length;

  for (let p = 0; p < len; p += 4) {
    let r0 = eotf[data[p]];
    let g0 = eotf[data[p + 1]];
    let b0 = eotf[data[p + 2]];
    if (hlgGain) {
      const sy = sr * r0 + sg * g0 + sb * b0;
      let gain = 0;
      if (sy > 0) {
        const pos = Math.sqrt(sy) * HLG_GAIN_STEPS;
        // The weights add up to 1 only as nearly as rounding lets them: were it a little more, white
        // would land on the last entry or behind it, and the entry after that is not there.
        const idx = pos >= HLG_GAIN_STEPS ? HLG_GAIN_STEPS - 1 : pos | 0;
        gain = hlgGain[idx] + (hlgGain[idx + 1] - hlgGain[idx]) * (pos - idx);
      }
      r0 *= gain;
      g0 *= gain;
      b0 *= gain;
    }
    let r: number;
    let g: number;
    let b: number;
    if (sameGamut) {
      r = r0;
      g = g0;
      b = b0;
    } else {
      r = m0 * r0 + m1 * g0 + m2 * b0;
      g = m3 * r0 + m4 * g0 + m5 * b0;
      b = m6 * r0 + m7 * g0 + m8 * b0;
    }
    const luminance = wr * r + wg * g + wb * b;

    // Outside the output gamut: move toward grey of the same luminance until no channel is negative.
    if (!sameGamut) {
      const low = r < g ? (r < b ? r : b) : g < b ? g : b;
      if (low < 0) {
        const t = luminance > 0 ? luminance / (luminance - low) : 0;
        r = luminance + t * (r - luminance);
        g = luminance + t * (g - luminance);
        b = luminance + t * (b - luminance);
      }
    }

    const level = isColour ? (r > g ? (r > b ? r : b) : g > b ? g : b) : luminance;
    let scale = 0;
    if (level >= peak) {
      scale = 1 / level;
    } else if (level > 0) {
      // `level * invPeak` may round to 1 though `level < peak`, which `level / peak` may not: the
      // last entry is then read as the end of the step before it. Dividing takes 4 to 8 % longer.
      const position = Math.sqrt(Math.sqrt(level * invPeak)) * CURVE_STEPS;
      const index = position >= CURVE_STEPS ? CURVE_STEPS - 1 : position | 0;
      scale = scales[index] + (scales[index + 1] - scales[index]) * (position - index);
    }
    r *= scale;
    g *= scale;
    b *= scale;

    // Keep brightness: a channel still above white is desaturated toward the (in-range) luminance.
    // Keep colour never needs this — its scale already puts the brightest channel at or below white.
    if (!isColour) {
      const high = r > g ? (r > b ? r : b) : g > b ? g : b;
      if (high > 1) {
        const y = luminance * scale;
        const yc = y > 1 ? 1 : y;
        const t = (1 - yc) / (high - yc);
        r = yc + t * (r - yc);
        g = yc + t * (g - yc);
        b = yc + t * (b - yc);
      }
    }

    out[p] = srgbLut[r <= 0 ? 0 : r >= 1 ? OETF_STEPS : (r * OETF_STEPS + 0.5) | 0];
    out[p + 1] = srgbLut[g <= 0 ? 0 : g >= 1 ? OETF_STEPS : (g * OETF_STEPS + 0.5) | 0];
    out[p + 2] = srgbLut[b <= 0 ? 0 : b >= 1 ? OETF_STEPS : (b * OETF_STEPS + 0.5) | 0];
    out[p + 3] = ((data[p + 3] + 128) / 257) | 0;
  }
  return out;
}

/** Clamps to [0, 1]; rounding can leave a value a hair outside. */
function unit(value: number): number {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

const srgbDecode = (v: number): number => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const srgbEncode = (l: number): number => (l <= 0.0031308 ? 12.92 * l : 1.055 * l ** (1 / 2.4) - 0.055);

/** The Display P3 values that show the same colour as an 8-bit sRGB triplet. */
export function srgbToDisplayP3(rgb: [number, number, number]): [number, number, number] {
  const m = multiply(invert(rgbToXyz(PRIMARIES.p3)), rgbToXyz(PRIMARIES.bt709));
  const linear = rgb.map((v) => srgbDecode(v / 255));
  const convert = (row: number): number =>
    Math.round(
      255 * srgbEncode(unit(m[row * 3] * linear[0] + m[row * 3 + 1] * linear[1] + m[row * 3 + 2] * linear[2])),
    );
  return [convert(0), convert(1), convert(2)];
}
