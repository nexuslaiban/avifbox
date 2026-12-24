# The security policy as a response header, and APNG on the home page

Date: 2026-12-24 · Source: points 3 and 4 of the owner's list of the same day. A visitor who asks ChatGPT
about the site is told to be careful, because the response has no `Content-Security-Policy` header; and the
home page's sentence about formats leaves out APNG. AC numbers continue from `AC-138`.

## Change

1. **Every response carries the policy the pages carry in their `<meta>` tag.** Tools that look at the
   headers alone do not see the tag. The tag stays: it goes with the page to a host that does not read
   `_headers`.
2. **The home page's lede names APNG** among the formats it converts to, in the three languages.
3. **`/about` says "and WebP with" where it said "and WebP files with"** (added while testing). `AC-29` failed on
   a desktop screen before this change too: the last link of that paragraph went to another place in its line
   when the web font arrived, a layout shift of 0.152 against the 0.1 allowed. Without the word it is 0.022 at
   most, on seven screens from 390 to 1920 px wide.

## Checked before writing

- All 78 pages of the build carry one and the same policy (802 characters): Astro lists the hashes of every
  inline script and style of the site on every page.
- Browsers enforce the header and the tag together, and a script must pass both. A header that lacks one
  hash of the tag stops the converter from starting.
- The host (wrangler 4.160) skips a line of `_headers` longer than 2,000 characters, and joins with a comma
  the values that two rules give one header.

## Acceptance criteria

`U` = Vitest, `E` = Playwright against the built site, `O` = observed and recorded below.

- **AC-139** (U) The build writes the pages' policy, with `frame-ancestors 'none'` added, as the
  `Content-Security-Policy` under `/*` of `dist/_headers`, and leaves every other line as it is. It stops,
  saying why, when a page has no policy, when two pages have different ones, when `_headers` has no rule
  `/*`, or when the line would be longer than the host reads.
- **AC-140** (E) `dist/_headers` gives that header to `/*` and to no other rule, and its value is the policy of
  the home page's tag followed by `frame-ancestors 'none'`.
- **AC-141** (E, O) With the headers of `dist/_headers` on every response, in Chromium, Firefox and WebKit: a
  still, an animated and an HDR AVIF (WebAssembly) are converted, and the browser reports no violation of
  the policy (E). The whole E2E run passes on a server that reads `_headers` as the host does (O). After the
  deploy the live check passes (O).
- **AC-142** (E) The lede of `/`, `/ja` and `/es` names PNG, JPG, WebP, GIF and APNG as formats to convert to.

## Decisions

- **Written by the build, not by hand.** The hashes change with every inline script and with Astro. A list
  kept by hand would be wrong one day, and the day it is wrong no converter starts.
- **One rule for every path.** The rule of `/_astro/*` gave the conversion worker a policy of its own. The
  pages' policy holds all of it, so that line goes; with both, the host would send two policies in one header.
- **`X-Frame-Options` stays** (AC-48) next to `frame-ancestors`: older browsers read only the first.
- **No `'unsafe-inline'`.** It would have made a fixed header possible, and is what such tools warn about.
- **The second sentence under the title stays as it is** (AC-137). It sends visitors to other pages for what
  the converter on the home page does not make; that converter does make APNG (Advanced → Animated PNG).

## Existing behaviour changed

- Every response has one header more. Scripts under `/_astro/` get the pages' policy instead of their own; it
  allows nothing more to a worker.
- **`AC-96`**: the English home page changes by the word APNG, and its date moves to 2026-12-24. `/about` loses
  one word, "files"; its date stays.
- **Files opened by themselves in a browser look plainer.** Chrome and Safari's engine style their own view of an
  XML file or a picture with inline styles, which the policy stops: the sitemap loses its tree layout and a
  picture is no longer centred. What is served is the same, so crawlers, downloads and the pages see no
  difference. `_headers` cannot tell pages from other files, and a policy with `'unsafe-inline'` for the sake
  of that view would be the wrong trade.

Nothing else changes: no route, no conversion, no other page.

## Observed

- 2026-12-24, on the build served by `wrangler dev`, which reads `_headers` as the host does: one
  `Content-Security-Policy` on `/`, `/ja`, the worker script, a sample and the 404 page. Playwright against that
  server: Chromium 125 passed; WebKit 112 passed and 13 skipped; Firefox and the extension 67 passed and 3 skipped.
  After the last word was taken out of `/about`, Chromium ran again in full, and WebKit ran `site.spec.ts`: 44
  passed and 7 skipped. `AC-29` passed three times out of three on `astro preview`, where the build before this
  change failed four out of four.
- With the script hashes taken out of the header, `AC-141` fails in all three browsers.
- `pnpm check` 0 errors; `pnpm test` 425 passed (25 files).
- 2026-12-24: deployed to `https://avifbox.com` from commit `6721da0`, the steps of the `deploy` script run by
  hand: Playwright 304 passed and 16 skipped, Cloudflare Version ID `034e6067-d9ed-4be1-b5b5-c322ef5e91b6`,
  `pnpm verify:live` "133 files and 851 headers compared with dist/ — ok", IndexNow "was told of 4 pages (200:
  submitted)".
