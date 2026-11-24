# AVIFBox — the site in Japanese and Spanish (languages, phase 1)

Date: 2026-11-24 · Source: the owner's request for a site in several languages, narrowed the same day
to a first phase: the machinery for any number of languages, and two of them on the pages that carry
a tool. Builds on the ten earlier specs; AC numbers continue from them (AC-01…82 are unchanged unless
listed under "Existing behaviour changed").

## Change

1. **Two more languages: Japanese (`ja`) and Spanish (`es`)** (AC-83…AC-89). The home page, the ten
   tool pages and the viewer — twelve pages — each get a Japanese and a Spanish version: 24 new pages.
   English stays where it is, at the root: `/avif-to-png`, `/ja/avif-to-png`, `/es/avif-to-png`;
   the home pages are `/`, `/ja` and `/es`. The guides, `/about`, `/privacy` and the 404 page stay
   English-only in this phase.
2. **The versions of a page know each other** (AC-85). Each of the 36 pages of a set names the three
   versions with `hreflang` links, and English as `x-default`.
3. **A language menu in the header of every page** (AC-93): English, 日本語, Español.
4. **The converter and the viewer speak the page's language** (AC-90…AC-92): every label, status,
   note and failure, numbers included. Failures leave the engine as a code and values, not as an
   English sentence; English renders them exactly as today.

Out of scope, for phase 2 or later: the other five languages asked for (简体中文, 繁體中文, Deutsch,
Français, Português do Brasil); the guides, `/about` and `/privacy` in any language but English;
translated addresses (`/es/convertir-avif-a-png`); a share image per language and `og:locale` (an
English page would have to change, and a share card shows the title and description as written); the
browser extension; sending a visitor to a language by their browser's settings; Search Console work.

## Existing behaviour changed

- **Every English page gains a language menu** in the header, a third menu after "Guides". AC-34
  holds for it (closed by default, one menu open at a time, Escape, a click elsewhere, 412 px).
- **The twelve English pages that have versions gain four `<link rel="alternate">`** in `<head>`.
  What a reader or a search engine gets from an English page — title, description, canonical, share
  tags, structured data, `<main>`, footer — does not change (AC-96). Build details do: asset file
  names, the attributes Astro derives from them on the converter and the viewer, and the script
  hashes of the generated security policy.
- **AC-21, AC-22 and AC-24 cover the 24 new pages too.** AC-22's description length is 70–160
  characters in English and Spanish and 50–120 in Japanese. AC-23's, AC-32's and AC-38's word counts
  stay English-only; a translated page is held to its English page's structure instead (AC-87).
- **Internal interfaces change shape** (no visible effect in English): a worker or pool failure is
  `{ code, values }` instead of a string; `formatBytes`, `sizeChange` and `reportHref` take a
  language; the page templates move under a route that also builds the translations.
  `extension/save.ts` renders a failure code with the English messages before it reaches the
  extension's own messages, which stay strings: what the extension shows does not change, and its
  tests keep every assertion; their stand-ins for the pool report failures in the new shape.

## Acceptance criteria

`U` = Vitest, `B` = checked on the built pages by Playwright, `E` = in a browser, `O` = observed and
recorded below.

- **AC-83** (U) One list of languages: `en`, `ja`, `es`, each with its name in itself (English, 日本語,
  Español) and its path prefix (none, `/ja`, `/es`). The address of a page in a language takes an
  English address. English returns it as it is. For `ja` and `es`, an address starting with `/` is
  split into its path and the rest (`?…` and `#…`); a path with a version in that language gets the
  prefix and the rest is kept; anything else is returned as it is. So for `ja`: `/` → `/ja`,
  `/#formats` → `/ja#formats`, `/avif-to-png` → `/ja/avif-to-png`, `/avif-to-png?x=1#hdr` →
  `/ja/avif-to-png?x=1#hdr`; and unchanged: `/about#contact`, `/what-is-avif`, `/samples/photo.avif`,
  `#formats`, `/ja/avif-to-png`, `https://example.com/`, `mailto:hello@avifbox.com`.
- **AC-84** (B) The build emits the 24 new pages, and the sitemap lists exactly the 40 pages (the 16
  English ones and the 24) and nothing else.
- **AC-85** (B) Each of the 36 pages of a set has `<html lang>` equal to its language, a canonical
  URL that is its own address, and exactly four `<link rel="alternate">`: `hreflang` `en`, `ja` and
  `es` pointing at the three versions and `x-default` pointing at the English one, all absolute
  `https://avifbox.com` URLs. The guides, `/about`, `/privacy` and the 404 page have `lang="en"` and
  no such link.
- **AC-86** (B) Every translated page passes AC-22 with its language's description length; titles are
  unique among all 40 pages. The Japanese home title starts with "AVIF変換", the Spanish one with
  "Convertidor AVIF"; the Japanese viewer title starts with "AVIFビューアー", the Spanish one with
  "Visor AVIF".
- **AC-87** (B) A translated page has its English page's structure: the same section ids in the same
  order; the same number of how-to steps, comparison rows, prose sections, FAQ entries, packing-list
  rows and related cards, the cards leading to the same pages (in the page's language where there is
  a version); on the home page the same number of `#formats` rows and features. Its
  `SoftwareApplication` data has its own URL and price 0 and says what it runs on in the page's
  language (`operatingSystem`, `browserRequirements`), its `FAQPage` data is its visible FAQ, as AC-23
  asks of an English page, and its `WebSite` data, on a home page, names the site:
  `https://avifbox.com`.
- **AC-88** (B) Nothing is left in English by mistake. The check reads a page in the browser and
  collects its **blocks**: the page's `<title>` and its meta description, then the text of each text
  node in `<body>` — header, `<main>` (the tool included), the text of `<noscript>`, footer — and the
  values of `alt`, `title`, `aria-label` and `placeholder` there; not the text of `<script>`,
  `<style>` or `<template>`, which is program, not copy (the structured data is AC-87's). Each block
  has its white space collapsed to single spaces and is trimmed. The names of the files the test
  itself adds are taken out of every block before the checks, wherever they appear (a file name is
  never translated). A **word** is a run without spaces holding a letter or a digit, as AC-23 counts
  them.
  1. Every block of a translated page outside `<code>` that is also a block of its English page and
     holds a word of three or more Latin letters is inside an element marked `lang="en"`, is made of
     file extensions only (".AVIF → .PNG"), or is on the test's list of blocks that are the same in
     both languages (names of formats, colour spaces, products, people and units, such as "AVIF",
     "PNG · Truecolor", "Display P3", "libavif", "Ctrl", "KB"; and in Spanish words that English
     shares, such as "Error" and "Español"). `lang="en"` is allowed only on the names of English-only pages (AC-89) and on
     "English" in the language menu (AC-93).
  2. No sentence of six words or more of the English page occurs in the translated page's text,
     leaving out `lang="en"` elements and `<code>`; the texts are joined block by block with a space,
     and a sentence ends at `.`, `?` or `!`. The English sentences are cut both from the joined text
     (a sentence that runs through a link or a `<strong>`) and from each block alone (a sentence after
     a heading or a label, which ends without a stop).
  3. On a Japanese page no run of six or more words is written only in Latin letters.

  One of AC-92's files is named with seven English words, so that leaving file names out is tested
  too: the name is shown as it is, and the checks pass.

- **AC-89** (B) On a translated page every internal link outside the language menu leads to the
  page's language where AC-83 gives a version, and otherwise to the English page; a link to an
  English-only page carries `hreflang="en"`, and its text, when it is the English page's name,
  carries `lang="en"`. The language menu's links are AC-93's. No internal link of the 40 pages is
  broken (AC-24).
- **AC-90** (U) The messages of the interface — header, footer, templates, converter, viewer,
  failures — are one catalog per language, with the English one as their type: a missing or extra key
  fails the type check. Every message uses the same `{placeholders}` as its English one. A message
  that counts has an `other` form and is chosen by the language's plural rules (`es`: 1 → `one`,
  2 → `other`; `ja`: always `other`), by the number given as `count`, which the types require for it.
  Numbers with a fraction are written in the language's way: `formatBytes(1536)` is "1.5 KB" in
  English and Japanese and "1,5 KB" in Spanish. Whole numbers — pixels, frames, files — are written as
  English writes them, without grouping, in every language: "10000 × 1".
- **AC-91** (U) Each failure the engine or the pool can report has a code. Rendered in English, the
  codes give exactly the texts shown today: "Not a supported image. AVIFBox reads AVIF, WebP, JPG/JFIF
  and PNG.", "Could not decode this file. It may be damaged, or use a feature this browser does not
  support.", "This image needs more memory than this device can give the browser.", "The converter
  stopped on this file. It probably needs more memory than this device has free.", "The converter
  could not load. Check your connection, reload the page and try again.", "The AVIF encoder could
  not load. Check your connection, reload the page and try again.", "Could not encode this W×H image
  as AVIF." and "This browser cannot make a JPG of W×H pixels. PNG output has no such limit." Each is
  reached by its own case in the tests: a worker that fails before it is ready, one that dies during
  a job, a file that is no image, one that cannot be decoded, memory running out, the encoder failing
  to load. The extension shows the same texts as before: its tests (AC-58…AC-73) keep every
  assertion.
- **AC-92** (E) On `/ja/png-to-avif` and `/es/avif-to-png`: a file added to the converter is
  converted and offered for download under the same name as on the English page; with the result on
  screen the tool passes AC-88's checks 1 and 3; a file that is no image is reported with the page's
  language's "not a supported image" message. On `/ja/avif-viewer` and `/es/avif-viewer`: an
  animated AVIF opened in the viewer shows its facts, preview, frame strip and save buttons passing
  AC-88's checks 1 and 3, the preview's `alt` in the page's language; a saved frame has the name it
  has on the English page; the links to the converters lead to the page's language; a damaged file
  is reported in the page's language. In both, the report-a-failure draft is addressed and laid out
  as in English (AC-50), with its instruction line in the page's language and its `Error:` lines in
  English.
- **AC-93** (E) Every page's header has a language menu, closed. Its button shows the name of the
  page's language and its accessible name begins with the page's word for "Language" (Language, 言語,
  Idioma). It lists English, 日本語 and Español, each name marked with its own `lang`, the current one
  marked `aria-current="true"`. Each entry leads to the same page in that language where there is one
  — a page is always there in its own language — and to that language's home page otherwise; on the
  page not found every entry leads home. It opens, closes and excludes the other menus as AC-34 says,
  by click and by keyboard, with and without JavaScript, and an open language menu fits 412 px and
  has no serious axe violation.
- **AC-94** (E) `/ja`, `/es`, `/ja/avif-to-png`, `/es/avif-to-png`, `/ja/avif-viewer` and
  `/es/avif-viewer` have no serious or critical axe violation in light and dark scheme (not in the
  `webkit` project, as for every axe test), and at 412×915 nothing in them sticks out of the screen
  (bounding boxes, not `scrollWidth`) — the tool pages and the viewers both empty and with AC-92's
  result on screen.
- **AC-95** (E) AC-29's layout stability holds for `/ja` and `/es`.
- **AC-96** (O) What the English pages say is unchanged. The 17 English HTML files (16 pages and the
  page not found) are built from the
  commit before this change and from the change, on the same machine, and compared after this
  normalisation of both: every asset address `/_astro/<name>.<hash>.<ext>` becomes
  `/_astro/<name>.<ext>`; the `uid`, `component-url`, `renderer-url` and `before-hydration-url`
  attributes of `astro-island` are removed; `'sha256-…'` sources are removed from the security
  policy `<meta>`. Then, page by page: `<title>`, the description, canonical, Open Graph and Twitter
  tags, every JSON-LD block, `<main>` and `<footer>` are equal; the header is equal once the language
  menu's `<li>` is taken out; the `<head>` differs only by the four `alternate` links of AC-85; the
  security policy has the same directives with the same sources.
- **AC-97** (E) On `/ja`, `/ja/avif-to-png` and `/ja/avif-viewer`, every `h1`, `h2`, `h3`, FAQ
  question, card title and drop-zone title has a line height of at least 1.2 times its font size (or
  `normal`): the display face's tight lines would make two lines of Japanese touch. They break lines
  by the strict rules (`line-break: strict`: no small kana or closing mark starts a line) and, in a
  browser that has it, between phrases (`word-break: auto-phrase`), not inside a word. At 1280×900
  the `h1` of `/ja` is on one line: the width the condensed display face is set to does not apply.

## Decisions worth recording

- **Two languages first.** The site is thirteen days old and Google had not indexed four of its
  English pages on 2026-11-23. A hundred and twelve new addresses at once would compete with them for
  the attention of the search engine of a new domain, and the translation (about 18,000 words a
  language) is the part whose cost grows with every language. The machinery is built once.
  **Phase 2 starts when** the phase 1 pages are indexed and show impressions in Search Console; it
  adds the other five languages and, if they earn it, the guides.
- **Japanese and Spanish** were chosen by the owner: one language written without spaces and one in
  Latin letters, so word counting, line breaking and longer strings are met in the first phase; both
  are markets where Google is the search engine.
- **English at the root, a prefix for the others, English path names.** Existing addresses do not
  move; a translated slug would double the routes to maintain for little gain.
- **`ja` and `es` without a region.** One neutral Spanish for Spain and Latin America, with "tú";
  Japanese in です・ます.
- **`hreflang` in the pages, not in the sitemap.** One method is enough, and the page is where a test
  can read it.
- **Behaviour is written once.** A translation holds text only. The English tool page keeps the
  slug, target, accepted types, sibling, samples flag and the list of related pages; a translation
  gives the title, description, headings, steps, comparison, sections, FAQ and packing-list texts. A
  related card is named by its address and labelled from the page's language.
- **Links in translated copy are written as English addresses** (`/avif-to-jpg`) and rewritten once,
  where the copy is loaded, by AC-83's rule. Writers of a translation cannot get a prefix wrong.
- **A page that has no version in the reader's language is shown in English and said to be English**:
  its name stays English, marked `lang="en"`, and the link says `hreflang="en"`. No made-up names
  for pages that do not exist in that language.
- **Messages with numbers are written per language**, with the plural form chosen by
  `Intl.PluralRules`, and numbers with a fraction by `Intl.NumberFormat`. No message-format library.
  Whole numbers are not grouped: a dimension reads "1920 × 1080" in every language, `Intl` would
  give Spanish "10.000" where its own norm is a space, and English must not change.
- **A message can count only where English counts.** The catalogs take their shape from English, so a
  message that is one string in English (`ready`, `readyFailed`, `failedToo`) is one string in every
  language, and the counted summary is two messages side by side (`filesReady` + `failedToo`).
  Japanese and Spanish are written around it ("Listos: {done}"). Phase 2 must make these messages
  plurals, whole sentences, before French or Portuguese, whose verbs agree with the count.
- **The converter and the viewer get the page's language and messages as properties**; on English
  pages they get neither and use the English catalog they carry, so what an English page hands them
  stays as it is.
- **Failures are codes.** The text of a failure belongs to the reader's language; the engine and the
  extension keep working with English by rendering the code with the English catalog. A report to
  the site keeps the English text, which is what the site's owner reads.
- **Japanese text uses the reader's system fonts.** The site's fonts have no Japanese letters; a
  Japanese web font would weigh megabytes. Headings in Japanese do not use the condensed display face.
- **The translations are written by Claude** from the English pages, with a fixed glossary (below).
  They have not been read by a native speaker; before phase 2 one should read at least the home page
  and one tool page of each language.

### Glossary

| English             | 日本語           | Español           |
| ------------------- | ---------------- | ----------------- |
| converter           | 変換ツール       | convertidor       |
| convert             | 変換する         | convertir         |
| lossless            | 可逆（劣化なし） | sin pérdida       |
| lossy               | 非可逆           | con pérdida       |
| transparency        | 透過             | transparencia     |
| animated            | アニメーション   | animado           |
| frame               | フレーム         | fotograma         |
| quality             | 画質             | calidad           |
| batch               | 一括             | lote              |
| upload              | アップロード     | subir / subida    |
| on your device      | お使いの端末で   | en tu dispositivo |
| tone-mapped (HDR)   | トーンマッピング | mapeo de tonos    |
| viewer              | ビューアー       | visor             |
| the box (drop zone) | ボックス         | la caja           |

Format names (AVIF, PNG, JPG, JFIF, WebP, APNG, HDR, sRGB, Display P3), product names and file names
are not translated.

## Approval

Asked for by the owner on 2026-11-24 ("網站做多語言", seven languages, failures translated too), then
narrowed by the owner the same day to phase 1: the machinery and two languages for a trial,
Japanese and Spanish.

## Observed

- 2026-11-24, AC-96: `node scripts/compare-english.ts <dist built at ce1fb4f> dist` compared the 17
  English HTML files: no difference. The 12 pages that have versions carry the four alternate links,
  the five that have none carry none (the script checks both).
- 2026-11-24, the whole run before the commit: `pnpm check` 0 errors; `pnpm test` 303 passed;
  `pnpm test:e2e` 228 passed and 13 skipped (the axe-only tests in `webkit`), in Chromium, Firefox,
  WebKit and the extension.
- 2026-11-24, the translations: per language one translator for each half of the tool pages and a
  reviewer who read them against English. The shared copy, home page, viewer and both catalogs were
  written by that reviewer (the translator meant for them never started) and then read again by a
  second one. Nobody who speaks Japanese or Spanish natively has read them.
- 2026-11-24, at 1280 and 412 px: Japanese headings keep their phrases whole and the home page's `h1`
  holds one line on a desktop. On a phone the header's links and menus, the language menu among them, take two
  rows, on English pages too.

## Review

- 2026-11-24, round 1 (codex): seven findings, all taken — AC-89 against the language menu, the
  missing "converter could not load" failure, the extension tests' stand-ins, AC-96's normalisation,
  AC-83's address contract, AC-88 missing short labels and attributes, no test of a loaded viewer.
- 2026-11-24, round 2 (codex): the seven resolved; two new ones taken — AC-88 reading program text
  (`<script>`, `<style>`), and file names counted as untranslated copy. Frozen after round 2: the
  fixes were narrow, and what is left is for the code to show.
- 2026-11-24, during implementation, corrected with the code: AC-88's check 1 leaves out `<code>` as
  check 2 did, and passes blocks of file extensions and a longer list of names (the translations
  showed which names stay: colour spaces, libraries, a MIME type). AC-97 added: the display face's
  tight lines, and the width its cap is set to, broke Japanese headings inside words.
- 2026-11-24, implementation review (codex and three Claude reviewers, one each for the spec and
  its tests, addresses and data, the islands and catalogs): sixteen findings once merged. Taken: on a page
  that is English only the language menu sent English home, and AC-93's test expected it (AC-93 now
  says a page is there in its own language); check 2 of AC-88 never matched a sentence that follows
  a heading (now cut both ways); the language menu was tested for only part of AC-34; the frames
  summary had no singular; Japanese notices were joined with a space; samples were matched to their
  translation by position, now by file; the viewer's frame buttons built a sentence from a fragment;
  the app data said what it runs on in English, and the Japanese and Spanish home pages named
  themselves a website; `compare-english.ts` did not check the alternate links it counted; AC-92 did
  not check the whole report draft, the viewer's facts or an animated result; nothing tied the
  viewer's links to the pages' names; this section and Observed lacked the above. Not taken, recorded
  above: grouping whole numbers, `og:locale`, messages that count only where English counts. Not
  taken: the hidden label "Language: " uses an ASCII colon in Japanese, which a screen reader does
  not read out.
