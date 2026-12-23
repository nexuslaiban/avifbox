# Content corrections: store status, sourced sizes, what the drop zone promises

Date: 2026-12-23 · Source: the owner's list "avifbox.com 網站修改清單" of the same day, read against the
live pages. AC numbers continue from `AC-131`.

The copy says things that are no longer true (the extension waits for review), that have no source (AVIF is
20–35% smaller than WebP), or that the tool on the page does not do (animated AVIF on a JPG page).

## Checked before writing

- The Chrome Web Store listing `boaelbdkojlegebpciinigljpgdiagfh` is public: 200 without signing in, with an
  "Add to Chrome" button.
- web.dev: "greater than 50% savings vs. JPEG" (AVIF). Ctrl blog, 2020, 600 images at equal DSSIM: median
  reduction against JPEG 50.3% (AVIF) and 31.5% (WebP). Google's WebP page: "25-34% smaller than comparable
  JPEG images"; it does not mention AVIF.
- The live site answers 200 to GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot and bingbot by user agent, and
  `robots.txt` blocks nobody.

## Acceptance criteria

`U` = Vitest, `B` = checked on the built pages by Playwright, `E` = in a browser. Each holds in English,
Japanese and Spanish unless it says otherwise.

- **AC-132** (B) `/extension` says the extension is in the Chrome Web Store and links there from the status
  section and from the FAQ answer about other browsers; GitHub Releases stays as the second way.
  `/why-images-save-as-avif` links to the store in `#save-as-jpg`. No page says that a review is pending.
- **AC-133** (U, B) An FAQ answer holds only markup the site uses, so a literal `<all_urls>` is written escaped.
  The answer shows `<all_urls>` on the page, and the JSON-LD holds the same characters, not the entity.
- **AC-134** (B) The structured data of `/extension` gives the extension's own requirements: Chrome 116 or
  another Chromium desktop browser, on Windows, macOS, Linux and ChromeOS.
- **AC-135** (B) `/avif-vs-webp` gives no size of AVIF against WebP. Its table links the JPEG figures to
  web.dev and to Google (25–34%), and its FAQ gives the medians of the 2020 test with a link to it.
  `/what-is-avif` and `/jpg-to-avif` link the first "half the size of a JPG" of their body to web.dev.
  `/png-to-webp` gives no percentage. `/jpg-to-webp`, which cites Google, says 25–34% as Google does.
- **AC-136** (B) The drop zone names the format of the page that can move: AVIF, WebP or PNG. On the pages that
  take only JPG or JFIF the line is absent. The home page, which takes every format, keeps AVIF. The GIF hint
  of `/webp-to-gif` says animated WebP.
- **AC-137** (B) Under the home page's lede, visitors who want WebP or GIF are sent to `/avif-to-webp` and
  `/avif-to-gif`: its own converter makes PNG, JPG and AVIF. `/about` (English only) names GIF, animated PNG
  and WebP output, with links to the converters that make them.
- **AC-138** (B) `/why-images-save-as-avif` and `/why-avif-to-png-is-larger` open with the answer to their
  title. The first section of `/animated-avif`, `/avif-transparency` and `/why-avif-to-png-is-larger` has a
  heading that says what the section explains.

## Held back: Safari 27.3 and animations

The list also rewrites what 36 pages say about Safari, because Safari 27.3 (2026-12-14) brings `ImageDecoder`.
It asks for a test in that Safari first, and there is no Safari on the development machine. Until the test has
passed the copy stays as it is: it understates Safari 27.3 and promises nothing false for older versions.

The converter itself needs no change to use the new API: it asks for `ImageDecoder`, not for a browser. What
the test has to look at:

1. `/avif-to-gif` with `https://avifbox.com/samples/animated.avif`, on a page just loaded: the GIF moves, and
   **its first frame is not empty**. In Playwright's WebKit the first frame a page's first `ImageDecoder`
   hands over is an empty picture (CLAUDE.md). If Safari does the same, the engine is fixed before the copy.
2. `/webp-to-gif` with an animated WebP, likewise.

## Decisions

- **The links under the home page's lede are a paragraph of their own**, not a sentence inside it as the list
  had it, and `/about` got paragraphs for the same reason. A link in the middle of a paragraph wraps to another
  line in the fallback font than in the web font and jumps sideways when the web font arrives: layout shift
  0.20 on a phone (AC-29 allows 0.1), against 0.02–0.03 as a paragraph, at the level of the page before.
- **"Often noticeably smaller than WebP"** where the list had "clearly", for the same reason (0.146 → 0.007).
- **`/png-to-webp` says "much smaller"** and gives no measured figure: the list allowed either, and a figure of
  our own would need a set of files that stands for other people's PNGs.

## Existing behaviour changed

- **`AC-115` is amended**: `/about` may say "make" where it said "create" AVIF.
- **`AC-87` is amended**: the structured data of `/extension` no longer repeats the converters' requirements.
- **`AC-88` is amended**: "Chrome Web Store" is a name.
- **English copy changes (`AC-96`)**: on the pages named above, and in the drop zone of the ten converters that
  do not take AVIF.

Nothing else changes: no route, no conversion, no English page outside those.

## Observed

- 2026-12-23: `pnpm check` 0 errors; `pnpm test` 419 passed (24 files); Playwright 296 passed and 16 skipped
  (Chromium 122, WebKit 109, Firefox and the extension 65), run with a test timeout of 180 s because other
  projects were using the machine.
- On the build: none of the store-review phrases and none of the 20–35% figures is left, all 231 JSON-LD
  blocks parse, and the visible content of a page differs from the build before exactly where its `lastmod`
  moved.
- 2026-12-23: deployed to `https://avifbox.com` from commit `4be5935`, the steps of the `deploy` script run by
  hand: Playwright 296 passed and 16 skipped, Cloudflare Version ID `84443a5a-f243-4a4d-8f57-3dc97123b7d9`,
  `pnpm verify:live` "133 files and 753 headers compared with dist/ — ok", IndexNow "was told of 76 pages (200:
  submitted)".
