import { cite } from '../sources';
import type { AvifVsWebpCopy } from '../types';

export const avifVsWebp: AvifVsWebpCopy = {
  title: 'AVIF vs WebP — Size, Quality, Browser Support & Guide | AVIFBox',
  description:
    'AVIF vs WebP compared on file size, quality, transparency, animation, HDR and browser support, with a practical guide to choosing or converting.',
  h1: '<em>AVIF</em> vs <em>WebP</em>: which format should you use?',
  headline: 'AVIF vs WebP: size, quality, support and when to choose each',
  lede: 'Both AVIF and WebP beat JPEG and PNG on the modern web. Here is how they actually differ in file size, sharp detail, HDR, encoding speed and software support — and how to convert between them.',
  shortAnswerTitle: 'The short answer',
  shortAnswer: [
    `<strong>AVIF</strong> (${cite('avifSpec', 'AV1 Image File Format')}) produces the smallest files — often noticeably smaller than ${cite('webp', 'WebP')} at the same visual quality — and supports 10- and 12-bit colour and HDR (PQ / HLG).`,
    '<strong>WebP</strong> encodes much faster, supports true lossless compression more efficiently for crisp UI graphics, and is accepted by slightly more CMS platforms, upload forms and desktop tools. On production websites, serving AVIF first with WebP as a fallback inside <code>&lt;picture&gt;</code> gives you both.',
  ],
  tableTitle: 'AVIF and WebP side by side',
  tableLabel: 'Comparison table of AVIF and WebP features',
  tableCaption: 'Technical and practical differences between AVIF and WebP',
  tableColumns: ['AVIF', 'WebP'],
  rows: [
    ['Underlying codec', 'AV1 (Alliance for Open Media, 2018)', 'VP8 / VP8L (Google, 2010)'],
    [
      'Typical file size (photos)',
      `Smallest — ${cite('avifSavings', '~50% smaller than JPEG')}`,
      cite('webp', '25–34% smaller than JPEG'),
    ],
    ['Transparency (alpha)', 'Yes — full 8/10/12-bit alpha', 'Yes — full 8-bit alpha'],
    ['True lossless mode', 'Supported, but often larger than WebP/PNG', 'Strong lossless mode (VP8L), beats PNG'],
    ['Bit depth & HDR', '8-, 10- and 12-bit; PQ & HLG HDR; wide gamut', '8-bit sRGB / SDR only'],
    ['Animation', 'Yes (AVIF sequence, video-grade compression)', 'Yes (animated WebP)'],
    ['Browser support', 'Over 95% of browsers in use', 'Over 97% of browsers in use'],
    ['Encoding speed', 'Slower (heavier CPU work)', 'Fast — easy to encode on the fly'],
    [
      'CMS & desktop acceptance',
      'Growing rapidly (Photoshop 26.8+, macOS, Windows)',
      'Broad across WordPress, Shopify, Figma and tools',
    ],
  ],
  sections: [
    {
      id: 'compression',
      title: 'File size and visual quality',
      body: [
        'For photographs, hero banners and product galleries, AVIF consistently wins on bytes per perceived quality point. Where JPEG breaks into blocky artefacts and WebP can smear fine textures at aggressive settings, AVIF preserves gradients and smooth surfaces at far lower bitrates.',
        'WebP fights back on <strong>lossless graphics, icons and crisp screenshots</strong>: WebP’s dedicated VP8L lossless codec frequently beats lossless AVIF and PNG while encoding in a fraction of the time.',
      ],
    },
    {
      id: 'hdr-and-colour',
      title: 'HDR, 10-bit colour and banding',
      body: [
        'WebP is limited to 8-bit SDR colour. AVIF supports 10- and 12-bit colour per channel, wide colour gamuts (Display P3, BT.2020) and HDR transfer curves (PQ and HLG). Even for SDR photos with smooth skies or dark shadows, 10-bit AVIF avoids the stair-step colour banding that 8-bit formats can show.',
        'To check whether an AVIF file uses 10-bit colour, Display P3 or HDR metadata, drop it into the <a href="/avif-viewer">AVIF viewer</a>.',
      ],
    },
    {
      id: 'compatibility',
      title: 'Browser, CMS and desktop support',
      body: [
        `In web browsers the gap is now narrow: ${cite('caniuseAvif', 'AVIF works in over 95% of browsers in use')} and ${cite('caniuseWebp', 'WebP in over 97%')}, covering every current release of Chrome, Edge, Firefox and Safari. The real difference shows up outside the browser.`,
        `Desktop support for AVIF arrived later — native Adobe support landed in ${cite('photoshop', 'Photoshop 26.8')} (June 2025), and some older WordPress themes, email clients and upload portals still accept WebP while rejecting AVIF. When you hit a wall like that, convert locally with <a href="/avif-to-webp">AVIF to WebP</a>, <a href="/avif-to-jpg">AVIF to JPG</a> or <a href="/avif-to-png">AVIF to PNG</a>.`,
      ],
    },
    {
      id: 'when-to-pick',
      title: 'When to pick AVIF, WebP, or convert between them',
      body: [
        '<ul><li><strong>Pick AVIF</strong> for photographic web assets, Core Web Vitals (LCP) hero images, HDR photos, and any static site where images are pre-encoded at build time — start with <a href="/jpg-to-avif">JPG to AVIF</a>, <a href="/png-to-avif">PNG to AVIF</a> or <a href="/webp-to-avif">WebP to AVIF</a>.</li><li><strong>Pick WebP</strong> when you need fast real-time encoding, lossless UI graphics, or compatibility with a CMS or app that does not yet allow AVIF — convert down with <a href="/avif-to-webp">AVIF to WebP</a>.</li><li><strong>Pick GIF or APNG</strong> when an animated AVIF must play inside chat apps, forums or email: use <a href="/avif-to-gif">AVIF to GIF</a> or <a href="/avif-to-apng">AVIF to APNG</a>.</li></ul>',
        'Want the broader history of AVIF against JPEG and PNG as well? Read <a href="/what-is-avif">What is AVIF?</a>.',
      ],
    },
  ],
  pictureTitle: 'Serving both cleanly with HTML <picture>',
  pictureIntro:
    'You do not have to choose only one format for your website. The standard HTML <code>&lt;picture&gt;</code> element lets each browser download the smallest format it supports, falling back automatically:',
  pictureNote:
    'Browsers that understand AVIF fetch only the first source; older browsers fall through to WebP or JPEG without downloading the others.',
  faq: [
    {
      question: 'Is AVIF always smaller than WebP?',
      answer: `For lossy photos, usually. In ${cite('webpAvifTest', 'a 2020 test of 600 images')}, AVIF files were a median 50.3% smaller than JPEG and WebP files 31.5% smaller. For crisp lossless diagrams or tiny icons, lossless WebP can still be smaller and faster to encode.`,
    },
    {
      question: 'Does AVIF look better than WebP?',
      answer:
        'At low-to-medium bitrates and on smooth gradients, yes: AVIF keeps cleaner gradients and supports 10/12-bit colour and HDR. At very high quality settings on standard 8-bit photos, the two look nearly identical.',
    },
    {
      question: 'Should I convert my existing WebP files to AVIF?',
      answer:
        'Converting from an uncompressed original (PNG or high-quality master) gives the best results, because re-encoding an already lossy WebP compounds small artefacts. If you only have WebP files, <a href="/webp-to-avif">WebP to AVIF</a> still reduces size significantly for most photos.',
    },
    {
      question: 'Which format is better for Core Web Vitals (LCP)?',
      answer:
        'AVIF usually improves Largest Contentful Paint on image-heavy pages because fewer bytes cross the network, especially on mobile connections, as long as images are pre-encoded ahead of time rather than encoded on every request.',
    },
    {
      question: 'Can I convert AVIF to WebP without uploading my files?',
      answer:
        'Yes. <a href="/avif-to-webp">AVIF to WebP</a> runs entirely inside your browser on up to 50 files per batch with transparency kept and zero server uploads.',
    },
  ],
};
