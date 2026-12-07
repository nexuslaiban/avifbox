import type { Pixels } from '../src/engine/types';

/** Stands in for `src/engine/avif.ts` in the extension's build (see vite.config.ts): the extension never writes AVIF. */
export async function encodeAvif(_rgba: Pixels, _width: number, _height: number, _quality: number): Promise<Blob> {
  throw new Error('AVIF output is not supported in the browser extension');
}
