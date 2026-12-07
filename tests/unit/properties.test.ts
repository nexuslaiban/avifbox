// Invariants checked on seeded random input: the same input on every run. Each test's name says what
// it checks; what one image or one file shows is tested beside the module it belongs to.
import { describe, expect, it, vi } from 'vitest';
import { PNG } from 'pngjs';
import { SDR_WHITE, nitsToPq, pqToNits, srgbToDisplayP3, toneCurve, toneMap } from '../../src/engine/hdr';
import { MAX_FILES, MAX_FILE_BYTES, admit } from '../../src/engine/limits';
import { outputName, stem, uniqueNames } from '../../src/engine/names';
import { flatten } from '../../src/engine/pixels';
import { encodePng } from '../../src/engine/png';
import { Pool } from '../../src/engine/pool';
import { probe } from '../../src/engine/probe';
import { quantize } from '../../src/engine/quantize';
import { LANGUAGES, TRANSLATED, localPath, type Lang } from '../../src/i18n/languages';
import { parts, say } from '../../src/i18n/say';
import { formatBytes, sizeChange } from '../../src/ui/format';
import { ConverterStore, defaultOptions } from '../../src/ui/store';
import { nameFor, saver, type Host } from '../../extension/save';
import { owed, type Build } from '../../scripts/indexnow';
import { ascii, box, concat } from './helpers';

/** Deterministic xorshift32 PRNG for reproducible property tests. */
function rng(seed: number) {
  let s = seed >>> 0 || 1;
  const next = () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return (s >>> 0) / 0x100000000;
  };
  return {
    float: next,
    int: (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1)),
    pick: <T>(list: readonly T[]): T => list[Math.floor(next() * list.length)],
    bool: () => next() < 0.5,
  };
}

const enc = new TextEncoder();

describe('properties of the HDR transfer functions, the tone curve and toneMap', () => {
  it('AC-104 PQ encoding never falls as light rises, and decoding gives the light back, from 0 to 10000 nits', () => {
    const r = rng(101);
    for (let i = 0; i < 300; i++) {
      const a = r.float() * 10000;
      const b = a + r.float() * (10000 - a);
      expect(nitsToPq(a)).toBeLessThanOrEqual(nitsToPq(b));
      if (a > 1e-4) expect(pqToNits(nitsToPq(a)) / a).toBeCloseTo(1, 5);
    }
    expect(pqToNits(0)).toBe(0);
    // SMPTE ST 2084 maps 0 nits to C1^M2 (~7.31e-7), whose inverse pqToNits is exactly 0.
    expect(pqToNits(nitsToPq(0))).toBe(0);
    expect(pqToNits(nitsToPq(-10))).toBe(0);
    expect(pqToNits(-0.5)).toBe(0);
  });

  it('AC-104 the tone curve never falls, never exceeds its input or SDR white, and is 0 for a level below 0, for any peak', () => {
    const r = rng(102);
    for (let t = 0; t < 100; t++) {
      const peak = t === 0 ? 100 : t === 1 ? SDR_WHITE : SDR_WHITE + r.float() * (10000 - SDR_WHITE);
      const curve = toneCurve(peak);
      expect(curve(-50)).toBe(0);
      expect(curve(0)).toBe(0);
      expect(curve(peak)).toBeCloseTo(Math.min(peak, SDR_WHITE), 3);
      expect(curve(Math.max(peak, SDR_WHITE) * 2)).toBeCloseTo(SDR_WHITE, 3);

      let prev = 0;
      for (let step = 0; step <= 40; step++) {
        const nits = (peak * step) / 40;
        const y = curve(nits);
        expect(y).toBeGreaterThanOrEqual(prev - 1e-9);
        expect(y).toBeLessThanOrEqual(Math.min(nits, SDR_WHITE) + 1e-9);
        prev = y;
      }
    }
  });

  it('AC-104 toneMap keeps a grey ramp grey and rising and its brightest pixel white, for every transfer, primaries, gamut and mode', () => {
    const r = rng(103);
    for (const transfer of ['pq', 'hlg'] as const) {
      for (const primaries of [1, 9, 12]) {
        for (const gamut of ['srgb', 'display-p3'] as const) {
          for (const mode of ['brightness', 'colour'] as const) {
            const len = 128;
            const data = new Uint16Array(len * 4);
            const maxCode = r.int(transfer === 'pq' ? 40000 : 50000, 65535);
            for (let i = 0; i < len; i++) {
              const code = Math.round((maxCode * i) / (len - 1));
              data[i * 4] = code;
              data[i * 4 + 1] = code;
              data[i * 4 + 2] = code;
              data[i * 4 + 3] = 65535;
            }
            const out = toneMap({ data, width: len, height: 1, transfer, primaries }, mode, gamut);
            for (let i = 1; i < len; i++) {
              expect(out[i * 4]).toBeGreaterThanOrEqual(out[(i - 1) * 4]);
              expect(out[i * 4 + 1]).toBe(out[i * 4]);
              expect(out[i * 4 + 2]).toBe(out[i * 4]);
            }
            // The brightest pixel is white: a table read one step past its end would make it black.
            expect(out[(len - 1) * 4]).toBe(255);
          }
        }
      }
    }
  });

  it('srgbToDisplayP3 preserves all 256 neutral greys and stays within [0, 255]', () => {
    for (let v = 0; v < 256; v++) expect(srgbToDisplayP3([v, v, v])).toEqual([v, v, v]);
    const r = rng(105);
    for (let i = 0; i < 200; i++) {
      const [pr, pg, pb] = srgbToDisplayP3([r.int(0, 255), r.int(0, 255), r.int(0, 255)]);
      for (const c of [pr, pg, pb]) {
        expect(Number.isInteger(c)).toBe(true);
        expect(c).toBeGreaterThanOrEqual(0);
        expect(c).toBeLessThanOrEqual(255);
      }
    }
  });
});

describe('properties of flatten', () => {
  it('rounds each blended channel to the nearest whole number, for any colour, alpha and background', () => {
    const r = rng(201);
    const rgba = new Uint8ClampedArray(4000);
    const bg: [number, number, number] = [r.int(0, 255), r.int(0, 255), r.int(0, 255)];
    const expected = new Uint8ClampedArray(4000);
    for (let p = 0; p < 4000; p += 4) {
      const a = r.int(0, 255);
      rgba[p] = r.int(0, 255);
      rgba[p + 1] = r.int(0, 255);
      rgba[p + 2] = r.int(0, 255);
      rgba[p + 3] = a;
      for (let c = 0; c < 3; c++) expected[p + c] = Math.round((rgba[p + c] * a + bg[c] * (255 - a)) / 255);
      expected[p + 3] = 255;
    }
    flatten(rgba, bg);
    expect(rgba).toEqual(expected);
  });
});

describe('properties of quantize and the PNG encoder', () => {
  it('AC-101 quantize keeps every pixel in its alpha class and within the colour budget, on noise of any size', () => {
    const r = rng(301);
    for (let trial = 0; trial < 20; trial++) {
      const w = r.int(4, 48);
      const h = r.int(4, 48);
      const maxColors = r.pick([1, 2, 3, 8, 32, 256]);
      const rgba = new Uint8Array(w * h * 4);
      for (let p = 0; p < rgba.length; p += 4) {
        rgba[p] = r.int(0, 255);
        rgba[p + 1] = r.int(0, 255);
        rgba[p + 2] = r.int(0, 255);
        const cls = r.int(0, 2);
        rgba[p + 3] = cls === 0 ? 0 : cls === 1 ? r.int(1, 254) : 255;
      }
      const q = quantize(rgba, w, h, maxColors);
      const count = q.colors.length / 4;
      expect(count).toBeGreaterThanOrEqual(1);
      // One entry for each class is the floor: a smaller budget is raised to it.
      expect(count).toBeLessThanOrEqual(Math.max(3, maxColors));
      expect(q.indices.length).toBe(w * h);
      for (let i = 0; i < q.indices.length; i++) {
        const idx = q.indices[i];
        expect(idx).toBeLessThan(count);
        const srcA = rgba[i * 4 + 3];
        const outA = q.colors[idx * 4 + 3];
        if (srcA === 0) expect(outA).toBe(0);
        if (srcA === 255) expect(outA).toBe(255);
        if (srcA > 0 && srcA < 255) {
          expect(outA).toBeGreaterThan(0);
          expect(outA).toBeLessThan(255);
        }
      }
      // A second run on the same input gives the same palette and the same indices.
      const q2 = quantize(rgba, w, h, maxColors);
      expect(q2.colors).toEqual(q.colors);
      expect(q2.indices).toEqual(q.indices);
    }
  });

  it('a truecolor PNG decodes to the pixels it was made from, for images of any size and alpha', async () => {
    const r = rng(302);
    for (let trial = 0; trial < 12; trial++) {
      const w = r.int(1, 64);
      const h = r.int(1, 64);
      const opaque = r.bool();
      const fewColors = r.bool();
      const rgba = new Uint8Array(w * h * 4);
      for (let p = 0; p < rgba.length; p += 4) {
        rgba[p] = fewColors ? r.int(0, 3) * 80 : r.int(0, 255);
        rgba[p + 1] = fewColors ? r.int(0, 3) * 80 : r.int(0, 255);
        rgba[p + 2] = fewColors ? r.int(0, 3) * 80 : r.int(0, 255);
        rgba[p + 3] = opaque ? 255 : fewColors ? r.pick([0, 128, 255]) : r.int(0, 255);
      }
      const blob = await encodePng(rgba, w, h, { mode: 'truecolor' });
      const decoded = PNG.sync.read(Buffer.from(await blob.arrayBuffer()));
      expect([decoded.width, decoded.height]).toEqual([w, h]);
      expect(new Uint8Array(decoded.data)).toEqual(rgba);
    }
  });
});

describe('properties of probe', () => {
  it('AC-105 reads random bytes behind the start of each format without throwing', () => {
    const r = rng(401);
    const prefixes = [
      new Uint8Array(0),
      Uint8Array.from([0xff, 0xd8, 0xff]),
      Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
      Uint8Array.from([...ascii('RIFF'), 0, 0, 0, 0, ...ascii('WEBP'), ...ascii('VP8X')]),
      box('ftyp', ascii('avif'), [0, 0, 0, 0], ascii('avif'), ascii('mif1')),
    ];
    for (let trial = 0; trial < 400; trial++) {
      const head = r.pick(prefixes);
      const tail = new Uint8Array(r.int(0, 256));
      for (let i = 0; i < tail.length; i++) tail[i] = r.int(0, 255);
      const bytes = concat(head, tail);
      const info = probe(bytes);
      if (info !== null) expect(['avif', 'webp', 'jpeg', 'png']).toContain(info.format);
    }
  });
});

describe('properties of names, limits and formatting', () => {
  it('AC-106 uniqueNames gives names that differ whatever their case, each with the extension it came with', () => {
    const r = rng(501);
    const stems = ['photo', 'PHOTO', 'a (2)', '.hidden', '.png', 'noext', 'anim-001', '日本語'];
    const exts = ['', '.png', '.PNG', '.jpg', '.avif'];
    for (let trial = 0; trial < 200; trial++) {
      const len = r.int(0, 30);
      const input = Array.from({ length: len }, () => r.pick(stems) + r.pick(exts));
      const out = uniqueNames(input);
      expect(out).toHaveLength(len);
      expect(new Set(out.map((n) => n.toLowerCase())).size).toBe(len);
      for (let i = 0; i < len; i++) {
        const dot = input[i].lastIndexOf('.');
        if (dot > 0) expect(out[i].endsWith(input[i].slice(dot))).toBe(true);
      }
    }
  });

  it('AC-106 stem is never empty and holds no path separator or control character', () => {
    const r = rng(502);
    const alphabet = 'abc./\\:*?"<>|\x00\x1f\x7f\x9f .日本🚀';
    for (let trial = 0; trial < 300; trial++) {
      let s = '';
      for (let i = 0; i < r.int(0, 25); i++) s += alphabet[r.int(0, alphabet.length - 1)];
      const result = stem(s);
      expect(result.length).toBeGreaterThan(0);
      expect(result).not.toMatch(/[\\/:*?"<>|\u0000-\u001f\u007f-\u009f]/);
      expect(outputName(result, 'png')).toBe(`${result}.png`);
    }
  });

  it('the extension names a file within 120 UTF-8 bytes, with no unsafe character and no half of a surrogate pair', () => {
    const r = rng(503);
    const chunks = [
      'photo',
      'a/b',
      '%20',
      '%25',
      '%E0%A4%A',
      '🚀',
      '日本語',
      ':',
      '?',
      '\\',
      '..',
      '.avif',
      'x'.repeat(50),
    ];
    for (let trial = 0; trial < 300; trial++) {
      const path = Array.from({ length: r.int(1, 8) }, () => r.pick(chunks)).join('');
      const url = r.pick([`https://cdn.example/${path}`, `data:image/avif;base64,AAAA`, `blob:https://x/${path}`]);
      const target = r.pick(['png', 'jpg'] as const);
      const out = nameFor(url, target);
      expect(out.endsWith(`.${target}`)).toBe(true);
      const stemPart = out.slice(0, -(target.length + 1));
      expect(enc.encode(stemPart).length).toBeLessThanOrEqual(120);
      expect(stemPart).not.toMatch(/[\\/:*?"<>|%\u0000-\u001f\u007f-\u009f]/);
      // Verify valid UTF-16 (no unpaired surrogate half): encoding and decoding round-trips identically.
      expect(new TextDecoder().decode(enc.encode(stemPart))).toBe(stemPart);
    }
  });

  it('admit accounts for every file and never lets in more files, or a larger file, than the limits', () => {
    const r = rng(504);
    for (let trial = 0; trial < 200; trial++) {
      const queued = r.int(0, 70);
      const incoming = Array.from({ length: r.int(0, 80) }, () => ({
        size: r.bool() ? r.int(0, MAX_FILE_BYTES) : MAX_FILE_BYTES + r.int(1, 10_000_000),
      }));
      const { accepted, tooLarge, overflow } = admit(incoming, queued);
      expect(accepted.length + tooLarge.length + overflow).toBe(incoming.length);
      expect(accepted.length + Math.min(queued, MAX_FILES)).toBeLessThanOrEqual(MAX_FILES);
      for (const f of accepted) expect(f.size).toBeLessThanOrEqual(MAX_FILE_BYTES);
      for (const f of tooLarge) expect(f.size).toBeGreaterThan(MAX_FILE_BYTES);
    }
  });

  it('formatBytes ends in a unit and sizeChange names a direction, for sizes of any magnitude', () => {
    const r = rng(505);
    for (let trial = 0; trial < 200; trial++) {
      const a = r.int(1, 50_000_000);
      const b = r.int(1, 50_000_000);
      for (const lang of ['en', 'ja', 'es'] as const) expect(formatBytes(a, lang)).toMatch(/\s(B|KB|MB|GB)$/);
      const s = sizeChange(a, b);
      if (a === b) expect(s).toBe('same size');
      else if (b < a) expect(s).toMatch(/^[1-9]\d*% smaller$/);
      else if (b < a * 2) expect(s).toMatch(/^[1-9]\d*% larger$/);
      else expect(s).toMatch(/× larger$/);
    }
  });
});

describe('properties of the language helpers', () => {
  it('localPath leaves an address it has already localized as it is, in every language', () => {
    const r = rng(601);
    const paths = [
      ...TRANSLATED,
      '/about',
      '/privacy',
      '/what-is-avif',
      '/samples/photo.avif',
      'https://example.com/x',
      'mailto:hello@avifbox.com',
      '#formats',
    ];
    const suffixes = ['', '?x=1', '#hdr', '?a=1&b=2#top'];
    for (let trial = 0; trial < 300; trial++) {
      const lang: Lang = r.pick(LANGUAGES).code;
      const href = r.pick(paths) + r.pick(suffixes);
      const once = localPath(lang, href);
      expect(localPath(lang, once)).toBe(once);
    }
  });

  it('AC-107 say and parts fill a placeholder only from a value they were given, never from Object.prototype', () => {
    for (const key of ['toString', 'valueOf', 'constructor', 'hasOwnProperty', '__proto__']) {
      expect(say('en', `keep {${key}}`, {})).toBe(`keep {${key}}`);
      expect(parts('en', `keep {${key}}`, {})).toEqual(['keep ', `{${key}}`]);
    }
  });
});

describe('properties of the pool, the store and the extension saver', () => {
  it('the pool calls no handler of a cancelled job, runs no more workers than it has slots, and fails only as crashed or notLoaded', async () => {
    const liveWorkers: MockWorker[] = [];
    class MockWorker {
      onmessage: ((e: MessageEvent) => void) | null = null;
      onerror: (() => void) | null = null;
      job: number | null = null;
      terminated = false;
      constructor() {
        liveWorkers.push(this);
      }
      postMessage(req: { job: number }) {
        this.job = req.job;
      }
      terminate() {
        this.terminated = true;
      }
    }
    vi.stubGlobal('Worker', MockWorker);
    vi.stubGlobal('navigator', { hardwareConcurrency: 4, deviceMemory: 8 });
    try {
      const r = rng(701);
      const pool = new Pool();
      const active = new Map<number, { cancelled: boolean; done: boolean; ready?: boolean }>();
      const blob = new Blob([new Uint8Array(4)]);
      const opts = defaultOptions('png');

      for (let step = 0; step < 200; step++) {
        const op = r.int(0, 4);
        if (op === 0) {
          const rec = { cancelled: false, done: false };
          const id = pool.submit(blob, opts, {
            onEvent() {
              expect(rec.cancelled).toBe(false);
            },
            onDone() {
              expect(rec.cancelled).toBe(false);
              rec.done = true;
            },
            onError(failure) {
              expect(rec.cancelled).toBe(false);
              expect(['crashed', 'notLoaded']).toContain(failure.code);
              rec.done = true;
            },
          });
          active.set(id, rec);
        } else if (op === 1 && active.size > 0) {
          const ids = [...active.keys()];
          const id = r.pick(ids);
          active.get(id)!.cancelled = true;
          pool.cancel(id);
          await Promise.resolve();
        } else {
          const running = liveWorkers.filter((w) => !w.terminated);
          expect(running.length).toBeLessThanOrEqual(3); // min(cores - 1, 4) = 3
          if (running.length === 0) continue;
          const w = r.pick(running);
          if (op === 2) w.onmessage?.({ data: { ready: true } } as MessageEvent);
          else if (op === 3 && w.job !== null) w.onmessage?.({ data: { job: w.job, done: true } } as MessageEvent);
          else if (op === 4) w.onerror?.();
        }
      }
    } finally {
      vi.unstubAllGlobals();
    }
  });

  it('AC-108 the store revokes every object URL it made and never cancels a job that has finished, whatever the order of actions', () => {
    vi.useFakeTimers();
    const created = new Set<string>();
    const revoked = new Set<string>();
    let urlSeq = 0;
    const origCreate = URL.createObjectURL;
    const origRevoke = URL.revokeObjectURL;
    URL.createObjectURL = () => {
      const u = `blob:prop-${++urlSeq}`;
      created.add(u);
      return u;
    };
    URL.revokeObjectURL = (u: string) => {
      revoked.add(u);
    };

    try {
      const r = rng(702);
      let nextJob = 1;
      const inFlight = new Map<
        number,
        { onEvent: (e: never) => void; onDone: () => void; onError: (e: never) => void }
      >();
      const finished = new Set<number>();
      const store = new ConverterStore(
        {
          submit(_file, _opts, handlers) {
            const job = nextJob++;
            // One job in five finishes before `submit` returns, done or failed.
            if (r.int(0, 4) === 0) {
              finished.add(job);
              if (r.bool()) handlers.onDone();
              else handlers.onError({ code: 'undecodable' });
              return job;
            }
            inFlight.set(job, handlers as never);
            return job;
          },
          cancel(job) {
            expect(finished.has(job)).toBe(false);
            inFlight.delete(job);
          },
        },
        defaultOptions('png'),
      );

      for (let step = 0; step < 150; step++) {
        const op = r.int(0, 5);
        if (op === 0) {
          const files = Array.from({ length: r.int(1, 5) }, (_, i) => new File([new Uint8Array(4)], `f${i}.avif`));
          store.add(files);
        } else if (op === 1) {
          store.setOptions({ quality: r.int(1, 100) });
        } else if (op === 2 && inFlight.size > 0) {
          const job = r.pick([...inFlight.keys()]);
          const h = inFlight.get(job)!;
          h.onEvent({ type: 'output', output: { blob: new Blob(), width: 4, height: 4, frame: null } } as never);
          inFlight.delete(job);
          finished.add(job);
          h.onDone();
        } else if (op === 3 && store.getState().items.length > 0) {
          store.remove(r.pick(store.getState().items).id);
        } else if (op === 4) {
          vi.advanceTimersByTime(150);
        } else {
          store.clear();
        }
        expect(store.getState().items.length).toBeLessThanOrEqual(MAX_FILES);
      }
      store.clear();
      vi.advanceTimersByTime(500);
      expect(revoked).toEqual(created);
    } finally {
      URL.createObjectURL = origCreate;
      URL.revokeObjectURL = origRevoke;
      vi.useRealTimers();
    }
  });

  it('the extension saver releases every address it made, closes a minute after its last job and takes none after that', async () => {
    vi.useFakeTimers();
    try {
      let closed = false;
      let seq = 0;
      const created: string[] = [];
      const released: string[] = [];
      const host: Host = {
        fetch: async () => new Response(new Uint8Array([1, 2, 3]), { status: 200 }),
        runner: {
          submit(_f, _o, h) {
            queueMicrotask(() =>
              h.onEvent({ type: 'output', output: { blob: new Blob(), width: 1, height: 1, frame: null } }),
            );
            return 1;
          },
          cancel() {},
        },
        address: () => {
          const u = `blob:ext-${++seq}`;
          created.push(u);
          return u;
        },
        release: (u) => released.push(u),
        report: () => {},
        close: () => {
          closed = true;
        },
      };
      const take = saver(host);
      expect(take({ srcUrl: 'https://cdn.example/a.avif', target: 'png' })).toBe(true);
      await vi.advanceTimersByTimeAsync(10);
      expect(closed).toBe(false);
      await vi.advanceTimersByTimeAsync(60_000);
      expect(closed).toBe(true);
      expect(released).toEqual(created);
      expect(take({ srcUrl: 'https://cdn.example/b.avif', target: 'jpg' })).toBe(false);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('properties of the deploy scripts', () => {
  it("owed is every page of the sitemap that was noted or has changed, once each, in the sitemap's order", () => {
    const pages = [
      'https://avifbox.com/',
      'https://avifbox.com/avif-to-png',
      'https://avifbox.com/ja',
      'https://avifbox.com/es',
    ];
    const build: Build = new Map([
      [
        'sitemap-index.xml',
        enc.encode('<sitemapindex><sitemap><loc>https://avifbox.com/sitemap-0.xml</loc></sitemap></sitemapindex>'),
      ],
      ['sitemap-0.xml', enc.encode(`<urlset>${pages.map((p) => `<url><loc>${p}</loc></url>`).join('')}</urlset>`)],
    ]);
    const pool = [...pages, 'https://avifbox.com/removed', 'https://other.example/x'];
    const r = rng(801);
    for (let trial = 0; trial < 100; trial++) {
      const noted = Array.from({ length: r.int(0, 8) }, () => r.pick(pool));
      const changed = Array.from({ length: r.int(0, 8) }, () => r.pick(pool));
      const out = owed(build, noted, changed);
      const want = pages.filter((p) => noted.includes(p) || changed.includes(p));
      expect(out).toEqual(want);
      expect(new Set(out).size).toBe(out.length);
    }
  });
});
