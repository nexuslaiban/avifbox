import type { Lang } from '../i18n/languages';
import { es } from './es';
import { extension } from './extension';
import { animatedAvif } from './guides/animated-avif';
import { transparency } from './guides/avif-transparency';
import { avifVsWebp } from './guides/avif-vs-webp';
import { howToOpenAvif } from './guides/how-to-open-avif-file';
import { whatIsAvif } from './guides/what-is-avif';
import { pngSize } from './guides/why-avif-to-png-is-larger';
import { whySaveAsAvif } from './guides/why-images-save-as-avif';
import { home } from './home';
import { ja } from './ja';
import { tools } from './tools';
import type { PageCopy } from './types';
import { viewer } from './viewer';

/** What each language says on the pages that have versions. */
export const COPY: Record<Lang, PageCopy> = {
  en: {
    home,
    viewer,
    extension,
    guides: { whatIsAvif, howToOpenAvif, whySaveAsAvif, avifVsWebp, pngSize, transparency, animatedAvif },
    tools: Object.fromEntries(tools.map((tool) => [tool.slug, tool])),
  },
  ja,
  es,
};
