import { describe, expect, it, vi } from 'vitest';
import { parts, plural, say } from '../../src/i18n/say';
import { UI } from '../../src/i18n/catalogs';
import { en } from '../../src/i18n/ui/en';
import { formatBytes, sizeChange } from '../../src/ui/format';

describe('a message', () => {
  it('AC-90 has its placeholders filled with the values given, as they are', () => {
    expect(say('en', 'Could not encode this {width}×{height} image as AVIF.', { width: 8000, height: 6000 })).toBe(
      'Could not encode this 8000×6000 image as AVIF.',
    );
    expect(say('es', '{name} · {name}', { name: 'a.avif' })).toBe('a.avif · a.avif');
    expect(say('en', 'No placeholder.')).toBe('No placeholder.');
    // Whole numbers, such as pixels and counts, are written as English writes them, in every language.
    expect(say('es', UI.es.viewer.pixels, { width: 10000, height: 1 })).toBe('10000 × 1 píxeles');
  });

  it("AC-90 that counts is chosen by the language's plural rules", () => {
    const files = { en: plural({ one: '{count} file', other: '{count} files' }) };
    expect(say('en', files.en, { count: 1 })).toBe('1 file');
    expect(say('en', files.en, { count: 2 })).toBe('2 files');
    expect(say('en', files.en, { count: 0 })).toBe('0 files');

    const archivos = plural({ one: '{count} archivo', other: '{count} archivos' });
    expect(say('es', archivos, { count: 1 })).toBe('1 archivo');
    expect(say('es', archivos, { count: 2 })).toBe('2 archivos');
    // Spanish has a form for millions that the message need not give: `other` stands in for it.
    expect(say('es', archivos, { count: 1_000_000 })).toBe('1000000 archivos');

    const ken = plural({ other: '{count}件' });
    expect(say('ja', ken, { count: 1 })).toBe('1件');
    expect(say('ja', ken, { count: 2 })).toBe('2件');
  });

  it('AC-90 of the frames selected agrees with the number of frames', () => {
    const chosen = (lang: 'en' | 'ja' | 'es', count: number) =>
      say(lang, UI[lang].row.chosen, { chosen: 1, total: count, count });
    expect(chosen('en', 1)).toBe('1 of 1 frame selected');
    expect(chosen('en', 24)).toBe('1 of 24 frames selected');
    expect(chosen('es', 1)).toMatch(/\bfotograma\b/);
    expect(chosen('es', 24)).toMatch(/\bfotogramas\b/);
    // The types ask for the count of a message that counts (`pnpm check`); without it `other` is said.
    // @ts-expect-error -- no `count`
    expect(say('en', UI.en.row.chosen, { chosen: 1, total: 1 })).toBe('1 of 1 frames selected');
  });
});

describe('a message in an older browser', () => {
  // Chrome has had `Object.hasOwn` since 93. The module is loaded again without it, as that browser
  // loads it: a reference kept when the module loads fails there as much as a call does.
  it('AC-107 has its placeholders filled without Object.hasOwn, which the converter does not ask a browser for', async () => {
    const hasOwn = Object.hasOwn;
    Object.hasOwn = undefined as never;
    let said: unknown;
    let cut: unknown;
    try {
      vi.resetModules();
      const older = await import('../../src/i18n/say');
      said = older.say('en', '{done} of {total}', { done: 2, total: 5 });
      cut = older.parts('en', 'Press {key}', { key: 'Enter' });
    } finally {
      Object.hasOwn = hasOwn;
    }
    expect(said).toBe('2 of 5');
    expect(cut).toEqual(['Press ', 'Enter']);
  });
});

describe('a message with markup in it', () => {
  const strong = (text: string | number) => ({ strong: String(text) });

  it('AC-90 is cut at its placeholders, with the values in their place', () => {
    expect(parts('en', 'Converting… {done} of {total}', { done: strong(1), total: strong(3) })).toEqual([
      'Converting… ',
      { strong: '1' },
      ' of ',
      { strong: '3' },
    ]);
    expect(parts('ja', '{ctrl}+{v} で貼り付け', { ctrl: 'Ctrl', v: 'V' })).toEqual(['Ctrl', '+', 'V', ' で貼り付け']);
  });

  it('AC-90 that counts is chosen by the number given as `count`, which need not be shown', () => {
    const ready = plural({ one: '{done} file ready', other: '{done} files ready' });
    expect(parts('en', ready, { count: 1, done: strong(1) })).toEqual([{ strong: '1' }, ' file ready']);
    expect(parts('en', ready, { count: 4, done: strong(4) })).toEqual([{ strong: '4' }, ' files ready']);
  });
});

describe('a number of bytes', () => {
  it("AC-90 is written in the language's way", () => {
    expect(formatBytes(1536, 'en')).toBe('1.5 KB');
    expect(formatBytes(1536, 'ja')).toBe('1.5 KB');
    expect(formatBytes(1536, 'es')).toBe('1,5 KB');
    expect(formatBytes(4.56 * 1024 * 1024, 'es')).toBe('4,56 MB');
    expect(formatBytes(512, 'es')).toBe('512 B');
  });
});

describe('a change of size', () => {
  const es = {
    ...en,
    lang: 'es',
    size: {
      same: 'mismo tamaño',
      smaller: '{percent} % más pequeño',
      larger: '{percent} % más grande',
      times: '{factor}× más grande',
    },
  } as const;

  it("AC-90 is said with the language's messages and numbers", () => {
    expect(sizeChange(1554, 12764, es)).toBe('8,2× más grande');
    expect(sizeChange(1000, 1040, es)).toBe('4 % más grande');
    expect(sizeChange(1000, 620, es)).toBe('38 % más pequeño');
    expect(sizeChange(1000, 1000, es)).toBe('mismo tamaño');
  });

  it('AC-90 is said in English as before', () => {
    expect(sizeChange(1554, 12764, en)).toBe('8.2× larger');
    expect(sizeChange(1000, 620, en)).toBe('38% smaller');
  });
});
