import { NAV } from '../content/site';
import type { Related } from '../content/types';
import { TRANSLATED, localPath, type Lang } from './languages';
import type { SiteMessages } from './site/en';

/** The pages that stay English in every language, under their English names. */
const ENGLISH_ONLY: Record<string, string> = Object.fromEntries(
  [...NAV.guides, ...NAV.about].map((link) => [link.href, link.label]),
);

/** A link to a page of the site, as a template writes it. */
export interface PageLink {
  href: string;
  label: string;
  /** Set on a link from a page in another language to a page that is English only. */
  lang?: 'en';
  hreflang?: 'en';
}

/**
 * The link to the page at the English address `href` from a page in `lang`: its version in that
 * language, under the name `names` gives it, or the English page under its English name, said to be
 * English (AC-89).
 */
export function pageLink(lang: Lang, href: string, names: Partial<Record<string, string>>): PageLink {
  if (TRANSLATED.includes(href)) return { href: localPath(lang, href), label: names[href] ?? href };
  const label = ENGLISH_ONLY[href] ?? href;
  return lang === 'en' ? { href, label } : { href, label, lang: 'en', hreflang: 'en' };
}

/** A card leading to a page: its name, what it is, a line about it. */
export interface Card extends PageLink {
  kind: string;
  note: string;
}

/** The card for `related` on a page in the language of `messages`. */
export function card(lang: Lang, related: Related, messages: SiteMessages): Card {
  const notes: Partial<Record<string, string>> = messages.notes;
  return {
    ...pageLink(lang, related.href, messages.names),
    kind: messages.kinds[related.kind],
    note: notes[related.href] ?? related.note,
  };
}

/**
 * The links of HTML copy, written with English addresses, made right for a page in `lang`: to the
 * version in that language where there is one (AC-83), and otherwise to the English page, saying so
 * with `hreflang`, and with `lang` when the link reads as the English page's name (AC-89).
 */
export function localHtml(lang: Lang, html: string): string {
  if (lang === 'en') return html;
  return html.replace(/<a href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (link, href: string, rest: string, text: string) => {
    const local = localPath(lang, href);
    if (local !== href) return `<a href="${local}"${rest}>${text}</a>`;
    const name = ENGLISH_ONLY[href.split(/[?#]/)[0]];
    if (name === undefined) return link;
    return `<a href="${href}" hreflang="en"${text === name ? ' lang="en"' : ''}${rest}>${text}</a>`;
  });
}

/** `localHtml` applied to every string of a page's copy. English copy is returned as it is. */
export function localize<T>(lang: Lang, copy: T): T {
  if (lang === 'en') return copy;
  const walk = (value: unknown): unknown => {
    if (typeof value === 'string') return localHtml(lang, value);
    if (Array.isArray(value)) return value.map(walk);
    if (value && typeof value === 'object')
      return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, walk(inner)]));
    return value;
  };
  return walk(copy) as T;
}
