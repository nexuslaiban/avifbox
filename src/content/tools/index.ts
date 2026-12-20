import type { ToolPage } from '../types';
import { avifToApng } from './avif-to-apng';
import { avifToGif } from './avif-to-gif';
import { avifToJpg } from './avif-to-jpg';
import { avifToPng } from './avif-to-png';
import { avifToWebp } from './avif-to-webp';
import { jfifToJpg } from './jfif-to-jpg';
import { jfifToPng } from './jfif-to-png';
import { jpgToAvif } from './jpg-to-avif';
import { jpgToWebp } from './jpg-to-webp';
import { pngToAvif } from './png-to-avif';
import { pngToWebp } from './png-to-webp';
import { webpToAvif } from './webp-to-avif';
import { webpToGif } from './webp-to-gif';
import { webpToJpg } from './webp-to-jpg';
import { webpToPng } from './webp-to-png';

/** Tool pages, in the order they appear in navigation. */
export const tools: ToolPage[] = [
  avifToPng,
  avifToJpg,
  avifToWebp,
  avifToGif,
  avifToApng,
  jfifToJpg,
  jfifToPng,
  webpToPng,
  webpToJpg,
  webpToGif,
  jpgToAvif,
  pngToAvif,
  webpToAvif,
  jpgToWebp,
  pngToWebp,
];
