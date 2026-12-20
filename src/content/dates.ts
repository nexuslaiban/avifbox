/**
 * Truthful publication and last-modified ISO dates for every page on the site.
 * Single source of truth: visible guide/privacy dates, Article JSON-LD and sitemap `<lastmod>` all
 * read from here. Imported by `astro.config.mjs`, so keep this file free of imports.
 */
export const GUIDE_DATES: Record<string, { published: string; updated: string }> = {
  '/what-is-avif': { published: '2026-11-11', updated: '2026-12-20' },
  '/how-to-open-avif-file': { published: '2026-11-11', updated: '2026-12-20' },
  '/why-images-save-as-avif': { published: '2026-12-07', updated: '2026-12-07' },
  '/avif-vs-webp': { published: '2026-12-07', updated: '2026-12-07' },
  '/why-avif-to-png-is-larger': { published: '2026-12-12', updated: '2026-12-12' },
  '/avif-transparency': { published: '2026-12-12', updated: '2026-12-12' },
  '/animated-avif': { published: '2026-12-12', updated: '2026-12-12' },
};

/** The day `/privacy` last changed. */
export const PRIVACY_UPDATED = '2026-12-06';

/**
 * Last meaningful content change per English route (used for sitemap `<lastmod>`).
 * Update a route's date whenever its copy or converter behaviour meaningfully changes.
 */
export const PAGE_DATES: Record<string, string> = {
  '/': '2026-12-20',
  '/avif-to-png': '2026-12-20',
  '/avif-to-jpg': '2026-12-20',
  '/avif-to-webp': '2026-12-07',
  '/avif-to-gif': '2026-12-08',
  '/avif-to-apng': '2026-12-20',
  '/jfif-to-jpg': '2026-12-20',
  '/jfif-to-png': '2026-12-20',
  '/webp-to-png': '2026-12-20',
  '/webp-to-jpg': '2026-12-20',
  '/webp-to-gif': '2026-12-20',
  '/jpg-to-avif': '2026-12-20',
  '/png-to-avif': '2026-12-20',
  '/webp-to-avif': '2026-12-20',
  '/jpg-to-webp': '2026-12-20',
  '/png-to-webp': '2026-12-20',
  '/avif-viewer': '2026-12-20',
  '/extension': '2026-12-07',
  ...Object.fromEntries(Object.entries(GUIDE_DATES).map(([path, dates]) => [path, dates.updated])),
  '/about': '2026-12-20',
  '/privacy': PRIVACY_UPDATED,
};

/**
 * Returns the ISO `YYYY-MM-DD` last-modified date for any canonical pathname (including `/ja` and `/es` versions).
 */
export function lastmodOf(pathname: string): string | undefined {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const english = clean.replace(/^\/(ja|es)(?=\/|$)/, '') || '/';
  return PAGE_DATES[english];
}

const LOCALES: Record<string, string> = { en: 'en-GB', ja: 'ja-JP', es: 'es' };

/** Formats an ISO day in the page's language (e.g. "7 December 2026", "2026年12月7日", "7 de diciembre de 2026"). */
export function longDate(day: string, lang: 'en' | 'ja' | 'es' = 'en'): string {
  return new Intl.DateTimeFormat(LOCALES[lang] ?? 'en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(
    new Date(day),
  );
}
