/** The languages of the site, English first. English lives at the root; the others under their prefix. */
export const LANGUAGES = [
  { code: 'en', name: 'English', prefix: '' },
  { code: 'ja', name: '日本語', prefix: '/ja' },
  { code: 'es', name: 'Español', prefix: '/es' },
] as const;

export type Lang = (typeof LANGUAGES)[number]['code'];

/**
 * The English addresses of the pages that have a version in every language. Spelled out rather than
 * taken from the tool pages, so that the converter and the viewer can rewrite a link without carrying
 * the copy of every page (a unit test keeps the two in step).
 */
export const TRANSLATED: readonly string[] = [
  '/',
  '/avif-to-png',
  '/avif-to-jpg',
  '/avif-to-webp',
  '/avif-to-gif',
  '/avif-to-apng',
  '/jfif-to-jpg',
  '/jfif-to-png',
  '/webp-to-png',
  '/webp-to-jpg',
  '/webp-to-gif',
  '/jpg-to-avif',
  '/png-to-avif',
  '/webp-to-avif',
  '/jpg-to-webp',
  '/png-to-webp',
  '/avif-viewer',
  '/extension',
  '/what-is-avif',
  '/how-to-open-avif-file',
  '/why-images-save-as-avif',
  '/avif-vs-webp',
  '/why-avif-to-png-is-larger',
  '/avif-transparency',
  '/animated-avif',
];

/**
 * The address in `lang` of the page an English address names: `/avif-to-png#hdr` -> `/ja/avif-to-png#hdr`.
 * What has no version in that language, or is no address of a page of the site, is returned as it is.
 */
export function localPath(lang: Lang, href: string): string {
  const prefix = LANGUAGES.find((language) => language.code === lang)!.prefix;
  const end = href.search(/[?#]|$/);
  const path = href.slice(0, end);
  if (!prefix || !TRANSLATED.includes(path)) return href;
  return (path === '/' ? prefix : prefix + path) + href.slice(end);
}
