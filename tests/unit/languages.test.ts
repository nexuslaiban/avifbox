import { describe, expect, it } from 'vitest';
import { tools } from '../../src/content/tools';
import { LANGUAGES, TRANSLATED, localPath } from '../../src/i18n/languages';
import { localHtml, localize, pageLink } from '../../src/i18n/links';

describe('the languages of the site', () => {
  it('AC-83 are English at the root, Japanese and Spanish under a prefix, each named in itself', () => {
    expect(LANGUAGES).toEqual([
      { code: 'en', name: 'English', prefix: '' },
      { code: 'ja', name: '日本語', prefix: '/ja' },
      { code: 'es', name: 'Español', prefix: '/es' },
    ]);
  });

  it('AC-83 AC-128 have versions of the home page, the tool pages, the viewer, the extension page and the guides', () => {
    expect(TRANSLATED).toHaveLength(25);
    expect(TRANSLATED).toContain('/webp-to-gif');
    expect(TRANSLATED).toContain('/png-to-webp');
    expect(TRANSLATED).toContain('/jpg-to-webp');
    expect([...TRANSLATED].sort()).toEqual(
      [
        '/',
        ...tools.map((tool) => `/${tool.slug}`),
        '/avif-viewer',
        '/extension',
        '/what-is-avif',
        '/how-to-open-avif-file',
        '/why-images-save-as-avif',
        '/avif-vs-webp',
        '/why-avif-to-png-is-larger',
        '/avif-transparency',
        '/animated-avif',
      ].sort(),
    );
  });
});

describe('the address of a page in a language', () => {
  it('AC-83 is the English address itself in English', () => {
    for (const href of ['/', '/#formats', '/avif-to-png?x=1#hdr', '/about#contact', 'https://example.com/']) {
      expect(localPath('en', href)).toBe(href);
    }
  });

  it('AC-83 gets the prefix where the language has a version, and keeps the query and the fragment', () => {
    expect(localPath('ja', '/')).toBe('/ja');
    expect(localPath('ja', '/#formats')).toBe('/ja#formats');
    expect(localPath('ja', '/avif-to-png')).toBe('/ja/avif-to-png');
    expect(localPath('ja', '/avif-to-png?x=1#hdr')).toBe('/ja/avif-to-png?x=1#hdr');
    expect(localPath('es', '/avif-viewer')).toBe('/es/avif-viewer');
    expect(localPath('ja', '/what-is-avif')).toBe('/ja/what-is-avif');
    expect(localPath('es', '/how-to-open-avif-file#windows')).toBe('/es/how-to-open-avif-file#windows');
    expect(localPath('es', '/?x=1')).toBe('/es?x=1');
  });

  it('AC-83 is left as it is where there is no version, or where it is no address of a page of the site', () => {
    for (const href of [
      '/about#contact',
      '/privacy',
      '/samples/photo.avif',
      '#formats',
      '/ja/avif-to-png',
      '//example.com/avif-to-png',
      'https://example.com/',
      'mailto:hello@avifbox.com',
    ]) {
      expect(localPath('ja', href)).toBe(href);
      expect(localPath('es', href)).toBe(href);
    }
  });
});

describe('a link in the copy of a page', () => {
  const html =
    'See <a href="/avif-to-jpg">AVIF to JPG</a>, <a href="/about">About AVIFBox</a>, ' +
    '<a href="/privacy">privacidad</a>, <a href="https://caniuse.com/avif">caniuse</a>, ' +
    '<a href="/samples/photo.avif">a sample</a> and <a href="/about#contact">contact</a>.';

  it('AC-89 leads to the version in the language, or to the English page and says it is English', () => {
    expect(localHtml('es', html)).toBe(
      'See <a href="/es/avif-to-jpg">AVIF to JPG</a>, <a href="/about" hreflang="en" lang="en">About AVIFBox</a>, ' +
        '<a href="/privacy" hreflang="en">privacidad</a>, <a href="https://caniuse.com/avif">caniuse</a>, ' +
        '<a href="/samples/photo.avif">a sample</a> and <a href="/about#contact" hreflang="en">contact</a>.',
    );
  });

  it('AC-89 is left as it is in English', () => {
    expect(localHtml('en', html)).toBe(html);
  });

  it('AC-89 takes the address from the href of the link, not from an attribute whose name ends in href', () => {
    expect(localHtml('es', '<a href="/avif-to-jpg" data-href="/about">JPG</a>')).toBe(
      '<a href="/es/avif-to-jpg" data-href="/about">JPG</a>',
    );
  });

  it('AC-89 is rewritten in every string of the copy, wherever it sits', () => {
    const copy = { title: 'Inicio', steps: [{ title: 'Uno', body: 'Ve a <a href="/">la portada</a>.' }], count: 3 };
    expect(localize('ja', copy)).toEqual({
      title: 'Inicio',
      steps: [{ title: 'Uno', body: 'Ve a <a href="/ja">la portada</a>.' }],
      count: 3,
    });
    expect(localize('en', copy)).toBe(copy);
  });
});

describe('a link to a page of the site, by its English address', () => {
  const names = { '/avif-to-png': 'AVIF → PNG' };

  it('AC-89 leads to the version in the language, under its name there', () => {
    expect(pageLink('ja', '/avif-to-png', names)).toEqual({ href: '/ja/avif-to-png', label: 'AVIF → PNG' });
  });

  it('AC-89 leads to an English-only page under its English name, marked English', () => {
    expect(pageLink('ja', '/about', names)).toEqual({
      href: '/about',
      label: 'About AVIFBox',
      lang: 'en',
      hreflang: 'en',
    });
  });

  it('AC-89 is a plain link on an English page', () => {
    expect(pageLink('en', '/about', names)).toEqual({ href: '/about', label: 'About AVIFBox' });
    expect(pageLink('en', '/avif-to-png', { '/avif-to-png': 'AVIF to PNG' })).toEqual({
      href: '/avif-to-png',
      label: 'AVIF to PNG',
    });
  });
});
