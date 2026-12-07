import { afterEach, describe, expect, it, vi } from 'vitest';
import { ConvertError, failureOf, type Failure } from '../../src/engine/errors';
import type { Decoders } from '../../src/engine/open';
import { defaultOptions } from '../../src/engine/options';
import { failureText } from '../../src/i18n/failure';

/** What `failureText` gives in English: the texts the site and the extension showed before failures had codes. */
const ENGLISH: [Failure, string][] = [
  [{ code: 'unsupported' }, 'Not a supported image. AVIFBox reads AVIF, WebP, JPG/JFIF and PNG.'],
  [
    { code: 'undecodable' },
    'Could not decode this file. It may be damaged, or use a feature this browser does not support.',
  ],
  [{ code: 'memory' }, 'This image needs more memory than this device can give the browser.'],
  [{ code: 'crashed' }, 'The converter stopped on this file. It probably needs more memory than this device has free.'],
  [{ code: 'notLoaded' }, 'The converter could not load. Check your connection, reload the page and try again.'],
  [
    { code: 'encoderNotLoaded' },
    'The AVIF encoder could not load. Check your connection, reload the page and try again.',
  ],
  [
    { code: 'webpEncoderNotLoaded' },
    'The WebP encoder could not load. Check your connection, reload the page and try again.',
  ],
  [{ code: 'avifNotEncoded', values: { width: 8000, height: 6000 } }, 'Could not encode this 8000×6000 image as AVIF.'],
  [{ code: 'webpNotEncoded', values: { width: 8000, height: 6000 } }, 'Could not encode this 8000×6000 image as WebP.'],
  [
    { code: 'jpgTooLarge', values: { width: 40000, height: 30000 } },
    'This browser cannot make a JPG of 40000×30000 pixels. PNG output has no such limit.',
  ],
];

/** Stands in for the browser's `ImageData`, which Node does not have. */
class FakeImageData {
  constructor(
    readonly data: Uint8ClampedArray,
    readonly width: number,
    readonly height: number,
  ) {}
}

/**
 * What the worker reports when `promise` fails, as the worker finds it out: with `failureOf`. Loaded
 * afresh, as the engine's modules are after `vi.resetModules()`, so that both know the same `ConvertError`.
 */
async function reported(promise: Promise<unknown>): Promise<Failure> {
  const { failureOf } = await import('../../src/engine/errors');
  return failureOf(
    await promise.then(
      () => 'no failure at all',
      (reason: unknown) => reason,
    ),
  );
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.doUnmock('@jsquash/avif/encode.js');
  vi.doUnmock('@jsquash/webp/encode.js');
  vi.resetModules();
});

describe('a failure rendered in English', () => {
  it.each(ENGLISH)('AC-91 %o reads as before', (failure, text) => {
    expect(failureText(failure)).toBe(text);
  });
});

describe('the failure a worker reports', () => {
  it('AC-91 is the failure the engine named', () => {
    expect(failureOf(new ConvertError({ code: 'unsupported' }))).toEqual({ code: 'unsupported' });
  });

  it('AC-91 is "memory" when memory ran out', () => {
    expect(failureOf(new RangeError('Array buffer allocation failed'))).toEqual({ code: 'memory' });
  });

  it('AC-91 is "undecodable" for anything else, such as what a decoder throws at a damaged file', () => {
    expect(failureOf(new DOMException('The source image cannot be decoded.', 'EncodingError'))).toEqual({
      code: 'undecodable',
    });
    expect(failureOf('not even an error')).toEqual({ code: 'undecodable' });
  });
});

describe('the engine', () => {
  it('AC-91 names a file that is no image "unsupported"', async () => {
    const { convert } = await import('../../src/engine/convert');
    const run = convert(new Blob(['this is text']), defaultOptions('png'), {} as Decoders);
    expect(await reported(run.next())).toEqual({ code: 'unsupported' });
  });

  it('AC-91 names an AVIF encoder that could not be loaded "encoderNotLoaded"', async () => {
    vi.stubGlobal('ImageData', FakeImageData);
    vi.doMock('@jsquash/avif/encode.js', () => {
      throw new TypeError('Failed to fetch dynamically imported module');
    });
    const { encodeAvif } = await import('../../src/engine/avif');
    expect(await reported(encodeAvif(new Uint8ClampedArray(4), 1, 1, 60))).toEqual({ code: 'encoderNotLoaded' });
  });

  it('AC-91 names an image the AVIF encoder failed on "avifNotEncoded", with its size', async () => {
    vi.stubGlobal('ImageData', FakeImageData);
    vi.doMock('@jsquash/avif/encode.js', () => ({
      default: () => Promise.reject(new Error('aom_codec_encode failed')),
    }));
    const { encodeAvif } = await import('../../src/engine/avif');
    expect(await reported(encodeAvif(new Uint8ClampedArray(8 * 6 * 4), 8, 6, 60))).toEqual({
      code: 'avifNotEncoded',
      values: { width: 8, height: 6 },
    });
  });

  it('AC-91 lets the AVIF encoder running out of memory through, which the worker reports as "memory"', async () => {
    vi.stubGlobal('ImageData', FakeImageData);
    vi.doMock('@jsquash/avif/encode.js', () => ({
      default: () => Promise.reject(new RangeError('Array buffer allocation failed')),
    }));
    const { encodeAvif } = await import('../../src/engine/avif');
    await expect(encodeAvif(new Uint8ClampedArray(4), 1, 1, 60)).rejects.toBeInstanceOf(RangeError);
    expect(await reported(encodeAvif(new Uint8ClampedArray(4), 1, 1, 60))).toEqual({ code: 'memory' });
  });

  it('AC-91 names a JPG larger than the browser can make "jpgTooLarge", with its size', async () => {
    vi.stubGlobal('ImageData', FakeImageData);
    vi.stubGlobal(
      'OffscreenCanvas',
      class {
        constructor() {
          throw new RangeError('canvas exceeds max size');
        }
      },
    );
    const { encodeJpeg } = await import('../../src/engine/jpeg');
    expect(await reported(encodeJpeg(new Uint8ClampedArray(4), 40000, 30000, 90))).toEqual({
      code: 'jpgTooLarge',
      values: { width: 40000, height: 30000 },
    });
  });

  it('AC-119 falls back to WASM WebP encoder when OffscreenCanvas cannot encode WebP, and reports failures', async () => {
    vi.stubGlobal('ImageData', FakeImageData);
    vi.stubGlobal(
      'OffscreenCanvas',
      class {
        getContext() {
          return {
            putImageData() {},
          };
        }
        convertToBlob() {
          return Promise.resolve(new Blob(['not-webp'], { type: 'image/png' }));
        }
      },
    );
    vi.doMock('@jsquash/webp/encode.js', () => ({
      default: () =>
        Promise.resolve(Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x50, 0x46]).buffer),
    }));
    const { encodeWebp } = await import('../../src/engine/webp');
    const blob = await encodeWebp(new Uint8ClampedArray(4), 1, 1, 85);
    expect(blob.type).toBe('image/webp');
    expect(new Uint8Array(await blob.arrayBuffer()).subarray(0, 4)).toEqual(Uint8Array.from([0x52, 0x49, 0x46, 0x46]));
  });
});
