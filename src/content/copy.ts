import type { Lang } from '../i18n/languages';
import { es } from './es';
import { howToOpenAvif } from './guides/how-to-open-avif-file';
import { whatIsAvif } from './guides/what-is-avif';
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
    guides: { whatIsAvif, howToOpenAvif },
    tools: Object.fromEntries(tools.map((tool) => [tool.slug, tool])),
  },
  ja,
  es,
};
