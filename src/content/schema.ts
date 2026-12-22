import { SITE } from './site';
import { SOURCES } from './sources';
import type { Faq } from './types';

/** The text a reader gets from the HTML strings of the copy: tags gone, escaped characters as themselves. */
const plain = (html: string): string =>
  html
    .replace(/<[^>]+>/g, '')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&amp;', '&');

/** The publisher of the site as one entity: every block that names it uses this `@id`. */
const publisher = {
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
};

export const ORGANIZATION: object = {
  '@context': 'https://schema.org',
  ...publisher,
  logo: `${SITE.url}/logo.png`,
  sameAs: [SOURCES.sourceCode],
};

export function faqSchema(entries: Faq[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: entries.map((entry) => ({
      '@type': 'Question',
      name: entry.question,
      acceptedAnswer: { '@type': 'Answer', text: plain(entry.answer) },
    })),
  };
}

/** A free converter that runs in the browser, living at `path`, described in the language of its page. */
export function appSchema(app: {
  name: string;
  path: string;
  description: string;
  features: string[];
  operatingSystem: string;
  browserRequirements: string;
}): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: app.name,
    url: `${SITE.url}${app.path}`,
    description: app.description,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: app.operatingSystem,
    browserRequirements: app.browserRequirements,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    featureList: app.features,
  };
}

export function articleSchema(page: {
  path: string;
  headline: string;
  description: string;
  published: string;
  updated: string;
  inLanguage?: string;
}): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.headline,
    description: page.description,
    url: `${SITE.url}${page.path}`,
    ...(page.inLanguage ? { inLanguage: page.inLanguage } : {}),
    datePublished: page.published,
    dateModified: page.updated,
    author: publisher,
    publisher,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE.url).href,
    })),
  };
}

export { plain };
