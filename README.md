# AVIFBox

Image converters that run entirely in the browser: AVIF, JFIF and WebP to PNG or JPG, AVIF and WebP to GIF,
AVIF, JPG and PNG to WebP, and JPG, PNG and WebP to AVIF.
Nothing is uploaded — decoding and encoding happen on the visitor's device, so the site is a
plain static bundle with no backend.

Live at **[avifbox.com](https://avifbox.com)**.

The same engine is also a browser extension: right-click an image on any page and save it as PNG or
JPG. It lives in [`extension/`](extension/README.md) and is published in the
[Chrome Web Store](https://chromewebstore.google.com/detail/boaelbdkojlegebpciinigljpgdiagfh), with unpacked
zip builds on [GitHub Releases](https://github.com/nexuslaiban/avifbox/releases).

## What it does

| Route                                              |                                                |
| -------------------------------------------------- | ---------------------------------------------- |
| `/`                                                | Hub: any supported image to PNG, JPG or AVIF   |
| `/avif-to-png`, `/avif-to-jpg`                     | AVIF, including animated, 10/12-bit and HDR    |
| `/avif-to-webp`                                    | AVIF to WebP: quality 1–100, transparency kept |
| `/avif-to-gif`                                     | Animated or still AVIF to one GIF              |
| `/avif-to-apng`                                    | Animated AVIF to one animated PNG              |
| `/jfif-to-jpg`, `/jfif-to-png`                     | JFIF to JPG is a lossless rename by default    |
| `/webp-to-png`, `/webp-to-jpg`                     | WebP, including animated                       |
| `/webp-to-gif`                                     | Animated or still WebP to one GIF              |
| `/jpg-to-avif`, `/png-to-avif`, `/webp-to-avif`    | Make AVIF: 8-bit sRGB, transparency kept       |
| `/jpg-to-webp`, `/png-to-webp`                     | Make WebP: 8-bit sRGB, quality 1–100           |
| `/avif-viewer`                                     | The picture, its facts, its frames; save it    |
| `/extension`                                       | The browser extension, and how to install it   |
| `/what-is-avif`, `/how-to-open-avif-file`          | Guides; the second embeds the viewer           |
| `/why-images-save-as-avif`, `/avif-vs-webp`        | Guides; the first embeds AVIF to JPG           |
| `/why-avif-to-png-is-larger`, `/avif-transparency` | Photo and transparent sticker guides           |
| `/animated-avif`                                   | Animation guide with a downloadable example    |
| `/about`, `/privacy`                               | What the site is, and what it can see          |

The home page, the fifteen converters, the viewer, the extension's page and the seven guides are in
Japanese and Spanish too, under `/ja` and `/es` (for example `/ja/avif-to-png` and
`/es/how-to-open-avif-file`); only `/about` and `/privacy` stay in English. Every page declares its
language versions to search engines, and both the header language menu and footer language bar lead
to them.

- Batches of 50 files, 50 MB each, downloadable as one ZIP
- Animated input: one file per frame with a frame picker, a single animated PNG, or a single GIF
- HDR (PQ / HLG): BT.2390 tone-mapping to SDR by the engine, _Keep brightness_ or _Keep colour_
- Optional Display P3 output with an embedded ICC profile
- PNG presets: lossless Truecolor, or a 256-colour Optimized palette

## Verifiable zero-upload privacy

"Nothing is uploaded" is enforced by the browser, not just stated in copy. The site is a static
bundle with no backend, no cookies and no third-party scripts, under a strict Content Security
Policy in two places. Every page carries it in a `<meta>` tag written at build time
(`astro.config.mjs`), with `default-src 'self'` and `connect-src 'self'`. The build puts the same policy
into `dist/_headers` (`scripts/csp-header.ts`), so every response has it as a header too. That includes the
conversion worker, which takes its policy from the response of its own script, not from the page that
started it:

```http
Content-Security-Policy: default-src 'self'; connect-src 'self'; script-src 'self' 'wasm-unsafe-eval' 'sha256-…'; …; frame-ancestors 'none'
```

Any attempt to contact a third-party host is blocked by the browser itself and can be verified in
DevTools while converting files.

## Develop

```sh
pnpm install
pnpm dev          # local dev server
pnpm test         # unit tests (Vitest)
pnpm test:e2e     # builds, then runs Playwright: the site in Chromium, Firefox and WebKit, the extension in Chromium
pnpm check        # type check
pnpm build        # static site in dist/
pnpm build:extension  # the browser extension in dist-extension/, to load unpacked in Chrome
pnpm run deploy   # all of the tests, upload, verify:live, then tell IndexNow what changed
pnpm verify:live  # compares the live site with dist/, file by file and header by header
```

A push to `main` deploys: GitHub Actions runs `pnpm run deploy` (`.github/workflows/deploy.yml`). A
tag `extension-v<version>`, the version of `extension/public/manifest.json`, attaches the built
extension as a zip to a GitHub Release (`.github/workflows/extension.yml`). Where GitHub Actions is
disabled, run `pnpm run deploy` locally and follow the manual release steps in
[`extension/README.md`](extension/README.md).

## Layout

```
src/engine/    conversion engine, framework-free: probe → decode → encode
src/ui/        Preact converter and viewer, plus the state store
src/content/   page copy and site constants; ja/ and es/ hold the translated copy
src/i18n/      languages and addresses, messages of the converter and viewer (ui/) and of the page templates (site/)
src/pages/     Astro routes
extension/     browser extension (Chrome, Manifest V3) built on the engine: right-click an image, save as PNG or JPG
tests/unit/    engine, store, extension logic and live-check tests (Node)
tests/e2e/     conversion, viewer, failure report, site structure and accessibility tests (real browsers)
tests/extension/  the built extension loaded into Chromium
scripts/       fixture, sample, share-image, logo and icon generators, the live check, the IndexNow notice,
               the check that a change leaves the English pages as they were (compare-english.ts)
docs/specs/    the specification the tests are written against
```

The engine decodes with the browser where it can and falls back to a WASM build of libavif
(`@jsquash/avif`, loaded on demand) for HDR sources and for browsers without AVIF support. PNG and
APNG are written by `src/engine/png.ts` and GIF by `src/engine/gif.ts`; JPG comes from the browser's
own encoder, and so does WebP, with a WASM build of libwebp (`@jsquash/webp`, loaded on demand) for a
browser whose canvas does not write it.

## Credits

- Sample photo: “Earthrise”, NASA / Bill Anders, 1968 — public domain
- Display P3 ICC profile: [Compact-ICC-Profiles](https://github.com/saucecontrol/Compact-ICC-Profiles), CC0
- AVIF decoding for HDR: libavif via [jSquash](https://github.com/jamsinclair/jSquash), Apache-2.0
- WebP encoding where the browser has none: libwebp, also via jSquash

## Licence

The code is licensed under the [GNU Affero General Public License v3.0](LICENSE) (AGPL-3.0-only).

The written content of the pages (the copy in `src/content/` and `src/pages/`), the name AVIFBox and
the logo are not covered by that licence: all rights reserved.
