import { ConvertError } from './errors';

function isWebp(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x50 &&
    bytes[11] === 0x46
  );
}

/** Fallback WASM WebP encoder, loaded only when the browser's own canvas cannot write WebP (older Safari). */
async function wasmEncoder(): Promise<typeof import('@jsquash/webp/encode.js').default> {
  return (await import('@jsquash/webp/encode.js')).default;
}

/**
 * Encodes straight-alpha sRGB RGBA as an 8-bit WebP. `quality` is 1–100. Transparency is kept.
 * Uses the browser's native OffscreenCanvas WebP encoder first; falls back to libwebp WASM (jSquash)
 * if the browser lacks native canvas WebP encoding.
 */
export async function encodeWebp(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
  quality: number,
): Promise<Blob> {
  const image = new ImageData(rgba as Uint8ClampedArray<ArrayBuffer>, width, height);
  try {
    const canvas = new OffscreenCanvas(width, height);
    const context = canvas.getContext('2d');
    if (context) {
      context.putImageData(image, 0, 0);
      const blob = await canvas.convertToBlob({ type: 'image/webp', quality: quality / 100 });
      if (blob.type === 'image/webp' && isWebp(new Uint8Array(await blob.slice(0, 12).arrayBuffer()))) return blob;
    }
  } catch {
    // Fall through to the WASM encoder (e.g. canvas size limit or missing native WebP encoder).
  }

  const encode = await wasmEncoder().catch(() => {
    throw new ConvertError({ code: 'webpEncoderNotLoaded' });
  });
  let bytes: ArrayBuffer;
  try {
    bytes = await encode(image, { quality });
  } catch (error) {
    if (error instanceof RangeError) throw error;
    throw new ConvertError({ code: 'webpNotEncoded', values: { width, height } });
  }
  return new Blob([bytes], { type: 'image/webp' });
}
