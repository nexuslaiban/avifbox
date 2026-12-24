import { expect, test, type Locator, type Page } from '@playwright/test';
import { PNG } from 'pngjs';
import { matches } from '../../scripts/site-check';
import { GifWriter } from '../../src/engine/gif';
import { SDR_WHITE, toneMap } from '../../src/engine/hdr';
import {
  AXE_IN_WEBKIT,
  addFiles,
  axe,
  builtHeaders,
  download,
  downloadLink,
  downloadNamed,
  dropFiles,
  expectClose,
  expectSameBytes,
  expectSamePixels,
  fileRows,
  fixtureBytes,
  hdrPatches,
  inflateSync,
  openAdvanced,
  pasteFiles,
  pngChunks,
  pngColourType,
  readJpeg,
  readPng,
  setRange,
  settled,
  upload,
  zipEntries,
} from './helpers';

const reference = () => readPng(fixtureBytes('still.png'));

test.describe('AVIF to PNG', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/avif-to-png');
  });

  test('AC-01 a dropped AVIF becomes a pixel-identical PNG', async ({ page }) => {
    await dropFiles(page, page.getByTestId('dropzone'), 'still.avif');
    await settled(page, 1);
    const png = readPng(await downloadNamed(page, 'still.png'));
    expect([png.width, png.height]).toEqual([64, 48]);
    expectSamePixels(png, reference(), 'still.png');
  });

  test('AC-02 transparency is kept, or filled when a background is chosen', async ({ page }) => {
    await addFiles(page, 'alpha.avif');
    await settled(page, 1);
    const kept = readPng(await downloadNamed(page, 'alpha.png'));
    expect(kept.at(5, 5)).toEqual([255, 0, 0, 255]);
    expect(kept.at(40, 5)[3]).toBe(128);
    expect(kept.at(40, 40)[3]).toBe(0);

    await page.getByRole('checkbox', { name: 'Fill transparent areas' }).check();
    await settled(page, 1);
    const filled = readPng(await downloadNamed(page, 'alpha.png'));
    expect(filled.at(40, 40)).toEqual([255, 255, 255, 255]);
    expect(filled.at(40, 5)).toEqual([127, 127, 255, 255]);
    for (let i = 3; i < filled.data.length; i += 4) expect(filled.data[i]).toBe(255);
  });

  test('AC-04 Optimized writes a smaller palette PNG', async ({ page }) => {
    await addFiles(page, 'photo.avif');
    await settled(page, 1);
    const truecolor = await downloadNamed(page, 'photo.png');
    expect(pngColourType(truecolor)).toBe(2);

    await page.getByRole('radio', { name: 'Optimized' }).check();
    await settled(page, 1);
    const optimized = await downloadNamed(page, 'photo.png');
    expect(pngColourType(optimized)).toBe(3);
    expect(optimized.length).toBeLessThan(truecolor.length);
    expect(readPng(optimized).width).toBe(320);
  });

  test('AC-05 an animated AVIF is split into frames that can be picked, or kept as one APNG', async ({ page }) => {
    await addFiles(page, 'anim.avif');
    await settled(page, 1);
    const names = ['anim-001.png', 'anim-002.png', 'anim-003.png', 'anim-004.png', 'anim-005.png'];
    for (const name of names) await expect(downloadLink(page, name)).toBeVisible();
    const first = readPng(await downloadNamed(page, 'anim-001.png'));
    const last = readPng(await downloadNamed(page, 'anim-005.png'));
    expect([first.width, first.height]).toEqual([64, 48]);
    expect(Buffer.from(first.data).equals(last.data), 'the first and the last frame are the same picture').toBe(false);

    await page.getByRole('checkbox', { name: 'Frame 3', exact: true }).uncheck();
    const zip = zipEntries((await download(page, page.getByRole('button', { name: /Download all/ }))).bytes);
    expect(Object.keys(zip).sort()).toEqual(names.filter((n) => n !== 'anim-003.png'));

    await expect(page.locator('details.cv-advanced summary')).toContainText('used by your files');
    await openAdvanced(page);
    await page.getByRole('radio', { name: 'Animated PNG' }).check();
    await settled(page, 1);
    const apng = pngChunks(await downloadNamed(page, 'anim.png'));
    const acTL = apng.find((c) => c.type === 'acTL')!;
    expect(acTL.data.readUInt32BE(0)).toBe(5);
    const fcTLs = apng.filter((c) => c.type === 'fcTL');
    expect(fcTLs).toHaveLength(5);
    for (const c of fcTLs) expect(c.data.readUInt16BE(20) / c.data.readUInt16BE(22)).toBeCloseTo(0.2, 3);
  });

  test('AC-06 an HDR AVIF is tone-mapped, with two modes', async ({ page }) => {
    const { source, centre } = hdrPatches();

    await addFiles(page, 'hdr-pq.avif');
    await settled(page, 1);
    await expect(fileRows(page).first()).toContainText('HDR');
    await openAdvanced(page);
    await expect(page.getByRole('radio', { name: 'Keep brightness' })).toBeChecked();

    const brightness = readPng(await downloadNamed(page, 'hdr-pq.png'));
    const expectedBrightness = toneMap(source, 'brightness', 'srgb');
    for (let row = 0; row < 2; row++) {
      for (let column = 0; column < 6; column++) {
        const [x, y] = centre(column, row);
        expectClose(brightness.at(x, y), expectedBrightness.subarray((y * source.width + x) * 4));
      }
    }
    // Sanity anchors that do not depend on our own implementation: black stays black, the 1000-nit
    // peak becomes white, and 100 nits sits where SDR white at 203 nits puts it.
    expect(brightness.at(...centre(0, 0))).toEqual([0, 0, 0, 255]);
    expect(brightness.at(...centre(5, 0))).toEqual([255, 255, 255, 255]);
    const grey100 = Math.round(255 * (1.055 * (100 / SDR_WHITE) ** (1 / 2.4) - 0.055));
    expect(Math.abs(brightness.at(...centre(2, 0))[0] - grey100)).toBeLessThanOrEqual(3);

    await page.getByRole('radio', { name: 'Keep colour' }).check();
    await settled(page, 1);
    const colour = readPng(await downloadNamed(page, 'hdr-pq.png'));
    const expectedColour = toneMap(source, 'colour', 'srgb');
    const [x, y] = centre(3, 1); // bright orange
    expectClose(colour.at(x, y), expectedColour.subarray((y * source.width + x) * 4));
    expect(colour.at(x, y)).not.toEqual(brightness.at(x, y));
  });

  test('AC-07 Display P3 output keeps the wide-gamut values and embeds the profile', async ({ page, browserName }) => {
    // Converting a decoded image to the canvas's colour space is the port's job, not the engine's. Safari does it
    // through the system; that cannot be checked from here.
    test.skip(browserName === 'webkit', 'WebKit on Linux hands over a wide-gamut AVIF without converting it');
    await addFiles(page, 'p3.avif');
    await settled(page, 1);
    const srgb = await downloadNamed(page, 'p3.png');
    expect(pngChunks(srgb).map((c) => c.type)).not.toContain('iCCP');

    await openAdvanced(page);
    const displayP3 = page.getByRole('radio', { name: 'Display P3' });
    if (browserName === 'firefox') {
      // Firefox cannot hold Display P3 pixels in a canvas; the option says so rather than mislabelling sRGB data.
      await expect(displayP3).toBeDisabled();
      await expect(page.getByText('cannot read images in Display P3')).toBeVisible();
      return;
    }
    // Read as sRGB, the same colour needs more red than 200: P3 orange is outside what sRGB 200 means.
    const converted = readPng(srgb).at(8, 8);
    expect(converted).not.toEqual([200, 100, 50, 255]);
    expect(converted[0]).toBeGreaterThan(200);
    await displayP3.check();
    await settled(page, 1);
    const p3 = await downloadNamed(page, 'p3.png');
    const iccp = pngChunks(p3).find((c) => c.type === 'iCCP')!;
    expect(iccp.data.toString('latin1', 0, 10)).toBe('Display P3');
    expect(inflateSync(iccp.data.subarray(12)).length).toBe(736);
    expect(readPng(p3).at(8, 8)).toEqual([200, 100, 50, 255]);
  });

  test('AC-10 several files download as one ZIP with unique names', async ({ page }) => {
    await addFiles(page, 'still.avif', upload('alpha.avif', 'still.avif'), 'photo.avif');
    await settled(page, 3);
    const zip = await download(page, page.getByRole('button', { name: /Download all/ }));
    expect(zip.name).toMatch(/\.zip$/);
    const entries = zipEntries(zip.bytes);
    expect(Object.keys(entries).sort()).toEqual(['photo.png', 'still (2).png', 'still.png']);
    expectSamePixels(readPng(Buffer.from(entries['still.png'])), reference(), 'still.png in the ZIP');
    expect(readPng(Buffer.from(entries['still (2).png'])).at(40, 40)[3]).toBe(0);
  });

  test('AC-11 a batch is capped at 50 files and says how many were left out', async ({ page }) => {
    await addFiles(page, ...Array.from({ length: 51 }, (_, i) => upload('still.avif', `file-${i}.avif`)));
    await expect(fileRows(page)).toHaveCount(50);
    await expect(page.getByRole('status')).toContainText('1 file was left out');
    await expect(page.getByRole('status')).toContainText('50');
    await settled(page, 50);
  });

  // goto() returns before the converter has hydrated; an event sent in that gap used to be lost.
  test('AC-12 a paste is not lost when the converter script arrives late', async ({ page, browserName }) => {
    test.skip(browserName === 'firefox', 'a scripted paste event cannot carry files in Firefox');
    await page.route('**/_astro/Converter.*.js', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await route.continue();
    });
    await page.goto('/avif-to-png');
    await pasteFiles(page, 'still.avif');
    await settled(page, 1);
  });

  test('AC-12 an image pasted from the clipboard is converted', async ({ page, browserName }) => {
    test.skip(browserName === 'firefox', 'a scripted paste event cannot carry files in Firefox');
    await pasteFiles(page, 'still.avif');
    await settled(page, 1);
    expectSamePixels(readPng(await downloadNamed(page, 'still.png')), reference(), 'the pasted still.png');
  });

  test('AC-13 nothing leaves the browser', async ({ page, baseURL }) => {
    const requests: { url: string; method: string }[] = [];
    page.on('request', (request) => requests.push({ url: request.url(), method: request.method() }));
    await page.reload();
    await addFiles(page, 'still.avif', 'hdr-pq.avif', 'anim.avif');
    await settled(page, 3);
    await download(page, page.getByRole('button', { name: /Download all/ }));

    expect(requests.length).toBeGreaterThan(0);
    for (const request of requests) {
      const url = new URL(request.url);
      if (url.protocol === 'blob:' || url.protocol === 'data:') continue;
      expect(url.origin, request.url).toBe(new URL(baseURL!).origin);
      expect(request.method, request.url).toBe('GET');
    }
    const csp = await page.locator('meta[http-equiv="content-security-policy"]').getAttribute('content');
    expect(csp).toContain("connect-src 'self'");
    expect(csp).toContain("default-src 'self'");
  });

  test('AC-140 every response gets the policy of the pages as a header, from one rule', async ({ page }) => {
    const policy = await page.locator('meta[http-equiv="content-security-policy"]').getAttribute('content');
    const given = Object.entries(builtHeaders()).filter(([, headers]) => 'Content-Security-Policy' in headers);
    expect(given.map(([pattern]) => pattern)).toEqual(['/*']);
    expect(given[0][1]['Content-Security-Policy']).toBe(`${policy!.replace(/;$/, '')}; frame-ancestors 'none'`);
  });

  test('AC-141 the converter works under the headers the host sends, and nothing breaks the policy', async ({
    page,
    baseURL,
  }) => {
    // The preview server does not read `_headers`, so the headers are put on its answers here. Its answers only:
    // WebKit hands over requests for `blob:` addresses as well, and no host answers those.
    const rules = Object.entries(builtHeaders());
    const served = new Set<string>();
    await page.route(`${baseURL}/**`, async (route) => {
      const { pathname } = new URL(route.request().url());
      const headers = rules.filter(([pattern]) => matches(pattern, pathname)).map(([, wanted]) => wanted);
      const response = await route.fetch();
      served.add(pathname.replace(/^\/_astro\/(\w+).*\.(\w+)$/, '$1.$2'));
      await route.fulfill({ response, headers: Object.assign({}, response.headers(), ...headers) });
    });
    const complaints: string[] = [];
    page.on('console', (message) => {
      if (/content.security.policy/i.test(message.text())) complaints.push(message.text());
    });
    page.on('pageerror', (error) => complaints.push(error.message));

    const response = await page.goto('/avif-to-png');
    expect(response!.headers()['content-security-policy']).toContain("frame-ancestors 'none'");
    await addFiles(page, 'still.avif', 'anim.avif', 'hdr-pq.avif');
    await settled(page, 3);

    for (const row of await fileRows(page).all()) await expect(row).toHaveAttribute('data-status', 'done');
    expect([...served], 'the worker had the headers too').toContain('worker.js');
    expect(complaints).toEqual([]);
  });

  test('AC-14 a damaged file fails on its own row without stopping the batch', async ({ page }) => {
    await addFiles(page, 'corrupt.avif', 'still.avif', upload('still.png', 'notes.avif'));
    await settled(page, 3);
    const rows = fileRows(page);
    await expect(rows.filter({ hasText: 'corrupt.avif' })).toHaveAttribute('data-status', 'error');
    await expect(rows.filter({ hasText: 'corrupt.avif' })).toContainText(/could not|damaged/i);
    await expect(rows.filter({ hasText: 'still.avif' })).toHaveAttribute('data-status', 'done');
    // A PNG wearing an .avif name is identified by its content and converted anyway.
    await expect(rows.filter({ hasText: 'notes.avif' })).toHaveAttribute('data-status', 'done');
  });

  test('a file that is not an image is refused with a reason', async ({ page }) => {
    await addFiles(page, {
      name: 'report.avif',
      mimeType: 'image/avif',
      buffer: Buffer.from('%PDF-1.7 definitely not an image'),
    });
    await settled(page, 1);
    await expect(fileRows(page).first()).toHaveAttribute('data-status', 'error');
    await expect(fileRows(page).first()).toContainText(/not a supported image/i);
  });

  test('files can be removed and the list cleared', async ({ page }) => {
    await addFiles(page, 'still.avif', 'alpha.avif');
    await settled(page, 2);
    await page.getByRole('button', { name: 'Remove still.avif' }).click();
    await expect(fileRows(page)).toHaveCount(1);
    await page.getByRole('button', { name: 'Clear all' }).click();
    await expect(fileRows(page)).toHaveCount(0);
  });

  test('frames and stills that would share a name stay apart in the ZIP', async ({ page }) => {
    await addFiles(page, 'anim.avif', upload('still.avif', 'anim-001.avif'));
    await settled(page, 2);
    const entries = zipEntries((await download(page, page.getByRole('button', { name: /Download all/ }))).bytes);
    expect(Object.keys(entries).sort()).toEqual([
      'anim-001 (2).png',
      'anim-001.png',
      'anim-002.png',
      'anim-003.png',
      'anim-004.png',
      'anim-005.png',
    ]);
  });

  test('a background colour picked in sRGB is the same colour in Display P3 output', async ({ page, browserName }) => {
    test.skip(browserName === 'firefox', 'Firefox has no Display P3 canvas');
    await addFiles(page, 'alpha.avif');
    await settled(page, 1);
    await openAdvanced(page);
    await page.getByRole('radio', { name: 'Display P3' }).check();
    await page.getByRole('checkbox', { name: 'Fill transparent areas' }).check();
    await page.getByLabel('Background colour').fill('#ff0000');
    await settled(page, 1);
    const png = await downloadNamed(page, 'alpha.png');
    expect(pngChunks(png).map((c) => c.type)).toContain('iCCP');
    expect(readPng(png).at(40, 40)).toEqual([234, 51, 35, 255]); // sRGB red, written as Display P3
  });

  test('removing files keeps keyboard focus in the list, and clearing returns it to the picker', async ({ page }) => {
    await addFiles(page, 'still.avif', 'alpha.avif', 'photo.avif');
    await settled(page, 3);
    await page.getByRole('button', { name: 'Remove still.avif' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'Remove alpha.avif' })).toBeFocused();
    await page.getByRole('button', { name: 'Remove photo.avif' }).focus();
    await page.keyboard.press('Enter'); // last row: focus moves up
    await expect(page.getByRole('button', { name: 'Remove alpha.avif' })).toBeFocused();
    await page.keyboard.press('Enter'); // only row: back to the picker
    await expect(page.getByRole('button', { name: 'Choose files' })).toBeFocused();

    await addFiles(page, 'still.avif', 'alpha.avif');
    await settled(page, 2);
    await page.getByRole('button', { name: 'Clear all' }).click();
    await expect(page.getByRole('button', { name: 'Choose files' })).toBeFocused();
  });

  test('a browser that adds noise to canvas data is called out', async ({ page }) => {
    await expect(page.locator('.cv-warning')).toHaveCount(0);
    await page.addInitScript(() => {
      const original = OffscreenCanvasRenderingContext2D.prototype.getImageData;
      OffscreenCanvasRenderingContext2D.prototype.getImageData = function (...args: Parameters<typeof original>) {
        const data = original.apply(this, args);
        data.data[0] ^= 1; // what anti-fingerprinting protections do: flip a low bit here and there
        return data;
      };
    });
    await page.reload();
    await expect(page.locator('.cv-warning')).toContainText('random noise');
  });

  test('AC-25 the drop zone states its limits and the trust badges are shown', async ({ page }) => {
    const zone = page.getByTestId('dropzone');
    await expect(zone).toContainText('50 files');
    await expect(zone).toContainText('50 MB');
    await expect(zone).toContainText(/animated avif/i);
    await expect(zone).toContainText(/paste/i);
    for (const badge of ['No upload', 'No account', 'No watermark', 'Free']) {
      await expect(
        page.getByRole('list', { name: 'Why AVIFBox' }).getByText(badge, { exact: false }).first(),
      ).toBeVisible();
    }
  });
});

test.describe('other tools', () => {
  test('AC-03 AVIF to JPG flattens transparency and honours quality', async ({ page }) => {
    await page.goto('/avif-to-jpg');
    await addFiles(page, 'alpha.avif', 'photo.avif');
    await settled(page, 2);
    const flat = await downloadNamed(page, 'alpha.jpg');
    expect(flat.subarray(0, 3)).toEqual(Buffer.from([0xff, 0xd8, 0xff]));
    const pixels = readJpeg(flat);
    for (const c of pixels.at(52, 40).slice(0, 3)) expect(c).toBeGreaterThan(245); // transparent -> white matte
    expect(pixels.at(5, 20)[0]).toBeGreaterThan(200); // opaque red survives

    await setRange(page.getByRole('slider', { name: 'Quality' }), 95);
    await settled(page, 2);
    const high = await downloadNamed(page, 'photo.jpg');
    await setRange(page.getByRole('slider', { name: 'Quality' }), 50);
    await settled(page, 2);
    const low = await downloadNamed(page, 'photo.jpg');
    expect(low.length).toBeLessThan(high.length);
    expect(readJpeg(low).width).toBe(320);
  });

  test('AC-08 JFIF to JPG is a lossless rename unless re-encoding is asked for', async ({ page }) => {
    await page.goto('/jfif-to-jpg');
    await addFiles(page, 'photo.jfif');
    await settled(page, 1);
    const original = fixtureBytes('photo.jfif');
    expectSameBytes(await downloadNamed(page, 'photo.jpg'), original, 'photo.jpg, renamed only');

    await page.getByRole('radio', { name: 'Re-encode' }).check();
    await settled(page, 1);
    const reencoded = await downloadNamed(page, 'photo.jpg');
    expect(reencoded.equals(original), 're-encoding left the file as it was').toBe(false);
    expect([readJpeg(reencoded).width, readJpeg(reencoded).height]).toEqual([320, 240]);
  });

  test('AC-09 JFIF to PNG and WebP to PNG', async ({ page }) => {
    await page.goto('/jfif-to-png');
    await addFiles(page, 'photo.jfif');
    await settled(page, 1);
    const fromJfif = readPng(await downloadNamed(page, 'photo.png'));
    expect([fromJfif.width, fromJfif.height]).toEqual([320, 240]);

    await page.goto('/webp-to-png');
    await addFiles(page, 'lossless.webp');
    await settled(page, 1);
    expectSamePixels(readPng(await downloadNamed(page, 'lossless.png')), reference(), 'lossless.png');
  });

  test('AC-36 WebP to JPG: a still becomes a JPEG, an animation one JPG per frame', async ({ page }) => {
    await page.goto('/webp-to-jpg');
    await addFiles(page, 'lossless.webp', 'anim.webp');
    await settled(page, 2);
    const jpg = await downloadNamed(page, 'lossless.jpg');
    expect([...jpg.subarray(0, 3)]).toEqual([0xff, 0xd8, 0xff]);
    expect(readJpeg(jpg).width).toBeGreaterThan(0);
    for (const name of ['anim-001.jpg', 'anim-002.jpg', 'anim-003.jpg'])
      await expect(downloadLink(page, name)).toBeVisible();
  });

  test('AC-37 AVIF to APNG: an animation stays one moving PNG with no setting touched, a still is a plain PNG', async ({
    page,
  }) => {
    await page.goto('/avif-to-apng');
    await addFiles(page, 'anim.avif', 'still.avif');
    await settled(page, 2);
    const moving = pngChunks(await downloadNamed(page, 'anim.png'));
    expect(moving.find((chunk) => chunk.type === 'acTL')?.data.readUInt32BE(0)).toBe(5);
    expect(moving.filter((chunk) => chunk.type === 'fcTL')).toHaveLength(5);
    const still = pngChunks(await downloadNamed(page, 'still.png'));
    expect(still.some((chunk) => chunk.type === 'acTL')).toBe(false);
    await openAdvanced(page);
    await expect(page.getByRole('radio', { name: 'Animated PNG' })).toBeChecked();
  });

  test('AC-05 an animated WebP is split into frames too', async ({ page }) => {
    await page.goto('/webp-to-png');
    await addFiles(page, 'anim.webp');
    await settled(page, 1);
    for (const name of ['anim-001.png', 'anim-002.png', 'anim-003.png'])
      await expect(downloadLink(page, name)).toBeVisible();
  });

  test('an image larger than one readback tile in both directions converts exactly', async ({ page }) => {
    // 9000 x 600 needs two tiles across and two down; any seam or offset error shows up as a wrong pixel.
    const source = new PNG({ width: 9000, height: 600 });
    for (let y = 0; y < 600; y++) {
      for (let x = 0; x < 9000; x++) {
        source.data.set([x & 255, (x >> 8) * 7 + (y & 63), y & 255, 255], (y * 9000 + x) * 4);
      }
    }
    await page.goto('/');
    await addFiles(page, { name: 'wide.png', mimeType: 'image/png', buffer: PNG.sync.write(source) });
    await settled(page, 1);
    const result = readPng(await downloadNamed(page, 'wide.png'));
    expect([result.width, result.height]).toEqual([9000, 600]);
    expect(Buffer.compare(Buffer.from(result.data), source.data)).toBe(0);
  });

  test('the home page converts to PNG or JPG', async ({ page }) => {
    await page.goto('/');
    await addFiles(page, 'still.avif');
    await settled(page, 1);
    expectSamePixels(readPng(await downloadNamed(page, 'still.png')), reference(), 'still.png from the home page');
    await page.getByRole('radio', { name: 'JPG', exact: true }).check();
    await settled(page, 1);
    expect(readJpeg(await downloadNamed(page, 'still.jpg')).width).toBe(64);
  });
});

test.describe('to AVIF', () => {
  /** The size of an AVIF, decoded by the browser the test runs in. */
  async function avifSize(page: import('@playwright/test').Page, bytes: Buffer): Promise<[number, number]> {
    return page.evaluate(
      async (data) => {
        const bitmap = await createImageBitmap(new Blob([new Uint8Array(data)], { type: 'image/avif' }));
        return [bitmap.width, bitmap.height] as [number, number];
      },
      [...bytes],
    );
  }

  const isAvif = (bytes: Buffer) => bytes.subarray(4, 12).toString('latin1') === 'ftypavif';

  test('AC-81 PNG to AVIF writes a real AVIF of the same size, and a lower quality makes it smaller', async ({
    page,
  }) => {
    await page.goto('/png-to-avif');
    await addFiles(page, 'still.png');
    await settled(page, 1);
    const preset = await downloadNamed(page, 'still.avif');
    expect(isAvif(preset), 'ftyp brand').toBe(true);
    expect(await avifSize(page, preset)).toEqual([64, 48]);

    await setRange(page.getByRole('slider', { name: 'Quality' }), 10);
    await settled(page, 1);
    const low = await downloadNamed(page, 'still.avif');
    expect(isAvif(low)).toBe(true);
    expect(low.length).toBeLessThan(preset.length);
  });

  test('AC-82 JPG and WebP to AVIF write AVIF files named after the source', async ({ page }) => {
    await page.goto('/jpg-to-avif');
    await addFiles(page, 'photo.jfif');
    await settled(page, 1);
    const fromJpg = await downloadNamed(page, 'photo.avif');
    expect(isAvif(fromJpg)).toBe(true);
    expect(await avifSize(page, fromJpg)).toEqual([320, 240]);

    await page.goto('/webp-to-avif');
    await addFiles(page, 'lossless.webp');
    await settled(page, 1);
    expect(isAvif(await downloadNamed(page, 'lossless.avif'))).toBe(true);
  });
});

test.describe('AVIF to WebP and AVIF to GIF', () => {
  type Rgba = [number, number, number, number];

  /** A still image as the browser the test runs in decodes it: its size, and the pixels asked for. */
  async function decoded(page: Page, bytes: Buffer, type: string, points: [number, number][]) {
    return page.evaluate(
      async ({ data, type, points }) => {
        const bitmap = await createImageBitmap(new Blob([new Uint8Array(data)], { type }));
        const canvas = new OffscreenCanvas(bitmap.width, bitmap.height);
        const context = canvas.getContext('2d')!;
        context.drawImage(bitmap, 0, 0);
        bitmap.close();
        return {
          size: [canvas.width, canvas.height],
          pixels: points.map(([x, y]) => [...context.getImageData(x, y, 1, 1).data] as Rgba),
        };
      },
      { data: [...bytes], type, points },
    );
  }

  /**
   * An animation as the browser's ImageDecoder plays it: how often it repeats, and of each frame how long
   * it stays and the pixels asked for, drawn over what the frames before it left. Each frame is decoded once.
   */
  async function played(page: Page, bytes: Buffer | Uint8Array, type: string, points: [number, number][] = []) {
    return page.evaluate(
      async ({ data, type, points }) => {
        // Playwright's WebKit hands over an empty picture as the first frame a page asks an ImageDecoder
        // for, whatever the file: one frame is asked for and thrown away first.
        const first = new ImageDecoder({ data: new Uint8Array(data), type });
        (await first.decode({ frameIndex: 0 })).image.close();
        first.close();

        const decoder = new ImageDecoder({ data: new Uint8Array(data), type });
        await decoder.tracks.ready;
        await decoder.completed;
        const track = decoder.tracks.selectedTrack!;
        const frames = [];
        for (let index = 0; index < track.frameCount; index++) {
          const { image } = await decoder.decode({ frameIndex: index });
          const canvas = new OffscreenCanvas(image.displayWidth, image.displayHeight);
          const context = canvas.getContext('2d')!;
          context.drawImage(image, 0, 0);
          frames.push({
            size: [image.displayWidth, image.displayHeight],
            ms: (image.duration ?? 0) / 1000,
            pixels: points.map(([x, y]) => [...context.getImageData(x, y, 1, 1).data] as Rgba),
          });
          image.close();
        }
        const repeats = track.repetitionCount;
        decoder.close();
        return { repeats, frames };
      },
      { data: [...bytes], type, points },
    );
  }

  /** alpha.avif: opaque red on the left, see-through bottom right. */
  const RED: [number, number] = [5, 5];
  const HALF_BLUE: [number, number] = [40, 10];
  const CLEAR: [number, number] = [40, 40];

  async function expectAlphaWebp(page: Page, webp: Buffer): Promise<void> {
    expect(webp.subarray(0, 4).toString('ascii')).toBe('RIFF');
    expect(webp.subarray(8, 12).toString('ascii')).toBe('WEBP');
    const check = await decoded(page, webp, 'image/webp', [RED, CLEAR]);
    expect(check.size).toEqual([64, 48]);
    expect(check.pixels[0][0]).toBeGreaterThan(200);
    expect(check.pixels[0][3]).toBe(255);
    expect(check.pixels[1][3]).toBeLessThan(15);
  }

  test('AC-119 /avif-to-webp encodes valid WebP with transparency, fill, quality, HDR and animation frames', async ({
    page,
  }) => {
    await page.goto('/avif-to-webp');
    await expect(page.getByRole('slider', { name: 'Quality' })).toHaveValue('85');
    await addFiles(page, 'alpha.avif');
    await settled(page, 1);
    await expectAlphaWebp(page, await downloadNamed(page, 'alpha.webp'));

    // Filling transparent areas flattens the see-through corner to opaque white.
    await page.getByRole('checkbox', { name: 'Fill transparent areas' }).check();
    await settled(page, 1);
    const filled = await decoded(page, await downloadNamed(page, 'alpha.webp'), 'image/webp', [CLEAR]);
    expect(filled.pixels[0][3]).toBe(255);
    for (const c of filled.pixels[0].slice(0, 3)) expect(c).toBeGreaterThan(245);
    await page.getByRole('checkbox', { name: 'Fill transparent areas' }).uncheck();

    // A photo, where the quality shows in the size.
    await page.getByRole('button', { name: 'Clear all' }).click();
    await addFiles(page, 'photo.avif');
    await settled(page, 1);
    const preset = await downloadNamed(page, 'photo.webp');
    await setRange(page.getByRole('slider', { name: 'Quality' }), 20);
    await settled(page, 1);
    const low = await downloadNamed(page, 'photo.webp');
    expect(low.subarray(8, 12).toString('ascii')).toBe('WEBP');
    expect(low.length).toBeLessThan(preset.length);

    // HDR AVIF is tone-mapped to SDR, and an animated AVIF exports one WebP per frame.
    await page.getByRole('button', { name: 'Clear all' }).click();
    await addFiles(page, 'hdr-pq.avif', 'anim.avif');
    await settled(page, 2);
    await expect(fileRows(page).first()).toContainText('tone-mapped');
    const hdrWebp = await downloadNamed(page, 'hdr-pq.webp');
    expect(hdrWebp.subarray(8, 12).toString('ascii')).toBe('WEBP');
    for (const name of ['anim-001.webp', 'anim-002.webp', 'anim-003.webp', 'anim-004.webp', 'anim-005.webp'])
      await expect(downloadLink(page, name)).toBeVisible();
  });

  test('AC-119 a browser whose canvas cannot write WebP gets it from the WebAssembly encoder', async ({ page }) => {
    // Every browser the tests run in writes WebP from a canvas; Safari does not, and answers a type it
    // cannot write with a PNG. The conversion worker is given a canvas that answers that way, so a WebP
    // can only come from the encoder that is loaded on demand.
    let workers = 0;
    await page.route('**/_astro/worker-*.js', async (route) => {
      const response = await route.fetch();
      workers++;
      await route.fulfill({
        response,
        body: `OffscreenCanvas.prototype.convertToBlob = () => Promise.resolve(new Blob(['x'], { type: 'image/png' }));\n${await response.text()}`,
      });
    });
    await page.goto('/avif-to-webp');
    await addFiles(page, 'alpha.avif');
    await settled(page, 1);
    expect(workers, 'conversion workers given the canvas without WebP').toBeGreaterThan(0);

    await expectAlphaWebp(page, await downloadNamed(page, 'alpha.webp'));
  });

  test('AC-120 /avif-to-gif encodes still and animated AVIF into browser-decodable GIF89a', async ({
    page,
    browserName,
  }) => {
    await page.goto('/avif-to-gif');
    await addFiles(page, 'still.avif');
    await settled(page, 1);
    const stillGif = await downloadNamed(page, 'still.gif');
    expect(stillGif.subarray(0, 6).toString('ascii')).toBe('GIF89a');
    expect(stillGif[stillGif.length - 1]).toBe(0x3b);
    expect((await decoded(page, stillGif, 'image/gif', [])).size).toEqual([64, 48]);

    // Transparency is on or off in a GIF: what was at least half opaque is opaque, the rest is see-through;
    // filling transparent areas flattens the see-through corner to opaque white.
    await page.getByRole('button', { name: 'Clear all' }).click();
    await addFiles(page, 'alpha.avif');
    await settled(page, 1);
    const alphaGif = await decoded(page, await downloadNamed(page, 'alpha.gif'), 'image/gif', [RED, HALF_BLUE, CLEAR]);
    expect(alphaGif).toEqual({
      size: [64, 48],
      pixels: [
        [255, 0, 0, 255],
        [0, 0, 255, 255],
        [0, 0, 0, 0],
      ],
    });
    await page.getByRole('checkbox', { name: 'Fill transparent areas' }).check();
    await settled(page, 1);
    const filledGif = await decoded(page, await downloadNamed(page, 'alpha.gif'), 'image/gif', [CLEAR]);
    expect(filledGif.pixels[0]).toEqual([255, 255, 255, 255]);
    await page.getByRole('checkbox', { name: 'Fill transparent areas' }).uncheck();

    await page.getByRole('button', { name: 'Clear all' }).click();
    await addFiles(page, 'anim.avif');
    await settled(page, 1);
    const animGif = await downloadNamed(page, 'anim.gif');
    expect(animGif.subarray(0, 6).toString('ascii')).toBe('GIF89a');

    // The GIF plays as the AVIF does in this browser: as many frames, each as long, repeated as often.
    // The fixture's 200 ms a frame is a whole number of the hundredths of a second a GIF counts in.
    const source = await played(page, fixtureBytes('anim.avif'), 'image/avif', [[32, 24]]);
    const gif = await played(page, animGif, 'image/gif', [[32, 24]]);
    expect(source.frames.map((frame) => frame.ms)).toEqual([200, 200, 200, 200, 200]);
    expect(gif.frames.map((frame) => frame.ms)).toEqual(source.frames.map((frame) => frame.ms));
    expect(gif.frames.map((frame) => frame.size)).toEqual(source.frames.map(() => [64, 48]));
    expect(gif.repeats).toBe(source.repeats);
    // Every frame holds its own picture: opaque, and within what 256 colours and dithering cost of the AVIF's.
    for (const [index, frame] of gif.frames.entries()) {
      // Not the first frame in Playwright's WebKit: the first frame a page's first ImageDecoder hands the
      // engine there is an empty picture, whatever the output (CLAUDE.md), and the GIF holds what it was given.
      if (browserName === 'webkit' && index === 0) continue;
      const [mine, theirs] = [frame.pixels[0], source.frames[index].pixels[0]];
      expect(mine[3], `frame ${index}: opaque`).toBe(255);
      for (const channel of [0, 1, 2])
        expect(Math.abs(mine[channel] - theirs[channel]), `frame ${index}: ${mine} for ${theirs}`).toBeLessThan(48);
    }
  });

  test('AC-120 a browser plays the GIF of an animation as often as its source, and shows nothing of the frame before through a see-through pixel', async ({
    page,
    browserName,
  }) => {
    const SIDE = 4;
    const solid = (colour: Rgba) => Uint8ClampedArray.from({ length: SIDE * SIDE * 4 }, (_, i) => colour[i % 4]);
    // An opaque red frame, then a blue one whose first pixel is see-through.
    const holed = solid([0, 0, 255, 255]);
    holed.set([0, 0, 0, 0], 0);
    const animation = async (plays: number) => {
      const writer = new GifWriter(SIDE, SIDE, { loops: plays, animated: true });
      writer.add(solid([255, 0, 0, 255]), 100);
      writer.add(holed, 100);
      return new Uint8Array(await writer.finish().arrayBuffer());
    };

    await page.goto('/avif-to-gif');
    const once = await played(page, await animation(1), 'image/gif', [
      [0, 0],
      [1, 1],
    ]);
    expect(once.frames.map((frame) => frame.pixels)).toEqual([
      [
        [255, 0, 0, 255],
        [255, 0, 0, 255],
      ],
      [
        [0, 0, 0, 0],
        [0, 0, 255, 255],
      ],
    ]);
    // ImageDecoder counts the repeats after the first play, and for ever is Infinity. Playwright's WebKit
    // counts the plays instead, and for ever is -1 (CLAUDE.md).
    const plays = (repeats: number) => (browserName !== 'webkit' ? repeats + 1 : repeats === -1 ? Infinity : repeats);
    expect(plays(once.repeats), 'played once').toBe(1);
    for (const [asked, times] of [
      [2, 2],
      [3, 3],
      [0, Infinity],
    ])
      expect(plays((await played(page, await animation(asked), 'image/gif')).repeats), `asked for ${asked}`).toBe(
        times,
      );
  });

  test('AC-128 /webp-to-gif, /png-to-webp and /jpg-to-webp convert in the browser', async ({ page }) => {
    await page.goto('/webp-to-gif');
    await addFiles(page, 'anim.webp');
    await settled(page, 1);
    const webpGif = await downloadNamed(page, 'anim.gif');
    expect(webpGif.subarray(0, 6).toString('ascii')).toBe('GIF89a');
    expect(webpGif[webpGif.length - 1]).toBe(0x3b);
    const gifPlayed = await played(page, webpGif, 'image/gif', [[32, 24]]);
    expect(gifPlayed.frames.length).toBeGreaterThan(1);
    expect(gifPlayed.frames[0].size).toEqual([64, 48]);

    await page.goto('/png-to-webp');
    await expect(page.getByRole('slider', { name: 'Quality' })).toHaveValue('85');
    await addFiles(page, 'still.png');
    await settled(page, 1);
    const pngWebp = await downloadNamed(page, 'still.webp');
    expect(pngWebp.subarray(0, 4).toString('ascii')).toBe('RIFF');
    expect(pngWebp.subarray(8, 12).toString('ascii')).toBe('WEBP');
    expect((await decoded(page, pngWebp, 'image/webp', [])).size).toEqual([64, 48]);

    await page.goto('/jpg-to-webp');
    await expect(page.getByRole('slider', { name: 'Quality' })).toHaveValue('85');
    await addFiles(page, 'photo.jfif');
    await settled(page, 1);
    const presetWebp = await downloadNamed(page, 'photo.webp');
    expect(presetWebp.subarray(0, 4).toString('ascii')).toBe('RIFF');
    expect(presetWebp.subarray(8, 12).toString('ascii')).toBe('WEBP');
    await setRange(page.getByRole('slider', { name: 'Quality' }), 40);
    await settled(page, 1);
    const lowWebp = await downloadNamed(page, 'photo.webp');
    expect(lowWebp.subarray(8, 12).toString('ascii')).toBe('WEBP');
    expect(lowWebp.length).toBeLessThan(presetWebp.length);
  });
});

test.describe('a converted file on a phone', () => {
  const PATHS = ['/avif-to-png', '/ja/avif-to-png', '/es/avif-to-png'];
  type Box = { x: number; y: number; width: number; height: number };
  const overlaps = (a: Box, b: Box) =>
    a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

  async function converted(page: Page, path: string, width: number): Promise<Locator> {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(path);
    await addFiles(page, 'photo.avif');
    const row = page.locator('.cv-list > li');
    await expect(row).toHaveAttribute('data-status', 'done', { timeout: 30_000 });
    return row;
  }

  for (const width of [360, 390])
    for (const path of PATHS)
      test(`AC-99 nothing in its row lies under its buttons or off the screen (${path}, ${width} px)`, async ({
        page,
      }) => {
        const row = await converted(page, path, width);
        const name = row.locator('.cv-name');
        await expect(name).toHaveText('photo.avif');
        expect(await name.evaluate((element) => element.scrollWidth <= element.clientWidth), 'name cut short').toBe(
          true,
        );
        const { texts, buttons } = await row.evaluate((li) => {
          const box = (element: Element) => {
            const { x, y, width, height } = element.getBoundingClientRect();
            return { x, y, width, height };
          };
          return {
            texts: [...li.querySelectorAll('.cv-name, .cv-meta > *, .cv-size > *')].map((element) => ({
              text: element.textContent ?? '',
              ...box(element),
            })),
            buttons: [...li.querySelectorAll('.cv-actions > *')].map(box),
          };
        });
        expect(texts.length).toBeGreaterThanOrEqual(4);
        expect(buttons).toHaveLength(2);
        for (const text of texts) {
          expect(text.x, `${text.text}: left edge`).toBeGreaterThanOrEqual(0);
          expect(text.x + text.width, `${text.text}: right edge`).toBeLessThanOrEqual(width);
          for (const button of buttons) expect(overlaps(text, button), `${text.text} under a button`).toBe(false);
        }
      });

  for (const path of PATHS)
    test(`AC-99 its row has no serious axe violation, target size included (${path}, 360 px)`, async ({
      page,
      browserName,
    }) => {
      test.skip(browserName === 'webkit', AXE_IN_WEBKIT);
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await converted(page, path, 360);
      const results = await axe(page).include('[data-tool]').analyze();
      expect(
        results.violations
          .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
          .map((violation) => `${violation.id} — ${violation.nodes.map((node) => node.target.join(' ')).join(', ')}`),
      ).toEqual([]);
    });
});
