# avifbox.com

Static, pure-frontend image converter (AVIF / JFIF / WebP → PNG / JPG, JPG / PNG / WebP → AVIF since
`docs/specs/2026-11-23-to-avif.md`, AVIF → WebP / GIF since
`docs/specs/2026-12-07-seo-phase-2-wave-1.md`, and WebP → GIF, JPG / PNG → WebP since
`docs/specs/2026-12-20-seo-phase-2-wave-2.md`). Files are converted in the visitor's browser; there is no
backend. Spec: `docs/specs/2026-11-11-avifbox-first-batch.md`.

The home page, the fifteen converters, the viewer, the extension's page (`/extension`) and the seven guides
also exist in Japanese (`/ja/…`) and Spanish (`/es/…`); `/about` and `/privacy` are English only. Specs:
`docs/specs/2026-11-24-languages-phase-1.md`, `docs/specs/2026-12-07-seo-phase-0.md` (the guides),
`docs/specs/2026-12-07-seo-phase-2-wave-1.md`, `docs/specs/2026-12-12-avif-guides.md` and
`docs/specs/2026-12-20-seo-phase-2-wave-2.md`.

`extension/` is a Chrome extension (Manifest V3) on the same engine: right-click an image, save it as
PNG or JPG. Spec: `docs/specs/2026-11-21-extension-save-image-as.md`; map: `extension/DESIGN.md`.
Published in the Chrome Web Store (`boaelbdkojlegebpciinigljpgdiagfh`; the address is `chromeWebStore` in
`src/content/sources.ts`).

## Workflow manifest

- Stack: TypeScript / Astro 7 (static output) + Preact island / pnpm 10, Node ≥ 22.23
- Dev: `pnpm dev`
- Test: `pnpm test` (Vitest, unit — single file: `pnpm test tests/unit/png.test.ts`)
  `pnpm test:e2e` (Playwright, builds first — single test: `pnpm test:e2e -g "AC-05"`, one browser: `--project=firefox`,
  the extension alone: `--project=extension`)
- Build: `pnpm build` → `dist/` · `pnpm build:extension` (Vite) → `dist-extension/`, which Chrome loads unpacked
- Lint/Typecheck: `pnpm check` (astro check) · format: `pnpm format` (Prettier)
- Deploy: `pnpm run deploy` → Cloudflare Workers static assets on the custom domain `avifbox.com`
  (`wrangler.jsonc`). It runs `pnpm check`, `pnpm test` and the whole E2E run, uploads `dist/`, runs
  `pnpm verify:live`, then tells IndexNow; a step that fails stops the rest. About three minutes. Needs
  `CLOUDFLARE_API_TOKEN` in `.env` (git-ignored) and port 4322 free. `public/_headers` (cache + worker
  CSP) ships with the assets. Canonical origin is hard-coded as `https://avifbox.com` in
  `astro.config.mjs`, `src/content/site.ts` and `public/robots.txt`.
- CI: a push to `main` deploys — `.github/workflows/deploy.yml` runs `pnpm run deploy` on GitHub, with
  the token as the secret `CLOUDFLARE_API_TOKEN` of the environment `production`; one deploy at a time.
  Work that should not go live yet goes to another branch. A tag `extension-v<version>` (the manifest's
  version) attaches the extension zip to a GitHub Release (`.github/workflows/extension.yml`). Spec:
  `docs/specs/2026-11-24-github-actions.md`. `pnpm run deploy` from a machine still works.
- Live check: `pnpm verify:live` asks the live site for every file of `dist/` and compares the bytes,
  and every header of `_headers` (`scripts/site-check.ts`, run by Node as TypeScript).
- IndexNow: `pnpm indexnow before` (ahead of the upload) notes the pages the live site does not serve
  as built, `pnpm indexnow after` (behind the live check) sends them to `api.indexnow.org`
  (`scripts/indexnow.ts`). Only changed pages are sent: the protocol asks for that. The key is the
  file `public/<key>.txt`, public by design. The note is `.indexnow-owed.json` (git-ignored) and stays
  until IndexNow accepts it: when a deploy stops after the upload the site is already live, and
  `pnpm indexnow after` or the next deploy sends what is owed. Do not delete it. A run on GitHub keeps
  its note in GitHub's Actions cache instead (`indexnow-owed-*`): a machine and GitHub do not see each
  other's note.
- Quirks:
  - `pnpm deploy` is a pnpm built-in, not the script — use `pnpm run deploy`.
  - GitHub refuses a push that changes `.github/workflows/` unless gh's token has the `workflow`
    scope: `env -u GH_TOKEN gh auth refresh -h github.com -s workflow` (opens a browser).
  - Cloudflare injects its Web Analytics beacon into HTML on free zones by default. The CSP blocks it,
    which leaves a console error on every page: keep it disabled in the dashboard (Web Analytics →
    Manage RUM Settings). Local E2E cannot see what the edge injects; `pnpm verify:live` can, and
    every deploy ends with it.
  - `public/_headers`: each path once, and under it only indented `Name: value` lines. The live check
    stops at anything else, naming the line (a header without its colon, `! Name`, a path named a
    second time), and `pnpm test` reads the file the same way, so it fails first.
  - The `Content-Security-Policy` header is not in `public/_headers`: the build takes the policy from the pages'
    `<meta>` tag and writes it under `/*` of `dist/_headers` (`scripts/csp-header.ts`). It holds the hash of every
    inline script, so never write it by hand, and give no other rule that header. The preview server does not
    read `_headers`; `pnpm exec wrangler dev --port 4322` serves `dist/` with it, and the E2E run uses that server
    when it is already there.
  - `astro dev` / `astro preview` detach into the background when started by a coding agent. Use
    `--ignore-lock` for a foreground server (the Playwright config does); stop a detached one with
    `pnpm exec astro preview stop`.
  - E2E runs against the production build on port 4322: the CSP `<meta>`, worker chunks and WASM asset
    only exist there.
  - The generated CSP blocks inline `style="…"` attributes. Use classes.
  - `prettier-plugin-astro` drops the space in `{expr} — text`; write a template literal instead.
  - `public/samples/*.png` are produced by the converter itself. After changing the engine run
    `pnpm samples`, or AC-26 fails (it compares bytes). If `photo-optimized.png` then differs, the
    quantizer's output has changed (AC-100 says so first): that needs a reason, not a new sample.
  - Tool page copy must stay within 900–1,300 words (AC-23 counts it, English pages only).
  - `src/content/dates.ts` is kept by hand, and no test can tell that it was forgotten: AC-116 compares
    the sitemap with that same file. When the copy of a page changes in a way a reader would notice, move
    its date in `PAGE_DATES` (a guide's `updated`, `PRIVACY_UPDATED`). A date belongs to an English
    address; its versions in the other languages share it.
  - `public/llms.txt` is written by hand and repeats what lives elsewhere (the limits of a batch, what
    each converter keeps, the list of pages). AC-118 only checks that its addresses answer: a new page,
    a new limit or a changed behaviour is put into it by hand.
  - A link inside a paragraph near the top of a page can wrap to another line in the fallback font and jump
    sideways when the web font arrives: that alone took the home page to a layout shift of 0.20 (AC-29 allows
    0.1). Give the sentence a paragraph of its own, or reword it, and run AC-29.
  - Languages: the English pages must not change when another language does (AC-96). Check with
    `node scripts/compare-english.ts <dist built before> dist`. That is why a page hands an island
    `messages` only when it is not English (`{...island}`): even an `undefined` property changes the
    serialised props of an English page.
  - Languages: a new string of the converter or the viewer goes into `src/i18n/ui/en.ts` and into
    `ja.ts` and `es.ts` (typed by the English one); a new string of a page template into
    `src/i18n/site/`. `tests/unit/catalogs.test.ts` checks that every language has the same
    `{placeholders}`. Counting messages use `plural()`; numbers go through `Intl`, never by hand.
  - Languages: translated copy (`src/content/ja/`, `src/content/es/`) writes internal links with the
    English address; `localize` (`src/i18n/links.ts`) points them at the page's language, or marks
    them `hreflang="en"` when the page is English only. `localPath` knows which pages have versions
    (`TRANSLATED` in `src/i18n/languages.ts`).
  - Languages: engine failures are codes (`src/engine/errors.ts`), worded by `failureText` with the
    page's catalog. The extension and the report's `Error:` lines use English.
  - `pnpm fixtures` needs ffmpeg with libaom-av1 and libwebp, and ImageMagick (`magick`); fixtures are
    committed.
  - Playwright is pinned to 1.63.0 to match the browser builds in `~/.cache/ms-playwright`. Its WebKit
    needs two system packages on Ubuntu 26.04: `sudo apt install libevent-2.1-7t64 libmanette-0.2-0`.
    Nothing else works: WebKit's wrapper resets `LD_LIBRARY_PATH`, and a link in the build's `sys/lib`
    that dangles stops the launch with a bare ENOENT.
  - The `webkit` project is WebKit, not Safari. This build has `ImageDecoder` (Safari had it in
    Technology Preview only on 2026-11-12) and, on Linux, does not convert a wide-gamut image for an
    sRGB canvas. Safari's codecs and colour can only be checked by hand on a real device.
  - Playwright's WebKit may save a download under another name than the page gives it: on 2026-12-11,
    after `~/.cache/ms-playwright` had gone and `pnpm exec playwright install` had brought the browsers
    back, it wrote `_` for each space. A test that takes a file's name out of the page's text reads the
    link's `download` attribute, not `suggestedFilename()` (`languages.spec.ts`, AC-92).
  - When the machine is busy with other work (an emulator, other test runs), the E2E run of the deploy
    times out in test after test at its eight workers, and nothing is uploaded. Run the steps of the
    `deploy` script by hand, the E2E one as `CI=1 pnpm test:e2e --workers=4`; nothing else changes.
  - Playwright's WebKit does not move on by Tab from a header menu that a click opened (Chromium
    does). A keyboard test focuses the menu's button and opens it by Enter (`site.spec.ts`, AC-34).
  - Tests that only run axe are skipped in the `webkit` project (`AXE_IN_WEBKIT` in
    `tests/e2e/helpers.ts`): with several browsers running at once, Playwright's WebKit can hang
    inside axe for good. A new axe test needs the same skip, or the deploy will stop on it by chance.
  - Run axe through `axe(page)` (`tests/e2e/helpers.ts`), not `new AxeBuilder`: axe ships its rule
    `target-size` (WCAG 2.5.8, targets of 24 px) switched off, and the helper switches it on (AC-98).
  - Compare whole files and images with `expectSameBytes` / `expectSamePixels`
    (`tests/e2e/helpers.ts`), never `toEqual`: when large buffers differ it hangs the worker for
    minutes instead of failing.
  - Firefox returns an unusable frame when the same `ImageDecoder` frame index is decoded twice in a
    worker — decode each frame once (`src/engine/decode.ts`).
  - Playwright's WebKit and `ImageDecoder`: the first frame a page or its worker asks for is an empty
    picture, whatever the file, and `repetitionCount` counts the plays (-1 for ever) where the standard
    counts the repeats after the first. A test that reads frames throws one away first (`played` in
    `convert.spec.ts`). The engine does not: in this build the first animation converted on a page has
    an empty first frame, in every output. Known, not fixed; Safari itself has no `ImageDecoder` yet.
  - A GIF counts time in hundredths of a second: a frame's delay is written as the nearest one and no
    fewer than two (`src/engine/gif.ts`). Copy says "to the nearest 10 ms", never "copied".
  - Every browser the tests run in writes WebP from a canvas, so the WebAssembly encoder that Safari needs
    is only reached by the test that hands the worker a canvas which cannot: `page.route` on
    `/_astro/worker-*.js` (AC-119 in `convert.spec.ts`).
  - Chrome fires `load`, not `error`, for a truncated AVIF in an `<img>` and draws nothing. Whether a
    file decoded is the engine's call, not the image element's (`src/ui/Viewer.tsx`).
  - `.band` hides horizontal overflow, so `scrollWidth - clientWidth` is 0 even when the tool sticks
    out of a phone screen. Measure bounding boxes (`tests/e2e/viewer.spec.ts`).
  - Extension: its service worker has no `Worker`, no `ImageDecoder` and no `URL.createObjectURL`. The
    engine runs in the hidden (offscreen) document; do not move it.
  - Extension: `chrome` is typed by `extension/api.ts`, not `@types/chrome`, which would make it a
    global of the engine too. A new API call is added to that interface first.
  - Extension: its build has no AVIF encoder and no WebP encoder. `extension/vite.config.ts` puts
    `no-avif-encode.ts` and `no-webp-encode.ts` in the place of `src/engine/avif.ts` and `webp.ts` by an
    alias on the import as written (`./avif`, `./webp`), so another module imported under one of those
    names would be swapped too. AC-109 holds the build to one decoder, no encoder.
  - Extension: where GitHub Actions does not run (off for this account on 2026-12-07), a release is made
    by hand, as `extension.yml` does it: raise the manifest's version, commit, tag, and from that commit
    with nothing uncommitted run `pnpm build:extension && pnpm test:e2e --project=extension` (or with
    `CI=1`, so an already-running preview server on port 4322 cannot leave an old build in
    `dist-extension/`), zip the content of `dist-extension/` and `gh release create`. `extension-v0.1.0`
    was not made so: its zip holds code of a later commit than its tag.
  - Extension tests (`tests/extension/fixture.ts`) run against `dist-extension/`. Playwright only
    builds it when it starts its own server: with a preview server already on port 4322, run
    `pnpm build:extension` first or the tests see the old build.
  - Extension tests cannot click the native menu; they fire `contextMenus.onClicked` in the service
    worker. Playwright's download handling ignores the name an extension asks for, so the fixture
    gives the browser its own home and download folder and switches it back to its own handling.
  - Playwright does not notice an extension's service worker stopping or starting again: its handle
    stays and no new one is announced. Ask the browser (`Target.getTargets`), as AC-72 does.
  - Node gives an address of an extension no origin (`new URL('chrome-extension://…').origin` is
    `"null"`). Build such addresses from the service worker's own address.
