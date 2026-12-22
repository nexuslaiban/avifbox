import { PRIVACY_FAQ } from './site';
import { cite } from './sources';
import type { ExtensionCopy } from './types';

export const extension: ExtensionCopy = {
  title: 'Save AVIF as PNG or JPG — Chrome Extension | AVIFBox',
  description:
    'Right-click any AVIF, WebP or JFIF image in Chrome and save it as PNG or JPG locally. Open-source MV3 extension, no uploads, no content scripts.',
  h1: 'Save AVIF as PNG or JPG — <em>Chrome extension</em>',
  lede: 'Right-click any AVIF, WebP or JFIF image on a web page and save it straight to your Downloads folder as PNG or JPG. Runs locally with the exact same open-source engine as avifbox.com.',
  label: { kind: 'Extension', name: 'Chrome MV3', platform: 'On your device' },
  statusTitle: 'Install the extension',
  statusBody: [
    `<strong>AVIFBox – Save image as PNG or JPG</strong> is available in the ${cite('chromeWebStore', 'Chrome Web Store')}.`,
    `You can also install it from ${cite('extensionReleases', 'GitHub Releases')} (unpacked zip, Manifest V3, Chrome 116+) or audit every line of code in the ${cite('sourceCode', 'AGPL-3.0 repository')}.`,
  ],
  howToTitle: 'How it works once installed',
  steps: [
    {
      title: 'Right-click any image on a page',
      body: 'Hover over any AVIF, WebP, JFIF, PNG or JPG image on a website and open Chrome’s context menu.',
    },
    {
      title: 'Pick Save image as PNG or JPG',
      body: 'Choose <strong>PNG</strong> for lossless pixels and transparency, or <strong>JPG</strong> for a smaller photo accepted by every app.',
    },
    {
      title: 'Converted on your device and saved',
      body: 'The extension fetches only the clicked image, converts it locally in an offscreen document and hands it to Chrome’s download manager under its own filename with the new extension.',
    },
  ],
  installTitle: 'Load the GitHub Release zip in Chrome (4 steps)',
  installSteps: [
    {
      title: 'Download the zip from GitHub Releases',
      body: `Grab the latest <code>avifbox-extension-*.zip</code> archive from ${cite('extensionReleases', 'GitHub Releases')} and unzip it into a folder you will keep.`,
    },
    {
      title: 'Open Chrome extensions',
      body: 'Go to <code>chrome://extensions</code> (or <code>edge://extensions</code> in Microsoft Edge) and switch on <strong>Developer mode</strong> in the top-right corner.',
    },
    {
      title: 'Choose Load unpacked',
      body: 'Click <strong>Load unpacked</strong> and pick the unzipped folder containing <code>manifest.json</code>.',
    },
    {
      title: 'Right-click any image to test',
      body: 'Open any site that serves AVIF or WebP images, right-click a picture and choose <strong>Save image as PNG or JPG</strong>.',
    },
  ],
  permissionsTitle: 'Permissions, explained plainly',
  permissionsLabel: 'Browser permissions requested by the AVIFBox extension',
  permissionsCaption: 'Every permission in manifest.json and why it is needed',
  permissionsColumns: ['Manifest entry', 'Why the extension asks for it'],
  permissions: [
    ['contextMenus', 'Adds the “Save image as PNG or JPG” item to the right-click menu on images.'],
    ['downloads', 'Hands the converted PNG or JPG to Chrome’s download manager with the image’s own name.'],
    [
      'offscreen',
      'Runs the converter in a short-lived hidden document, because Manifest V3 service workers have no Worker or ImageDecoder.',
    ],
    [
      'host_permissions: <all_urls>',
      'Images are usually hosted on a different CDN domain than the page you are reading; Chrome requires host access to fetch the clicked image bytes.',
    ],
    [
      "'wasm-unsafe-eval' (CSP)",
      'Allows the bundled WebAssembly libavif decoder to decode 10/12-bit HDR AVIF images locally.',
    ],
    [
      'incognito: not_allowed',
      'Disabled in private windows by design so private-window images never mix with normal session cookies.',
    ],
  ],
  sections: [
    {
      id: 'privacy',
      title: 'No content scripts, no tracking, no uploads',
      body: [
        'The extension injects <strong>no content scripts</strong> into the pages you browse, stores nothing in browser storage and talks to no server of ours. The only network request it ever makes is fetching the specific image you right-clicked, and the conversion happens completely on your device.',
        `Read the dedicated extension disclosure in our <a href="/privacy#extension">privacy policy</a>, or inspect the Manifest V3 build directly on ${cite('sourceCode', 'GitHub')}.`,
      ],
    },
    {
      id: 'formats',
      title: 'What it handles — and when to use the web converter',
      body: [
        'The right-click menu converts AVIF (including 10- and 12-bit HDR PQ/HLG, tone-mapped to SDR), WebP, JFIF, PNG and JPG into a clean <code>.png</code> or <code>.jpg</code> download. For animated AVIF or WebP, it saves the first frame cleanly without stalling the menu.',
        'Need batch conversion (up to 50 files as one ZIP), frame-by-frame animation picking, <a href="/avif-to-gif">AVIF to GIF</a>, <a href="/avif-to-webp">AVIF to WebP</a> or creating AVIF with <a href="/jpg-to-avif">JPG to AVIF</a>? Use the web converters right here on AVIFBox. Curious why browsers save <code>.avif</code> files in the first place? Read <a href="/why-images-save-as-avif">why images save as AVIF</a>.',
      ],
    },
  ],
  faq: [
    {
      question: 'Does the extension work on Edge, Brave, Arc or Vivaldi?',
      answer: `Yes. Any Chromium-based desktop browser running Chromium 116 or newer can install it from the ${cite('chromeWebStore', 'Chrome Web Store')} or load the Manifest V3 zip from GitHub Releases.`,
    },
    {
      question: 'Why does the extension ask for access to all websites (<all_urls>)?',
      answer:
        'Because images on the web are usually served from separate CDN hosts, not the page’s own domain. Chrome requires &lt;all_urls&gt; so the extension can fetch the bytes of whichever image you right-click. It never runs on pages until you click the menu item.',
    },
    {
      question: 'Can it convert images I already downloaded to my computer?',
      answer:
        'For files already on disk, drag and drop them straight into <a href="/avif-to-jpg">AVIF to JPG</a> or <a href="/avif-to-png">AVIF to PNG</a> — you can convert up to 50 files at once with no upload.',
    },
    {
      question: 'Does it collect browsing history or analytics?',
      answer:
        'No. There are no content scripts, no analytics, no cookies and no remote server. See the full <a href="/privacy#extension">extension privacy section</a>.',
    },
    PRIVACY_FAQ,
  ],
  facts: [
    ['Price', 'Free and open source (AGPL-3.0)'],
    ['Platform', 'Chrome 116+ and Chromium browsers (Manifest V3)'],
    ['Input', 'Any AVIF (SDR & HDR), WebP, JFIF, PNG or JPG on a web page'],
    ['Output', 'Lossless PNG (.png) or high-quality JPG (.jpg)'],
    ['Processing', '100% local in a short-lived offscreen document — zero uploads'],
    ['Content scripts', 'None — nothing injected into web pages'],
  ],
  browserRequirements: 'Requires Chrome 116 or later, or another Chromium-based desktop browser',
  appName: 'Save Image as PNG or JPG Extension',
};
