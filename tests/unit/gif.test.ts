import { describe, expect, it } from 'vitest';
import { GifWriter, encodeGif, lzwEncode } from '../../src/engine/gif';

/** Minimal reference GIF LZW decoder to verify our encoder stays in lockstep across bit-width bumps and clears. */
function lzwDecode(subBlocks: Uint8Array, minCodeSize: number): Uint8Array {
  const bytes: number[] = [];
  for (let at = 0; at < subBlocks.length;) {
    const len = subBlocks[at++];
    if (len === 0) break;
    for (let i = 0; i < len; i++) bytes.push(subBlocks[at++]);
  }
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  let codeSize = minCodeSize + 1;
  let bitPos = 0;

  const readCode = (): number => {
    let value = 0;
    for (let b = 0; b < codeSize; b++, bitPos++) {
      const byte = bytes[bitPos >> 3] ?? 0;
      value |= ((byte >> (bitPos & 7)) & 1) << b;
    }
    return value;
  };

  let dict: number[][] = [];
  const reset = () => {
    dict = Array.from({ length: clearCode }, (_, i) => [i]);
    dict.push([], []); // clearCode, eoiCode
    codeSize = minCodeSize + 1;
  };
  reset();

  const out: number[] = [];
  let prev: number[] | null = null;
  while (true) {
    const code = readCode();
    if (code === clearCode) {
      reset();
      prev = null;
      continue;
    }
    if (code === eoiCode) break;
    let entry: number[];
    if (code < dict.length) {
      entry = dict[code];
    } else if (code === dict.length && prev) {
      entry = [...prev, prev[0]];
    } else {
      throw new Error(`invalid LZW code ${code} (dict=${dict.length})`);
    }
    for (const v of entry) out.push(v);
    if (prev && dict.length < 4096) {
      dict.push([...prev, entry[0]]);
      if (dict.length === 1 << codeSize && codeSize < 12) codeSize++;
    }
    prev = entry;
  }
  return Uint8Array.from(out);
}

describe('AC-120 GIF89a LZW encoder', () => {
  it('round-trips a small 2-colour stream (minCodeSize = 2)', () => {
    const input = Uint8Array.from({ length: 64 }, (_, i) => (i % 3 === 0 ? 1 : 0));
    const encoded = lzwEncode(input, 2);
    expect(encoded[encoded.length - 1]).toBe(0);
    expect(lzwDecode(encoded, 2)).toEqual(input);
  });

  it('round-trips across 9->10->11->12-bit bumps and 4096 dictionary Clear Code resets', () => {
    // Pseudo-random 256-colour pattern long enough to overflow the 4096-entry LZW dictionary multiple times.
    let state = 0x12345678;
    const input = new Uint8Array(25_000);
    for (let i = 0; i < input.length; i++) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      input[i] = (state >>> 24) & 0xff;
    }
    const encoded = lzwEncode(input, 8);
    expect(lzwDecode(encoded, 8)).toEqual(input);
  });
});

describe('AC-120 GIF89a container writer', () => {
  const SIDE = 4;
  const solid = (r: number, g: number, b: number, a = 255) =>
    Uint8ClampedArray.from({ length: SIDE * SIDE * 4 }, (_, i) => [r, g, b, a][i % 4]);
  const written = async (writer: GifWriter) => new Uint8Array(await writer.finish().arrayBuffer());
  const latin1 = (bytes: Uint8Array) => Buffer.from(bytes).toString('latin1');

  /** Walks GIF89a blocks properly (skipping colour tables and LZW sub-blocks) and returns every Graphic Control Extension. */
  function controls(bytes: Uint8Array): { disposal: number; seeThrough: boolean; delayCs: number }[] {
    const found: { disposal: number; seeThrough: boolean; delayCs: number }[] = [];
    let at = 13; // 6-byte header + 7-byte Logical Screen Descriptor
    if (bytes[10] & 0x80) at += 3 * (1 << ((bytes[10] & 7) + 1)); // skip Global Color Table if present
    const skipSubBlocks = () => {
      while (at < bytes.length) {
        const len = bytes[at++];
        if (len === 0) break;
        at += len;
      }
    };
    while (at < bytes.length && bytes[at] !== 0x3b) {
      const introducer = bytes[at++];
      if (introducer === 0x21) {
        const label = bytes[at++];
        if (label === 0xf9 && bytes[at] === 4) {
          found.push({
            disposal: (bytes[at + 1] >> 2) & 7,
            seeThrough: (bytes[at + 1] & 1) === 1,
            delayCs: bytes[at + 2] | (bytes[at + 3] << 8),
          });
        }
        skipSubBlocks();
      } else if (introducer === 0x2c) {
        const packed = bytes[at + 8];
        at += 9;
        if (packed & 0x80) at += 3 * (1 << ((packed & 7) + 1)); // skip Local Color Table
        at += 1; // LZW minimum code size
        skipSubBlocks();
      } else {
        throw new Error(`unexpected GIF block 0x${introducer.toString(16)} at ${at - 1}`);
      }
    }
    return found;
  }

  it('writes a valid still GIF89a with 1-bit transparency flag when transparent pixels exist', async () => {
    // 2x2 image: top-left opaque red, top-right semi-transparent (a=50 -> transparent), bottom row opaque blue.
    const rgba = Uint8ClampedArray.from([255, 0, 0, 255, 0, 255, 0, 50, 0, 0, 255, 255, 0, 0, 255, 255]);
    const blob = encodeGif(rgba, 2, 2);
    expect(blob.type).toBe('image/gif');
    const bytes = new Uint8Array(await blob.arrayBuffer());
    expect(latin1(bytes.subarray(0, 6))).toBe('GIF89a');
    expect(bytes[bytes.length - 1]).toBe(0x3b);
    expect(controls(bytes)).toEqual([{ disposal: 2, seeThrough: true, delayCs: 0 }]);
  });

  it('writes an animated GIF89a with NETSCAPE2.0 looping and frame delays floored to 20 ms', async () => {
    const writer = new GifWriter(SIDE, SIDE, { loops: 0, animated: true });
    writer.add(solid(255, 255, 255), 10); // below 20 ms -> floored to 2 cs
    writer.add(solid(40, 40, 40), 200); // 20 cs
    const bytes = await written(writer);

    expect(latin1(bytes.subarray(0, 6))).toBe('GIF89a');
    expect(latin1(bytes.subarray(16, 27))).toBe('NETSCAPE2.0');
    expect(bytes[29] | (bytes[30] << 8)).toBe(0);
    expect(controls(bytes).map(({ delayCs }) => delayCs)).toEqual([2, 20]);
    expect(bytes[bytes.length - 1]).toBe(0x3b);
  });

  it('clears every frame of an animation before the next, so a see-through pixel never shows the frame before', async () => {
    const holed = solid(0, 0, 255);
    holed.set([0, 0, 0, 0], 0);
    const writer = new GifWriter(SIDE, SIDE, { loops: 0, animated: true });
    writer.add(solid(255, 0, 0), 100); // opaque: what the next frame's hole must not show
    writer.add(holed, 100);
    writer.add(solid(0, 255, 0), 100);
    expect(controls(await written(writer)).map(({ disposal, seeThrough }) => ({ disposal, seeThrough }))).toEqual([
      { disposal: 2, seeThrough: false },
      { disposal: 2, seeThrough: true },
      { disposal: 2, seeThrough: false },
    ]);
  });

  it('plays as often as its source: no loop block for one play, one repeat fewer than the plays, 0 for ever', async () => {
    const animation = async (loops: number) => {
      const writer = new GifWriter(SIDE, SIDE, { loops, animated: true });
      writer.add(solid(255, 0, 0), 100);
      writer.add(solid(0, 0, 255), 100);
      return written(writer);
    };
    // A GIF with no NETSCAPE2.0 block plays once: the first frame follows the 13 bytes of header and screen.
    for (const single of [1, 1.4]) {
      const once = await animation(single);
      expect(latin1(once), `loops=${single}`).not.toContain('NETSCAPE2.0');
      expect([once[13], once[14]]).toEqual([0x21, 0xf9]);
      expect(controls(once)).toHaveLength(2);
    }

    // The block counts the repeats after the first play, at bytes 29..30.
    const repeats = async (loops: number) => {
      const bytes = await animation(loops);
      expect(latin1(bytes.subarray(16, 27)), `${loops} plays`).toBe('NETSCAPE2.0');
      return bytes[29] | (bytes[30] << 8);
    };
    expect(await repeats(2)).toBe(1);
    expect(await repeats(3)).toBe(2);
    expect(await repeats(0)).toBe(0);
    expect(await repeats(-2)).toBe(0);
  });

  it('writes delays in hundredths of a second, the only unit a GIF has: the nearest one, and no fewer than two', async () => {
    const writer = new GifWriter(SIDE, SIDE, { loops: 0, animated: true });
    for (const ms of [16.7, 33.3, 41.7, 50, 66.7]) writer.add(solid(1, 2, 3), ms);
    expect(controls(await written(writer)).map(({ delayCs }) => delayCs)).toEqual([2, 3, 4, 5, 7]);
  });
});
