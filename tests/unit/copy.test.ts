import { describe, expect, it } from 'vitest';
import { COPY } from '../../src/content/copy';
import { tools } from '../../src/content/tools';
import { LANGUAGES, type Lang } from '../../src/i18n/languages';

const OTHERS = LANGUAGES.map(({ code }) => code).filter((code) => code !== 'en');

/** AC-22 and AC-86: how long a title and a description may be, by language. */
const DESCRIPTION: Record<Lang, [number, number]> = { en: [70, 160], ja: [50, 120], es: [70, 160] };

describe.each(OTHERS)('the %s copy', (lang) => {
  const own = COPY[lang];
  const english = COPY.en;
  const pages = [
    ['home', english.home, own.home],
    ['viewer', english.viewer, own.viewer],
    ...tools.map((tool) => [tool.slug, english.tools[tool.slug], own.tools[tool.slug]] as const),
  ] as const;

  it.each(pages)('AC-22 gives %s a title and a description of the right length', (_, __, page) => {
    expect(page.title.length).toBeGreaterThan(20);
    expect(page.title.length, page.title).toBeLessThanOrEqual(65);
    expect(page.description.length, page.description).toBeGreaterThanOrEqual(DESCRIPTION[lang][0]);
    expect(page.description.length, page.description).toBeLessThanOrEqual(DESCRIPTION[lang][1]);
  });

  it('AC-22 gives every page its own title', () => {
    const titles = pages.flatMap(([, en, page]) => [en.title, page.title]);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it.each(pages)('AC-87 gives %s the structure of its English page', (_, en, page) => {
    const shape = (copy: typeof en) => ({
      steps: copy.steps.length,
      faq: copy.faq.length,
      sections: 'sections' in copy ? copy.sections.map((section) => [section.id, section.body.length]) : [],
      comparison: 'comparison' in copy ? copy.comparison.rows.length : 0,
      features: 'features' in copy ? copy.features.length : 0,
      keeps: 'keeps' in copy ? Object.keys(copy.keeps).sort() : [],
      blurbs: 'blurbs' in copy ? Object.keys(copy.blurbs).sort() : [],
      facts: 'facts' in copy ? copy.facts.length : 0,
      emphasis: (copy.h1.match(/<em>/g) ?? []).length,
    });
    expect(shape(page)).toEqual(shape(en));
  });

  it('AC-86 names the home page and the viewer in the language', () => {
    expect(own.home.title).toMatch(lang === 'ja' ? /^AVIF変換/ : /^Convertidor AVIF/);
    expect(own.viewer.title).toMatch(lang === 'ja' ? /^AVIFビューアー/ : /^Visor AVIF/);
  });
});
