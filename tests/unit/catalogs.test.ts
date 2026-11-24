import { describe, expect, it } from 'vitest';
import { TEMPLATES, UI } from '../../src/i18n/catalogs';
import { LANGUAGES } from '../../src/i18n/languages';

const OTHERS = LANGUAGES.map(({ code }) => code).filter((code) => code !== 'en');

/** Every string of a catalog by its path, plural forms under the message's path. */
function strings(value: unknown, path = ''): Map<string, string[]> {
  const found = new Map<string, string[]>();
  const walk = (inner: unknown, at: string) => {
    if (typeof inner === 'string') found.set(at, [...(found.get(at) ?? []), inner]);
    else if (Array.isArray(inner)) inner.forEach((item, index) => walk(item, `${at}[${index}]`));
    else if (inner && typeof inner === 'object')
      for (const [key, item] of Object.entries(inner)) {
        // The forms of a message that counts are one message.
        const plural = ['zero', 'one', 'two', 'few', 'many', 'other'].includes(key) && 'other' in inner;
        walk(item, plural ? at : `${at}.${key}`);
      }
  };
  walk(value, path);
  return found;
}

const placeholders = (texts: string[]) => [...new Set(texts.flatMap((text) => text.match(/\{\w+\}/g) ?? []))].sort();

describe.each(OTHERS)('the %s catalogs', (lang) => {
  for (const [name, catalogs] of [
    ['interface', UI],
    ['templates', TEMPLATES],
  ] as const) {
    it(`AC-90 give the ${name} every message English has, with the same placeholders`, () => {
      const english = strings(catalogs.en);
      const own = strings(catalogs[lang]);
      expect([...own.keys()].sort()).toEqual([...english.keys()].sort());
      const differ = [...english].filter(
        ([path, texts]) => path !== '.lang' && placeholders(texts).join() !== placeholders(own.get(path)!).join(),
      );
      expect(differ.map(([path]) => path)).toEqual([]);
    });
  }

  it('AC-90 call a page by one name: the viewer’s links as the menus do', () => {
    expect(UI[lang].viewer.toPng).toBe(TEMPLATES[lang].names['/avif-to-png']);
    expect(UI[lang].viewer.toJpg).toBe(TEMPLATES[lang].names['/avif-to-jpg']);
  });

  it('AC-90 name their language', () => {
    expect(UI[lang].lang).toBe(lang);
    expect(TEMPLATES[lang].lang).toBe(lang);
  });
});
