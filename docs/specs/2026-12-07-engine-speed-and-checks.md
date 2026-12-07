# AVIFBox — a faster engine, a smaller extension, and checks that say when they could not check

Date: 2026-12-07 · Source: changes made to the working tree on 2026-12-06 (speed-ups and guards in
the engine, the extension built without the AVIF encoder, property tests), the owner's review of them
on 2026-12-07, which kept some, changed some and took some back, and the answer of the session that
made the changes to that review. Builds on the thirteen earlier
specs; AC numbers continue from them (AC-01…99 are unchanged unless listed under "Existing behaviour
changed").

## Change

1. **The same files, sooner** (AC-100…AC-104, AC-110). Nothing a visitor converts comes out different, with
   one exception that is listed below (HLG, by at most one level).
   - HDR tone mapping builds its transfer tables once, not once per image, and skips the gamut matrix
     when the source and the output have the same primaries.
   - The quantizer finds the nearest palette entry without looking at every entry.
   - An optimized PNG reorders its palette indices in a plain loop.
2. **The extension's build holds no AVIF encoder** (AC-109). The extension only writes PNG and JPG,
   and the encoder was 7 MB of its 8.3 MB.
3. **Files that lie about themselves are read within their boxes** (AC-105). `probe` no longer reads
   a field past the end of the box that holds it, and reads the properties of every `ipma` box.
4. **Small guards** (AC-106…AC-108): names with control characters past ASCII's first 32; a list of
   names where one has no extension; a message placeholder named like a member of every object; the
   store when a job finishes or fails at once.
5. **The live check does not pass over a line of `_headers` it cannot check** (AC-46, amended).

Out of scope, and taken back from the changes of 2026-12-06 (see "Decisions worth recording"):
guards in the PNG and APNG writers for sizes and delays no caller can pass; a wider pattern for links
in translated copy; requests to the live site sixteen at a time; buffers kept between two images; a
waiting restart stopped by the store's `clear`.

## Existing behaviour changed

- **HLG images** may come out one 8-bit level away from before, in a few pixels: the gain of the
  HLG display curve is read from a table. Measured on 396 conversions: 14 differ, in 94 pixels in
  all, each by one level. PQ images are unchanged (396 of 396 identical).
- **Quantized PNGs are unchanged**: 1,125 images and colour budgets give the same palette and indices
  as before, and 125 truecolor, 125 optimized and 82 animated PNG files are the same bytes.
- `stem` replaces DEL (U+007F) and the C1 control characters (U+0080…U+009F) with `_`, as it did the
  first 32.
- `uniqueNames` takes a name without an extension, or one that starts with its only dot, whole:
  `photo`, `photo` gives `photo`, `photo (2)`, and `.png`, `.png` gives `.png`, `.png (2)`. Before, it
  gave `phot (2)o` and ` (2).png`. The converter never passes such a name.
- `say` and `parts` fill a placeholder only from a value they were given. `{toString}` with no such
  value stays as written; before, it became the text of a function.
- `toneCurve` gives 0 for a level below 0. Before, it gave the level back. `toneMap` never asks.
- `probe`, for files that are cut off or wrong only: a `pixi` box counts when it names at least one
  channel and a depth from 8 to 16; a box too short for the field that is read is skipped. A file
  with several `ipma` boxes has the properties of all of them read; before, of the first.
- The store does not keep as running a job that finished or failed before `submit` returned.
- **AC-46 is amended**: the live check stops, naming the line, at a line of `_headers` under a path
  that is not `Name: value` (a header without its colon, or one taken away with `! Name`), and at a
  header above the first path. Before, the first made a header that no site sends, and the second
  stopped the check with a `TypeError`. It stops as well at a path that `_headers` names a second
  time. Before, the check took the second place for the whole, and a site that did not send the
  headers of the first passed.
- The extension's build has no `avif_enc*` file. Nothing the extension does needed one.

## Acceptance criteria

`U` = Vitest, `X` = Playwright against the built extension.

- **AC-100** (U) `public/samples/photo-optimized.png` is, pixel for pixel, what the quantizer makes
  of the pixels of `public/samples/photo.png`.
- **AC-101** (U) Given an image with fully transparent, translucent and opaque pixels, and a colour
  budget of 1, 2, 3, 4, 8 or 256: no pixel leaves its class (transparent stays alpha 0, opaque stays
  255, translucent stays between), and the palette has at most as many entries as the budget, or 3
  when the budget is smaller. The same holds on noise of any size.
- **AC-102** (U) The search for the nearest palette entry returns what a scan of every entry of the
  class returns, and of several equally near entries the first. This holds for entries and colours
  anywhere; for small whole numbers, where many entries are equally near; and for two entries
  opposite each other on the grey axis at any distance from 0.00002 to 20, in opaque and translucent
  palettes.
- **AC-103** (U) An HLG image tone-mapped to sRGB is within one 8-bit level, in every channel, of the
  formula of BT.2100 computed without tables: for BT.709 and for BT.2020 sources (the second through
  the BT.2087 matrix, colours outside sRGB moved toward grey), in _Keep brightness_ and _Keep
  colour_, for pixels near black, anywhere, and near the top of the signal range.
- **AC-104** (U) For any input: PQ encoding never falls as light rises and decoding gives the light
  back; the tone curve never falls, never exceeds its input or SDR white, and is 0 below 0; a grey
  ramp stays grey and rising and its brightest pixel is white, for both transfers, three primaries,
  both gamuts and both modes; the highest signal, 65535 in every channel, comes out white.
- **AC-105** (U) `probe` reads random bytes, and an AVIF cut off at any length, without throwing. It
  takes no byte of the next box for a field that its own box (`av1C`, `pixi`, `colr`, `pitm`, `ipma`)
  is too short to hold. It takes the depth from `pixi` only when the box names a channel and a depth
  from 8 to 16. It takes what the primary item has from `ipma` boxes only, and from every one of them.
- **AC-106** (U) `stem('a\u007fb\u0085c\u009fd.avif')` is `a_b_c_d`. `uniqueNames` tells names apart
  by what stands before the extension, whatever their case (`a.png`, `a.jpg`, `A.PNG` give `a.png`,
  `a (2).jpg`, `A (3).PNG`), and takes a name without an extension, or one that starts with its only
  dot, whole.
- **AC-107** (U) `say` and `parts` leave `{toString}`, `{valueOf}`, `{constructor}`,
  `{hasOwnProperty}` and `{__proto__}` as written when no value of that name was given. They fill
  placeholders in a browser that has no `Object.hasOwn`.
- **AC-108** (U) Whatever the order of adding, removing, clearing, changing options and finishing,
  with one job in five finishing or failing before `submit` returns: the store revokes every object
  URL it made and never cancels a job that has finished.
- **AC-109** (X) `dist-extension/` holds exactly one `avif_dec*.wasm`, no file with `avif_enc` in its
  name, and less than 2 MB in all.
- **AC-110** (U) The quantizer's histogram of an image that fills more bins than it first has room
  for (4096) has one entry for each bin, with the bin's key, its number of pixels and the mean of each
  channel, as a plain count of the pixels gives them. A bin is the top 5 bits of each colour and a
  level of alpha: 31 for an opaque pixel alone, the top 5 bits of alpha, 30 at most, for the others.

## Decisions worth recording

- **The quantizer divides; it does not multiply by a reciprocal.** `x * (1 / w)` is not `x / w` in
  floating point. The version that multiplied changed 211 pixels of the published sample by one level,
  and no test noticed: AC-26 converts `transparent.avif` again into a truecolor PNG, which never
  reaches the quantizer. AC-100 is the test that was missing.
- **A budget below 3 is raised, not honoured by merging classes.** The version of 2026-12-06 kept a
  budget of 2 by giving opaque pixels a translucent entry. No caller asks for fewer than 256.
- **The search skips an entry by an absolute margin, 1e-9, not a relative one.** A projection is a sum
  of three or four rounded numbers and can be off by a few 1e-13; beside a distance of 0.001 that is
  far more than a relative 1e-12. With the relative margin, 29,540 of 200,000 close opposite pairs
  gave another entry than a scan. With the absolute one: none in 600,000.
- **The nearest-entry search is kept**: it buys nothing on an image of few colours (3 MP, 193 bins:
  147 ms with it, 148 with every entry looked at) and a fifth on one of many (3 MP, 14,627 bins: 179 ms
  against 223). It is a hundred lines; AC-102 is what makes them safe to keep.
- **The tone map multiplies by the reciprocal of the peak, which the quantizer may not do.** A
  rounding there moves a value on a curve by one part in 10^16; in the quantizer it chose another
  palette entry. On four 8 MP images the output is the same byte for byte as with the division, and PQ
  is 4 to 8 % faster (301 ms against 325, 245 against 254). The price is a guard: the product can
  round to 1 where the quotient cannot, which would read one entry past the table. No test reaches
  that guard, nor the one of the HLG gain table (the luminance weights of all three primaries add up
  to a little under 1, so white stops just short of the last entry).
- **The HLG gain table has 16,384 steps and is read with interpolation.** A table of 64 steps, and
  the 16,384 read without interpolation, each stay within one level too (checked by changing the
  code under AC-103): the table is larger than it needs to be, and cheap.
- **A line of `_headers` that is no header stops the check; it is not put in the report.** The unit
  tests read `public/_headers` with the same function (AC-43, AC-48), so such a line fails
  `pnpm test`, before anything is uploaded.
- **The live check and IndexNow ask one address at a time, as at commit `211348f`.** Sixteen at a
  time, in the changes of 2026-12-06, saved a few seconds of a three-minute deploy and listed failures
  in the order the answers came. AC-45 is not changed; it has a test for the order now.
- **A line of `_headers` that takes a header away (`! Name`) stops the check as well.** The host
  obeys it; the check has no way to ask for a header to be absent. `public/_headers` has no such line.
- **A path named twice stops the check; its two places are not merged.** The changes of 2026-12-06
  merged them, and the first review took that for the host's way. It is not: wrangler 4.160 builds
  its rules as `rules[path] = rule`, so the last place wins, while the host's documentation gives a
  page the headers of every rule that matches it. The check does not guess which holds on the day:
  one place for a path is always right. `public/_headers` names no path twice.
- **`probe` has no handler for a read past the file.** Every read is checked against the end of its
  box. The handler of before would have hidden a check that is missing: with it, a file cut off at
  every length could not fail a test.
- **`say` asks with `Object.prototype.hasOwnProperty`, not `Object.hasOwn`.** `Object.hasOwn` came
  with Chrome 93. The converter's gate, `isSupportedBrowser`, asks for nothing that new
  (`CompressionStream`, Chrome 80), and the message it would have broken is every one with a
  placeholder.
- **`uniqueNames` stays unique by stem**, as `uniqueStem` is for the files a visitor drops: `a.png`
  and `a.jpg` in one archive would be allowed, and are still told apart. One batch has one format, so
  the difference cannot show; the smaller change was kept.
- **The extension's build swaps the encoder by an alias on the import as written (`./avif`)**, not by
  a plugin that knows the importing file. Vite applies an alias to worker builds too; a plugin has
  to be named twice (`plugins` and `worker.plugins`). If another `./avif` is ever imported, AC-109
  or AC-60 fails. The stand-in throws a plain error: the menu sends `png` or `jpg`, so nothing calls
  it.
- **Not taken**, each measured or traced first:
  - a rewrite of the PNG row filter (no faster) and of `measurePeak` (13.1 → 14.2 ms, slower);
  - buffers kept at module level between images (1.1 ms saved per image; a call that throws leaves
    them dirty for the next);
  - `RangeError` for a PNG of zero or fractional size and clamps for APNG delays and loop counts (the
    decoder gives whole sizes, `duration / 1000` and `repetitionCount + 1`; and the page words a
    `RangeError` as an image that needs more memory than the device has);
  - `<a … href>` with attributes before `href` in translated copy (no link in the copy has one; the
    pattern took `data-href` for `href`);
  - `clearTimeout` in the store's `clear`. When the restart fires, every item has a job or has
    finished, so it starts nothing, unless `submit` threw while files were being added: then it
    starts the files that were left without a job, as it does at commit `211348f`.

## Measurements

2026-12-07, Node 24.22, Ryzen 7 5700X, median of 5 to 200 runs, commit `211348f` → this change.

| What                                      | Before          | After           |
| ----------------------------------------- | --------------- | --------------- |
| quantize, 12 MP photo, opaque             | 500 ms          | 472 ms          |
| quantize, 12 MP photo, with alpha         | 550 ms          | 520 ms          |
| quantize, 64 × 64                         | 1.5 ms          | 1.0 ms          |
| quantize, 3 MP of many colours            | 223 ms          | 179 ms          |
| palette indices reordered, 12 MP          | 88 ms           | 11 ms           |
| tone map, 8 MP, PQ, BT.2020 → sRGB        | 387 ms          | 339 ms          |
| tone map, 8 MP, PQ, BT.709 → sRGB         | 321 ms          | 268 ms          |
| tone map, 8 MP, HLG, BT.2020 → sRGB       | 571 ms          | 401 ms          |
| tone map, 8 MP, HLG, BT.709 → sRGB        | 503 ms          | 362 ms          |
| tone map, 64 × 64, PQ                     | 2.6 ms          | 0.4 ms          |
| extension build, unpacked (23 → 15 files) | 8,323,065 bytes | 1,228,968 bytes |
| extension build, zipped                   | 2,657,265 bytes | 370,976 bytes   |

## Approval

The owner read the review of 2026-12-07 and asked for its changes to be made in its order, then
passed on the answer of the session that had made the changes of 2026-12-06. From that answer:
`Object.hasOwn` (AC-107), tests for the checks of `probe` (AC-105), and the measurement of the search
on an image of many colours. Not committed and not deployed until the owner says so.

## Observed

- 2026-12-07, AC-100 and AC-101 run against the tree as it was reviewed: 211 pixels differ from the
  published sample; with a budget of 1, 1,536 pixels left their class.
- 2026-12-07, AC-102 with the code changed on purpose. Each of these fails it: no margin (2,715 of
  20,000 opposite pairs), the margin the wrong way, no rule for equally near entries, the bound of
  either class made tighter, the alpha term left out of the distance, a projection that is no bound.
  A margin of 1e-13, the size of the rounding itself, passes: the tests do not show that 1e-9 is
  needed, only that 0 is not enough.
- 2026-12-07, AC-103 with the code changed on purpose: the gain exponent without the doubling for the
  square-root index is off by up to 114 levels; a system gamma of 1.0 or 1.25, by 160 and 81; a peak
  of 1200 nits, by 133; luminance from the output's primaries instead of the source's, by 14, and only
  the BT.2020 half sees it. The 328 tests of the tree as it was reviewed passed with the first of
  these (commit `211348f` has 303).
- 2026-12-07, `probe` of commit `211348f` and of this change on the same bytes: the 20 image files
  of the fixtures and the samples get the same answer. Of 4,400 AVIF files cut off or with one to
  three bytes changed, 4,375 get the same answer; the other 25 now give the colour information read
  before the damage, where the read past a box used to throw and leave none. Neither throws.
- 2026-12-07, AC-46 as amended: against the changes of 2026-12-06 the check passed with the line
  skipped, and against commit `211348f` it passed a path named twice on its second place alone. The
  test of AC-45's order passes at commit `211348f`, and failed against the changes of 2026-12-06,
  where sixteen requests at a time put the two failures in the other order.
- 2026-12-07, AC-109 against a build of commit `211348f`: `avif_enc-*.wasm` and `avif_enc_mt-*.wasm`
  are there, and the build is 8.3 MB.
- 2026-12-07, a second review, by three readers and one who tried to refute them: 13 findings, 12
  upheld. Nine were tests that could not fail, and are answered by the next four lines; three were
  this spec saying more than was so (AC-45 as a change, the leading dot of `uniqueNames`, `! Name`).
- 2026-12-07, `probe` with one of its checks taken out or moved by one, 29 changes one at a time:
  each fails a test of AC-105. The tests as they were passed with every check the reviewers took out.
  Without its handler for a read past the file, `probe` read 1,519,709 AVIF files cut off or changed
  in up to four bytes, and threw at none.
- 2026-12-07, AC-107 before the change: `TypeError: Object.hasOwn is not a function`.
- 2026-12-07, AC-110 with the histogram's keys not carried over when its tables grow, AC-104 with a
  transfer table or the HLG gain table one entry short (white came out black), AC-108 with a job that
  failed at once kept as running, and AC-106 with `stem` taking `é` for a control character: each
  fails. All 338 tests of the tree before that review passed with each of these.
- 2026-12-07, the store's `clear` with and without `clearTimeout`, 3,000 random orders of 40 actions
  each, with a runner that never throws: no difference in what the store holds, asks of the runner or
  revokes. With a `submit` that throws, the two differ as "Not taken" says. The line is not in this
  change.
- 2026-12-07, a third review, of the answers to the second: 5 findings, all upheld. Merging the two
  places of a path was not the host's way (see the decisions). The test of AC-107 took
  `Object.hasOwn` away after `say` had loaded, so a reference kept at load passed: it loads the module
  again now. The test of AC-110 named bins with the quantizer's own function, so another binning
  passed: it names them itself now. Two statements of this spec were wrong (the store's restart, the
  counts of tests) and are corrected above. Nothing was found in `probe`: 3.3 million files built box
  by box with their sizes changed, none throws, and 1,485,164 well-formed ones get the answer of
  commit `211348f`.
- 2026-12-07, the tree as this spec describes it: `pnpm check` finds nothing, the 350 unit tests pass,
  and Playwright passes 253 tests and skips 16 (the axe tests in WebKit).
