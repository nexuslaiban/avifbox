import { expect, test, type Locator, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COPY } from '../../src/content/copy';
import { SITE } from '../../src/content/identity';
import { NAV } from '../../src/content/site';
import { TEMPLATES, UI } from '../../src/i18n/catalogs';
import { LANGUAGES, TRANSLATED, localPath, type Lang } from '../../src/i18n/languages';
import { say } from '../../src/i18n/say';
import {
  AXE_IN_WEBKIT,
  addFiles,
  axe,
  download,
  expectFaqData,
  expectFreeApp,
  jsonLd,
  upload,
  type Upload,
} from './helpers';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const ORIGIN = 'https://avifbox.com';
const OTHERS = ['ja', 'es'] as const;
type Other = (typeof OTHERS)[number];
/** The pages that stay in English in this phase, and the names they are listed under. */
const ENGLISH_ONLY: Record<string, string> = Object.fromEntries(NAV.about.map((link) => [link.href, link.label]));
const GUIDES = new Set<string>(NAV.guides.map(({ href }) => href));
const LANGUAGE_WORD: Record<Lang, string> = { en: 'Language', ja: '言語', es: 'Idioma' };

const absolute = (path: string) => (path === '/' ? `${ORIGIN}/` : `${ORIGIN}${path}`);
const languageOf = (path: string): Lang => (/^\/(ja|es)(?=\/|$)/.exec(path)?.[1] as Lang | undefined) ?? 'en';
const englishOf = (path: string): string => path.replace(/^\/(ja|es)(?=\/|$)/, '') || '/';
const literal = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** An animation of 24 frames, the one published as a sample. */
const ANIMATED: Upload = {
  name: 'animated.avif',
  mimeType: 'image/avif',
  buffer: readFileSync(join(ROOT, 'public', 'samples', 'animated.avif')),
};
/** Seven English words: a file name is never translated, and AC-88 must not count it as copy. */
const LONG_NAME = 'photo of the old harbour at dusk';

// ---------- AC-88: what a page says, block by block ----------

interface Block {
  text: string;
  /** Inside an element marked `lang="en"`. */
  english: boolean;
  /** Inside `<code>`. */
  code: boolean;
}

/**
 * The blocks of AC-88: the title, the description, every text node of `<body>` outside program text,
 * the text of `<noscript>`, and the values of `alt`, `title`, `aria-label` and `placeholder`. White
 * space collapsed, `names` taken out, empty blocks dropped.
 */
async function blocks(page: Page, names: string[] = []): Promise<Block[]> {
  const raw = await page.evaluate(() => {
    const found: Block[] = [];
    const add = (text: string | null | undefined, element: Element | null) =>
      found.push({
        text: text ?? '',
        english: element?.closest('[lang]')?.getAttribute('lang') === 'en',
        code: element?.closest('code') != null,
      });
    add(document.title, null);
    add(document.querySelector('meta[name=description]')?.getAttribute('content'), null);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const parent = walker.currentNode.parentElement;
      if (parent?.closest('script, style, template, noscript')) continue;
      add(walker.currentNode.textContent, parent);
    }
    // With scripts on, a <noscript> holds its markup as text: read it as a page would without them.
    for (const noscript of document.body.querySelectorAll('noscript')) {
      const inner = new DOMParser().parseFromString(noscript.textContent ?? '', 'text/html');
      add(inner.body.textContent, noscript);
    }
    for (const element of document.body.querySelectorAll('*'))
      for (const attribute of ['alt', 'title', 'aria-label', 'placeholder'])
        if (element.hasAttribute(attribute)) add(element.getAttribute(attribute), element);
    return found;
  });
  const collapse = (text: string) => text.replace(/\s+/g, ' ').trim();
  return raw
    .map((block) => ({
      ...block,
      text: collapse(names.reduce((text, name) => text.split(name).join(' '), block.text)),
    }))
    .filter((block) => block.text !== '');
}

/** Names: blocks the same in English and in every language by right. */
const NAMES = [
  'AVIF',
  'Box',
  'AVIFBox',
  'PNG',
  'JPG',
  'JFIF',
  'WebP',
  'GIF',
  'GIF89a',
  'GIF (GIF89a)',
  'APNG',
  'HDR',
  'HDR (PQ / HLG)',
  'Truecolor',
  'PNG · Truecolor',
  'sRGB',
  'Display P3',
  'libavif',
  'jSquash',
  'image/jpeg',
  'image/avif',
  'image/webp',
  'Linux',
  'iOS 16',
  'Photoshop',
  'Photoshop 26.8',
  'Chrome',
  'Chrome MV3',
  'Chrome Web Store',
  'Manifest V3',
  'GitHub',
  'GitHub Releases',
  'Microsoft Word / PowerPoint',
  'Android 12',
  'AV1 Image File Format',
  'Alliance for Open Media',
  'AV1 Video Extension',
  'ITU-T T.871',
  'ImageDecoder',
  'Content-Security-Policy',
  'Core Web Vitals',
  'Ctrl',
  'V',
  'English',
  'Español',
];
/** Blocks the same in English and in the language by right: names, and words the languages share. */
const SAME: Record<Other, Set<string>> = {
  ja: new Set(NAMES),
  es: new Set([...NAMES, 'Error', 'JPEG File Interchange Format', 'JFIF / JPEG']),
};
/** A block made of file extensions only, such as the shipping label's ".AVIF → .PNG" or ".AVIF / .WEBP". */
const EXTENSIONS = /^(?:(?:\.[A-Za-z]+|APNG|→|\/)\s?)+$/;

const words = (text: string) => text.split(' ').filter((word) => /[\p{L}\p{N}]/u.test(word));

/** Check 1: a block the English page has too, with a Latin word in it, is marked English or is a name. Not code. */
function untranslated(lang: Other, translated: Block[], english: Block[]): string[] {
  const inEnglish = new Set(english.map((block) => block.text));
  return translated
    .filter((block) => !block.english && !block.code && inEnglish.has(block.text))
    .map((block) => block.text)
    .filter((text) => /\p{Script=Latin}{3}/u.test(text) && !EXTENSIONS.test(text) && !SAME[lang].has(text));
}

/** Check 2: sentences of six words or more of the English page that the translated page still holds. */
function leftOverSentences(translated: Block[], english: Block[]): string[] {
  const text = translated
    .filter((block) => !block.english && !block.code)
    .map((block) => block.text)
    .join(' ');
  const sentences = (texts: string[]) => texts.flatMap((part) => part.split(/(?<=[.?!])\s+/));
  // Cut from the joined text, a sentence keeps the links in it; cut from each block, it loses the
  // heading or label before it, which has no stop of its own.
  const englishTexts = english.map((block) => block.text);
  const candidates = new Set([...sentences([englishTexts.join(' ')]), ...sentences(englishTexts)]);
  return [...candidates].filter((sentence) => words(sentence).length >= 6 && text.includes(sentence));
}

/** Check 3: runs of six or more words written only in Latin letters, on a Japanese page. */
function latinRuns(translated: Block[]): string[] {
  const latin = (word: string) =>
    /\p{Script=Latin}/u.test(word) && !/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}　-ヿ＀-￯]/u.test(word);
  const runs: string[] = [];
  for (const block of translated) {
    if (block.code) continue;
    let run: string[] = [];
    for (const word of [...words(block.text), '']) {
      if (latin(word)) run.push(word);
      else {
        if (run.length >= 6) runs.push(run.join(' '));
        run = [];
      }
    }
  }
  return runs;
}

/** The elements marked `lang="en"`: only names of English-only pages and "English" in the language menu. */
async function markedEnglish(page: Page): Promise<string[]> {
  return page
    .locator('body [lang="en"]')
    .evaluateAll((elements) => elements.map((element) => (element.textContent ?? '').replace(/\s+/g, ' ').trim()));
}

// ---------- the language menu ----------

const languageMenu = (page: Page, lang: Lang): Locator =>
  page
    .locator('.site-header details')
    .filter({ has: page.locator('summary', { hasText: new RegExp(`^\\s*${literal(LANGUAGE_WORD[lang])}`) }) });

// ---------- the report draft ----------

async function draft(page: Page) {
  const address = new URL((await page.locator('.cv-report a[href^="mailto:"]').getAttribute('href')) ?? '');
  return {
    to: `${address.protocol}${address.pathname}`,
    subject: address.searchParams.get('subject'),
    lines: (address.searchParams.get('body') ?? '').split('\r\n'),
  };
}

// ---------- tests ----------

test.describe('versions of a page', () => {
  test('AC-85 name each other, and each is its own canonical page', async ({ page }) => {
    for (const path of TRANSLATED) {
      for (const { code } of LANGUAGES) {
        const own = localPath(code, path);
        await page.goto(own);
        await expect(page.locator('html'), own).toHaveAttribute('lang', code);
        await expect(page.locator('link[rel=canonical]'), own).toHaveAttribute('href', absolute(own));
        const alternates = await page
          .locator('link[rel=alternate]')
          .evaluateAll((links) => links.map((link) => `${link.getAttribute('hreflang')} ${link.getAttribute('href')}`));
        expect(alternates.sort(), own).toEqual(
          [
            ...LANGUAGES.map((language) => `${language.code} ${absolute(localPath(language.code, path))}`),
            `x-default ${absolute(path)}`,
          ].sort(),
        );
      }
    }
    for (const path of [...Object.keys(ENGLISH_ONLY), '/no-such-page']) {
      await page.goto(path);
      await expect(page.locator('html'), path).toHaveAttribute('lang', 'en');
      await expect(page.locator('link[rel=alternate]'), path).toHaveCount(0);
    }
  });

  test('AC-86 the home pages and the viewers are named in their language', async ({ page }) => {
    const starts: Record<string, string> = {
      '/ja': 'AVIF変換',
      '/es': 'Convertidor AVIF',
      '/ja/avif-viewer': 'AVIFビューアー',
      '/es/avif-viewer': 'Visor AVIF',
    };
    for (const [path, start] of Object.entries(starts)) {
      await page.goto(path);
      expect(await page.title(), path).toMatch(new RegExp(`^${literal(start)}`));
    }
  });

  test('AC-87 have the structure of their English page, and data of their own', async ({ page }) => {
    const structure = () =>
      page.evaluate(() => {
        const count = (selector: string) => document.querySelectorAll(selector).length;
        return {
          sections: [...document.querySelectorAll('main section[id]')].map((section) => section.id),
          steps: count('#how-to ol.steps > li'),
          comparison: count('#compare tbody tr'),
          prose: count('.split > section'),
          faq: count('#faq dt'),
          details: count('#details tbody tr'),
          formats: count('#formats tbody tr'),
          features: count('#why ol.steps > li'),
          cards: [...document.querySelectorAll('main .cards a')].map((card) => card.getAttribute('href')),
        };
      });
    for (const path of TRANSLATED) {
      await page.goto(path);
      const english = await structure();
      for (const lang of OTHERS) {
        const own = localPath(lang, path);
        await page.goto(own);
        expect(await structure(), own).toEqual({
          ...english,
          cards: english.cards.map((href) => localPath(lang, href!)),
        });
        const data = await jsonLd(page);
        if (GUIDES.has(path)) {
          const article = data.find((block) => block['@type'] === 'Article');
          expect(article, own).toBeTruthy();
          expect(article!.url, own).toBe(absolute(own));
          expect(article!.inLanguage, own).toBe(lang);
          expect(article!.author?.['@id'], own).toBe(`${ORIGIN}/#organization`);
          expect(article!.publisher?.['@id'], own).toBe(`${ORIGIN}/#organization`);
        } else {
          expectFreeApp(data, absolute(own));
          // What it runs on is said in the page's language; the site is one site, whatever the language.
          expect(
            data.find((block) => block['@type'] === 'SoftwareApplication'),
            own,
          ).toMatchObject(
            // The extension runs on something else than a web page does (AC-134).
            path === NAV.extension.href
              ? { browserRequirements: COPY[lang].extension.browserRequirements }
              : TEMPLATES[lang].app,
          );
        }
        await expectFaqData(page, data, 1);
        for (const site of data.filter((block) => block['@type'] === 'WebSite')) expect(site.url, own).toBe(SITE.url);
      }
    }
  });

  test('AC-88 leave nothing in English by mistake', async ({ page }) => {
    const found: Record<string, unknown> = {};
    for (const path of TRANSLATED) {
      await page.goto(path);
      const english = await blocks(page);
      for (const lang of OTHERS) {
        const own = localPath(lang, path);
        await page.goto(own);
        const translated = await blocks(page);
        const problems = {
          untranslated: untranslated(lang, translated, english),
          sentences: leftOverSentences(translated, english),
          latin: lang === 'ja' ? latinRuns(translated) : [],
          marked: (await markedEnglish(page)).filter(
            (text) => !Object.values(ENGLISH_ONLY).includes(text) && text !== 'English',
          ),
        };
        if (Object.values(problems).some((list) => list.length > 0)) found[own] = problems;
      }
    }
    expect(found).toEqual({});
  });

  test('AC-89 link within their language, and say so when a page is English only', async ({ page }) => {
    const found: string[] = [];
    for (const lang of OTHERS) {
      for (const path of TRANSLATED.map((english) => localPath(lang, english))) {
        await page.goto(path);
        const links = await page.evaluate(() =>
          [...document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')]
            .filter((link) => !link.closest('.lang-menu, .footer-langs'))
            .map((link) => ({
              href: link.getAttribute('href')!,
              hreflang: link.getAttribute('hreflang'),
              text: (link.textContent ?? '').replace(/\s+/g, ' ').trim(),
              lang: link.closest('[lang]')?.getAttribute('lang') ?? link.querySelector('[lang]')?.getAttribute('lang'),
            })),
        );
        for (const link of links) {
          const target = link.href.split(/[?#]/)[0];
          const english = englishOf(target);
          if (languageOf(target) === lang) {
            if (!TRANSLATED.includes(english)) found.push(`${path}: ${link.href} has no version`);
          } else if (languageOf(target) !== 'en') {
            found.push(`${path}: ${link.href} leads to another language`);
          } else if (TRANSLATED.includes(target)) {
            found.push(`${path}: ${link.href} should lead to ${localPath(lang, target)}`);
          } else if (target in ENGLISH_ONLY) {
            if (link.hreflang !== 'en') found.push(`${path}: ${link.href} without hreflang="en"`);
            if (link.text === ENGLISH_ONLY[target] && link.lang !== 'en')
              found.push(`${path}: "${link.text}" without lang="en"`);
          }
        }
      }
    }
    expect(found).toEqual([]);
  });
});

test.describe('the language menu', () => {
  test('AC-93 is in every header, closed, names the page’s language and leads to each version', async ({ page }) => {
    test.slow();
    const pages = [
      ...TRANSLATED.flatMap((path) => LANGUAGES.map(({ code }) => localPath(code, path))),
      ...Object.keys(ENGLISH_ONLY),
      '/no-such-page',
    ];
    for (const path of pages) {
      await page.goto(path);
      const lang = languageOf(path);
      const menu = languageMenu(page, lang);
      await expect(menu, path).toHaveCount(1);
      await expect(menu, path).not.toHaveAttribute('open');
      const summary = menu.locator('summary');
      await expect(summary, path).toHaveAccessibleName(new RegExp(`^${literal(LANGUAGE_WORD[lang])}`));
      await expect(summary, path).toContainText(LANGUAGES.find(({ code }) => code === lang)!.name);

      const english = englishOf(path);
      const entries = await menu.locator('a').evaluateAll((links) =>
        links.map((link) => ({
          name: link.textContent?.trim(),
          lang: link.getAttribute('lang') ?? link.querySelector('[lang]')?.getAttribute('lang'),
          href: link.getAttribute('href'),
          current: link.getAttribute('aria-current'),
        })),
      );
      expect(entries, path).toEqual(
        LANGUAGES.map(({ code, name }) => ({
          name,
          lang: code,
          // A page English only is there in its own language; the page not found is nowhere.
          href:
            TRANSLATED.includes(english) || (code === lang && english !== '/no-such-page')
              ? localPath(code, english)
              : localPath(code, '/'),
          current: code === lang ? 'true' : null,
        })),
      );

      // AC-112: every page also exposes visible language links in the footer with the exact same destinations.
      const footerLangs = page.locator('footer .footer-langs');
      await expect(footerLangs, `${path}: footer language nav`).toHaveCount(1);
      await expect(footerLangs.locator('a').first(), `${path}: footer language links visible`).toBeVisible();
      const footerEntries = await footerLangs.locator('a').evaluateAll((links) =>
        links.map((link) => ({
          name: link.textContent?.trim(),
          lang: link.getAttribute('lang'),
          href: link.getAttribute('href'),
          hreflang: link.getAttribute('hreflang'),
          current: link.getAttribute('aria-current'),
        })),
      );
      expect(footerEntries, `${path}: footer language links`).toEqual(
        entries.map((entry) => ({ ...entry, hreflang: entry.lang })),
      );
    }
  });

  test('AC-93 opens and closes like the other menus, and fits a phone screen open', async ({ page }) => {
    const width = 412;
    await page.setViewportSize({ width, height: 915 });
    await page.goto('/ja/avif-to-png');
    const languages = languageMenu(page, 'ja');
    const converters = page.locator('.site-header details').first();

    await languages.locator('summary').click();
    await expect(languages).toHaveJSProperty('open', true);
    const links = languages.getByRole('link');
    await expect(links).toHaveCount(3);
    for (let index = 0; index < 3; index++) {
      const box = (await links.nth(index).boundingBox())!;
      expect(box.x, `language ${index}`).toBeGreaterThanOrEqual(0);
      expect(box.x + box.width, `language ${index}`).toBeLessThanOrEqual(width);
    }

    await converters.locator('summary').click();
    await expect(converters).toHaveJSProperty('open', true);
    await expect(languages).toHaveJSProperty('open', false);

    await languages.locator('summary').click();
    await page.keyboard.press('Escape');
    await expect(languages).toHaveJSProperty('open', false);
    await expect(languages.locator('summary')).toBeFocused();

    await languages.locator('summary').click();
    await page.locator('h1').click();
    await expect(languages).toHaveJSProperty('open', false);

    await languages.locator('summary').click();
    await languages.getByRole('link', { name: 'Español' }).click();
    await expect(page).toHaveURL(/\/es\/avif-to-png$/);
  });
});

test.describe('the converter in another language', () => {
  const cases = [
    { lang: 'ja', path: '/png-to-avif', file: upload('still.png', `${LONG_NAME}.png`) },
    { lang: 'es', path: '/avif-to-png', file: upload('still.avif', `${LONG_NAME}.avif`) },
  ] as const;

  for (const { lang, path, file } of cases) {
    test(`AC-92 converts, names and fails as in English, in ${lang}`, async ({ page }) => {
      const result = async (at: string) => {
        await page.goto(at);
        await addFiles(page, file);
        const row = page.locator('.cv-list > li');
        await expect(row).toHaveAttribute('data-status', 'done', { timeout: 30_000 });
        const link = row.locator('a[download]');
        // The name as the page gives it: a browser may save the file under another (a WebKit that writes `_` for a space).
        const named = (await link.getAttribute('download')) ?? '';
        const saved = await download(page, link);
        return { name: saved.name, blocks: await blocks(page, [file.name, named]) };
      };
      const english = await result(path);
      const own = localPath(lang, path);
      const translated = await result(own);
      expect(translated.name).toBe(english.name);
      await expect(page.locator('.cv-name')).toHaveText(file.name);
      expect(untranslated(lang, translated.blocks, english.blocks)).toEqual([]);
      if (lang === 'ja') expect(latinRuns(translated.blocks)).toEqual([]);

      await addFiles(page, { name: 'notes.png', mimeType: 'image/png', buffer: Buffer.from('not an image at all') });
      const failed = page.locator('.cv-list > li[data-status="error"]');
      await expect(failed.locator('.cv-error')).toHaveText(UI[lang].failures.unsupported, { timeout: 30_000 });

      await expect(page.locator('.cv-report a[href^="mailto:"]')).toHaveCount(1);
      const { to, subject, lines } = await draft(page);
      expect(to).toBe(`mailto:${SITE.email}`);
      expect(subject).toBe(`AVIFBox problem report: ${own}`);
      expect(lines).toEqual([
        UI[lang].report.ask,
        '',
        `Page: ${ORIGIN}${own}`,
        `Error: ${UI.en.failures.unsupported}`,
        `Browser: ${await page.evaluate(() => navigator.userAgent)}`,
      ]);
    });
  }
});

test.describe('an animation in the converter in another language', () => {
  for (const lang of OTHERS) {
    test(`AC-92 its frames, badges and choices leave nothing in English, in ${lang}`, async ({ page }) => {
      const result = async (at: string) => {
        await page.goto(at);
        await addFiles(page, 'anim.avif');
        const row = page.locator('.cv-list > li');
        await expect(row).toHaveAttribute('data-status', 'done', { timeout: 30_000 });
        await expect(row.locator('.cv-frames ul a[download]').first()).toBeVisible();
        const names = await row
          .locator('a[download]')
          .evaluateAll((links) => links.map((link) => link.getAttribute('download') ?? ''));
        return blocks(page, ['anim.avif', ...names]);
      };
      const english = await result('/avif-to-png');
      const translated = await result(localPath(lang, '/avif-to-png'));
      expect(untranslated(lang, translated, english)).toEqual([]);
      if (lang === 'ja') expect(latinRuns(translated)).toEqual([]);
    });
  }
});

test.describe('the viewer in another language', () => {
  for (const lang of OTHERS) {
    test(`AC-92 shows an animation, saves a frame and reports a damaged file, in ${lang}`, async ({ page }) => {
      const opened = async (at: string) => {
        await page.goto(at);
        await addFiles(page, ANIMATED);
        const frames = page.locator('.vw-frames ul button');
        await expect(frames).toHaveCount(24, { timeout: 30_000 });
        await expect(page.locator('.vw-stage img')).toBeVisible();
        await frames.nth(1).click();
        const saved = await download(page, page.locator('.vw-save .btn-primary'));
        return {
          name: saved.name,
          blocks: await blocks(page, [ANIMATED.name, saved.name]),
          facts: await page.locator('.vw-facts dt').count(),
        };
      };
      const english = await opened('/avif-viewer');
      const own = localPath(lang, '/avif-viewer');
      const translated = await opened(own);
      expect(translated.name).toBe(english.name);
      expect(translated.facts).toBe(english.facts);
      expect(untranslated(lang, translated.blocks, english.blocks)).toEqual([]);
      if (lang === 'ja') expect(latinRuns(translated.blocks)).toEqual([]);
      // The hidden word is a box of its own, so a browser may put a space before the number.
      await expect(page.locator('.vw-frames ul button').nth(1)).toHaveAccessibleName(
        new RegExp(`^${literal(UI[lang].row.frame).replace('\\{n\\}', '\\s?2')}$`),
      );

      await page.locator('.vw-frames-head button').click();
      await expect(page.locator('.vw-stage img')).toHaveAttribute(
        'alt',
        say(lang, UI[lang].viewer.preview, { name: ANIMATED.name }),
      );
      const onward = await page
        .locator('.vw-facts a[href^="/"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      expect(onward).toEqual([localPath(lang, '/avif-to-png'), localPath(lang, '/avif-to-jpg')]);

      await addFiles(page, 'corrupt.avif');
      await expect(page.locator('.vw-status')).toHaveText(UI[lang].failures.undecodable, { timeout: 30_000 });
      const { to, subject, lines } = await draft(page);
      expect(to).toBe(`mailto:${SITE.email}`);
      expect(subject).toBe(`AVIFBox problem report: ${own}`);
      expect(lines).toEqual([
        UI[lang].report.ask,
        '',
        `Page: ${ORIGIN}${own}`,
        `Error: ${UI.en.failures.undecodable}`,
        `Browser: ${await page.evaluate(() => navigator.userAgent)}`,
      ]);
    });
  }
});

test.describe('pages in another language on a phone and to assistive technology', () => {
  const TOOL_PAGES = [
    '/ja',
    '/es',
    '/ja/avif-to-png',
    '/es/avif-to-png',
    '/ja/avif-to-webp',
    '/es/avif-to-webp',
    '/ja/avif-to-gif',
    '/es/avif-to-gif',
    '/ja/avif-viewer',
    '/es/avif-viewer',
    '/ja/extension',
    '/es/extension',
    ...NAV.guides.flatMap(({ href }) => OTHERS.map((lang) => localPath(lang, href))),
  ];

  // Only the viewer, converters and guides with an embedded tool have a result state.
  function states(path: string) {
    const english = englishOf(path);
    const article = GUIDES.has(english) && !['/how-to-open-avif-file', '/why-images-save-as-avif'].includes(english);
    return article || english === '/extension' ? [false] : [false, true];
  }

  /** Opens `path` and, with `withResult`, puts a result on screen: a converted file, or an animation in the viewer. */
  async function show(page: Page, path: string, withResult: boolean): Promise<void> {
    await page.goto(path);
    if (!withResult) return;
    if (path.endsWith('/avif-viewer') || path.endsWith('/how-to-open-avif-file')) {
      await addFiles(page, ANIMATED);
      await expect(page.locator('.vw-frames ul button')).toHaveCount(24, { timeout: 30_000 });
    } else {
      await addFiles(page, 'anim.avif');
      await expect(page.locator('.cv-list > li')).toHaveAttribute('data-status', 'done', { timeout: 30_000 });
    }
  }

  for (const scheme of ['light', 'dark'] as const) {
    test(`AC-94 have no serious axe violation (${scheme})`, async ({ page, browserName }) => {
      test.skip(browserName === 'webkit', AXE_IN_WEBKIT);
      test.slow();
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      const found: string[] = [];
      for (const path of TOOL_PAGES) {
        for (const withResult of states(path)) {
          await show(page, path, withResult);
          const results = await axe(page).analyze();
          for (const violation of results.violations)
            if (violation.impact === 'serious' || violation.impact === 'critical')
              found.push(
                `${path}${withResult ? ' (result)' : ''}: ${violation.id} — ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
              );
        }
      }
      expect(found).toEqual([]);
    });
  }

  test('AC-94 nothing sticks out of a phone screen', async ({ page }) => {
    const width = 412;
    await page.setViewportSize({ width, height: 915 });
    const found: string[] = [];
    for (const path of TOOL_PAGES) {
      for (const withResult of states(path)) {
        await show(page, path, withResult);
        // `.band` hides what sticks out, so scrolling cannot tell: measure every element, except inside
        // something that scrolls on purpose (a wide table, the strip of frames).
        const outside = await page.evaluate((screen) => {
          const scrolls = (element: Element) => {
            for (let up = element.parentElement; up && up !== document.body; up = up.parentElement) {
              const overflow = getComputedStyle(up).overflowX;
              if (overflow === 'auto' || overflow === 'scroll') return true;
            }
            return false;
          };
          return [...document.body.querySelectorAll('*')]
            .filter((element) => {
              // Not what is not shown, such as the links of a closed menu.
              if (!element.checkVisibility()) return false;
              const box = element.getBoundingClientRect();
              if (box.width === 0 || box.height === 0) return false;
              return (box.left < -1 || box.right > screen + 1) && !scrolls(element);
            })
            .map((element) => {
              const box = element.getBoundingClientRect();
              const name = `${element.tagName.toLowerCase()}${element.className ? `.${String(element.className).split(' ').join('.')}` : ''}`;
              return `${name} ${Math.round(box.left)}…${Math.round(box.right)}`;
            });
        }, width);
        for (const element of outside) found.push(`${path}${withResult ? ' (result)' : ''}: ${element}`);
      }
    }
    expect(found).toEqual([]);
  });

  test('AC-97 Japanese headings leave room between their lines and break them between phrases', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    const found: string[] = [];
    for (const path of [
      '/ja',
      '/ja/avif-to-png',
      '/ja/avif-to-webp',
      '/ja/avif-to-gif',
      '/ja/avif-viewer',
      '/ja/extension',
      ...NAV.guides.map(({ href }) => localPath('ja', href)),
    ]) {
      await page.goto(path);
      const wrong = await page.evaluate(() => {
        const phrases = CSS.supports('word-break', 'auto-phrase');
        return [...document.querySelectorAll('h1, h2, h3, .faq dt, .card strong, .cv-drop-title')].flatMap(
          (element) => {
            const style = getComputedStyle(element);
            const name = `${element.tagName.toLowerCase()} “${element.textContent?.trim()}”`;
            const ratio = parseFloat(style.lineHeight) / parseFloat(style.fontSize);
            return [
              // `normal` is the font's own spacing, which is meant for running text.
              style.lineHeight !== 'normal' && ratio < 1.2 ? `${name} line height ${ratio.toFixed(2)}` : '',
              style.lineBreak === 'strict' ? '' : `${name} line-break ${style.lineBreak}`,
              !phrases || style.wordBreak === 'auto-phrase' ? '' : `${name} word-break ${style.wordBreak}`,
            ].filter(Boolean);
          },
        );
      });
      for (const element of wrong) found.push(`${path}: ${element}`);
    }
    expect(found).toEqual([]);

    await page.goto('/ja');
    const h1 = page.locator('h1');
    const lines = await h1.evaluate(
      (element) => element.getBoundingClientRect().height / parseFloat(getComputedStyle(element).lineHeight),
    );
    expect(Math.round(lines), (await h1.textContent()) ?? '').toBe(1);
  });
});
