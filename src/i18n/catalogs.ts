import type { Lang } from './languages';
import { en as templatesEn, type SiteMessages } from './site/en';
import { es as templatesEs } from './site/es';
import { ja as templatesJa } from './site/ja';
import { en as uiEn, type UiMessages } from './ui/en';
import { es as uiEs } from './ui/es';
import { ja as uiJa } from './ui/ja';

/**
 * Every language's messages, for the page templates and for the tests. Not for the converter and the
 * viewer: they get their language's messages from the page, so that a page carries one language.
 */
export const UI: Record<Lang, UiMessages> = { en: uiEn, ja: uiJa, es: uiEs };
export const TEMPLATES: Record<Lang, SiteMessages> = { en: templatesEn, ja: templatesJa, es: templatesEs };
