import { describe, expect, it } from 'vitest';
import { tools } from '../../src/content/tools';
import { LANGUAGES, TRANSLATED, localPath } from '../../src/i18n/languages';

describe('the languages of the site', () => {
  it('AC-83 are English at the root, Japanese and Spanish under a prefix, each named in itself', () => {
    expect(LANGUAGES).toEqual([
      { code: 'en', name: 'English', prefix: '' },
      { code: 'ja', name: '日本語', prefix: '/ja' },
      { code: 'es', name: 'Español', prefix: '/es' },
    ]);
  });

  it('AC-83 have versions of the home page, the tool pages and the viewer, and of nothing else', () => {
    expect([...TRANSLATED].sort()).toEqual(['/', ...tools.map((tool) => `/${tool.slug}`), '/avif-viewer'].sort());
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
    expect(localPath('es', '/?x=1')).toBe('/es?x=1');
  });

  it('AC-83 is left as it is where there is no version, or where it is no address of a page of the site', () => {
    for (const href of [
      '/about#contact',
      '/what-is-avif',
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
