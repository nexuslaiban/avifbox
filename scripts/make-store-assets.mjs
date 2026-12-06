// Renders the Chrome Web Store and Microsoft Edge Add-ons visual assets into extension/store-assets/:
//   - store-icon-128.png              128x128 RGBA (96x96 mark + 16px transparent margin, per CWS guidelines)
//   - edge-logo-300.png               300x300 RGB  (Edge Add-ons store logo)
//   - promo-small-440x280.png         440x280 RGB  (CWS & Edge small promo tile)
//   - promo-marquee-1400x560.png     1400x560 RGB  (CWS marquee promo tile)
//   - screenshot-1-context-menu.png  1280x800 RGB  (Hero: right-click context menu on an AVIF image)
//   - screenshot-2-local-conversion.png 1280x800 RGB (Formats, lossless JFIF rename, HDR tone-mapping, download)
//   - screenshot-3-privacy-and-errors.png 1280x800 RGB (Zero-upload privacy table + real notice.html window)
//
// Run: node scripts/make-store-assets.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { PNG } from 'pngjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'extension', 'store-assets');
mkdirSync(outDir, { recursive: true });

const require = createRequire(import.meta.url);
const fontB64 = (pkg, file) =>
  readFileSync(join(dirname(require.resolve(`${pkg}/package.json`)), 'files', file)).toString('base64');

const displayFont = fontB64(
  '@fontsource-variable/big-shoulders-display',
  'big-shoulders-display-latin-wght-normal.woff2',
);
const bodyFont = fontB64(
  '@fontsource-variable/atkinson-hyperlegible-next',
  'atkinson-hyperlegible-next-latin-wght-normal.woff2',
);
const monoFont = fontB64(
  '@fontsource-variable/atkinson-hyperlegible-mono',
  'atkinson-hyperlegible-mono-latin-wght-normal.woff2',
);

const faviconSvg = readFileSync(join(root, 'public', 'favicon.svg'), 'utf8');
const sampleDataUrl = (name) =>
  `data:image/png;base64,${readFileSync(join(root, 'public', 'samples', name)).toString('base64')}`;
const photoDataUrl = sampleDataUrl('photo.png');
const transparentDataUrl = sampleDataUrl('transparent.png');
const animatedDataUrl = sampleDataUrl('animated.png');
const icon16DataUrl = `data:image/png;base64,${readFileSync(join(root, 'extension', 'public', 'icons', '16.png')).toString('base64')}`;

const brandCubeSvg = (size) =>
  `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true">` +
  `<path d="M3 10.5 16 4l13 6.5v11L16 28 3 21.5z" fill="#c8330f" stroke="#1b1712" stroke-width="2.4" stroke-linejoin="round"/>` +
  `<path d="M3 10.5 16 17l13-6.5M16 17v11" fill="none" stroke="#1b1712" stroke-width="2.4" stroke-linejoin="round"/></svg>`;

const baseCss = `
  @font-face { font-family: 'Display'; src: url(data:font/woff2;base64,${displayFont}) format('woff2'); font-weight: 100 900; }
  @font-face { font-family: 'Body'; src: url(data:font/woff2;base64,${bodyFont}) format('woff2'); font-weight: 200 800; }
  @font-face { font-family: 'Mono'; src: url(data:font/woff2;base64,${monoFont}) format('woff2'); font-weight: 200 800; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #d8c49c; color: #1b1712; font-family: 'Body', sans-serif; -webkit-font-smoothing: antialiased; }
  .tape { height: 16px; background: repeating-linear-gradient(-45deg, #1b1712 0 18px, #c8330f 18px 36px); border-bottom: 2px solid #1b1712; }
  .brand { display: inline-flex; align-items: center; gap: 10px; font: 900 34px/1 'Display', sans-serif; letter-spacing: 0.03em; text-transform: uppercase; }
  .brand b { color: #c8330f; font-weight: 900; }
  .stamp {
    display: inline-block; border: 4px double #a62a0c; color: #a62a0c; border-radius: 6px;
    padding: 8px 16px 6px; font: 900 34px/1 'Display', sans-serif; letter-spacing: 0.08em; text-transform: uppercase;
    transform: rotate(-4deg);
  }
  .label-bar {
    display: inline-flex; align-items: stretch; border: 2px solid #1b1712; background: #fffaf0;
    font-family: 'Mono', monospace; box-shadow: 3px 3px 0 #1b1712;
  }
  .label-bar span { display: flex; flex-direction: column; padding: 6px 12px; border-right: 1.5px solid #1b1712; }
  .label-bar span:last-child { border-right: 0; }
  .label-bar small { font-size: 10px; letter-spacing: 0.08em; text-transform: uppercase; color: #564d40; }
  .label-bar strong { font-size: 13px; letter-spacing: 0.04em; text-transform: uppercase; margin-top: 2px; }
  .card { background: #fffaf0; border: 2px solid #1b1712; box-shadow: 4px 4px 0 #1b1712; }
`;

/** Re-encodes a Playwright screenshot as a strict 24-bit opaque RGB PNG (no alpha channel), as CWS requires. */
function toRgbPng(buffer) {
  const src = PNG.sync.read(buffer);
  const out = new PNG({ width: src.width, height: src.height, colorType: 2, inputHasAlpha: true });
  out.data = src.data;
  return PNG.sync.write(out, { colorType: 2 });
}

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });

async function renderRgb(filename, width, height, html) {
  await page.setViewportSize({ width, height });
  await page.setContent(
    `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss}</style></head><body>${html}</body></html>`,
  );
  await page.evaluate(() => document.fonts.ready);
  const shot = await page.screenshot({ type: 'png' });
  const rgb = toRgbPng(shot);
  writeFileSync(join(outDir, filename), rgb);
  const parsed = PNG.sync.read(rgb);
  console.log(`wrote ${filename} (${parsed.width}x${parsed.height}, ${rgb.length} bytes, alpha=${parsed.alpha})`);
}

// 1. Store Icon (128x128 RGBA with 16px transparent padding around a 96x96 mark, per CWS guidelines)
{
  await page.setViewportSize({ width: 128, height: 128 });
  await page.setContent(
    `<style>html,body{margin:0;width:128px;height:128px;background:transparent;display:grid;place-items:center}
      .tile{width:96px;height:96px;border-radius:14px;overflow:hidden;box-shadow:0 2px 6px rgba(27,23,18,.22)}
      .tile svg{display:block;width:96px;height:96px}</style>
    <div class="tile">${faviconSvg}</div>`,
  );
  const shot = await page.screenshot({ type: 'png', omitBackground: true });
  writeFileSync(join(outDir, 'store-icon-128.png'), shot);
  const parsed = PNG.sync.read(shot);
  console.log(
    `wrote store-icon-128.png (${parsed.width}x${parsed.height}, ${shot.length} bytes, alpha=${parsed.alpha})`,
  );
}

// 2. Edge Add-ons Store Logo (300x300 RGB)
{
  await page.setViewportSize({ width: 300, height: 300 });
  await page.setContent(`<style>html,body{margin:0}svg{display:block;width:300px;height:300px}</style>${faviconSvg}`);
  const rgb = toRgbPng(await page.screenshot({ type: 'png' }));
  writeFileSync(join(outDir, 'edge-logo-300.png'), rgb);
  const parsed = PNG.sync.read(rgb);
  console.log(`wrote edge-logo-300.png (${parsed.width}x${parsed.height}, ${rgb.length} bytes, alpha=${parsed.alpha})`);
}

// 3. Small Promo Tile (440x280 RGB)
await renderRgb(
  'promo-small-440x280.png',
  440,
  280,
  `<style>
    .wrap { height: calc(100% - 14px); padding: 20px 26px 22px; display: flex; flex-direction: column; justify-content: space-between; position: relative; }
    .tape { height: 14px; }
    .brand { font-size: 26px; gap: 8px; }
    h1 { font: 900 58px/0.88 'Display', sans-serif; text-transform: uppercase; letter-spacing: -0.005em; margin-top: 8px; }
    h1 em { font-style: normal; color: #c8330f; }
    .sub { font: 700 13px/1.35 'Mono', monospace; letter-spacing: 0.05em; text-transform: uppercase; color: #1b1712; }
    .stamp { position: absolute; right: 20px; bottom: 48px; font-size: 22px; padding: 5px 11px 4px; border-width: 3px; }
  </style>
  <div class="tape"></div>
  <div class="wrap">
    <div>
      <div class="brand">${brandCubeSvg(28)}<span>AVIF<b>BOX</b></span></div>
      <h1>Save Image as<br><em>PNG</em> or <em>JPG</em></h1>
    </div>
    <p class="sub">Right-click · AVIF · WebP · JFIF</p>
    <div class="stamp">NO UPLOAD</div>
  </div>`,
);

// 4. Marquee Promo Tile (1400x560 RGB)
await renderRgb(
  'promo-marquee-1400x560.png',
  1400,
  560,
  `<style>
    .tape { height: 20px; }
    .grid { height: calc(100% - 20px); padding: 40px 64px; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 48px; align-items: center; }
    .brand { font-size: 42px; gap: 12px; }
    h1 { font: 900 112px/0.86 'Display', sans-serif; text-transform: uppercase; margin: 18px 0 20px; letter-spacing: -0.005em; }
    h1 em { font-style: normal; color: #c8330f; }
    .pills { display: flex; gap: 12px; flex-wrap: wrap; }
    .pill { border: 2px solid #1b1712; background: #fffaf0; padding: 7px 14px; font: 700 15px/1 'Mono', monospace; text-transform: uppercase; letter-spacing: 0.05em; box-shadow: 3px 3px 0 #1b1712; }
    .stage { position: relative; height: 420px; }
    .photo-card { position: absolute; left: 0; top: 10px; width: 420px; padding: 14px; background: #fffaf0; border: 2px solid #1b1712; box-shadow: 6px 6px 0 #1b1712; }
    .photo-card img { display: block; width: 100%; height: 260px; object-fit: cover; border: 1.5px solid #1b1712; }
    .photo-meta { display: flex; justify-content: space-between; margin-top: 10px; font: 700 13px/1 'Mono', monospace; color: #564d40; }
    .ctx {
      position: absolute; left: 145px; top: 132px; width: 258px; background: #ffffff;
      border: 1px solid #d2d6dc; border-radius: 10px; box-shadow: 0 14px 32px rgba(0,0,0,0.22);
      padding: 6px 0; font: 400 14px/1.3 system-ui, 'Segoe UI', Arial, sans-serif; color: #1f1f1f;
    }
    .ctx-row { display: flex; align-items: center; justify-content: space-between; padding: 8px 14px; gap: 8px; }
    .ctx-row.dim { color: #5f6368; }
    .ctx-row.active { background: #e8f0fe; color: #174ea6; font-weight: 600; }
    .ctx-row .left { display: flex; align-items: center; gap: 9px; }
    .ctx-row img { width: 16px; height: 16px; display: block; border-radius: 2px; }
    .ctx-sep { height: 1px; background: #e8eaed; margin: 4px 0; }
    .subctx {
      position: absolute; left: 400px; top: 204px; width: 112px; background: #ffffff;
      border: 1px solid #d2d6dc; border-radius: 10px; box-shadow: 0 14px 32px rgba(0,0,0,0.24);
      padding: 6px 0; font: 500 14px/1.3 system-ui, 'Segoe UI', Arial, sans-serif; color: #1f1f1f;
    }
    .subctx .ctx-row { padding: 8px 16px; }
    .stamp { position: absolute; right: 0; bottom: 0; font-size: 36px; padding: 8px 18px 6px; }
  </style>
  <div class="tape"></div>
  <div class="grid">
    <div>
      <div class="brand">${brandCubeSvg(44)}<span>AVIF<b>BOX</b></span></div>
      <h1>Right-click.<br>Save as <em>PNG</em><br>or <em>JPG</em>.</h1>
      <div class="pills">
        <span class="pill">AVIF · WebP · JFIF</span>
        <span class="pill">Converted Locally</span>
        <span class="pill">Open Source</span>
      </div>
    </div>
    <div class="stage">
      <div class="photo-card">
        <img src="${photoDataUrl}" alt="" />
        <div class="photo-meta"><span>earthrise.avif</span><span>image/avif</span></div>
      </div>
      <div class="ctx">
        <div class="ctx-row dim"><span>Open image in new tab</span></div>
        <div class="ctx-row dim"><span>Save image as…</span></div>
        <div class="ctx-row dim"><span>Copy image</span></div>
        <div class="ctx-sep"></div>
        <div class="ctx-row active">
          <span class="left"><img src="${icon16DataUrl}" alt="" />Save image as PNG or JPG</span>
          <span>▸</span>
        </div>
      </div>
      <div class="subctx">
        <div class="ctx-row active"><span>PNG</span></div>
        <div class="ctx-row"><span>JPG</span></div>
      </div>
      <div class="stamp">NO UPLOAD</div>
    </div>
  </div>`,
);

// 5. Screenshot 1 (1280x800 RGB) — Right-click context menu in action
await renderRgb(
  'screenshot-1-context-menu.png',
  1280,
  800,
  `<style>
    .shell { height: calc(100% - 16px); padding: 40px 54px; display: grid; grid-template-columns: 410px 1fr; gap: 44px; align-items: center; }
    .brand { font-size: 34px; margin-bottom: 18px; }
    h1 { font: 900 84px/0.86 'Display', sans-serif; text-transform: uppercase; letter-spacing: -0.005em; margin: 18px 0 18px; }
    h1 em { font-style: normal; color: #c8330f; }
    .lede { font-size: 18px; line-height: 1.5; color: #2b251d; margin-bottom: 26px; }
    .steps { list-style: none; display: grid; gap: 12px; }
    .steps li { display: grid; grid-template-columns: 44px 1fr; align-items: center; gap: 12px; padding: 12px 14px; background: #fffaf0; border: 2px solid #1b1712; box-shadow: 3px 3px 0 #1b1712; }
    .steps .no { font: 900 32px/1 'Display', sans-serif; color: #c8330f; text-align: center; }
    .steps strong { display: block; font-size: 15px; font-weight: 700; }
    .steps span { display: block; font-size: 13px; color: #564d40; margin-top: 2px; }

    /* Browser frame */
    .browser { height: 672px; background: #ffffff; border: 2px solid #1b1712; box-shadow: 8px 8px 0 #1b1712; display: flex; flex-direction: column; overflow: hidden; position: relative; }
    .chrome-top { background: #dee1e6; padding: 10px 14px 0; display: flex; align-items: center; gap: 10px; }
    .dots { display: flex; gap: 7px; padding-bottom: 10px; }
    .dots i { width: 11px; height: 11px; border-radius: 50%; background: #b5bac2; display: block; }
    .tab { background: #ffffff; padding: 8px 18px; border-radius: 8px 8px 0 0; font: 500 13px/1 system-ui, Arial, sans-serif; color: #202124; display: flex; align-items: center; gap: 8px; }
    .bar { background: #ffffff; padding: 8px 14px; border-bottom: 1px solid #e0e3e7; display: flex; align-items: center; gap: 10px; }
    .url { flex: 1; background: #f1f3f4; border-radius: 16px; padding: 6px 14px; font: 400 13px/1.2 system-ui, Arial, sans-serif; color: #3c4043; }
    .ext-chip { display: flex; align-items: center; gap: 6px; padding: 4px 8px; border-radius: 6px; background: #f1f3f4; font: 600 11px/1 'Mono', monospace; color: #1b1712; }
    .ext-chip img { width: 16px; height: 16px; border-radius: 2px; }
    .page-body { flex: 1; padding: 28px 34px; background: #faf9f6; position: relative; }
    .article-kicker { font: 700 11px/1 'Mono', monospace; letter-spacing: 0.08em; text-transform: uppercase; color: #564d40; margin-bottom: 8px; }
    .article-title { font: 700 26px/1.2 'Body', sans-serif; color: #1b1712; margin-bottom: 16px; }
    .figure { border: 1.5px solid #d5cfc4; background: #ffffff; padding: 10px; width: 460px; }
    .figure img { display: block; width: 100%; height: 300px; object-fit: cover; }
    .figure figcaption { display: flex; justify-content: space-between; margin-top: 8px; font: 400 12px/1.3 'Mono', monospace; color: #564d40; }
    .badge-avif { background: #1b1712; color: #fffaf0; padding: 2px 7px; font-weight: 700; }
    .article-p { margin-top: 16px; font-size: 14px; line-height: 1.6; color: #564d40; max-width: 540px; }

    /* Context menu */
    .ctx {
      position: absolute; left: 215px; top: 196px; width: 274px; background: #ffffff;
      border: 1px solid #d2d6dc; border-radius: 10px; box-shadow: 0 14px 34px rgba(0,0,0,0.22);
      padding: 6px 0; font: 400 14px/1.3 system-ui, 'Segoe UI', Arial, sans-serif; color: #1f1f1f; z-index: 2;
    }
    .ctx-row { display: flex; align-items: center; justify-content: space-between; padding: 8px 14px; gap: 8px; }
    .ctx-row.dim { color: #5f6368; }
    .ctx-row.active { background: #e8f0fe; color: #174ea6; font-weight: 600; }
    .ctx-row .left { display: flex; align-items: center; gap: 9px; }
    .ctx-row img { width: 16px; height: 16px; display: block; border-radius: 2px; }
    .ctx-sep { height: 1px; background: #e8eaed; margin: 4px 0; }
    .subctx {
      position: absolute; left: 486px; top: 302px; width: 138px; background: #ffffff;
      border: 1px solid #d2d6dc; border-radius: 10px; box-shadow: 0 14px 34px rgba(0,0,0,0.25);
      padding: 6px 0; font: 500 14px/1.3 system-ui, 'Segoe UI', Arial, sans-serif; color: #1f1f1f; z-index: 3;
    }
    .subctx .ctx-row { padding: 9px 16px; }
    .cursor {
      position: absolute; left: 575px; top: 325px; z-index: 4; width: 22px; height: 22px;
      filter: drop-shadow(0 2px 3px rgba(0,0,0,0.35));
    }
    .callout {
      position: absolute; right: 24px; bottom: 22px; background: #1b1712; color: #fffaf0;
      padding: 10px 14px; font: 700 13px/1.35 'Mono', monospace; border-left: 5px solid #c8330f;
      box-shadow: 4px 4px 0 rgba(27,23,18,0.25);
    }
  </style>
  <div class="tape"></div>
  <div class="shell">
    <div>
      <div class="brand">${brandCubeSvg(36)}<span>AVIF<b>BOX</b></span></div>
      <div class="label-bar">
        <span><small>From</small><strong>.AVIF .WEBP .JFIF</strong></span>
        <span><small>To</small><strong>.PNG .JPG</strong></span>
      </div>
      <h1>Right-click.<br>Save as <em>PNG</em><br>or <em>JPG</em>.</h1>
      <p class="lede">Turn web images that older apps reject into standard PNG or JPG files — decoded and encoded locally in your browser.</p>
      <ol class="steps">
        <li><span class="no">01</span><div><strong>Right-click any image</strong><span>Works on AVIF, WebP, JFIF, JPEG and PNG.</span></div></li>
        <li><span class="no">02</span><div><strong>Choose PNG or JPG</strong><span>One menu item, no tabs opened, no queue.</span></div></li>
        <li><span class="no">03</span><div><strong>Saved through Chrome</strong><span>Keeps the filename with the new extension.</span></div></li>
      </ol>
    </div>

    <div class="browser">
      <div class="chrome-top">
        <div class="dots"><i></i><i></i><i></i></div>
        <div class="tab">Apollo 8 — Earthrise Archive</div>
      </div>
      <div class="bar">
        <div class="url">https://archive.example/apollo-8/earthrise</div>
        <div class="ext-chip"><img src="${icon16DataUrl}" alt="" />AVIFBox</div>
      </div>
      <div class="page-body">
        <p class="article-kicker">Photograph · December 1968</p>
        <h2 class="article-title">Earthrise over the lunar horizon</h2>
        <figure class="figure">
          <img src="${photoDataUrl}" alt="" />
          <figcaption><span>earthrise.avif · 640 × 640</span><span class="badge-avif">AVIF</span></figcaption>
        </figure>
        <p class="article-p">Websites increasingly serve photographs as AVIF or WebP to save bandwidth. Right-click to save directly as PNG or JPG without uploading the file anywhere.</p>

        <div class="ctx">
          <div class="ctx-row dim"><span>Open image in new tab</span></div>
          <div class="ctx-row dim"><span>Save image as…</span></div>
          <div class="ctx-row dim"><span>Copy image</span></div>
          <div class="ctx-row dim"><span>Copy image address</span></div>
          <div class="ctx-sep"></div>
          <div class="ctx-row active">
            <span class="left"><img src="${icon16DataUrl}" alt="" />Save image as PNG or JPG</span>
            <span>▸</span>
          </div>
          <div class="ctx-sep"></div>
          <div class="ctx-row dim"><span>Inspect</span></div>
        </div>

        <div class="subctx">
          <div class="ctx-row active"><span>PNG</span></div>
          <div class="ctx-row"><span>JPG</span></div>
        </div>

        <svg class="cursor" viewBox="0 0 24 24"><path d="M4 2l15 11-6.5 1.2L15.5 21l-2.6 1.2-3-6.8L5 19z" fill="#1b1712" stroke="#ffffff" stroke-width="1.8" stroke-linejoin="round"/></svg>

        <div class="callout">CONVERTED ON YOUR DEVICE · ZERO UPLOAD</div>
      </div>
    </div>
  </div>`,
);

// 6. Screenshot 2 (1280x800 RGB) — Formats, HDR, Lossless JFIF & Chrome Downloads
await renderRgb(
  'screenshot-2-local-conversion.png',
  1280,
  800,
  `<style>
    .shell { height: calc(100% - 16px); padding: 28px 54px 36px; display: flex; flex-direction: column; gap: 22px; }
    .top { display: flex; justify-content: space-between; align-items: flex-end; gap: 28px; }
    .brand { font-size: 28px; margin-bottom: 8px; }
    h1 { font: 900 62px/0.92 'Display', sans-serif; text-transform: uppercase; letter-spacing: -0.005em; white-space: nowrap; }
    h1 em { font-style: normal; color: #c8330f; }
    .main { display: grid; grid-template-columns: 446px 1fr; gap: 28px; align-items: stretch; flex: 1; min-height: 0; }
    .left { display: flex; flex-direction: column; justify-content: space-between; gap: 18px; }
    .dl-panel { background: #ffffff; border: 2px solid #1b1712; box-shadow: 6px 6px 0 #1b1712; padding: 18px 20px; flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
    .dl-head { display: flex; justify-content: space-between; align-items: center; padding-bottom: 12px; border-bottom: 1.5px solid #e0e3e7; font: 700 12px/1 'Mono', monospace; text-transform: uppercase; color: #564d40; }
    .dl-list { display: grid; gap: 12px; margin-top: 14px; }
    .dl-item { display: grid; grid-template-columns: 54px 1fr auto; gap: 12px; align-items: center; padding: 10px 12px; background: #faf9f6; border: 1.5px solid #d5cfc4; }
    .dl-thumb { width: 54px; height: 54px; border: 1px solid #1b1712; overflow: hidden; background: repeating-conic-gradient(#e5dfd3 0% 25%, #ffffff 0% 50%) 50% / 12px 12px; }
    .dl-thumb img { width: 54px; height: 54px; object-fit: cover; display: block; }
    .dl-name { font: 700 16px/1.2 'Body', sans-serif; color: #1b1712; }
    .dl-meta { font: 400 12px/1.35 'Mono', monospace; color: #564d40; margin-top: 3px; }
    .dl-ok { background: #1b1712; color: #fffaf0; padding: 5px 9px; font: 700 11px/1 'Mono', monospace; text-transform: uppercase; }
    .pipe { background: #fffaf0; border: 2px solid #1b1712; box-shadow: 4px 4px 0 #1b1712; padding: 16px 18px; }
    .pipe-kicker { font: 700 11px/1 'Mono', monospace; text-transform: uppercase; letter-spacing: 0.08em; color: #c8330f; margin-bottom: 10px; }
    .pipe-row { display: grid; grid-template-columns: 1fr auto 1fr auto 1fr; align-items: center; gap: 8px; text-align: center; }
    .pipe-box { border: 1.5px solid #1b1712; background: #f3ead8; padding: 10px 6px; font: 700 12px/1.3 'Mono', monospace; text-transform: uppercase; }
    .pipe-arrow { font: 900 18px/1 'Mono', monospace; color: #c8330f; }

    .grid { display: grid; grid-template-columns: 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 18px; }
    .feat { background: #fffaf0; border: 2px solid #1b1712; box-shadow: 4px 4px 0 #1b1712; padding: 18px 20px; display: flex; flex-direction: column; justify-content: space-between; }
    .feat-no { display: inline-block; font: 700 11px/1 'Mono', monospace; color: #c8330f; border: 2px solid #c8330f; padding: 3px 6px; margin-bottom: 10px; }
    .feat h2 { font: 900 29px/0.96 'Display', sans-serif; text-transform: uppercase; letter-spacing: 0.01em; margin-bottom: 8px; }
    .feat p { font-size: 14.5px; line-height: 1.48; color: #362f26; }
    .feat-tag { margin-top: 12px; padding-top: 10px; border-top: 1.5px dashed #b9aa8d; font: 700 11px/1.25 'Mono', monospace; text-transform: uppercase; color: #564d40; }
  </style>
  <div class="tape"></div>
  <div class="shell">
    <div class="top">
      <div>
        <div class="brand">${brandCubeSvg(30)}<span>AVIF<b>BOX</b></span></div>
        <h1>Modern formats, saved <em>cleanly</em></h1>
      </div>
      <div class="label-bar">
        <span><small>Engine</small><strong>Browser + libavif WASM</strong></span>
        <span><small>Limit</small><strong>Up to 50 MB / image</strong></span>
      </div>
    </div>

    <div class="main">
      <div class="left">
        <div class="dl-panel">
          <div class="dl-head"><span>Chrome Downloads</span><span>Local conversion</span></div>
          <div class="dl-list">
            <div class="dl-item">
              <div class="dl-thumb"><img src="${photoDataUrl}" alt="" /></div>
              <div>
                <div class="dl-name">earthrise.png</div>
                <div class="dl-meta">from earthrise.avif · lossless PNG</div>
              </div>
              <span class="dl-ok">Saved</span>
            </div>
            <div class="dl-item">
              <div class="dl-thumb"><img src="${transparentDataUrl}" alt="" /></div>
              <div>
                <div class="dl-name">fragile-stamp.png</div>
                <div class="dl-meta">from fragile-stamp.webp · alpha kept</div>
              </div>
              <span class="dl-ok">Saved</span>
            </div>
            <div class="dl-item">
              <div class="dl-thumb"><img src="${animatedDataUrl}" alt="" /></div>
              <div>
                <div class="dl-name">conveyor.jpg</div>
                <div class="dl-meta">from conveyor.jfif · lossless rename</div>
              </div>
              <span class="dl-ok">Saved</span>
            </div>
          </div>
          <div style="margin-top: 14px; font: 400 12px/1.4 'Mono', monospace; color: #564d40;">
            Saved directly through Chrome’s download manager.
          </div>
        </div>

        <div class="pipe">
          <div class="pipe-kicker">How every save runs on your device</div>
          <div class="pipe-row">
            <div class="pipe-box">1. Fetch<br>image</div>
            <div class="pipe-arrow">→</div>
            <div class="pipe-box">2. Local<br>worker</div>
            <div class="pipe-arrow">→</div>
            <div class="pipe-box">3. Chrome<br>download</div>
          </div>
        </div>
      </div>

      <div class="grid">
        <div class="feat">
          <div>
            <span class="feat-no">№ 01</span>
            <h2>AVIF &amp; WebP to PNG / JPG</h2>
            <p>Keeps full alpha transparency when saving as PNG, and fills transparent areas cleanly with white when saving as JPG.</p>
          </div>
          <div class="feat-tag">Opens in Photoshop, Word &amp; older apps</div>
        </div>
        <div class="feat">
          <div>
            <span class="feat-no">№ 02</span>
            <h2>Lossless JFIF to JPG</h2>
            <p>A .jfif file is already a JPEG. Choosing JPG renames it byte-for-byte with zero re-encoding and zero generation loss.</p>
          </div>
          <div class="feat-tag">Identical pixels · instant save</div>
        </div>
        <div class="feat">
          <div>
            <span class="feat-no">№ 03</span>
            <h2>HDR AVIF tone-mapped</h2>
            <p>10-bit and 12-bit HDR (PQ / HLG) AVIF images decode through bundled WebAssembly libavif and tone-map cleanly to SDR.</p>
          </div>
          <div class="feat-tag">No clipped or washed-out highlights</div>
        </div>
        <div class="feat">
          <div>
            <span class="feat-no">№ 04</span>
            <h2>Clean filenames</h2>
            <p>Preserves the image’s original name with the new .png or .jpg extension and honours Chrome’s “Ask where to save” setting.</p>
          </div>
          <div class="feat-tag">Animated images save their first frame</div>
        </div>
      </div>
    </div>
  </div>`,
);

// 7. Screenshot 3 (1280x800 RGB) — Privacy & Real failure window (extension/notice.html)
await renderRgb(
  'screenshot-3-privacy-and-errors.png',
  1280,
  800,
  `<style>
    .shell { height: calc(100% - 16px); padding: 40px 54px; display: grid; grid-template-columns: 1.05fr 0.95fr; gap: 46px; align-items: center; }
    .brand { font-size: 32px; margin-bottom: 14px; }
    h1 { font: 900 76px/0.88 'Display', sans-serif; text-transform: uppercase; letter-spacing: -0.005em; margin-bottom: 20px; }
    h1 em { font-style: normal; color: #c8330f; }
    .slip { border: 2px solid #1b1712; background: #fffaf0; box-shadow: 5px 5px 0 #1b1712; }
    .slip-cap { padding: 10px 16px; border-bottom: 2px solid #1b1712; font: 700 12px/1.2 'Mono', monospace; letter-spacing: 0.07em; text-transform: uppercase; color: #564d40; background: #f3ead8; }
    .slip table { width: 100%; border-collapse: collapse; font-size: 15px; line-height: 1.45; }
    .slip th, .slip td { text-align: left; vertical-align: top; padding: 13px 16px; border-bottom: 1.5px dashed #c7b89c; }
    .slip tr:last-child th, .slip tr:last-child td { border-bottom: 0; }
    .slip th { width: 30%; font: 700 12px/1.5 'Mono', monospace; text-transform: uppercase; letter-spacing: 0.05em; color: #564d40; }
    .slip td { color: #1b1712; }

    .right { display: flex; flex-direction: column; align-items: center; gap: 22px; }
    /* Faithful Chrome popup window framing the real extension/notice.html */
    .popup { width: 464px; border: 2px solid #1b1712; box-shadow: 8px 8px 0 #1b1712; background: #f3ead8; overflow: hidden; }
    .popup-chrome { background: #dee1e6; padding: 9px 14px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #c5c9d0; font: 500 12px/1 system-ui, Arial, sans-serif; color: #202124; }
    .popup-chrome .title { display: flex; align-items: center; gap: 8px; }
    .popup-chrome img { width: 14px; height: 14px; border-radius: 2px; }
    .popup-body { border-top: 6px solid #c8330f; padding: 22px 24px 26px; font: 15px/1.45 system-ui, 'Segoe UI', Roboto, Arial, sans-serif; color: #1b1712; }
    .popup-body h2 { font-size: 20px; line-height: 1.2; margin-bottom: 10px; font-weight: 700; }
    .popup-body .fail { font-weight: 600; margin-bottom: 12px; }
    .popup-body .advice { color: #564d40; margin-bottom: 16px; }
    .popup-body .advice u { color: #1b1712; text-underline-offset: 2px; }
    .popup-btn { display: inline-block; padding: 7px 20px; border: 2px solid #1b1712; background: #fffaf0; box-shadow: 3px 3px 0 #1b1712; font-weight: 700; font-size: 14px; }
    .caption-card { width: 464px; background: #fffaf0; border: 2px solid #1b1712; box-shadow: 4px 4px 0 #1b1712; padding: 16px 20px; }
    .caption-card strong { display: block; font: 700 12px/1.2 'Mono', monospace; text-transform: uppercase; letter-spacing: 0.06em; color: #c8330f; margin-bottom: 6px; }
    .caption-card p { font-size: 15px; line-height: 1.45; color: #2b251d; }
    .stamp { align-self: flex-end; font-size: 28px; padding: 6px 14px 5px; }
  </style>
  <div class="tape"></div>
  <div class="shell">
    <div>
      <div class="brand">${brandCubeSvg(34)}<span>AVIF<b>BOX</b></span></div>
      <h1>Zero upload.<br><em>Zero</em> tracking.</h1>
      <div class="slip">
        <div class="slip-cap">Privacy &amp; architecture — verifiable in source</div>
        <table>
          <tbody>
            <tr><th>Network</th><td>Fetches only the image you clicked. Never sends images or URLs to avifbox.com or any third party.</td></tr>
            <tr><th>Tracking</th><td>No analytics, no cookies, no browser storage and no ads.</td></tr>
            <tr><th>Pages</th><td>Zero content scripts — never injects code or reads page content.</td></tr>
            <tr><th>Memory</th><td>Temporary offscreen worker closes itself 60 seconds after finishing.</td></tr>
            <tr><th>Incognito</th><td>Disabled in private windows so cookies are never mixed.</td></tr>
            <tr><th>Source code</th><td>Open source under AGPL-3.0 · github.com/nexuslaiban/avifbox</td></tr>
          </tbody>
        </table>
      </div>
    </div>

    <div class="right">
      <div class="popup">
        <div class="popup-chrome">
          <span class="title"><img src="${icon16DataUrl}" alt="" />This image was not saved – AVIFBox</span>
          <span>✕</span>
        </div>
        <div class="popup-body">
          <h2>This image was not saved</h2>
          <p class="fail">Could not fetch this image: the site answered 404.</p>
          <p class="advice">You can still save it with the browser’s own “Save image as…”. AVIF, WebP, JPG and PNG files can be converted at <u>avifbox.com</u>.</p>
          <span class="popup-btn">Close</span>
        </div>
      </div>

      <div class="caption-card">
        <strong>Never fails silently</strong>
        <p>If a server refuses a request, a file exceeds 50 MB or an image is damaged, AVIFBox opens this small local window and tells you why.</p>
      </div>

      <div class="stamp">OPEN SOURCE</div>
    </div>
  </div>`,
);

await browser.close();
