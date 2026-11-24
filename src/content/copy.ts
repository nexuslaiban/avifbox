import type { Lang } from '../i18n/languages';
import { es } from './es';
import { home } from './home';
import { ja } from './ja';
import { tools } from './tools';
import type { PageCopy } from './types';
import { viewer } from './viewer';

/** What each language says on the pages that have versions. English is the copy the English pages always had. */
export const COPY: Record<Lang, PageCopy> = {
  en: { home, viewer, tools: Object.fromEntries(tools.map((tool) => [tool.slug, tool])) },
  ja,
  es,
};
