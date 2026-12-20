# AVIF conversion guides with downloadable examples

Date: 2026-12-12

People converting a downloaded AVIF need to judge a larger file, a solid background or a
missing animation. Each guide pairs one example from the existing sample gallery with
steps to check the result. All pages are static and readable with JavaScript off.

## Acceptance criteria

- **AC-126** (unit, browser) Build /why-avif-to-png-is-larger, /avif-transparency and
  /animated-avif in English, Japanese and Spanish. Link all seven guides from the home
  page, Guides menu and footer in the reader's language. The sitemap has 68 URLs.
  Preserve canonical URLs, language links, guide dates, Article, FAQPage and breadcrumbs.
- **AC-127** (browser) Each new guide shows one matching, downloadable AVIF and its PNG
  results, with sizes read at build time and localised text. Link to the viewer and the
  matching converters. Titles fit a 320 px phone without clipping. Cite at least four registered
  sources per guide. Keep the Photoshop version checks on the four existing guides
  that cover desktop support.
- Explain lossy inputs and palette limits using the photo, flattened backgrounds using
  the transparent sticker, and first-frame-only decoding and playback using the parcel.
  Check phone layout, translation parity and links with the existing site tests.

No new conversion behaviour, uploads, languages or changes to existing routes. Missing
sample assets must fail the build as they do for the gallery. Unknown paths remain 404.
