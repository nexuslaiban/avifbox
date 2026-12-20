import type { PageCopy } from '../types';
import { extension } from './extension';
import { animatedAvif } from './guides/animated-avif';
import { transparency } from './guides/avif-transparency';
import { avifVsWebp } from './guides/avif-vs-webp';
import { howToOpenAvif } from './guides/how-to-open-avif-file';
import { whatIsAvif } from './guides/what-is-avif';
import { pngSize } from './guides/why-avif-to-png-is-larger';
import { whySaveAsAvif } from './guides/why-images-save-as-avif';
import { home } from './home';
import { avifToPng } from './tools/avif-to-png';
import { avifToJpg } from './tools/avif-to-jpg';
import { avifToWebp } from './tools/avif-to-webp';
import { avifToGif } from './tools/avif-to-gif';
import { avifToApng } from './tools/avif-to-apng';
import { jfifToJpg } from './tools/jfif-to-jpg';
import { jfifToPng } from './tools/jfif-to-png';
import { webpToPng } from './tools/webp-to-png';
import { webpToJpg } from './tools/webp-to-jpg';
import { webpToGif } from './tools/webp-to-gif';
import { jpgToAvif } from './tools/jpg-to-avif';
import { pngToAvif } from './tools/png-to-avif';
import { webpToAvif } from './tools/webp-to-avif';
import { jpgToWebp } from './tools/jpg-to-webp';
import { pngToWebp } from './tools/png-to-webp';
import { viewer } from './viewer';

/** The site in Japanese: what the pages that have versions say. */
export const ja: PageCopy = {
  home,
  viewer,
  extension,
  guides: { whatIsAvif, howToOpenAvif, whySaveAsAvif, avifVsWebp, pngSize, transparency, animatedAvif },
  tools: {
    'avif-to-png': avifToPng,
    'avif-to-jpg': avifToJpg,
    'avif-to-webp': avifToWebp,
    'avif-to-gif': avifToGif,
    'avif-to-apng': avifToApng,
    'jfif-to-jpg': jfifToJpg,
    'jfif-to-png': jfifToPng,
    'webp-to-png': webpToPng,
    'webp-to-jpg': webpToJpg,
    'webp-to-gif': webpToGif,
    'jpg-to-avif': jpgToAvif,
    'png-to-avif': pngToAvif,
    'webp-to-avif': webpToAvif,
    'jpg-to-webp': jpgToWebp,
    'png-to-webp': pngToWebp,
  },
};
