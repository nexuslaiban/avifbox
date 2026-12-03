# AVIFBox — a converted file's row on a phone, and targets big enough to tap

Date: 2026-12-03 · Source: the reports read on 2026-12-03 (see "The reports" below): PageSpeed
Insights on the live site, and a measurement of the converter on the live site at phone widths.
Builds on the twelve earlier specs; AC numbers continue from them (AC-01…97 are unchanged unless
listed under "Existing behaviour changed").

## Change

1. **On a phone, nothing in a converted file's row lies under its buttons** (AC-99). Below 641 px
   the Download and remove buttons sit on a line of their own, under the file's size, instead of
   beside the name. Today, at 360 px, the Download button covers the converted size ("29 KB → 332 KB"
   shows "29 KB →" and the rest is under the button), the dimensions are cut off, and the name is
   cut to "ph…". In Japanese the button is wider and the name is not shown at all. This closes the
   item "found, not fixed" in `2026-11-15-deploy-check-and-reports.md`.
2. **The sample download links are at least 24 px tall** (AC-98). They are the only targets on the
   site that fail WCAG 2.2's minimum target size (2.5.8, level AA): on `/avif-to-png`, in all three
   languages, on a phone and on a desktop. Each is about 20 px tall, with 3 px between rows.
3. **Every axe run checks target size** (AC-98). axe ships the rule `target-size` switched off, which
   is why AC-28 and AC-94 passed while PageSpeed Insights flagged the links.

Out of scope: the GitHub repository's description (not part of the site; changed by hand the same
day, see "Observed"); Search Console and anything else off the site.

## Existing behaviour changed

- Below 641 px a converted file's row has three lines beside the thumbnail instead of two: the name
  and details, the sizes, and the buttons. A row is taller by the height of a button. From 641 px up
  nothing changes.
- The sample download links (`.sample dd a`) are at least 24 px tall. A sample's list of files is a
  few pixels taller.
- **AC-28 and AC-94 are amended**: their axe runs include the rule `target-size`. Its impact is
  "serious", so a target that fails it fails those tests.

## Acceptance criteria

`E` = Playwright against the built site.

- **AC-98** (E) Every axe run of the E2E suite switches on the rule `target-size` (WCAG 2.5.8: a
  target is at least 24 by 24 px, or far enough from the next one). The runs of AC-28 (every page,
  the converter with results, the viewer with frames) and AC-94 (the tool pages in Japanese and
  Spanish, with and without a result) report no violation of it, in light and dark scheme.
- **AC-99** (E) Given `/avif-to-png`, `/ja/avif-to-png` and `/es/avif-to-png` at 360 and at 390 px wide,
  and `photo.avif` converted: then the file's name is shown whole (not cut short); no part of the
  name, the details line or the sizes lies under the Download or the remove button; every one of them
  lies within the screen; and axe, `target-size` included, finds no serious violation in the tool.

## Decisions worth recording

- **One breakpoint, the one already there.** The phone layout starts below 641 px today. Moving the
  buttons to their own line there, rather than at a second, narrower width, keeps a single phone
  layout. Between 480 and 640 px the row could fit the buttons beside the name in English, not
  always in Japanese; one rule for every language is simpler than a width per language.
- **The sizes keep `white-space: nowrap`.** On their own line beside the thumbnail they have about
  260 px at 360 px wide; the longest the converter can show ("999.9 MB → 999.9 MB") needs about
  160 px.
- **The link grows, not the gap.** The rule passes when a target is 24 px tall, or when it is 24 px
  from the next one. Growing the link to 24 px (`min-height`, centred) keeps the list as it looks and
  gives a bigger target; widening the gap would leave the target as small as it is.
- **`target-size` goes into the existing axe runs through one helper** (`axe(page)` in
  `tests/e2e/helpers.ts`), not into a test of its own. Every page and state axe already covers is
  then covered for target size too, and an axe test written later gets it by default.

## The reports, 2026-12-03

Read from 2026-11-24 to 2026-12-03, five days after the Japanese and Spanish pages went live.

- **Google**: `site:avifbox.com` finds nothing, and a search for "avifbox" does not show the site.
  Googlebot came a few times a week, got 200 every time, and fetched no Japanese or Spanish page
  after the deploy of 2026-11-29; it read `sitemap-index.xml` once. `robots.txt` allows everything;
  the pages carry no `noindex`. Search Console could not be read (the browser was signed out); the
  owner will send what it shows.
- **Bing**: lists `/avif-viewer` for "avifbox.com avif". Bingbot fetched `/ja`, `/es` and
  `/ja/avif-viewer` after the deploy. IndexNow accepted the 40 pages of that deploy.
- **Cloudflare** (eyeball requests): about 85 % of the requests for `/` came from an uptime monitor
  (PieMonitor) and from scripts; few visitors. 5,331 answers were 404, all to scanners asking for
  `.env`, `wp-login.php` and the like.
- **PageSpeed Insights, mobile** (performance / accessibility / best practices / SEO): `/` 100 / 100
  / 100 / 100; `/avif-to-png` 98 / 97 / 100 / 100; `/ja/avif-to-png` 100 / 97 / 100 / 100. The
  accessibility point lost is `target-size`, on the sample links. No field data: too few visits for
  the Chrome UX Report.
- **axe `target-size` on all 40 pages of the live site**, at 390 and 1280 px: the sample download
  links of `/avif-to-png`, `/ja/avif-to-png` and `/es/avif-to-png`, and nothing else.
- **The converter at 360 and 390 px** on the live site, with `photo.avif` converted: the name's box is
  34 px wide at 360 px in English and Spanish and 0 px in Japanese; at 390 px, 64, 65 and 30 px. The
  sizes run under the Download button in all six.
- **GitHub**: no views; the description still names only the converters to PNG and JPG.

## Approval

Approved by the owner on 2026-12-03: parts 1 and 2, and the GitHub description by hand. Committed to
`main` when the tests are green; not deployed until the owner says so.

## Observed

- 2026-12-03, before the change: with AC-98 and AC-99 written, AC-28 (light and dark) failed on the
  seven sample links of `/avif-to-png` and AC-94 on those of `/ja/avif-to-png` and `/es/avif-to-png`,
  for `target-size` alone; the six layout tests of AC-99 failed because the name was cut short. The
  converter with results, the viewer with frames and the row at 360 px (AC-99, axe) passed: their
  targets were already big enough.
- 2026-12-03, AC-99 checked against a change that leaves the name whole but moves the buttons up over
  the sizes: it fails with "6.42 KB → 85.3 KB under a button".
- 2026-12-03, after the change: `pnpm check` 0 errors; 303 unit tests; E2E 252 passed and 16 skipped
  (the three new axe tests among the WebKit skips). At 360 px the name, the details and the sizes have
  216 px beside the thumbnail, 246 px at 390 px, in all three languages.
- 2026-12-03: the GitHub description now reads "Image converters that run in your browser: AVIF, JFIF
  and WebP to PNG or JPG, and JPG, PNG and WebP to AVIF. In English, Japanese and Spanish. Nothing is
  uploaded."
- 2026-12-03: deployed with `pnpm run deploy` from commit `1350ae5`: type check 0 errors, 303 unit
  tests, E2E 252 passed and 16 skipped, Cloudflare version `931ea1cb-dc5c-43c7-9edd-d2069d8dd336`,
  live check "89 files and 513 headers compared with dist/ — ok", IndexNow told of 40 pages (200).
