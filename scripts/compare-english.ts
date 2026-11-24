// AC-96 of docs/specs/2026-11-24-languages-phase-1.md: what the English pages say is unchanged.
//
//   node scripts/compare-english.ts <dist built before> <dist built after>
//
// Compares every English page (the HTML files outside the language folders) after normalising what a
// build changes by itself: asset hashes, the attributes Astro derives from them, script hashes in the
// security policy. Then the parts a reader or a search engine gets must be equal, the header once the
// language menu is taken out, and <head> once the `alternate` links are; those must be the four of
// AC-85 on a page that has versions and none on a page that has not. Prints what differs; exits 1 when
// anything does.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const [before, after] = process.argv.slice(2);
if (!before || !after) {
  console.error('usage: node scripts/compare-english.ts <dist before> <dist after>');
  process.exit(2);
}

function normalise(html: string): string {
  return html
    .replace(/(\/_astro\/[^"'\s)?#]*?)\.[\w-]{8}(\.\w+)/g, '$1$2')
    .replace(/\s(?:uid|component-url|renderer-url|before-hydration-url)="[^"]*"/g, '')
    .replace(/\s*'sha256-[^']*'/g, '');
}

const one = (html: string, pattern: RegExp): string => pattern.exec(html)?.[0] ?? '';
const all = (html: string, pattern: RegExp): string[] => html.match(pattern) ?? [];

/** The parts AC-96 compares, by name. */
function parts(html: string): Record<string, string> {
  const head = one(html, /<head>[\s\S]*<\/head>/);
  return {
    title: one(head, /<title>[\s\S]*?<\/title>/),
    description: one(head, /<meta name="description"[^>]*>/),
    canonical: one(head, /<link rel="canonical"[^>]*>/),
    share: all(head, /<meta (?:property="og:|name="twitter:)[^>]*>/g).join('\n'),
    data: all(head, /<script type="application\/ld\+json">[\s\S]*?<\/script>/g).join('\n'),
    main: one(html, /<main[\s\S]*<\/main>/),
    footer: one(html, /<footer[\s\S]*<\/footer>/),
    header: one(html, /<header[\s\S]*<\/header>/).replace(
      /<li><details name="site-menu" class="lang-menu"[\s\S]*?<\/details><\/li>/,
      '',
    ),
    head: head.replace(/<link rel="alternate"[^>]*>/g, ''),
  };
}

/** The languages of AC-85 besides English: a page has versions when the build holds it in each. */
const OTHERS = ['ja', 'es'];
/** Where Astro builds the version of `file` in `lang`: `/ja` is ja.html, `/ja/x` is ja/x.html. */
const version = (file: string, lang: string) => join(after, file === 'index.html' ? `${lang}.html` : join(lang, file));

const pages = readdirSync(before).filter((file) => file.endsWith('.html'));
let differ = 0;
for (const file of pages) {
  const was = parts(normalise(readFileSync(join(before, file), 'utf8')));
  const is = parts(normalise(readFileSync(join(after, file), 'utf8')));
  const changed = Object.keys(was).filter((part) => was[part] !== is[part]);
  for (const part of changed) {
    differ++;
    const at = [...was[part]].findIndex((char, index) => char !== is[part][index]);
    console.log(`${file} ${part} differs at ${at}:`);
    console.log(`  before: …${was[part].slice(Math.max(0, at - 80), at + 120)}…`);
    console.log(`  after:  …${is[part].slice(Math.max(0, at - 80), at + 120)}…`);
  }
  const alternates = all(normalise(readFileSync(join(after, file), 'utf8')), /<link rel="alternate"[^>]*>/g).length;
  const expected = OTHERS.every((lang) => existsSync(version(file, lang))) ? OTHERS.length + 2 : 0;
  if (alternates !== expected) {
    differ++;
    console.log(`${file} has ${alternates} alternate links, ${expected} expected`);
  }
  console.log(
    `${file}: ${changed.length === 0 ? 'same' : `${changed.length} part(s) differ`}, ${alternates} alternate links`,
  );
}
console.log(`${pages.length} English pages compared; ${differ === 0 ? 'no difference' : `${differ} difference(s)`}.`);
process.exit(differ === 0 ? 0 : 1);
