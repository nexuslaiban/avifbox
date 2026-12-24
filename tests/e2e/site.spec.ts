import { expect, test, type Page } from '@playwright/test';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { COPY } from '../../src/content/copy';
import { lastmodOf } from '../../src/content/dates';
import { SOURCES } from '../../src/content/sources';
import { TEMPLATES, UI } from '../../src/i18n/catalogs';
import { TRANSLATED, localPath, type Lang } from '../../src/i18n/languages';
import { say } from '../../src/i18n/say';
import { PNG } from 'pngjs';
import { formatBytes } from '../../src/ui/format';
import {
  AXE_IN_WEBKIT,
  addFiles,
  axe,
  download,
  downloadNamed,
  expectFaqData,
  expectFreeApp,
  expectSameBytes,
  hydrated,
  jsonLd,
  expectSamePixels,
  pngColourType,
  readPng,
  settled,
  type Raster,
} from './helpers';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const ORIGIN = 'https://avifbox.com';
const TOOLS = [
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
];
const VIEWER = '/avif-viewer';
const EXTENSION = '/extension';
const DESKTOP_GUIDES = ['/what-is-avif', '/how-to-open-avif-file', '/why-images-save-as-avif', '/avif-vs-webp'];
const GUIDE_SAMPLES = {
  '/why-avif-to-png-is-larger': ['photo.avif', 'photo.png', 'photo-optimized.png'],
  '/avif-transparency': ['transparent.avif', 'transparent.png'],
  '/animated-avif': ['animated.avif', 'animated.png'],
};
const GUIDES = [...DESKTOP_GUIDES, ...Object.keys(GUIDE_SAMPLES)];
const INFO = ['/about', '/privacy'];
const PAGES = ['/', ...TOOLS, VIEWER, EXTENSION, ...GUIDES, ...INFO];
/** The Japanese and Spanish versions of the pages that have them (AC-84). */
const VERSIONS = (['ja', 'es'] as const).flatMap((lang) => TRANSLATED.map((path) => localPath(lang, path)));
/** Every page of the site: the English ones and their versions. */
const ALL = [...PAGES, ...VERSIONS];
const languageOf = (path: string): Lang => (/^\/(ja|es)(?=\/|$)/.exec(path)?.[1] as Lang | undefined) ?? 'en';
/** The English page a version is a version of. */
const englishOf = (path: string): string => path.replace(/^\/(ja|es)(?=\/|$)/, '') || '/';
/** How long a description may be, by language (AC-22, AC-86): Japanese says more in fewer characters. */
const DESCRIPTION: Record<Lang, [number, number]> = { en: [70, 160], ja: [50, 120], es: [70, 160] };
const ORGANIZATION = `${ORIGIN}/#organization`;

/** Words of body copy: everything in <main> except the interactive tool. */
async function bodyWords(page: Page): Promise<number> {
  return page.evaluate(() => {
    const main = document.querySelector('main')!.cloneNode(true) as HTMLElement;
    main.querySelectorAll('[data-tool], script, style').forEach((node) => node.remove());
    const walker = document.createTreeWalker(main, NodeFilter.SHOW_TEXT);
    const parts: string[] = [];
    while (walker.nextNode()) parts.push(walker.currentNode.textContent ?? '');
    return parts
      .join(' ')
      .split(/\s+/)
      .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
  });
}

/** Site-relative link targets inside <main>, without fragments. */
async function contentLinks(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="/"]')].map(
      (a) => a.getAttribute('href')!.split('#')[0],
    ),
  );
}

/** Absolute link targets inside <main>, as written in the markup. */
async function externalLinks(page: Page): Promise<string[]> {
  return page.evaluate(() =>
    [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="http"]')].map((a) => a.getAttribute('href')!),
  );
}

test.describe('site structure', () => {
  test('AC-21 AC-84 AC-123 AC-126 AC-128 every route is built, listed in the sitemap, and robots.txt points at it', async ({
    request,
  }) => {
    expect(ALL).toHaveLength(77);
    for (const path of ALL) expect((await request.get(path)).status(), path).toBe(200);
    expect(existsSync(join(ROOT, 'dist', '404.html'))).toBe(true);
    expect((await request.get('/no-such-page')).status()).toBe(404);

    const index = await (await request.get('/sitemap-index.xml')).text();
    expect(index).toContain(`${ORIGIN}/sitemap-0.xml`);
    const sitemap = await (await request.get('/sitemap-0.xml')).text();
    const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]).sort();
    expect(listed).toEqual(ALL.map((path) => (path === '/' ? `${ORIGIN}/` : `${ORIGIN}${path}`)).sort());

    expect(await (await request.get('/robots.txt')).text()).toContain(`Sitemap: ${ORIGIN}/sitemap-index.xml`);
  });

  test('AC-22 AC-86 every page has a unique title, a sized description, a canonical URL and one h1', async ({
    page,
  }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const path of ALL) {
      const [shortest, longest] = DESCRIPTION[languageOf(path)];
      await page.goto(path);
      const title = await page.title();
      const description = (await page.locator('meta[name=description]').getAttribute('content')) ?? '';
      expect(title.length, path).toBeGreaterThan(20);
      expect(title.length, `${path} title: ${title}`).toBeLessThanOrEqual(65);
      expect(description.length, `${path} description: ${description}`).toBeGreaterThanOrEqual(shortest);
      expect(description.length, `${path} description: ${description}`).toBeLessThanOrEqual(longest);
      titles.add(title);
      descriptions.add(description);
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
        'href',
        path === '/' ? `${ORIGIN}/` : `${ORIGIN}${path}`,
      );
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('html')).toHaveAttribute('lang', languageOf(path));
    }
    expect(titles.size).toBe(ALL.length);
    expect(descriptions.size).toBe(ALL.length);
  });

  // A template drops the space before an inline element that starts a line unless it is written as {' '}.
  test('no link or emphasis is glued to the word next to it', async ({ page }) => {
    let checked = 0;
    for (const path of PAGES) {
      await page.goto(path);
      const { count, glued } = await page.evaluate(() => {
        const text = (node: ChildNode | null) => (node?.nodeType === Node.TEXT_NODE ? (node.textContent ?? '') : '');
        const inline = [...document.querySelectorAll('main :is(a, strong, em, code)')];
        return {
          count: inline.length,
          glued: inline
            .map((node) => [text(node.previousSibling), node.textContent ?? '', text(node.nextSibling)])
            .filter(([before, , after]) => /[\p{L}\p{N},.;:!?)]$/u.test(before) || /^[\p{L}\p{N}(]/u.test(after))
            .map(([before, inner, after]) => `${before.slice(-10)}[${inner}]${after.slice(0, 10)}`),
        };
      });
      expect(glued, `${path}: glued to the next word`).toEqual([]);
      checked += count;
    }
    expect(checked, 'inline elements looked at').toBeGreaterThan(100);
  });

  test('AC-23 tool pages carry SoftwareApplication and FAQ data that match the page, and 900–1,300 words', async ({
    page,
  }) => {
    const counts: Record<string, number> = {};
    for (const path of TOOLS) {
      await page.goto(path);
      const data = await jsonLd(page);
      expectFreeApp(data, `${ORIGIN}${path}`);
      await expectFaqData(page, data, 7);
      counts[path] = await bodyWords(page);
    }
    const outOfRange = Object.entries(counts).filter(([, words]) => words < 900 || words > 1300);
    expect(outOfRange, `word counts: ${JSON.stringify(counts)}`).toEqual([]);
  });

  test('AC-36 WebP to PNG and WebP to JPG reach each other through the output tabs', async ({ page }) => {
    for (const [from, to] of [
      ['/webp-to-png', '/webp-to-jpg'],
      ['/webp-to-jpg', '/webp-to-png'],
    ]) {
      await page.goto(from);
      const other = page.getByRole('navigation', { name: 'Output format' }).getByRole('link');
      await expect(other, from).toHaveCount(1);
      await expect(other).toHaveAttribute('href', to);
    }
  });

  test('AC-32 the home page explains the converter: how-to, what is kept, FAQ, and matching data', async ({ page }) => {
    await page.goto('/');
    expect(await page.title()).toMatch(/^AVIF Converter/);

    const data = await jsonLd(page);
    expect(data.some((block) => block['@type'] === 'WebSite')).toBe(true);
    expectFreeApp(data, `${ORIGIN}/`);
    await expectFaqData(page, data, 6);

    await expect(page.locator('#how-to .steps > li')).toHaveCount(3);
    const converted = await page
      .locator('#formats table a')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(converted.sort()).toEqual([...TOOLS].sort());

    const words = await bodyWords(page);
    expect(words, 'home page body copy').toBeGreaterThanOrEqual(500);
    // Fifteen converters each have a card and a table row here.
    expect(words, 'home page body copy').toBeLessThanOrEqual(1250);
  });

  test('AC-38 the viewer page carries free-application and FAQ data, 500–900 words, and links onward', async ({
    page,
  }) => {
    await page.goto(VIEWER);
    expect(await page.title()).toMatch(/^AVIF Viewer/);

    const data = await jsonLd(page);
    expectFreeApp(data, `${ORIGIN}${VIEWER}`);
    await expectFaqData(page, data, 5);

    const words = await bodyWords(page);
    expect(words, 'viewer page body copy').toBeGreaterThanOrEqual(500);
    expect(words, 'viewer page body copy').toBeLessThanOrEqual(900);

    // In the copy itself: the viewer's own buttons and links do not count.
    const inCopy = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLAnchorElement>('main a[href^="/"]')]
        .filter((link) => !link.closest('[data-tool]'))
        .map((link) => link.getAttribute('href')!.split('#')[0]),
    );
    for (const target of ['/avif-to-png', '/avif-to-jpg', '/how-to-open-avif-file'])
      expect(inCopy, `the copy should link to ${target}`).toContain(target);
  });

  test('AC-38 the header and the footer of every page link to the viewer', async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      // In the header it is a link of its own between the two menus, so it shows without opening anything.
      // Not the language menu's entry, which on the viewer leads to the viewer as well (AC-93).
      const top = page.locator(`.site-header nav a[href="${VIEWER}"]:not(.lang-menu a)`);
      await expect(top, `${path}: header`).toHaveCount(1);
      await expect(top, `${path}: header`).toBeVisible();
      await expect(top).toHaveText('AVIF viewer');
      expect(await top.evaluate((link) => link.closest('details') === null), `${path}: outside the menus`).toBe(true);
      await expect(
        page.getByRole('navigation', { name: 'Guides', exact: true }).locator(`a[href="${VIEWER}"]`),
      ).toHaveCount(1);
    }
  });

  test('AC-44 the pages about AVIF link to the viewer from their body: the home page in a card, the others in a sentence', async ({
    page,
  }) => {
    for (const path of [
      '/',
      '/avif-to-png',
      '/avif-to-jpg',
      '/avif-to-webp',
      '/avif-to-gif',
      '/avif-to-apng',
      ...GUIDES,
    ]) {
      await page.goto(path);
      // One entry per link to the viewer outside the tool: whether it sits in a paragraph.
      const inParagraph = await page.evaluate(
        (viewer) =>
          [...document.querySelectorAll(`main a[href="${viewer}"]`)]
            .filter((link) => !link.closest('[data-tool]'))
            .map((link) => link.closest('p') !== null),
        VIEWER,
      );
      expect(inParagraph.length, `${path}: links to the viewer in the body`).toBeGreaterThan(0);
      if (path !== '/') expect(inParagraph, `${path}: a link to the viewer in a paragraph`).toContain(true);
    }
  });

  test('AC-24 pages link to each other as the sitemap plan says, and no internal link is broken', async ({
    page,
    request,
  }) => {
    const required: Record<string, string[]> = {
      '/avif-to-png': ['/avif-to-jpg', '/what-is-avif'],
      '/avif-to-jpg': ['/avif-to-png', '/how-to-open-avif-file'],
      '/avif-to-webp': ['/avif-vs-webp', '/webp-to-avif', '/avif-to-png'],
      '/avif-to-gif': ['/avif-to-apng', '/avif-to-png', '/avif-viewer'],
      '/jfif-to-png': ['/jfif-to-jpg'],
      '/jfif-to-jpg': ['/jfif-to-png'],
      '/webp-to-png': ['/avif-to-png', '/webp-to-jpg'],
      '/webp-to-jpg': ['/webp-to-png'],
      '/webp-to-gif': ['/webp-to-png', '/avif-to-gif', '/animated-avif'],
      '/jpg-to-avif': ['/png-to-avif', '/avif-to-jpg'],
      '/png-to-avif': ['/jpg-to-avif', '/avif-to-png'],
      '/webp-to-avif': ['/jpg-to-avif', '/png-to-avif'],
      '/jpg-to-webp': ['/png-to-webp', '/webp-to-jpg', '/jpg-to-avif'],
      '/png-to-webp': ['/jpg-to-webp', '/webp-to-png', '/png-to-avif'],
      '/avif-to-apng': ['/avif-to-png'],
      '/avif-viewer': ['/avif-to-png', '/avif-to-jpg', '/how-to-open-avif-file'],
      '/extension': ['/privacy', '/why-images-save-as-avif', '/avif-to-jpg'],
      '/what-is-avif': ['/avif-to-png', '/avif-to-jpg'],
      '/how-to-open-avif-file': ['/avif-to-png', '/avif-to-jpg'],
      '/why-images-save-as-avif': ['/extension', '/avif-to-jpg', '/avif-to-png'],
      '/avif-vs-webp': ['/avif-to-webp', '/webp-to-avif', '/avif-viewer'],
      '/why-avif-to-png-is-larger': ['/avif-to-png', '/avif-to-jpg', VIEWER],
      '/avif-transparency': ['/avif-to-png', '/avif-to-webp', VIEWER],
      '/animated-avif': ['/avif-to-apng', '/avif-to-gif', VIEWER],
      '/': [...TOOLS, ...GUIDES],
      '/about': ['/privacy'],
      '/privacy': ['/about'],
    };
    const seen = new Set<string>();
    for (const path of ALL) {
      await page.goto(path);
      const links = await contentLinks(page);
      // A version links where its English page does, in its own language where AC-83 gives a version (AC-89).
      for (const target of required[englishOf(path)].map((href) => localPath(languageOf(path), href)))
        expect(links, `${path} should link to ${target}`).toContain(target);
      const everywhere = await page.evaluate(() =>
        [...document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')].map(
          (a) => a.getAttribute('href')!.split('#')[0],
        ),
      );
      everywhere.forEach((href) => seen.add(href));
    }
    for (const href of seen) expect((await request.get(href)).status(), href).toBe(200);
  });

  test('AC-114 contextual body links reach the To AVIF, JFIF and APNG pages from enough pages', async ({ page }) => {
    const inlinks = new Map<string, Set<string>>();
    for (const path of PAGES) {
      await page.goto(path);
      for (const target of new Set(await contentLinks(page))) {
        if (target === path) continue;
        if (!inlinks.has(target)) inlinks.set(target, new Set());
        inlinks.get(target)!.add(path);
      }
    }
    for (const target of ['/jpg-to-avif', '/png-to-avif', '/webp-to-avif'])
      expect(inlinks.get(target)?.size ?? 0, `${target} body inlinks`).toBeGreaterThanOrEqual(7);
    for (const target of ['/jfif-to-png', '/avif-to-apng'])
      expect(inlinks.get(target)?.size ?? 0, `${target} body inlinks`).toBeGreaterThanOrEqual(5);
  });

  test('AC-129 Wave 1, Dec 12 and Wave 2 pages receive contextual <main> links from indexed hubs', async ({ page }) => {
    const INDEXED_HUBS = new Set([
      '/',
      '/avif-to-png',
      '/avif-to-jpg',
      '/avif-to-apng',
      '/jfif-to-jpg',
      '/jfif-to-png',
      '/webp-to-png',
      '/webp-to-jpg',
      '/jpg-to-avif',
      '/png-to-avif',
      '/webp-to-avif',
      '/avif-viewer',
      '/what-is-avif',
      '/how-to-open-avif-file',
      '/about',
      '/privacy',
    ]);
    const inlinks = new Map<string, Set<string>>();
    const indexedInlinks = new Map<string, Set<string>>();
    for (const path of PAGES) {
      await page.goto(path);
      for (const target of new Set(await contentLinks(page))) {
        if (target === path) continue;
        if (!inlinks.has(target)) inlinks.set(target, new Set());
        inlinks.get(target)!.add(path);
        if (INDEXED_HUBS.has(path)) {
          if (!indexedInlinks.has(target)) indexedInlinks.set(target, new Set());
          indexedInlinks.get(target)!.add(path);
        }
      }
    }
    const targets = [
      '/extension',
      '/avif-to-webp',
      '/avif-to-gif',
      '/why-images-save-as-avif',
      '/avif-vs-webp',
      '/why-avif-to-png-is-larger',
      '/avif-transparency',
      '/animated-avif',
      '/webp-to-gif',
      '/png-to-webp',
      '/jpg-to-webp',
    ];
    for (const target of targets) {
      expect(inlinks.get(target)?.size ?? 0, `${target} total EN <main> inlinks`).toBeGreaterThanOrEqual(5);
      expect(indexedInlinks.get(target)?.size ?? 0, `${target} indexed-hub <main> inlinks`).toBeGreaterThanOrEqual(4);
    }
  });

  test('AC-130 GSC CTR and query-intent upgrades appear on key impression pages', async ({ page }) => {
    await page.goto('/');
    const homeTitle = await page.title();
    expect(homeTitle).toMatch(/^AVIF Converter/);
    expect(homeTitle).toContain('WebP');
    expect(homeTitle).toContain('GIF');

    await page.goto('/avif-viewer');
    const viewerTitle = await page.title();
    expect(viewerTitle).toMatch(/^AVIF Viewer/);
    expect(viewerTitle).toContain('Free');
    expect(viewerTitle).toContain('No Upload');
    expect(await page.locator('meta[name=description]').getAttribute('content')).toContain(
      'AVIF image viewer and converter',
    );

    await page.goto('/what-is-avif');
    expect(await page.title()).toContain('AVIF File (.avif)');
    expect(await page.locator('meta[name=description]').getAttribute('content')).toContain('.avif');

    await page.goto('/jfif-to-png');
    expect(await page.locator('main').textContent()).toContain('JIFF');
  });

  test('AC-115 the home converter offers PNG, JPG and AVIF and encodes AVIF at default quality 60', async ({
    page,
  }) => {
    await page.goto('/');
    await hydrated(page);
    const group = page.getByRole('group', { name: 'Convert to' });
    await expect(group.getByRole('radio', { name: 'PNG' })).toBeChecked();
    await expect(group.getByRole('radio', { name: 'JPG' })).toBeVisible();
    await expect(group.getByRole('radio', { name: 'AVIF' })).toBeVisible();

    await group.getByRole('radio', { name: 'AVIF' }).check();
    await expect(page.getByRole('slider', { name: 'Quality' })).toHaveValue('60');
    await addFiles(page, 'still.png');
    await settled(page, 1);
    const avif = await downloadNamed(page, 'still.avif');
    expect(avif.subarray(4, 12).toString('ascii')).toBe('ftypavif');

    await group.getByRole('radio', { name: 'JPG' }).check();
    await expect(page.getByRole('slider', { name: 'Quality' })).toHaveValue('90');

    // The same three outputs, quality scales and AVIF conversion on the home page of the other languages.
    for (const lang of ['ja', 'es'] as const) {
      await page.goto(localPath(lang, '/'));
      await hydrated(page);
      const { convertTo, quality } = UI[lang].settings;
      const choice = page.getByRole('group', { name: convertTo });
      await expect(choice.getByRole('radio'), lang).toHaveCount(3);
      await expect(choice.getByRole('radio', { name: 'PNG' }), lang).toBeChecked();
      await choice.getByRole('radio', { name: 'AVIF' }).check();
      await expect(page.getByRole('slider', { name: quality }), lang).toHaveValue('60');
      await addFiles(page, 'still.png');
      const row = page.locator('.cv-list > li');
      await expect(row, lang).toHaveAttribute('data-status', 'done', { timeout: 30_000 });
      const localizedAvif = await download(page, row.locator('a[download="still.avif"]'));
      expect(localizedAvif.bytes.subarray(4, 12).toString('ascii'), lang).toBe('ftypavif');
      await choice.getByRole('radio', { name: 'JPG' }).check();
      await expect(page.getByRole('slider', { name: quality }), lang).toHaveValue('90');
    }

    // Both pages that say what the site is say that it makes AVIF files too.
    for (const path of ['/', '/about']) {
      await page.goto(path);
      await expect(page.locator('main .lede, .lede').first(), path).toContainText(
        /\b(encode|create|make)\b[^.]*\bAVIF\b/,
      );
    }
  });

  test('AC-117 every non-home page carries valid BreadcrumbList structured data', async ({ page }) => {
    for (const path of ALL) {
      await page.goto(path);
      const blocks = await jsonLd(page);
      const crumbs = blocks.filter((block) => block['@type'] === 'BreadcrumbList');
      if (englishOf(path) === '/') {
        expect(crumbs, path).toHaveLength(0);
        continue;
      }
      expect(crumbs, path).toHaveLength(1);
      const lang = languageOf(path);
      const items = crumbs[0].itemListElement as { position: number; name: string; item: string }[];
      expect(items, path).toHaveLength(2);
      expect(items[0]).toEqual({
        '@type': 'ListItem',
        position: 1,
        name: TEMPLATES[lang].guide.home,
        item: lang === 'en' ? `${ORIGIN}/` : `${ORIGIN}${localPath(lang, '/')}`,
      });
      // A guide under its headline, any other page under the name the menus list it by; the two pages
      // about the site name themselves.
      const headline = blocks.find((block) => block['@type'] === 'Article')?.headline as string | undefined;
      const listed = (TEMPLATES[lang].names as Record<string, string>)[englishOf(path)];
      expect(items[1], path).toEqual({
        '@type': 'ListItem',
        position: 2,
        name: headline ?? listed ?? { '/about': 'About AVIFBox', '/privacy': 'Privacy Policy' }[path],
        item: `${ORIGIN}${path}`,
      });
    }
  });

  test('AC-118 /llms.txt is served as plain text and every AVIFBox URL it lists resolves 200', async ({ request }) => {
    const response = await request.get('/llms.txt');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('text/plain');
    const body = await response.text();
    expect(body).toContain('# AVIFBox');
    expect(body).toContain("connect-src 'self'");
    const urls = [...new Set([...body.matchAll(/https:\/\/avifbox\.com[^\s)]*/g)].map((m) => m[0]))];
    expect(urls.length).toBeGreaterThanOrEqual(15);
    for (const url of urls) {
      const target = new URL(url).pathname;
      expect((await request.get(target)).status(), url).toBe(200);
    }
  });

  test('AC-121 /extension documents install status, permissions and structured data across languages', async ({
    page,
  }) => {
    const manifest = JSON.parse(readFileSync(join(ROOT, 'extension', 'public', 'manifest.json'), 'utf8')) as {
      permissions: string[];
      host_permissions: string[];
      incognito: string;
    };
    const expectedEntries = [
      ...manifest.permissions,
      `host_permissions: ${manifest.host_permissions.join(', ')}`,
      "'wasm-unsafe-eval' (CSP)",
      `incognito: ${manifest.incognito}`,
    ];
    for (const lang of ['en', 'ja', 'es'] as const) {
      const own = localPath(lang, EXTENSION);
      await page.goto(own);
      const data = await jsonLd(page);
      expectFreeApp(data, `${ORIGIN}${own}`);
      await expectFaqData(page, data, 5);
      const entries = await page.locator('#permissions tbody th code').allTextContents();
      expect(entries, own).toEqual(expectedEntries);
      expect(await externalLinks(page), own).toContain(SOURCES.extensionReleases);
      // AC-132: in the store, said where the visitor looks for it.
      await expect(page.locator(`#status a[href="${SOURCES.chromeWebStore}"]`), own).toHaveCount(1);
      await expect(page.locator(`#faq a[href="${SOURCES.chromeWebStore}"]`), own).toHaveCount(1);
      // AC-133: the literal text, not a tag the browser drops.
      await expect(page.locator('#faq dd').filter({ hasText: '<all_urls>' }), own).toHaveCount(1);
      // AC-134: what the extension runs on, not what the converters do.
      expect(
        data.find((block) => block['@type'] === 'SoftwareApplication'),
        own,
      ).toMatchObject({
        operatingSystem: 'Windows, macOS, Linux, ChromeOS',
        browserRequirements: COPY[lang].extension.browserRequirements,
      });
      // The privacy policy is English only, so every language is sent to the same address.
      await expect(page.locator('main a[href="/privacy#extension"]').first(), own).toBeVisible();
      await expect(page.locator(`footer a[href="${own}"]:not(.footer-langs a)`), own).toHaveCount(1);
    }
  });

  test('AC-132 no page says the extension waits for a review, and the guide on saving links to the store', async ({
    page,
  }) => {
    for (const path of ALL) {
      await page.goto(path);
      const text = (await page.locator('main').textContent()) ?? '';
      expect(text, path).not.toMatch(/store review|review is pending|審査|espera la revisión|finalice la revisión/i);
    }
    for (const lang of ['en', 'ja', 'es'] as const) {
      const own = localPath(lang, '/why-images-save-as-avif');
      await page.goto(own);
      await expect(page.locator(`#save-as-jpg a[href="${SOURCES.chromeWebStore}"]`), own).toHaveCount(1);
    }
  });

  test('AC-135 the sizes of AVIF and WebP carry their source, and a figure without one is gone', async ({ page }) => {
    for (const lang of ['en', 'ja', 'es'] as const) {
      const main = page.locator('main');
      const versus = localPath(lang, '/avif-vs-webp');
      await page.goto(versus);
      await expect(main, versus).not.toContainText(/20\s?%? ?(?:to|–|〜|y un) ?35/);
      await expect(page.locator(`#compared td a[href="${SOURCES.avifSavings}"]`), versus).toContainText('50');
      await expect(page.locator(`#compared td a[href="${SOURCES.webp}"]`), versus).toContainText(/25[–〜]34/);
      const tested = page.locator('#faq dd').filter({ has: page.locator(`a[href="${SOURCES.webpAvifTest}"]`) });
      await expect(tested, versus).toContainText(/50[.,]3/);
      await expect(tested, versus).toContainText(/31[.,]5/);

      for (const path of ['/what-is-avif', '/jpg-to-avif'].map((english) => localPath(lang, english))) {
        await page.goto(path);
        await expect(page.locator(`main .prose a[href="${SOURCES.avifSavings}"]`), path).toHaveCount(1);
      }

      const png = localPath(lang, '/png-to-webp');
      await page.goto(png);
      // Browser support is a share of browsers, not a size.
      const figures = ((await main.textContent()) ?? '').match(/\d+\s?%/g) ?? [];
      expect(
        figures.filter((figure) => !figure.startsWith('97')),
        png,
      ).toEqual([]);

      const jpg = localPath(lang, '/jpg-to-webp');
      await page.goto(jpg);
      await expect(main, jpg).not.toContainText(/25\s?%? ?(?:–|〜|y un) ?35/);
      await expect(main, jpg).toContainText(/25\s?%? ?(?:–|〜|y un) ?34/);
    }
  });

  test('AC-136 the drop zone names the format of the page that can move, and says nothing where none can', async ({
    page,
  }) => {
    const moving = (path: string) =>
      /^\/(avif|webp|png)-to-/
        .exec(path)?.[1]
        .replace('webp', 'WebP')
        .replace(/^(avif|png)$/, (name) => name.toUpperCase());
    for (const lang of ['en', 'ja', 'es'] as const) {
      const { animated, onDevice } = UI[lang].converter;
      for (const path of ['/', ...TOOLS]) {
        const own = localPath(lang, path);
        await page.goto(own);
        const facts = await page.locator('.cv-facts li').allTextContents();
        const format = path === '/' ? 'AVIF' : moving(path);
        expect(facts.slice(2), own).toEqual([...(format ? [say(lang, animated, { format })] : []), onDevice]);
      }
      for (const [path, format] of [
        ['/webp-to-gif', 'WebP'],
        ['/avif-to-gif', 'AVIF'],
      ]) {
        const own = localPath(lang, path);
        await page.goto(own);
        await expect(page.locator('.cv-core'), own).toContainText(say(lang, UI[lang].settings.gifHint, { format }));
      }
    }
  });

  test('AC-137 the home page and /about say where WebP, GIF and animated PNG come from', async ({ page }) => {
    for (const lang of ['en', 'ja', 'es'] as const) {
      await page.goto(localPath(lang, '/'));
      for (const target of ['/avif-to-webp', '/avif-to-gif'])
        await expect(page.locator(`.lede a[href="${localPath(lang, target)}"]`), `${lang}: ${target}`).toHaveCount(1);
    }
    await page.goto('/about');
    await expect(page.locator('.lede')).toContainText(/GIF or animated PNG/);
    for (const target of ['gif', 'apng', 'webp']
      .map((to) => `/avif-to-${to}`)
      .concat(['/webp-to-gif', '/jpg-to-webp', '/png-to-webp']))
      await expect(page.locator(`#what a[href="${target}"]`), target).toHaveCount(1);
  });

  test('AC-142 the home page names APNG among the formats it converts to', async ({ page }) => {
    for (const [path, formats] of [
      ['/', 'to PNG, JPG, WebP, GIF or APNG'],
      ['/ja', 'PNG・JPG・WebP・GIF・APNGに変換'],
      ['/es', 'a PNG, JPG, WebP, GIF o APNG'],
    ]) {
      await page.goto(path);
      await expect(page.locator('.lede').first(), path).toContainText(formats);
    }
  });

  test('AC-138 two guides open with the answer, and three name what their first section explains', async ({ page }) => {
    await page.goto('/why-images-save-as-avif');
    await expect(page.locator('.lede')).toHaveText(
      /^Images save as AVIF because your browser tells websites it can read/,
    );
    await page.goto('/why-avif-to-png-is-larger');
    await expect(page.locator('.lede')).toHaveText(/^The PNG is bigger because AVIF is usually lossy/);
    for (const [path, heading] of [
      ['/animated-avif', 'How to see every frame of an animated AVIF'],
      ['/avif-transparency', 'How transparency works in an AVIF'],
      ['/why-avif-to-png-is-larger', 'The same photo as one AVIF and two PNGs'],
    ]) {
      await page.goto(path);
      await expect(page.locator('article h2').first(), path).toHaveText(heading);
    }
  });

  test('AC-122 /why-images-save-as-avif embeds a working AVIF to JPG converter and /avif-vs-webp includes a picture example', async ({
    page,
  }) => {
    await page.goto('/why-images-save-as-avif');
    await addFiles(page, 'still.avif');
    await settled(page, 1);
    const jpg = await downloadNamed(page, 'still.jpg');
    expect([...jpg.subarray(0, 3)]).toEqual([0xff, 0xd8, 0xff]);

    await page.goto('/avif-vs-webp');
    await expect(page.locator('#picture-element pre.code-sample')).toContainText('type="image/avif"');
    await expect(page.locator('#picture-element pre.code-sample')).toContainText('type="image/webp"');
    await expect(page.locator('#compared tbody tr')).toHaveCount(9);
  });

  test('AC-127 each guide offers its own measured downloads and answers without JavaScript', async ({ browser }) => {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 320, height: 800 } });
    for (const [path, files] of Object.entries(GUIDE_SAMPLES)) {
      for (const lang of ['en', 'ja', 'es'] as const) {
        const own = localPath(lang, path);
        expect((await page.goto(own))?.status(), own).toBe(200);
        const overflow = await page.locator('h1').evaluate(async (heading) => {
          await document.fonts.ready;
          return heading.scrollWidth - heading.clientWidth;
        });
        expect(overflow, own).toBeLessThanOrEqual(1);
        await expect(page.locator('article .sample')).toHaveCount(1);
        await expect(page.locator('article .sample a[download]')).toHaveCount(files.length);
        for (const file of files) {
          const size = statSync(join(ROOT, 'dist', 'samples', file)).size;
          await expect(page.locator(`[data-file="${file}"]`)).toHaveText(formatBytes(size, lang));
          await expect(page.locator(`a[download][href="/samples/${file}"]`)).toHaveCount(1);
        }
        await expectFaqData(page, await jsonLd(page), 3);
      }
    }
    await page.close();
  });

  test('AC-26 sample sizes on the page are the real file sizes, and the results come from this converter', async ({
    page,
    browserName,
  }) => {
    await page.goto('/avif-to-png');
    await expect(page.locator('#samples .sample')).toHaveCount(3);
    const cells = page.locator('#samples dd[data-file]');
    const files = await cells.evaluateAll((nodes) =>
      nodes.map((node) => [node.getAttribute('data-file')!, node.textContent!.trim()]),
    );
    expect(files.map(([file]) => file)).toEqual([
      'photo.avif',
      'photo.png',
      'photo-optimized.png',
      'transparent.avif',
      'transparent.png',
      'animated.avif',
      'animated.png',
    ]);
    for (const [file, shown] of files) {
      expect(shown, file).toBe(formatBytes(statSync(join(ROOT, 'dist', 'samples', file)).size));
      await expect(page.getByRole('link', { name: `Download sample ${file}`, exact: true })).toHaveAttribute(
        'href',
        `/samples/${file}`,
      );
    }

    // Converting the published source again must reproduce the published result: the same picture in every
    // engine and, in Chromium, which made the samples, the same file. Engines deflate differently.
    await addFiles(page, {
      name: 'transparent.avif',
      mimeType: 'image/avif',
      buffer: readFileSync(join(ROOT, 'public', 'samples', 'transparent.avif')),
    });
    await settled(page, 1);
    const converted = await downloadNamed(page, 'transparent.png');
    const published = readFileSync(join(ROOT, 'public', 'samples', 'transparent.png'));
    expectSamePixels(readPng(converted), readPng(published), 'transparent.png, converted again');
    if (browserName === 'chromium') expectSameBytes(converted, published, 'transparent.png, converted again');
  });

  test('a sample can be loaded into the converter from the drop zone', async ({ page }) => {
    await page.goto('/avif-to-png');
    await page.getByRole('button', { name: 'HDR', exact: true }).click();
    await settled(page, 1);
    await expect(page.getByRole('list', { name: 'Files', exact: true })).toContainText('hdr.avif');
    await expect(page.getByRole('list', { name: 'Files', exact: true })).toContainText('tone-mapped');
  });
});

/** A header menu, found by the text of its button. */
const menu = (page: Page, name: string) =>
  page.locator('.site-header details').filter({ has: page.locator('summary', { hasText: name }) });

test.describe('header menu', () => {
  test('AC-34 both menus are in every page, closed, with all their links and the current page marked', async ({
    page,
  }) => {
    for (const path of PAGES) {
      await page.goto(path);
      // The two menus, and the language menu of AC-93.
      await expect(page.locator('.site-header details'), path).toHaveCount(3);
      await expect(page.locator('.site-header details[open]'), path).toHaveCount(0);

      const hrefs = (name: string) =>
        menu(page, name)
          .locator('a')
          .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      expect((await hrefs('Converters')).sort(), `${path}: Converters`).toEqual([...TOOLS].sort());
      expect((await hrefs('Guides')).sort(), `${path}: Guides`).toEqual([...GUIDES].sort());
      await expect(menu(page, 'Converters').locator('a').first(), path).toBeHidden();

      const inMenu = [...TOOLS, ...GUIDES].includes(path);
      const current = await page
        .locator('.site-header a[aria-current="page"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      expect(current, `${path}: current link`).toEqual(inMenu || path === VIEWER ? [path] : []);
      const marked = page.locator('.site-header details[data-current]');
      await expect(marked, `${path}: current menu`).toHaveCount(inMenu ? 1 : 0);
      if (inMenu) await expect(marked.locator(`a[href="${path}"]`), path).toHaveCount(1);
    }
  });

  test('AC-34 a menu opens by click or keyboard, closes its sibling, and closes on Escape or a click elsewhere', async ({
    page,
  }) => {
    await page.goto('/avif-to-png');
    const converters = menu(page, 'Converters');
    const guides = menu(page, 'Guides');

    await converters.locator('summary').click();
    await expect(converters).toHaveJSProperty('open', true);
    let grouped = 0;
    // Converters are grouped by source format, except those that make AVIF or WebP, which are grouped by target.
    const groups: [string, RegExp][] = [
      ['AVIF', /^AVIF /],
      ['JFIF', /^JFIF /],
      ['WebP', /^WebP /],
      ['To AVIF', / to AVIF$/],
      ['To WebP', / to WebP$/],
    ];
    for (const [group, pattern] of groups) {
      const links = converters.getByRole('list', { name: group, exact: true }).getByRole('link');
      await expect(links.first(), group).toBeVisible();
      for (const label of await links.allTextContents()) expect(label.trim(), group).toMatch(pattern);
      grouped += await links.count();
    }
    expect(grouped, 'converters under a format heading').toBe(TOOLS.length);

    await guides.locator('summary').click();
    await expect(guides).toHaveJSProperty('open', true);
    await expect(converters).toHaveJSProperty('open', false);

    await page.keyboard.press('Escape');
    await expect(guides).toHaveJSProperty('open', false);
    await expect(guides.locator('summary')).toBeFocused();

    await converters.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(converters).toHaveJSProperty('open', true);
    await page.keyboard.press('Tab');
    await expect(converters.getByRole('link').first()).toBeFocused();

    await page.locator('h1').click({ position: { x: 10, y: 10 } });
    await expect(converters).toHaveJSProperty('open', false);

    // The language menu of AC-93 behaves the same, both ways.
    const languages = menu(page, 'Language');
    await guides.locator('summary').click();
    await languages.locator('summary').click();
    await expect(languages).toHaveJSProperty('open', true);
    await expect(guides).toHaveJSProperty('open', false);
    await page.keyboard.press('Escape');
    await expect(languages).toHaveJSProperty('open', false);
    await expect(languages.locator('summary')).toBeFocused();
    // By keyboard from the start, as a keyboard user does: Playwright's WebKit does not Tab on from a
    // menu that a click opened, whichever menu it is.
    await page.locator('h1').click({ position: { x: 10, y: 10 } });
    await languages.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(languages.getByRole('link').first()).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(languages.getByRole('link').first()).toBeFocused();
    await converters.locator('summary').click();
    await expect(languages).toHaveJSProperty('open', false);
    await page.locator('h1').click({ position: { x: 10, y: 10 } });

    await converters.locator('summary').click();
    await converters.getByRole('link', { name: 'JFIF to PNG', exact: true }).click();
    await expect(page).toHaveURL(/\/jfif-to-png$/);
  });

  test('AC-34 an open menu fits a phone screen', async ({ page }) => {
    const width = 412;
    await page.setViewportSize({ width, height: 915 });
    await page.goto('/what-is-avif');
    for (const name of ['Converters', 'Guides', 'Language']) {
      await menu(page, name).locator('summary').click();
      const links = menu(page, name).getByRole('link');
      const count = await links.count();
      expect(count, name).toBeGreaterThan(0);
      for (let index = 0; index < count; index++) {
        const box = (await links.nth(index).boundingBox())!;
        expect(box.x, `${name} link ${index}`).toBeGreaterThanOrEqual(0);
        expect(box.x + box.width, `${name} link ${index}`).toBeLessThanOrEqual(width);
      }
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, `${name}: horizontal overflow`).toBe(0);
    }
  });

  for (const scheme of ['light', 'dark'] as const) {
    test(`AC-34 an open menu has no serious axe violation (${scheme})`, async ({ page, browserName }) => {
      test.skip(browserName === 'webkit', AXE_IN_WEBKIT);
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.goto('/avif-to-jpg');
      const found: string[] = [];
      for (const name of ['Converters', 'Language']) {
        await menu(page, name).locator('summary').click();
        await expect(menu(page, name).getByRole('link').first()).toBeVisible();
        const results = await axe(page).analyze();
        for (const violation of results.violations)
          if (violation.impact === 'serious' || violation.impact === 'critical')
            found.push(`${name}: ${violation.id} — ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`);
      }
      expect(found).toEqual([]);
    });
  }

  test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('AC-34 a menu still opens and closes by click', async ({ page }) => {
      await page.goto('/what-is-avif');
      const converters = menu(page, 'Converters');
      const guides = menu(page, 'Guides');

      await converters.locator('summary').click();
      await expect(converters.getByRole('link').first()).toBeVisible();
      await guides.locator('summary').click();
      await expect(guides.getByRole('link').first()).toBeVisible();
      await expect(converters.locator('a').first()).toBeHidden();
      await guides.locator('summary').click();
      await expect(guides.locator('a').first()).toBeHidden();

      const languages = menu(page, 'Language');
      await languages.locator('summary').click();
      await expect(languages.getByRole('link').first()).toBeVisible();
      await converters.locator('summary').click();
      await expect(languages.locator('a').first()).toBeHidden();
    });
  });
});

test.describe('logo', () => {
  test('AC-35 the header mark is an image file with a size, served as SVG', async ({ page, request }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const mark = page.locator('.site-header .brand img');
      await expect(mark, path).toHaveCount(1);
      await expect(mark).toHaveAttribute('src', '/logo.svg');
      await expect(mark).toHaveAttribute('alt', 'AVIFBox');
      await expect(mark).toHaveAttribute('width', /^\d+$/);
      await expect(mark).toHaveAttribute('height', /^\d+$/);
      await expect(page.locator('.site-header .brand svg'), `${path}: inline mark`).toHaveCount(0);
    }
    const file = await request.get('/logo.svg');
    expect(file.status()).toBe(200);
    expect(file.headers()['content-type']).toContain('image/svg+xml');
  });

  const accents = { light: [0xc8, 0x33, 0x0f], dark: [0xff, 0x7a, 0x4d] };
  for (const scheme of ['light', 'dark'] as const) {
    test(`AC-35 the mark is filled with the accent colour of the ${scheme} scheme`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto('/');
      const mark = page.locator('.site-header .brand img');
      await expect(mark).toHaveJSProperty('complete', true);
      const shot = PNG.sync.read(await mark.screenshot());
      // The middle of the box's top face: a third of the way down, well clear of the outline.
      const at = (Math.round(shot.height / 3) * shot.width + Math.round(shot.width / 2)) * 4;
      const [red, green, blue] = shot.data.subarray(at, at + 3);
      const off = Math.max(...accents[scheme].map((value, index) => Math.abs(value - [red, green, blue][index])));
      expect(off, `pixel rgb(${red}, ${green}, ${blue})`).toBeLessThanOrEqual(2);
    });
  }
});

/** The images inside an ICO file. Each has to be a 32-bit PNG of the size its entry declares. */
function icoImages(ico: Buffer): Raster[] {
  expect([ico.readUInt16LE(0), ico.readUInt16LE(2)], 'ICO header: reserved, type').toEqual([0, 1]);
  return Array.from({ length: ico.readUInt16LE(4) }, (_, index) => {
    const entry = 6 + index * 16;
    const [size, offset] = [ico.readUInt32LE(entry + 8), ico.readUInt32LE(entry + 12)];
    const png = ico.subarray(offset, offset + size);
    // The format takes PNG images in RGBA only, whatever a lenient reader accepts.
    expect(pngColourType(png), `ICO entry ${index}: PNG colour type`).toBe(6);
    const image = readPng(png);
    expect([ico[entry], ico[entry + 1]], `ICO entry ${index}: declared size`).toEqual([image.width, image.height]);
    return image;
  });
}

test.describe('icons', () => {
  // The background of the mark in favicon.svg.
  const BACKGROUND = [0xc8, 0x33, 0x0f, 255];

  test('AC-42 /favicon.ico holds 16, 32 and 48 px images, and the touch icon is 180 px and opaque', async ({
    request,
  }) => {
    const ico = await request.get('/favicon.ico');
    expect(ico.status(), '/favicon.ico').toBe(200);
    const images = icoImages(await ico.body());
    expect(images.map((image) => [image.width, image.height])).toEqual([
      [16, 16],
      [32, 32],
      [48, 48],
    ]);
    for (const image of images) expect(image.at(0, 0), `${image.width} px: corner`).toEqual(BACKGROUND);

    const touch = await request.get('/apple-touch-icon.png');
    expect(touch.status(), '/apple-touch-icon.png').toBe(200);
    expect(touch.headers()['content-type']).toBe('image/png');
    const icon = readPng(await touch.body());
    expect([icon.width, icon.height]).toEqual([180, 180]);
    expect(icon.at(0, 0), 'corner').toEqual(BACKGROUND);
    // iOS paints a transparent icon on black.
    const transparent = icon.data.filter((_, index) => index % 4 === 3 && icon.data[index] !== 255).length;
    expect(transparent, 'pixels that are not opaque').toBe(0);
  });

  test('AC-42 every page names the touch icon and still declares the SVG favicon alone', async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      await expect(page.locator('link[rel="apple-touch-icon"]'), path).toHaveAttribute('href', '/apple-touch-icon.png');
      expect(
        await page.locator('link[rel~="icon"]').evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
        `${path}: declared icons`,
      ).toEqual(['/favicon.svg']);
    }
  });
});

test.describe('who runs the site', () => {
  test('AC-33 every footer links to /about and /privacy, and the Organization data is one entity', async ({
    page,
    request,
  }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const footer = await page
        .locator('footer a')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      for (const target of [...INFO, SOURCES.sourceCode])
        expect(footer, `${path}: footer link to ${target}`).toContain(target);
    }

    for (const path of ['/', '/about']) {
      await page.goto(path);
      const organization = (await jsonLd(page)).find((block) => block['@type'] === 'Organization');
      expect(organization, `${path}: Organization data`).toBeTruthy();
      expect(organization).toMatchObject({
        '@id': ORGANIZATION,
        name: 'AVIFBox',
        url: ORIGIN,
        sameAs: [SOURCES.sourceCode],
      });

      // Search engines ask for a logo they can fetch, at least 112 px on each side.
      expect(organization!.logo, path).toMatch(new RegExp(`^${ORIGIN}/[^/]+\\.png$`));
      const file = new URL(organization!.logo).pathname;
      expect((await request.get(file)).headers()['content-type'], file).toBe('image/png');
      const png = readFileSync(join(ROOT, 'dist', file));
      expect(Math.min(png.readUInt32BE(16), png.readUInt32BE(20)), `${file}: shorter side`).toBeGreaterThanOrEqual(112);
    }

    for (const path of GUIDES) {
      await page.goto(path);
      const article = (await jsonLd(page)).find((block) => block['@type'] === 'Article');
      for (const role of ['author', 'publisher'])
        expect(article?.[role]?.['@id'], `${path}: Article.${role}`).toBe(ORGANIZATION);
    }
  });

  test('AC-33 /about says how to reach the site, and /privacy says what it does and does not see', async ({ page }) => {
    await page.goto('/about');
    await expect(page.locator('main a[href="mailto:hello@avifbox.com"]').first()).toBeVisible();

    await page.goto('/privacy');
    const text = ((await page.locator('main').textContent()) ?? '').replace(/\s+/g, ' ');
    const claims = [
      /converted on your own device/i,
      /never uploaded/i,
      /no cookies/i,
      /no analytics/i,
      /no ads/i,
      /served by Cloudflare/i,
    ];
    expect(claims.filter((claim) => !claim.test(text)).map(String), '/privacy: statements missing').toEqual([]);
    expect(await externalLinks(page)).toContain('https://www.cloudflare.com/privacypolicy/');

    const extensionText = ((await page.locator('#extension').textContent()) ?? '').replace(/\s+/g, ' ');
    const extensionClaims = [
      /AVIFBox – Save image as PNG or JPG/,
      /no personal data/i,
      /saves nothing in browser storage/i,
      /right-click an image/i,
      /<all_urls>/,
      /does not run in private windows/i,
    ];
    expect(
      extensionClaims.filter((claim) => !claim.test(extensionText)).map(String),
      '/privacy#extension: statements missing',
    ).toEqual([]);
  });

  test('AC-51 /about says where the source code is, and under which licence', async ({ page }) => {
    const repository = 'https://github.com/nexuslaiban/avifbox';
    await page.goto('/about');

    const link = page.locator(`#how a[href="${repository}"]`);
    await expect(link).toHaveCount(1);
    await expect(link).toHaveText('github.com/nexuslaiban/avifbox');

    const text = ((await page.locator('#how').textContent()) ?? '').replace(/\s+/g, ' ');
    expect(text).toContain('is public as well, at github.com/nexuslaiban/avifbox, under the AGPL-3.0 licence.');
    expect(Object.values(SOURCES)).toContain(repository);
  });
});

test.describe('citations', () => {
  test('AC-30 external links are registered sources, the guides cite them, and the corrected facts are in', async ({
    page,
  }) => {
    const registered = new Set<string>(Object.values(SOURCES));
    for (const href of registered) expect(href).toMatch(/^https:\/\//);

    const cited: Record<string, Set<string>> = {};
    for (const path of PAGES) {
      await page.goto(path);
      const links = await externalLinks(page);
      expect(
        links.filter((href) => !registered.has(href)),
        `${path}: links outside the registry`,
      ).toEqual([]);
      cited[path] = new Set(links);

      const text = (await page.locator('main').textContent()) ?? '';
      expect(/about 95%/i.test(text), `${path}: still says "about 95%"`).toBe(false);
      if (DESKTOP_GUIDES.includes(path)) {
        expect(text.includes('26.8'), `${path}: names Photoshop 26.8`).toBe(true);
        expect(text.includes('23.2'), `${path}: still names Photoshop 23.2`).toBe(false);
      }
    }

    for (const path of GUIDES) expect(cited[path].size, `${path}: sources cited`).toBeGreaterThanOrEqual(4);
    expect([...cited['/how-to-open-avif-file']]).toContain(SOURCES.av1Extension);
    for (const path of TOOLS) expect(cited[path].size, `${path}: sources cited`).toBeGreaterThanOrEqual(1);
  });
});

test.describe('guide dates', () => {
  test('AC-31 AC-116 every sitemap URL carries a truthful lastmod, matching visible guide and privacy dates', async ({
    page,
    request,
  }) => {
    const sitemap = await (await request.get('/sitemap-0.xml')).text();
    const lastmod = new Map(
      [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((match) => [
        match[1],
        match[2],
      ]),
    );
    expect(lastmod.size).toBe(ALL.length);

    for (const path of ALL) {
      const url = path === '/' ? `${ORIGIN}/` : `${ORIGIN}${path}`;
      const expected = lastmodOf(path);
      expect(expected, path).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(lastmod.get(url)?.slice(0, 10), `${path}: sitemap lastmod`).toBe(expected);
    }

    const ALL_GUIDES = GUIDES.flatMap((path) => (['en', 'ja', 'es'] as const).map((lang) => localPath(lang, path)));
    for (const path of ALL_GUIDES) {
      const lang = languageOf(path);
      await page.goto(path);
      const article = (await jsonLd(page)).find((block) => block['@type'] === 'Article')!;
      expect(article.dateModified, path).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(article.datePublished <= article.dateModified, `${path}: published before modified`).toBe(true);
      expect(article.inLanguage, path).toBe(lang);

      const time = page.locator('main time');
      await expect(time, path).toHaveCount(1);
      await expect(time).toHaveAttribute('datetime', article.dateModified);
      await expect(time.locator('..')).toHaveText(new RegExp(`^${TEMPLATES[lang].guide.updated} `));
      if (lang === 'en') {
        const printed = new Date(`${await time.textContent()} UTC`);
        expect(printed.toISOString().slice(0, 10), path).toBe(article.dateModified);
      }
      expect(lastmod.get(`${ORIGIN}${path}`)?.slice(0, 10), `${path}: sitemap lastmod`).toBe(article.dateModified);
    }

    await page.goto('/privacy');
    await expect(page.locator('main time')).toHaveAttribute('datetime', lastmod.get(`${ORIGIN}/privacy`)!.slice(0, 10));
  });
});

/** Layout shift score of a page whose web fonts only arrive after it has been painted in fallback fonts. */
async function shiftWithLateFonts(page: Page, path: string): Promise<number> {
  let release = (): void => {};
  const held = new Promise<void>((resolve) => (release = resolve));
  await page.route('**/*.woff2', async (route) => {
    await held;
    await route.continue();
  });
  await page.goto(path, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => performance.getEntriesByName('first-contentful-paint').length > 0);
  // Without this the test could pass having measured nothing: the first paint must be in fallback fonts.
  const early = await page.evaluate(
    () => performance.getEntriesByType('resource').filter((entry) => entry.name.endsWith('.woff2')).length,
  );
  expect(early, `${path}: web fonts arrived before the first paint`).toBe(0);

  release();
  // The display face sets the headings, except in Japanese, which keeps to the body face (AC-95).
  await page.waitForFunction(() => {
    const family = document.documentElement.lang === 'ja' ? 'Atkinson Hyperlegible Next' : 'Big Shoulders';
    return (
      document.fonts.status === 'loaded' &&
      [...document.fonts].some((face) => face.family.includes(family) && face.status === 'loaded')
    );
  });
  await page.unroute('**/*.woff2');
  // Two frames: one lays the text out again in the web font, the next has the shift on record.
  return page.evaluate(
    () =>
      new Promise<number>((resolve) =>
        requestAnimationFrame(() =>
          requestAnimationFrame(() => resolve((window as unknown as { layoutShift(): number }).layoutShift())),
        ),
      ),
  );
}

test.describe('layout stability', () => {
  const viewports = { phone: { width: 412, height: 915 }, desktop: { width: 1280, height: 800 } };

  for (const [name, viewport] of Object.entries(viewports)) {
    test(`AC-29 web fonts that arrive late do not move the page (${name})`, async ({ page }) => {
      await page.setViewportSize(viewport);
      // Chrome does not reliably score movement inside the entrance animation, which starts at opacity 0.
      // Without the animation every shift counts.
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.addInitScript(() => {
        let total = 0;
        const add = (entries: PerformanceEntry[]) => {
          for (const entry of entries as (PerformanceEntry & { value: number; hadRecentInput: boolean })[])
            if (!entry.hadRecentInput) total += entry.value;
        };
        const observer = new PerformanceObserver((list) => add(list.getEntries()));
        observer.observe({ type: 'layout-shift', buffered: true });
        (window as unknown as { layoutShift(): number }).layoutShift = () => {
          add(observer.takeRecords());
          return total;
        };
      });

      const scores: Record<string, number> = {};
      // AC-95: the home pages in Japanese and Spanish too.
      for (const path of [...PAGES, '/ja', '/es'])
        scores[path] = Number((await shiftWithLateFonts(page, path)).toFixed(3));
      // 0.1 is the upper bound of a "good" Cumulative Layout Shift in Core Web Vitals.
      const moved = Object.entries(scores).filter(([, score]) => score > 0.1);
      expect(moved, `layout shift per page: ${JSON.stringify(scores)}`).toEqual([]);
    });
  }
});

test.describe('accessibility', () => {
  for (const scheme of ['light', 'dark'] as const) {
    test(`AC-28 no serious axe violations (${scheme})`, async ({ page, browserName }) => {
      test.skip(browserName === 'webkit', AXE_IN_WEBKIT);
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      for (const path of PAGES) {
        await page.goto(path);
        const results = await axe(page).analyze();
        const serious = results.violations.filter(
          (violation) => violation.impact === 'serious' || violation.impact === 'critical',
        );
        expect(
          serious.map(
            (violation) =>
              `${path}: ${violation.id} — ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
          ),
        ).toEqual([]);
      }
    });
  }

  test('AC-28 the converter with results on screen has no serious axe violations', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', AXE_IN_WEBKIT);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/avif-to-png');
    await addFiles(page, 'anim.avif', 'hdr-pq.avif', 'corrupt.avif');
    await settled(page, 3);
    const results = await axe(page).include('[data-tool]').analyze();
    const serious = results.violations.filter(
      (violation) => violation.impact === 'serious' || violation.impact === 'critical',
    );
    expect(
      serious.map(
        (violation) => `${violation.id} — ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
      ),
    ).toEqual([]);
  });

  for (const scheme of ['light', 'dark'] as const) {
    test(`AC-28 the viewer with an animation and a chosen frame on screen has no serious axe violations (${scheme})`, async ({
      page,
      browserName,
    }) => {
      test.skip(browserName === 'webkit', AXE_IN_WEBKIT);
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.goto(VIEWER);
      await addFiles(page, 'anim.avif');
      const frames = page.getByRole('list', { name: 'Frames of anim.avif', exact: true });
      await expect(frames.getByRole('button')).toHaveCount(5);
      await frames.getByRole('button', { name: 'Frame 3', exact: true }).click();
      await expect(page.getByRole('button', { name: 'Save as PNG', exact: true })).toBeEnabled();
      const results = await axe(page).include('[data-tool]').analyze();
      const serious = results.violations.filter(
        (violation) => violation.impact === 'serious' || violation.impact === 'critical',
      );
      expect(
        serious.map(
          (violation) => `${violation.id} — ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`,
        ),
      ).toEqual([]);
    });
  }

  test('AC-28 the file picker can be opened from the keyboard', async ({ page }) => {
    await page.goto('/avif-to-png');
    const choose = page.getByRole('button', { name: 'Choose files' });
    await choose.focus();
    const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.keyboard.press('Enter')]);
    expect(chooser.isMultiple()).toBe(true);
  });
});
