# SEO Phase 2 Wave 1 — WebP & GIF Converters, Extension Page & Troubleshooting Guides

Date: 2026-12-07
Status: Active

## Why

Phase 0 (`docs/specs/2026-12-07-seo-phase-0.md`) fixed technical crawlability, internal link equity and JA/ES guide coverage across all 44 routes. GSC baseline data (Nov–Dec 2026) shows:

- 73.6% of impressions come from desktop users looking for practical AVIF solutions.
- AVIFBox already ranks Top 10 at DR 0 for animated AVIF (`avif to apng` #5) and AVIF opening/viewing (`/how-to-open-avif-file` 29 impressions, `avif image viewer and converter` #10).
- High-volume, low-competition gaps exist for `/avif-to-webp`, `/avif-to-gif`, the Chrome right-click extension (`/extension`), and desktop pain-point guides (`/why-images-save-as-avif`, `/avif-vs-webp`).

To respect Googlebot's low crawl budget during the sandbox phase, all five English routes and their Japanese and Spanish versions (15 new URLs; 44 → 59 total) ship in a single batched deploy.

## Acceptance criteria

- **AC-119** (U, E) The engine encodes WebP (`target: 'webp'`, `src/engine/webp.ts`): uses native `OffscreenCanvas.convertToBlob({ type: 'image/webp' })` when the browser outputs valid `RIFF….WEBP` bytes, and falls back lazily to `@jsquash/webp/encode.js` otherwise. Transparency is kept unless filled; quality is 1–100 (default 85); output is 8-bit sRGB; HDR is tone-mapped; animated inputs export per frame. `/avif-to-webp` (and `/ja/avif-to-webp`, `/es/avif-to-webp`) uses this target. A lower quality makes a photo's file smaller. The fallback is checked in a real browser, by handing the conversion worker a canvas that answers `image/png` as Safari's does: the WebP then comes from the WASM encoder, with its size and transparency. The extension build excludes the WebP WASM encoder (`extension/no-webp-encode.ts`), preserving AC-109.
- **AC-120** (U, E) The engine encodes GIF89a (`target: 'gif'`, `src/engine/gif.ts`) in pure TypeScript with zero WASM dependencies, reusing `src/engine/quantize.ts`: binary alpha thresholding (`a < 128` transparent), Local Color Table, LZW compression with Clear Code reset at 4096, Graphic Control Extension frame delays and disposal, NETSCAPE2.0 looping, and streaming `GifWriter` so animated AVIF becomes one animated `.gif` (and still AVIF becomes one `.gif`). Every frame covers the whole picture and is cleared before the next (disposal 2), so a see-through pixel never shows the frame before it. A delay is written in hundredths of a second, the only unit a GIF has: the nearest one, and no fewer than two (20 ms). The GIF plays as often as its source: no NETSCAPE2.0 block for one play, the block with one repeat fewer than the plays for more, and 0 for ever. A browser's `ImageDecoder` reads back the same frames, delays and repeats as from the AVIF, and the pages say "to the nearest 10 ms", not "copied". `/avif-to-gif` (and `/ja/avif-to-gif`, `/es/avif-to-gif`) uses this target.
- **AC-121** (E) `/extension` (and `/ja/extension`, `/es/extension`) presents the Manifest V3 Chrome extension ("AVIFBox – Save image as PNG or JPG"): right-click workflow, current Chrome Web Store review status and GitHub Releases unpacked install instructions (`SOURCES.extensionReleases`), full manifest permissions table linking `/privacy#extension`, `SoftwareApplication` + `FAQPage` + `BreadcrumbList` JSON-LD, linked from the footer (`NAV.extension`) and relevant guides/converters.
- **AC-122** (E) Two new guides exist in English, Japanese and Spanish and appear in `NAV.guides`:
  - `/why-images-save-as-avif` (embeds the live AVIF → JPG converter above the fold; explains HTTP `Accept: image/avif` content negotiation; links to `/extension` and AVIF converters; covers app compatibility including Photoshop 26.8; ≥4 registered `SOURCES`; `Article` + `FAQPage` + `BreadcrumbList` JSON-LD).
  - `/avif-vs-webp` (comparison table, HTML `<picture>` example, decision guide, desktop software support including Photoshop 26.8, contextual links to `/avif-to-webp`, `/webp-to-avif`, `/avif-to-gif` and `/avif-viewer`; ≥4 registered `SOURCES`; `Article` + `FAQPage` + `BreadcrumbList` JSON-LD).
- **AC-123** (E) `TRANSLATED` holds 19 paths, giving 59 total built and sitemapped URLs (`19 × 3 + 2`). Every route has a truthful `<lastmod>` in `src/content/dates.ts`, valid bidirectional `hreflang`, entry in `public/llms.txt`, and zero broken internal links. Home `#formats` and `#converters` include all 12 converters.
- **AC-124** (U, E) All existing invariants (AC-01 through AC-118) continue to pass across Chromium, Firefox, WebKit and the extension build, including AC-23 (900–1,300 words on all 12 English tool pages), AC-29 (CLS ≤ 0.1 desktop and phone), AC-88 (no untranslated English in JA/ES), and AC-94 (no 412 px overflow or serious axe violation).
- **AC-125** (L) All Phase 2 Wave 1 changes ship in one batched production deploy (`pnpm run deploy`) verified live with `pnpm verify:live` and submitted via IndexNow.

## Existing behaviour changed

Not written down when this wave shipped (commit `16cc454`); added with the corrections below.

- **Routes and sitemap**: 44 → 59 pages; `TRANSLATED` 14 → 19 (AC-21, AC-83, AC-84 and the criteria that
  walk every page cover the 59).
- **AC-96**: English pages change in this wave on purpose: every footer gains a link to `/extension`, the
  guides menu gains two guides, the home page gains two converters.
- **AC-32 is amended**: the home page's body copy may be 500–1,100 words (was 1,000): twelve converters
  each have a card and a table row there.
- **AC-88 is amended**: a block of code (`<pre>`) is not read as copy, a block made of file extensions may
  hold a `/`, and sixteen more names are known as names (`GIF89a`, `Photoshop 26.8`, `GitHub Releases`, …).
- **AC-109 is amended**: the extension's build holds no WebP encoder either (`./webp` is aliased as
  `./avif` is).
- **Engine**: `Target` gains `webp` and `gif`; `defaultOptions('webp').quality` is 85; AVIF, WebP and GIF
  output is read in sRGB.

## Corrections

- 2026-12-07, after a review of `16cc454`. Two faults of the GIF writer, both against AC-120 as it was
  meant, each reproduced in Chromium before the change:
  - a frame without see-through pixels was left in place (disposal 1), so the see-through pixels of the
    frame after it showed it. Every frame is now cleared (disposal 2);
  - an animation that plays once was written with one repeat, and played twice. It is now written without
    the NETSCAPE2.0 block.
- The pages, the converter's note and `llms.txt` said that frame delays are copied. They are rounded to
  the 10 ms a GIF counts in (33 ms becomes 30 ms): the copy says so, in the three languages. Also
  corrected: AV1 is of 2018 (2019 is AVIF), LZW is of the 1980s (1989 is GIF89a), and the build offered on
  `/extension` is not called "signed-off": it is an unpacked zip, and nothing signs it.
- Tests that were too weak to see the above, strengthened: AC-120 reads pixels, delays and repeats back
  through the browser's decoder; AC-119 compares the sizes at two qualities and reaches the WASM encoder
  in a browser; AC-121 visits the three languages. Of the phase before: AC-115 covers `/ja` and `/es` and
  what `/` and `/about` say, AC-117 names each page.
- The extension's release `extension-v0.1.0` was zipped from a working tree ahead of its tag. Version
  0.1.1 is released from its own tagged commit.
- Seen on the way and left as it is, older than this wave: in Playwright's WebKit the first frame an
  `ImageDecoder` hands over on a page is an empty picture, so the first animation converted there has an
  empty first frame, in every output. AC-120 leaves that one frame out in that browser (CLAUDE.md).

## Observed

- 2026-12-07: `pnpm check` passed (190 files, 0 errors, 0 warnings, 0 hints).
- 2026-12-07: `pnpm test` passed (24 files, 386/386 tests, including `tests/unit/gif.test.ts` LZW 12-bit Clear Code round-trip and WebP WASM fallback test).
- 2026-12-07: `CI=1 pnpm test:e2e` passed across Chromium, Firefox, WebKit and the Chrome extension build (271 passed, 16 WebKit-axe skipped, 0 failed), verifying AC-119 through AC-124 and AC-109 (`dist-extension/` holds 1 `avif_dec*.wasm`, 0 `avif_enc`, 0 `webp_enc`).
- 2026-12-07: Deployed live to `https://avifbox.com` (Cloudflare Version ID `bcbcc9f8-8aa0-47bb-b856-b8876f0ff8ad`, 74 uploaded / 41 already uploaded), verified with `pnpm verify:live` (`115 files and 663 headers compared with dist/ — ok`), and submitted all 59 canonical pages to IndexNow (`200: submitted`).
- 2026-12-07: the corrections were deployed with `pnpm run deploy` from commit `58c69d8`: `pnpm check` 0 errors
  (190 files); `pnpm test` 389 passed; `CI=1 pnpm test:e2e` 277 passed and 16 skipped. `pnpm indexnow before`:
  "52 of 59 pages". 57 files uploaded (58 already uploaded) as Cloudflare version
  `eb7adcda-b133-4551-94b1-45af7a8099f5`; live check "115 files and 663 headers compared with dist/ — ok";
  IndexNow "IndexNow was told of 52 pages (200: submitted)".
- 2026-12-07: the whole run before that one, on the same change, stopped once: Playwright's WebKit never
  finished loading `/png-to-avif` in AC-93, a test and a page the change does not touch. Alone, the test
  passed three times of three.
- 2026-12-07: `extension-v0.1.1` was released by hand from its tagged commit `58c69d8`, with nothing
  uncommitted, after `pnpm test:e2e --project=extension` (19 passed): `avifbox-extension-0.1.1.zip`,
  372,171 bytes, sha256 `dc5c5b240ca4442a103d83cdf8d6e6d325c497b39fbb02fe7d1f486f15044a51`, which is the
  digest GitHub shows for the asset. GitHub Actions made no run for the tag.
- 2026-12-11: commit `f931310` (the GIF copy, the guard on `loops`) had never been deployed: `pnpm verify:live`
  found 55 differences between the live site and its build. It went live from that commit, with only a test
  and `CLAUDE.md` changed on top (below), by the steps of the `deploy` script run by hand: `pnpm check` 0 errors
  (190 files); `pnpm test` 389 passed; `CI=1 pnpm test:e2e --workers=4` 277 passed and 16 skipped.
  `pnpm indexnow before`: "48 of 59 pages". 55 files uploaded (60 already uploaded) as Cloudflare version
  `1ba25116-a0eb-487c-93ad-c62d7fd70eea`; live check "115 files and 663 headers compared with dist/ — ok";
  IndexNow "IndexNow was told of 48 pages (200: submitted)".
- 2026-12-11: three runs of `pnpm run deploy` before that one stopped in E2E, and uploaded nothing.
  - The first had no browser to launch (281 failed): `~/.cache/ms-playwright` was gone, by whose hand is
    not known. `pnpm exec playwright install` brought the same builds back (chromium 1243, firefox 1543,
    webkit 2359).
  - The second and the third ran while the machine was busy with other work (an Android emulator, Flutter
    and Jest runs; load average 50 to 68 on 16 cores): five tests, then four, passed the 60 s limit, and the
    slowest that passed took 55 s. Hence the four workers of the run that went live.
  - The second also showed AC-92 failing in WebKit in Japanese, alone as well, three times of three. The
    WebKit installed again saves `photo of the old harbour at dusk.avif` as
    `photo_of_the_old_harbour_at_dusk.avif` (a PNG likewise); Chromium keeps the spaces. The test took the
    saved name out of the page's text, where the name has its spaces, so six Latin words stayed and the
    check of a Japanese page counted them. It now takes the name from the link's `download` attribute, as
    the test of an animation beside it does. The page and the engine are unchanged; the test had not
    changed since 2026-11-24 and passed on 2026-12-07.
