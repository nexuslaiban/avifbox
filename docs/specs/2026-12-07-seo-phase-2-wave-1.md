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

- **AC-119** (U, E) The engine encodes WebP (`target: 'webp'`, `src/engine/webp.ts`): uses native `OffscreenCanvas.convertToBlob({ type: 'image/webp' })` when the browser outputs valid `RIFF….WEBP` bytes, and falls back lazily to `@jsquash/webp/encode.js` otherwise. Transparency is kept unless filled; quality is 1–100 (default 85); output is 8-bit sRGB; HDR is tone-mapped; animated inputs export per frame. `/avif-to-webp` (and `/ja/avif-to-webp`, `/es/avif-to-webp`) uses this target. The extension build excludes the WebP WASM encoder (`extension/no-webp-encode.ts`), preserving AC-109.
- **AC-120** (U, E) The engine encodes GIF89a (`target: 'gif'`, `src/engine/gif.ts`) in pure TypeScript with zero WASM dependencies, reusing `src/engine/quantize.ts`: binary alpha thresholding (`a < 128` transparent), Local Color Table, LZW compression with Clear Code reset at 4096, Graphic Control Extension frame delays and disposal, NETSCAPE2.0 looping, and streaming `GifWriter` so animated AVIF becomes one animated `.gif` (and still AVIF becomes one `.gif`). `/avif-to-gif` (and `/ja/avif-to-gif`, `/es/avif-to-gif`) uses this target.
- **AC-121** (E) `/extension` (and `/ja/extension`, `/es/extension`) presents the Manifest V3 Chrome extension ("AVIFBox – Save image as PNG or JPG"): right-click workflow, current Chrome Web Store review status and GitHub Releases unpacked install instructions (`SOURCES.extensionReleases`), full manifest permissions table linking `/privacy#extension`, `SoftwareApplication` + `FAQPage` + `BreadcrumbList` JSON-LD, linked from the footer (`NAV.extension`) and relevant guides/converters.
- **AC-122** (E) Two new guides exist in English, Japanese and Spanish and appear in `NAV.guides`:
  - `/why-images-save-as-avif` (embeds the live AVIF → JPG converter above the fold; explains HTTP `Accept: image/avif` content negotiation; links to `/extension` and AVIF converters; covers app compatibility including Photoshop 26.8; ≥4 registered `SOURCES`; `Article` + `FAQPage` + `BreadcrumbList` JSON-LD).
  - `/avif-vs-webp` (comparison table, HTML `<picture>` example, decision guide, desktop software support including Photoshop 26.8, contextual links to `/avif-to-webp`, `/webp-to-avif`, `/avif-to-gif` and `/avif-viewer`; ≥4 registered `SOURCES`; `Article` + `FAQPage` + `BreadcrumbList` JSON-LD).
- **AC-123** (E) `TRANSLATED` holds 19 paths, giving 59 total built and sitemapped URLs (`19 × 3 + 2`). Every route has a truthful `<lastmod>` in `src/content/dates.ts`, valid bidirectional `hreflang`, entry in `public/llms.txt`, and zero broken internal links. Home `#formats` and `#converters` include all 12 converters.
- **AC-124** (U, E) All existing invariants (AC-01 through AC-118) continue to pass across Chromium, Firefox, WebKit and the extension build, including AC-23 (900–1,300 words on all 12 English tool pages), AC-29 (CLS ≤ 0.1 desktop and phone), AC-88 (no untranslated English in JA/ES), and AC-94 (no 412 px overflow or serious axe violation).
- **AC-125** (L) All Phase 2 Wave 1 changes ship in one batched production deploy (`pnpm run deploy`) verified live with `pnpm verify:live` and submitted via IndexNow.

## Observed

- 2026-12-07: `pnpm check` passed (190 files, 0 errors, 0 warnings, 0 hints).
- 2026-12-07: `pnpm test` passed (24 files, 386/386 tests, including `tests/unit/gif.test.ts` LZW 12-bit Clear Code round-trip and WebP WASM fallback test).
- 2026-12-07: `CI=1 pnpm test:e2e` passed across Chromium, Firefox, WebKit and the Chrome extension build (271 passed, 16 WebKit-axe skipped, 0 failed), verifying AC-119 through AC-124 and AC-109 (`dist-extension/` holds 1 `avif_dec*.wasm`, 0 `avif_enc`, 0 `webp_enc`).
- 2026-12-07: Deployed live to `https://avifbox.com` (Cloudflare Version ID `bcbcc9f8-8aa0-47bb-b856-b8876f0ff8ad`, 74 uploaded / 41 already uploaded), verified with `pnpm verify:live` (`115 files and 663 headers compared with dist/ — ok`), and submitted all 59 canonical pages to IndexNow (`200: submitted`).
