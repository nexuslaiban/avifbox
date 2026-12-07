import type { PageCopy } from '../types';
import { howToOpenAvif } from './guides/how-to-open-avif-file';
import { whatIsAvif } from './guides/what-is-avif';
import { home } from './home';
import { avifToPng } from './tools/avif-to-png';
import { avifToJpg } from './tools/avif-to-jpg';
import { avifToApng } from './tools/avif-to-apng';
import { jfifToJpg } from './tools/jfif-to-jpg';
import { jfifToPng } from './tools/jfif-to-png';
import { webpToPng } from './tools/webp-to-png';
import { webpToJpg } from './tools/webp-to-jpg';
import { jpgToAvif } from './tools/jpg-to-avif';
import { pngToAvif } from './tools/png-to-avif';
import { webpToAvif } from './tools/webp-to-avif';
import { viewer } from './viewer';

/** The site in Japanese: what the pages that have versions say. */
export const ja: PageCopy = {
  home,
  viewer,
  guides: { whatIsAvif, howToOpenAvif },
  tools: {
    'avif-to-png': avifToPng,
    'avif-to-jpg': avifToJpg,
    'avif-to-apng': avifToApng,
    'jfif-to-jpg': jfifToJpg,
    'jfif-to-png': jfifToPng,
    'webp-to-png': webpToPng,
    'webp-to-jpg': webpToJpg,
    'jpg-to-avif': jpgToAvif,
    'png-to-avif': pngToAvif,
    'webp-to-avif': webpToAvif,
  },
};
