import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  buildSearchIndex,
  exactPalette,
  histogram,
  nearestIndexed,
  quantize,
  type Centres,
} from '../../src/engine/quantize';
import { decodePng } from './helpers';

function image(width: number, height: number, at: (x: number, y: number) => number[]): Uint8Array {
  const out = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) out.set(at(x, y), (y * width + x) * 4);
  return out;
}

function rebuild(palette: { colors: Uint8Array; indices: Uint8Array }): Uint8Array {
  const out = new Uint8Array(palette.indices.length * 4);
  palette.indices.forEach((index, i) => out.set(palette.colors.subarray(index * 4, index * 4 + 4), i * 4));
  return out;
}

function psnr(a: Uint8Array, b: Uint8Array): number {
  let sum = 0;
  let n = 0;
  for (let i = 0; i < a.length; i += 4) {
    for (let c = 0; c < 3; c++) {
      sum += (a[i + c] - b[i + c]) ** 2;
      n++;
    }
  }
  return 10 * Math.log10((255 * 255) / (sum / n));
}

// A sky-like gradient: thousands of colours, all three channels moving.
const sky = image(512, 64, (x, y) => [x >> 1, 80 + (x >> 2) + (y >> 3), 200 - (x >> 3), 255]);

describe('exactPalette', () => {
  it('maps an image with at most 256 colours without loss', () => {
    const src = image(40, 40, (x, y) => [(x % 8) * 32, (y % 8) * 32, 7, (x + y) % 3 === 0 ? 0 : 255]);
    const palette = exactPalette(src);
    expect(palette).not.toBeNull();
    expect(palette!.colors.length / 4).toBeLessThanOrEqual(256);
    expect(rebuild(palette!)).toEqual(src);
  });

  it('gives up on more than 256 colours', () => {
    expect(exactPalette(sky)).toBeNull();
  });

  it('keeps colours that differ only in alpha apart', () => {
    const src = image(2, 1, (x) => [10, 20, 30, x === 0 ? 255 : 254]);
    expect(rebuild(exactPalette(src)!)).toEqual(src);
  });
});

describe('quantize (AC-17)', () => {
  it('returns at most 256 colours and one valid index per pixel', () => {
    const q = quantize(sky, 512, 64);
    const count = q.colors.length / 4;
    expect(count).toBeGreaterThan(64);
    expect(count).toBeLessThanOrEqual(256);
    expect(q.indices.length).toBe(512 * 64);
    expect(Math.max(...q.indices)).toBeLessThan(count);
  });

  it('keeps a smooth gradient above 35 dB', () => {
    expect(psnr(rebuild(quantize(sky, 512, 64)), sky)).toBeGreaterThanOrEqual(35);
  });

  it('honours a smaller colour budget', () => {
    const q = quantize(sky, 512, 64, 16);
    expect(q.colors.length / 4).toBeLessThanOrEqual(16);
    expect(psnr(rebuild(q), sky)).toBeGreaterThan(20);
  });

  it('keeps opaque images opaque', () => {
    const q = quantize(sky, 512, 64);
    for (let i = 3; i < q.colors.length; i += 4) expect(q.colors[i]).toBe(255);
  });

  it('keeps fully transparent pixels fully transparent and opaque pixels opaque', () => {
    // Left third transparent, middle third a soft alpha ramp, right third opaque noise-free gradient.
    const src = image(300, 60, (x, y) => {
      if (x < 100) return [x, y, 99, 0];
      if (x < 200) return [x, 255 - y, y * 4, 1 + ((x - 100) * 253) / 100];
      return [x & 255, y * 4, (x * y) & 255, 255];
    });
    const out = rebuild(quantize(src, 300, 60));
    for (let i = 0; i < src.length; i += 4) {
      if (src[i + 3] === 0) expect(out[i + 3]).toBe(0);
      if (src[i + 3] === 255) expect(out[i + 3]).toBe(255);
    }
  });

  it('is deterministic', () => {
    const a = quantize(sky, 512, 64);
    const b = quantize(sky, 512, 64);
    expect(a.colors).toEqual(b.colors);
    expect(a.indices).toEqual(b.indices);
  });

  it('handles a single-colour image', () => {
    const flat = image(8, 8, () => [1, 2, 3, 255]);
    const q = quantize(flat, 8, 8);
    expect(rebuild(q)).toEqual(flat);
  });

  it('AC-101 never lets two of the three alpha classes share a palette entry, however few colours it may use', () => {
    // A third fully transparent, a third translucent (alpha 1 to 254), a third opaque.
    const src = image(96, 48, (x, y) => {
      if (x < 32) return [x * 8, y * 5, 99, 0];
      if (x < 64) return [x * 4, 255 - y * 5, y * 5, 1 + Math.floor(((x - 32) * 253) / 31)];
      return [(x * 37) & 255, y * 5, (x * y) & 255, 255];
    });
    for (const maxColors of [1, 2, 3, 4, 8, 256]) {
      const q = quantize(src, 96, 48, maxColors);
      // One entry per class is the floor: a smaller budget is raised to it rather than merging two classes.
      expect(q.colors.length / 4, `${maxColors} colours: palette size`).toBeLessThanOrEqual(Math.max(3, maxColors));
      let moved = 0;
      for (let i = 0; i < q.indices.length; i++) {
        const from = src[i * 4 + 3];
        const to = q.colors[q.indices[i] * 4 + 3];
        if (from === 0 ? to !== 0 : from === 255 ? to !== 255 : to === 0 || to === 255) moved++;
      }
      expect(moved, `${maxColors} colours: pixels that left their class`).toBe(0);
    }
  });
});

describe('the nearest palette entry (AC-102)', () => {
  // What the search has to return: the entry a scan of the whole class comes to first. The search
  // may skip entries; it may not change the answer, or the same image gives another file.
  function scan(k: Centres, r: number, g: number, b: number, a: number, opaque: boolean): number {
    const [cr, cg, cb, ca] = k.channels;
    let best = -1;
    let least = Infinity;
    for (let i = opaque ? k.split : 0; i < (opaque ? k.size : k.split); i++) {
      const dr = r - cr[i];
      const dg = g - cg[i];
      const db = b - cb[i];
      const da = a - ca[i];
      const distance = dr * dr + dg * dg + db * db + 4 * da * da;
      if (distance < least) {
        least = distance;
        best = i;
      }
    }
    return best;
  }

  let seed = 20261207;
  const random = () => (seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 2 ** 32;
  const below = (n: number) => Math.floor(random() * n);

  /** A palette of `split` translucent and `size - split` opaque entries. */
  function palette(split: number, size: number, entry: (opaque: boolean) => number[]): Centres {
    const channels = [0, 1, 2, 3].map(() => new Float64Array(size));
    for (let i = 0; i < size; i++) entry(i >= split).forEach((value, c) => (channels[c][i] = value));
    return { size, split, channels };
  }

  function mismatches(k: Centres, queries: number[][]): string[] {
    const index = buildSearchIndex(k);
    return queries.flatMap(([r, g, b, a]) => {
      const got = nearestIndexed(index, r, g, b, a, a === 255);
      const want = scan(k, r, g, b, a, a === 255);
      return got === want ? [] : [`(${r}, ${g}, ${b}, ${a}): entry ${got}, a scan finds ${want}`];
    });
  }

  it('is the one a scan finds, for entries and colours anywhere', () => {
    const wrong: string[] = [];
    for (let trial = 0; trial < 300; trial++) {
      const split = below(40);
      const size = split + below(200);
      const k = palette(split, size, (opaque) => [
        random() * 255,
        random() * 255,
        random() * 255,
        opaque ? 255 : 1 + random() * 253,
      ]);
      const alpha = () => (split === size || (split > 0 && random() < 0.5) ? 1 + below(254) : 255);
      // Whole numbers as the dithering asks, and fractions as the k-means rounds do.
      const colour = trial % 2 ? () => below(256) : () => random() * 255;
      if (size > 0)
        wrong.push(
          ...mismatches(
            k,
            Array.from({ length: 100 }, () => [colour(), colour(), colour(), alpha()]),
          ),
        );
    }
    expect(wrong.length, wrong[0]).toBe(0);
  });

  it('is the first of several equally near ones', () => {
    const wrong: string[] = [];
    for (let trial = 0; trial < 300; trial++) {
      // A few small whole numbers: entries repeat, and many lie at the same distance from a colour.
      const span = [2, 3, 5, 16][trial % 4];
      const split = below(30);
      const size = split + 1 + below(120);
      const k = palette(split, size, (opaque) => [
        below(span),
        below(span),
        below(span),
        opaque ? 255 : 1 + below(span),
      ]);
      const alpha = () => (split > 0 && random() < 0.5 ? 1 + below(span) : 255);
      wrong.push(
        ...mismatches(
          k,
          Array.from({ length: 100 }, () => [below(span), below(span), below(span), alpha()]),
        ),
      );
    }
    expect(wrong.length, wrong[0]).toBe(0);
  });

  it('is not lost when two entries lie opposite each other, exactly where the search stops looking', () => {
    // Along the grey axis the bound that lets the search skip an entry is an equality, so the rounding
    // of a sum of three colours decides, and it weighs most when the entries are close. The entry on
    // the far side comes first in the palette: skipping it shows.
    const wrong: string[] = [];
    for (let trial = 0; trial < 20000; trial++) {
      const colour = trial % 4 < 2 ? Array<number>(3).fill(20 + below(215)) : [0, 1, 2].map(() => 20 + random() * 215);
      const d = 20 * 10 ** (-6 * random());
      const opaque = trial % 2 === 0;
      const a = opaque ? 255 : 100;
      const pair = [-1, 1].map((side) => [...colour.map((c) => c + side * d), opaque ? 255 : a + (side * d) / 2]);
      const k: Centres = {
        size: 2,
        split: opaque ? 0 : 2,
        channels: [0, 1, 2, 3].map((c) => Float64Array.from(pair, (entry) => entry[c])),
      };
      wrong.push(...mismatches(k, [[...colour, a]]));
    }
    expect(wrong.length, wrong[0]).toBe(0);
  });
});

describe('the histogram', () => {
  // The tables start with room for 4096 bins and double when they are full. No other image of these
  // tests fills them: a table that forgot what it held when it grew went unnoticed.
  it('AC-110 has every bin of an image with more bins than it first has room for', () => {
    let seed = 110;
    const random = () => (seed = (Math.imul(seed, 1103515245) + 12345) >>> 0) / 2 ** 32;
    const rgba = image(160, 160, () => {
      const alpha = random();
      return [random() * 256, random() * 256, random() * 256, alpha < 0.1 ? 0 : alpha < 0.5 ? random() * 256 : 255];
    });
    // A bin, said again here: the top 5 bits of each colour and a level of alpha, which is 31 for
    // an opaque pixel alone and the top 5 bits of alpha, 30 at most, for the others.
    const keyOf = (r: number, g: number, b: number, a: number) =>
      ((r >> 3) << 15) | ((g >> 3) << 10) | ((b >> 3) << 5) | (a === 255 ? 31 : Math.min(a >> 3, 30));
    // Counted again in the plainest way: pixels, and the sum of each channel, per bin.
    const counted = new Map<number, number[]>();
    for (let p = 0; p < rgba.length; p += 4) {
      if (rgba[p + 3] === 0) continue;
      const key = keyOf(rgba[p], rgba[p + 1], rgba[p + 2], rgba[p + 3]);
      const bin = counted.get(key) ?? counted.set(key, [0, 0, 0, 0, 0]).get(key)!;
      bin[0]++;
      for (let c = 0; c < 4; c++) bin[c + 1] += rgba[p + c];
    }

    const h = histogram(rgba);

    expect(counted.size).toBeGreaterThan(2 * 4096);
    expect(h.size).toBe(counted.size);
    expect(new Set(h.keys).size).toBe(h.size);
    const wrong: string[] = [];
    for (let bin = 0; bin < h.size; bin++) {
      const [pixels, ...sums] = counted.get(h.keys[bin]) ?? [0, 0, 0, 0, 0];
      const same = h.weight[bin] === pixels && sums.every((sum, c) => h.channels[c][bin] === sum / pixels);
      if (!same) wrong.push(`bin ${bin}, key ${h.keys[bin]}`);
    }
    expect(wrong.length, wrong[0]).toBe(0);
  });
});

describe('the published sample', () => {
  const sample = (name: string) => decodePng(readFileSync(new URL(`../../public/samples/${name}`, import.meta.url)));

  // The tool page offers photo-optimized.png as what the converter makes of the sample. A quantizer
  // whose arithmetic drifts by one rounding makes that false without any other test noticing.
  it('AC-100 photo-optimized.png is what the quantizer makes of photo.png, pixel for pixel', () => {
    const source = sample('photo.png');
    const published = sample('photo-optimized.png');
    const made = rebuild(quantize(source.data, source.width, source.height));
    expect([published.width, published.height]).toEqual([source.width, source.height]);
    let differing = 0;
    for (let i = 0; i < made.length; i += 4) {
      if (
        made[i] !== published.data[i] ||
        made[i + 1] !== published.data[i + 1] ||
        made[i + 2] !== published.data[i + 2] ||
        made[i + 3] !== published.data[i + 3]
      )
        differing++;
    }
    expect(differing, 'pixels that differ from the published file').toBe(0);
  });
});
