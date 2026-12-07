import { describe, expect, it } from 'vitest';
import { probe } from '../../src/engine/probe';
import { ascii, box, concat, fixture } from './helpers';

describe('probe (AC-15)', () => {
  it('reads an 8-bit sRGB still AVIF', () => {
    expect(probe(fixture('still.avif'))).toEqual({
      format: 'avif',
      bitDepth: 8,
      animated: false,
      cicp: { primaries: 1, transfer: 13, matrix: 0, fullRange: true },
      hdr: null,
    });
  });

  it('reads the primary item, not the alpha auxiliary item', () => {
    const info = probe(fixture('alpha.avif'));
    expect(info?.bitDepth).toBe(8);
    expect(info?.cicp).toEqual({ primaries: 1, transfer: 13, matrix: 0, fullRange: true });
  });

  it('flags a 10-bit BT.2020 PQ AVIF as HDR', () => {
    expect(probe(fixture('hdr-pq.avif'))).toEqual({
      format: 'avif',
      bitDepth: 10,
      animated: false,
      cicp: { primaries: 9, transfer: 16, matrix: 0, fullRange: true },
      hdr: 'pq',
    });
  });

  it('flags HLG transfer as HDR', () => {
    const bytes = fixture('hdr-pq.avif').slice();
    const at = indexOf(bytes, 'colrnclx') + 8;
    bytes[at + 3] = 18; // transfer_characteristics low byte: PQ (16) -> HLG (18)
    expect(probe(bytes)?.hdr).toBe('hlg');
  });

  it('reads Display P3 primaries', () => {
    expect(probe(fixture('p3.avif'))?.cicp?.primaries).toBe(12);
  });

  it('detects an animated AVIF sequence', () => {
    const info = probe(fixture('anim.avif'));
    expect(info?.format).toBe('avif');
    expect(info?.animated).toBe(true);
  });

  it('detects still and animated WebP', () => {
    expect(probe(fixture('lossless.webp'))).toEqual({
      format: 'webp',
      bitDepth: 8,
      animated: false,
      cicp: null,
      hdr: null,
    });
    expect(probe(fixture('anim.webp'))?.animated).toBe(true);
  });

  it('detects JPEG (a .jfif file is a JPEG) and PNG', () => {
    expect(probe(fixture('photo.jfif'))?.format).toBe('jpeg');
    expect(probe(fixture('still.png'))?.format).toBe('png');
  });

  it('still identifies a truncated AVIF by its header', () => {
    expect(probe(fixture('corrupt.avif'))?.format).toBe('avif');
  });

  it('rejects data that is not a supported image', () => {
    expect(probe(new TextEncoder().encode('%PDF-1.7 not an image at all'))).toBeNull();
    expect(probe(new Uint8Array(0))).toBeNull();
    expect(probe(Uint8Array.from([0xff, 0xd8]))).toBeNull();
  });

  it('rejects an ISO BMFF file that is not AVIF (HEIC brand)', () => {
    const heic = box('ftyp', ascii('heic'), [0, 0, 0, 0], ascii('mif1'), ascii('heic'));
    expect(probe(heic)).toBeNull();
  });

  it('uses 12-bit depth and wide ipma indices when present', () => {
    // Primary item 1 owns property 2 (12-bit av1C); property 1 belongs to another item.
    const ipco = box('ipco', box('av1C', [0x81, 0x00, 0x00, 0x00]), box('av1C', [0x81, 0x00, 0x60, 0x00]));
    // version 0, flags 1 => 16-bit property indices
    const ipma = box('ipma', [0, 0, 0, 1], [0, 0, 0, 2], [0, 2, 1, 0x00, 0x01], [0, 1, 1, 0x80, 0x02]);
    const meta = box('meta', [0, 0, 0, 0], box('pitm', [0, 0, 0, 0], [0, 1]), box('iprp', ipco, ipma));
    const file = concat(box('ftyp', ascii('avif'), [0, 0, 0, 0], ascii('avif'), ascii('mif1')), meta);
    expect(probe(file)).toEqual({ format: 'avif', bitDepth: 12, animated: false, cicp: null, hdr: null });
  });

  it('reads the bit depth of a grid image from pixi, because a grid item has no av1C of its own', () => {
    const ipco = box(
      'ipco',
      box('pixi', [0, 0, 0, 0], [3, 10, 10, 10]),
      box('colr', ascii('nclx'), [0, 9, 0, 16, 0, 9, 0x80]),
    );
    const ipma = box('ipma', [0, 0, 0, 0], [0, 0, 0, 1], [0, 1, 2, 0x01, 0x02]);
    const meta = box('meta', [0, 0, 0, 0], box('pitm', [0, 0, 0, 0], [0, 1]), box('iprp', ipco, ipma));
    const file = concat(box('ftyp', ascii('avif'), [0, 0, 0, 0], ascii('avif'), ascii('mif1')), meta);
    expect(probe(file)).toMatchObject({ bitDepth: 10, hdr: 'pq' });
  });

  it('survives malformed box sizes without throwing', () => {
    const bad = concat(
      box('ftyp', ascii('avif'), [0, 0, 0, 0], ascii('avif')),
      Uint8Array.from([0xff, 0xff, 0xff, 0xff, 0x6d, 0x65, 0x74, 0x61, 1, 2, 3]),
    );
    expect(probe(bad)).toEqual({ format: 'avif', bitDepth: 8, animated: false, cicp: null, hdr: null });
  });
});

describe('probe of an AVIF that is cut off, or whose boxes lie about what they hold (AC-105)', () => {
  const ftyp = box('ftyp', ascii('avif'), [0, 0, 0, 0], ascii('avif'), ascii('mif1'));
  const itemOne = box('pitm', [0, 0, 0, 0], [0, 1]);
  const colrPq = box('colr', ascii('nclx'), [0, 9, 0, 16, 0, 9, 0x80]);
  /** The start of a box that claims more bytes than the file has; its size begins with these two bytes. */
  const overlong = (first: number, second = 0) => Uint8Array.from([first, second, 0, 0, ...ascii('free')]);

  /** An AVIF in which item 1 has every property of `ipco`, the properties being the last bytes of the file. */
  function avif(ipco: Uint8Array[], pitm = itemOne, item = [0, 1]): Uint8Array {
    const ipma = box('ipma', [0, 0, 0, 0], [0, 0, 0, 1], item, [ipco.length, ...ipco.map((_, i) => i + 1)]);
    return concat(ftyp, box('meta', [0, 0, 0, 0], pitm, box('iprp', ipma, box('ipco', ...ipco))));
  }

  it('takes no byte of the next box for a field its own box is too short to hold', () => {
    // Read on into the next box, these would be 12 bits, 10 bits and PQ.
    expect(probe(avif([box('av1C', [0x81, 0]), overlong(0x60)]))?.bitDepth).toBe(8);
    expect(probe(avif([box('pixi', [0, 0, 0, 0], [3]), overlong(10)]))?.bitDepth).toBe(8);
    expect(probe(avif([box('colr', ascii('nclx'), [0, 9]), overlong(0, 16)]))?.hdr).toBeNull();
    // An ipma cut off before the one property it lists: the next byte would name the first, which is PQ.
    const cutIpma = box('ipma', [0, 0, 0, 0], [0, 0, 0, 1], [0, 1, 1]);
    const meta = box('meta', [0, 0, 0, 0], itemOne, box('iprp', box('ipco', colrPq), cutIpma));
    expect(probe(concat(ftyp, meta, overlong(1)))?.hdr).toBeNull();
  });

  it('takes what an item has from ipma boxes only, whatever else iprp holds', () => {
    // Read as an ipma, this property says that item 1 has the second property, which is PQ.
    const likeIpma = Uint8Array.from([0, 0, 0, 12, 0, 0, 0, 1, 0, 1, 1, 2]);
    const ipma = box('ipma', [0, 0, 0, 0], [0, 0, 0, 1], [0, 9, 1, 2]);
    const meta = box('meta', [0, 0, 0, 0], itemOne, box('iprp', box('ipco', likeIpma, colrPq), ipma));
    expect(probe(concat(ftyp, meta))?.hdr).toBeNull();
  });

  it('takes what an item has from every ipma box of iprp, not from the first alone', () => {
    const others = box('ipma', [0, 0, 0, 0], [0, 0, 0, 1], [0, 2, 0]);
    const ours = box('ipma', [0, 0, 0, 0], [0, 0, 0, 1], [0, 1, 1, 1]);
    const meta = box('meta', [0, 0, 0, 0], itemOne, box('iprp', box('ipco', colrPq), others, ours));
    expect(probe(concat(ftyp, meta))?.hdr).toBe('pq');
  });

  it('has no primary item when the pitm box is too short to name one', () => {
    // Read on into the box behind it, a pitm of either version would name item 0, which has the PQ colour.
    expect(probe(avif([colrPq], box('pitm', [0, 0, 0, 0], [0]), [0, 0]))?.hdr).toBeNull();
    expect(probe(avif([colrPq], box('pitm', [1, 0, 0, 0], [0, 0]), [0, 0]))?.hdr).toBeNull();
    expect(probe(avif([colrPq], itemOne, [0, 1]))?.hdr).toBe('pq');
  });

  it('takes the depth from pixi only when it names a channel and a depth from 8 to 16', () => {
    const depth = (...pixi: number[]) => probe(avif([box('pixi', [0, 0, 0, 0], pixi)]))?.bitDepth;
    expect(depth(3, 12, 12, 12)).toBe(12);
    expect(depth(1, 16)).toBe(16);
    expect(depth(0, 10)).toBe(8); // no channel, so the byte behind the count is no depth
    expect(depth(3, 7, 7, 7)).toBe(8);
    expect(depth(3, 17, 17, 17)).toBe(8);
    // 8 is a depth like the others: it is taken, not left to what an av1C before it said.
    const twelveThenEight = [box('av1C', [0x81, 0, 0x60, 0]), box('pixi', [0, 0, 0, 0], [3, 8, 8, 8])];
    expect(probe(avif(twelveThenEight))?.bitDepth).toBe(8);
  });

  it('is read without an error wherever the file is cut off, whatever the order of its boxes', () => {
    const ipco = box('ipco', box('av1C', [0x81, 0, 0x60, 0]), box('pixi', [0, 0, 0, 0], [3, 12, 12, 12]), colrPq);
    // The two layouts of pitm and ipma: items named in 2 bytes and properties in 2, items in 4 and properties in 1.
    // The top bit of a property's number marks it as essential and is no part of the number.
    const narrow = [itemOne, box('ipma', [0, 0, 0, 1], [0, 0, 0, 2], [0, 9, 1, 0, 1], [0, 1, 3, 0x80, 1, 0, 2, 0, 3])];
    const wide = [
      box('pitm', [1, 0, 0, 0], [0, 0, 0, 1]),
      box('ipma', [1, 0, 0, 0], [0, 0, 0, 1], [0, 0, 0, 1], [3, 1, 2, 0x83]),
    ];
    // Each box is in turn the last of the file, the one a cut goes through while those before it are whole.
    const files = [narrow, wide].flatMap(([pitm, ipma]) => [
      box('meta', [0, 0, 0, 0], pitm, box('iprp', ipma, ipco)),
      box('meta', [0, 0, 0, 0], pitm, box('iprp', ipco, ipma)),
      box('meta', [0, 0, 0, 0], box('iprp', ipco, ipma), pitm),
    ]);
    for (const meta of files) {
      const file = concat(ftyp, meta);
      expect(probe(file)).toMatchObject({ bitDepth: 12, hdr: 'pq' });
      const failed: string[] = [];
      for (let length = 0; length < file.length; length++) {
        try {
          probe(file.subarray(0, length));
        } catch (error) {
          failed.push(`${length} of ${file.length} bytes: ${String(error)}`);
        }
      }
      expect(failed).toEqual([]);
    }
  });
});

function indexOf(bytes: Uint8Array, text: string): number {
  const needle = ascii(text);
  for (let i = 0; i <= bytes.length - needle.length; i++) {
    if (needle.every((b, j) => bytes[i + j] === b)) return i;
  }
  throw new Error(`${text} not found`);
}
