# SEO Phase 2 Wave 2 — Crawl-Graph Unsticking, WebP/GIF Converters & GSC CTR Upgrades

Date: 2026-12-20 · Source: Google Search Console export of 2026-12-20 (Performance 2026-11-21 to 2026-12-18, Coverage through 2026-12-14, Crawl Stats through 2026-12-18).
Builds on `docs/specs/2026-12-07-seo-phase-2-wave-1.md` and `docs/specs/2026-12-12-avif-guides.md`; AC numbers continue from `AC-127`.

## Context from Search Console (2026-12-20)

- **Indexation split**: 23 of 59 live pages are indexed (`Indexed: 23`, up from 13 on Dec 4). All three `To AVIF` routes rebalanced in Phase 0 (`/jpg-to-avif` #7, `/webp-to-avif` #9, `/png-to-avif` #12) and seven `/ja` + `/es` pages (`/ja` #2, `/es` #5, `/ja/avif-to-png` #17, `/es/avif-to-png` #18, `/ja/how-to-open-avif-file` #20, `/es/how-to-open-avif-file` #21, `/es/png-to-avif`) entered Google's index.
- **Crawl-graph bottleneck**: 36 of 59 live pages sit in `Discovered - currently not indexed` (`Last crawled: 1970-01-01`), including all five English Wave 1 routes (`/avif-to-webp`, `/avif-to-gif`, `/extension`, `/why-images-save-as-avif`, `/avif-vs-webp`) and 31 `/ja` + `/es` pages. Auditing `dist/*.html` showed a 100% correlation: every English page with `>= 4` `<main>` inlinks from indexed hubs is indexed (`16/16`), whereas all five Wave 1 routes and the three Dec-12 guides had only `0–1` `<main>` inlinks from indexed hubs (`/extension` had `0`).
- **Tight crawl budget**: Googlebot averaged 4.0 requests/day from Dec 8–18 (90.5% Refresh vs 9.5% Discovery), confirming Phase 2 languages (`de`, `pt` — #3 and #2 impression countries in `Countries.csv`) should wait until Google absorbs the expanded crawl graph.
- **CTR & query gaps (54 impressions, 0 clicks)**: `/avif-viewer` ranks #6 (`avif image viewer and converter` #10) without `Free, No Upload` in its `<title>`; `/what-is-avif` (11 impressions) receives `avif file` / `what is an avif file` / `avif extension` queries without `AVIF File (.avif)` in its `<title>`; `/jfif-to-png` receives `jiff to png` misspelling queries; `/` (35 impressions) and `/ja` (#2) / `/es` (#5) still only listed PNG and JPG in titles.

## Acceptance criteria

`U` = Vitest, `B` = checked on the built pages by Playwright, `E` = in a browser, `L` = live check.

- **AC-128** (U, B, E) Add three zero-WASM converters — `/webp-to-gif`, `/png-to-webp` and `/jpg-to-webp` — in English, Japanese and Spanish (`12 -> 15` converters; `22 -> 25` `TRANSLATED` paths; `68 -> 77` sitemapped URLs), reusing the existing engine (`src/engine/gif.ts` and `src/engine/webp.ts`) with zero engine changes. Add a `To WebP` group in the Converters menu (`WebPへ変換`, `Crear WebP`), add all three to home `#converters` and `#formats`, `src/content/dates.ts` (`2026-12-20`) and `public/llms.txt`. In real browsers: `/webp-to-gif` converts `anim.webp` into a multi-frame `GIF89a`, `/png-to-webp` converts `still.png` into valid `RIFF….WEBP`, and `/jpg-to-webp` converts `photo.jfif` into `RIFF….WEBP` with a smaller byte size at quality 40 than at quality 85.
- **AC-129** (B) Rebalance contextual `<main>` inlinks from the 16 indexed baseline hubs (`/`, `/avif-to-png`, `/avif-to-jpg`, `/avif-to-apng`, `/jfif-to-jpg`, `/jfif-to-png`, `/webp-to-png`, `/webp-to-jpg`, `/jpg-to-avif`, `/png-to-avif`, `/webp-to-avif`, `/avif-viewer`, `/what-is-avif`, `/how-to-open-avif-file`, `/about`, `/privacy`) and mirror them in Japanese and Spanish so every route in `/extension`, `/avif-to-webp`, `/avif-to-gif`, `/why-images-save-as-avif`, `/avif-vs-webp`, `/why-avif-to-png-is-larger`, `/avif-transparency`, `/animated-avif`, `/webp-to-gif`, `/png-to-webp` and `/jpg-to-webp` receives at least 5 referring English pages inside `<main>` and at least 4 specifically from those 16 indexed hubs, while preserving `AC-114`, `AC-23` (900–1,300 words on all 15 English tool pages) and `AC-38` (500–900 words on `/avif-viewer`).
- **AC-130** (B) Apply GSC CTR and query-intent upgrades across `en`, `ja` and `es`: `/` titles name PNG, JPG, WebP and GIF; `/avif-viewer` titles include `Free` and `No Upload` and its description includes `AVIF image viewer and converter`; `/what-is-avif` titles include `AVIF File (.avif)` and its description names `.avif`; `/jfif-to-png` notes the common `JIFF` misspelling in `<code>JIFF</code>`. Update `PAGE_DATES` and `GUIDE_DATES.updated` to `2026-12-20` for routes whose visible copy changed (`PRIVACY_UPDATED` stays `2026-12-06` because privacy policy terms are unchanged).
- **AC-131** (U, E, L) All invariants `AC-01` through `AC-130` pass (`pnpm check`, `pnpm test`, `pnpm build:extension`, `CI=1 pnpm test:e2e --workers=4`) across Chromium, Firefox, WebKit and the extension build, deploy live to `https://avifbox.com`, pass `pnpm verify:live`, and notify IndexNow of changed pages.

## Existing behaviour changed

- **Routes and sitemap**: 68 → 77 URLs (`25 × 3 + 2`); `TRANSLATED` 22 → 25; converters 12 → 15.
- **Header Converters menu (`AC-34`)**: adds a fifth group `To WebP` (`JPG to WebP`, `PNG to WebP`), symmetric with `To AVIF`.
- **`AC-32` is amended**: home page body copy upper bound rises from 1,100 to 1,250 words to fit 15 converter cards and `#formats` rows.
- **`AC-88` is amended**: `ITU-T T.871` is registered in `NAMES` as an international standard name.
- **English copy changes (`AC-96`)**: intentionally updated across indexed hubs for `<main>` crawl-graph inlinks (`AC-129`) and GSC CTR/query titles and descriptions (`AC-130`).

## Approval

Approved by the owner on 2026-12-20 (Option A — 77 routes, plus full test verification and live production deploy with IndexNow).

## Observed

- 2026-12-20: deployed live to `https://avifbox.com` from commit `4715dbd`: `pnpm check` 0 errors, 0 warnings, 0 hints (210 files); `pnpm test` 413 passed (24 files); `pnpm build:extension` clean (1 decoder WASM, 0 encoders); `CI=1 pnpm test:e2e --workers=4` 286 passed and 16 skipped (the WebKit axe-only skips) across Chromium, Firefox, WebKit and the extension (after restoring `PRIVACY_UPDATED = '2026-12-06'` and re-verifying `AC-50` + `AC-116`, 10/10 passed).
- `pnpm indexnow before`: "77 of 77 pages to tell IndexNow of after the upload". `pnpm exec wrangler deploy`: 82 files uploaded (51 already uploaded) as Cloudflare Version ID `18c89ff8-a317-4be5-b389-2fb907e85812`; `pnpm verify:live`: "133 files and 753 headers compared with dist/ — ok: the site serves this build, with the headers of \_headers, and plain HTTP leads to HTTPS"; `pnpm indexnow after`: "IndexNow was told of 77 pages (200: submitted)".
