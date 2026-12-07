import type { ConvertOptions, Target } from './types';

/** The settings a page starts with. */
export function defaultOptions(target: Target, animation: ConvertOptions['animation'] = 'frames'): ConvertOptions {
  return {
    target,
    pngMode: 'truecolor',
    // AVIF's scale is not JPG's: 60 is where photos look like the original at a fraction of the size; WebP starts at 85.
    quality: target === 'avif' ? 60 : target === 'webp' ? 85 : 90,
    background: null,
    animation,
    tone: 'brightness',
    gamut: 'srgb',
    keepJpeg: true,
  };
}
