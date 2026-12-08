import { exactPalette, quantize, type Palette } from './quantize';
import type { Pixels } from './types';

// GIF89a writer for 8-bit RGBA input (still and animated). Uses the engine's palette quantizer
// and a self-contained LZW encoder — no WASM or external dependencies.

const HEADER = Uint8Array.from([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]); // "GIF89a"
const NETSCAPE = Uint8Array.from([
  0x21, 0xff, 0x0b, 0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30, 0x03, 0x01,
]);
const TRAILER = Uint8Array.from([0x3b]);

const HASH_SIZE = 8192;
const HASH_MASK = HASH_SIZE - 1;
const MAX_CODE = 4096;

/**
 * GIF only has 1-bit transparency (either fully transparent or opaque). Pixels with alpha below 128
 * become fully transparent; the rest become opaque so the quantizer produces a clean GIF palette.
 */
function prepareAlpha(rgba: Pixels): Uint8Array {
  const out = new Uint8Array(rgba.length);
  for (let p = 0; p < rgba.length; p += 4) {
    if (rgba[p + 3] < 128) {
      out[p] = 0;
      out[p + 1] = 0;
      out[p + 2] = 0;
      out[p + 3] = 0;
    } else {
      out[p] = rgba[p];
      out[p + 1] = rgba[p + 1];
      out[p + 2] = rgba[p + 2];
      out[p + 3] = 255;
    }
  }
  return out;
}

function buildPalette(rgba: Pixels, width: number, height: number): { palette: Palette; transparent: number } {
  const prepared = prepareAlpha(rgba);
  const palette = exactPalette(prepared) ?? quantize(prepared, width, height, 256);
  const count = palette.colors.length >> 2;
  let transparent = -1;
  for (let i = 0; i < count; i++) {
    if (palette.colors[i * 4 + 3] === 0) {
      transparent = i;
      break;
    }
  }
  return { palette, transparent };
}

/** Packs palette entries into a power-of-2 RGB Local Color Table (2..256 entries). */
function colorTable(colors: Uint8Array): { table: Uint8Array; bits: number } {
  const count = Math.max(2, colors.length >> 2);
  let bits = 1;
  while (1 << bits < count && bits < 8) bits++;
  const size = 1 << bits;
  const table = new Uint8Array(size * 3);
  const limit = Math.min(colors.length >> 2, size);
  for (let i = 0; i < limit; i++) {
    table[i * 3] = colors[i * 4];
    table[i * 3 + 1] = colors[i * 4 + 1];
    table[i * 3 + 2] = colors[i * 4 + 2];
  }
  return { table, bits };
}

/** Variable-length GIF LZW encoder emitting GIF sub-blocks plus the 0x00 terminator. */
export function lzwEncode(indices: Uint8Array, minCodeSize: number): Uint8Array {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  let nextCode = eoiCode + 1;
  let codeSize = minCodeSize + 1;

  const keys = new Int32Array(HASH_SIZE).fill(-1);
  const vals = new Int16Array(HASH_SIZE);

  const out: number[] = [];
  const block = new Uint8Array(255);
  let blockLen = 0;
  let bitBuf = 0;
  let bitCount = 0;

  const flushBlock = () => {
    if (blockLen === 0) return;
    out.push(blockLen);
    for (let i = 0; i < blockLen; i++) out.push(block[i]);
    blockLen = 0;
  };

  const emit = (code: number) => {
    bitBuf |= code << bitCount;
    bitCount += codeSize;
    while (bitCount >= 8) {
      block[blockLen++] = bitBuf & 0xff;
      bitBuf >>>= 8;
      bitCount -= 8;
      if (blockLen === 255) flushBlock();
    }
  };

  const reset = () => {
    keys.fill(-1);
    nextCode = eoiCode + 1;
    codeSize = minCodeSize + 1;
  };

  emit(clearCode);
  if (indices.length > 0) {
    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
      const suffix = indices[i];
      const key = (prefix << 8) | suffix;
      let slot = ((key * 2654435761) >>> 19) & HASH_MASK;
      let found = -1;
      while (keys[slot] !== -1) {
        if (keys[slot] === key) {
          found = vals[slot];
          break;
        }
        slot = (slot + 1) & HASH_MASK;
      }
      if (found !== -1) {
        prefix = found;
      } else {
        emit(prefix);
        if (nextCode < MAX_CODE) {
          if (nextCode === 1 << codeSize && codeSize < 12) codeSize++;
          keys[slot] = key;
          vals[slot] = nextCode++;
        } else {
          emit(clearCode);
          reset();
        }
        prefix = suffix;
      }
    }
    emit(prefix);
    if (nextCode === 1 << codeSize && codeSize < 12) codeSize++;
  }
  emit(eoiCode);
  if (bitCount > 0) {
    block[blockLen++] = bitBuf & 0xff;
    if (blockLen === 255) flushBlock();
  }
  flushBlock();
  out.push(0); // block terminator
  return Uint8Array.from(out);
}

function u16(value: number): [number, number] {
  const clamped = Math.max(0, Math.min(65535, Math.round(value)));
  return [clamped & 0xff, (clamped >> 8) & 0xff];
}

function encodeFrame(rgba: Pixels, width: number, height: number, delayMs: number, animated: boolean): Uint8Array[] {
  const { palette, transparent } = buildPalette(rgba, width, height);
  const { table, bits } = colorTable(palette.colors);
  const minCodeSize = Math.max(2, bits);
  const lzw = lzwEncode(palette.indices, minCodeSize);

  // Browsers normalize animated GIF delays below 20 ms up to 100 ms; keep 20 ms as the floor.
  const delayCs = animated ? Math.max(2, Math.round(delayMs / 10)) : 0;
  // Every frame is cleared before the next (disposal 2). Each one covers the whole picture, so nothing is
  // lost by it, and a frame left in place would show through the see-through pixels of the one after it.
  const gcePacked = (2 << 2) | (transparent >= 0 ? 1 : 0);
  const [delayLo, delayHi] = u16(delayCs);
  const gce = Uint8Array.from([0x21, 0xf9, 0x04, gcePacked, delayLo, delayHi, transparent >= 0 ? transparent : 0, 0]);

  const [wLo, wHi] = u16(width);
  const [hLo, hHi] = u16(height);
  const descriptor = Uint8Array.from([0x2c, 0, 0, 0, 0, wLo, wHi, hLo, hHi, 0x80 | (bits - 1)]);

  return [gce, descriptor, table, Uint8Array.from([minCodeSize]), lzw];
}

/**
 * Streaming GIF89a writer for still and animated images. Frames are quantized and LZW-compressed
 * one at a time so long animations do not keep every decoded RGBA buffer in memory.
 */
export class GifWriter {
  private readonly parts: Uint8Array[] = [];
  private readonly animated: boolean;

  constructor(
    private readonly width: number,
    private readonly height: number,
    options: { loops?: number; animated?: boolean } = {},
  ) {
    this.animated = options.animated ?? false;
    const [wLo, wHi] = u16(width);
    const [hLo, hHi] = u16(height);
    // Logical Screen Descriptor: no global colour table (each frame carries its own local palette).
    const lsd = Uint8Array.from([wLo, wHi, hLo, hHi, 0x70, 0, 0]);
    this.parts.push(HEADER, lsd);
    // `loops` counts the plays, 0 for ever. The NETSCAPE2.0 block counts the repeats after the first play,
    // 0 for ever too, and a GIF without the block plays once.
    const loops = Math.max(0, Math.round(options.loops ?? 0));
    if (this.animated && loops !== 1) {
      const [lLo, lHi] = u16(loops === 0 ? 0 : loops - 1);
      this.parts.push(NETSCAPE, Uint8Array.from([lLo, lHi, 0]));
    }
  }

  add(rgba: Pixels, delayMs = 0): void {
    this.parts.push(...encodeFrame(rgba, this.width, this.height, delayMs, this.animated));
  }

  finish(): Blob {
    return new Blob([...this.parts, TRAILER] as BlobPart[], { type: 'image/gif' });
  }
}

/** Encodes a single still RGBA frame as a GIF89a image. */
export function encodeGif(rgba: Pixels, width: number, height: number): Blob {
  const writer = new GifWriter(width, height, { animated: false });
  writer.add(rgba, 0);
  return writer.finish();
}
