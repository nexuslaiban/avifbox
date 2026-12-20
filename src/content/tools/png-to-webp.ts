import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ, RELATED } from '../site';
import { cite } from '../sources';
import type { ToolPage } from '../types';

export const pngToWebp: ToolPage = {
  slug: 'png-to-webp',
  from: '.PNG',
  to: '.WEBP',
  sourceLabel: 'PNG',
  accept: '.png,image/png',
  target: 'webp',
  title: 'PNG to WebP Converter — Smaller Web Images, No Upload | AVIFBox',
  description:
    'Convert PNG to WebP free in your browser while keeping full alpha transparency. Adjust quality 1–100, batch 50 files and download a ZIP with zero uploads.',
  h1: 'PNG to <em>WebP</em> Converter',
  lede: 'Shrink heavy PNG graphics, screenshots and transparent cut-outs into fast-loading WebP files while keeping full alpha transparency. Converted on your device — nothing is uploaded.',
  howToTitle: 'How to convert PNG to WebP',
  steps: [
    {
      title: 'Add your PNG files',
      body: `Drop PNG images on the box, press <strong>Choose files</strong>, or paste with Ctrl+V — up to ${LIMITS}. Encoding starts straight away.`,
    },
    {
      title: 'Adjust quality or background if needed',
      body: 'Quality defaults to 85 on a 1–100 scale, balancing crisp graphics and tiny file sizes while keeping transparency intact. Tick <strong>Fill transparent areas</strong> only when you want a solid backdrop.',
    },
    {
      title: 'Download',
      body: 'Save each .webp file right away, or download the entire batch as one ZIP archive.',
    },
  ],
  comparison: {
    caption: 'PNG and WebP side by side for web delivery',
    columns: ['PNG', 'WebP'],
    rows: [
      ['Introduced', '1996, W3C', '2010, Google'],
      ['Compression', 'Lossless only (DEFLATE)', 'Lossy or lossless (VP8 / VP8L)'],
      [
        'File size with transparency',
        'Reference — often several times larger',
        'Typically 60–85% smaller at quality 85',
      ],
      ['Transparency', 'Full 8-bit alpha', 'Full 8-bit alpha'],
      ['Browser support', 'Universal', 'Over 97% of browsers in use'],
      ['CMS and website builders', 'Universal', 'Supported by WordPress, Shopify and modern CDNs'],
      ['Best for', 'Master files, editing and lossless archives', 'Fast web pages, product images and UI graphics'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Why convert PNG to WebP',
      body: [
        `${cite('pngSpec', 'PNG')} stores every pixel losslessly, which makes it ideal as an editing master and terrible as a raw website asset. Product photos with transparent backgrounds, hero illustrations and retina screenshots regularly weigh several megabytes as PNG and slow down Largest Contentful Paint.`,
        `Converting to ${cite('webp', 'WebP')} keeps the full alpha channel while shrinking most transparent PNGs by 60–85%. With ${cite('caniuseWebp', 'WebP browser support')} now covering Chrome, Safari, Firefox and Edge on desktop and mobile, WebP can replace heavy PNGs directly across modern websites and stores.`,
      ],
    },
    {
      id: 'quality',
      title: 'Transparency, quality and colour',
      body: [
        'Full 8-bit transparency is preserved automatically — soft drop shadows, glowing badges and anti-aliased edges stay smooth without halo fringes. If you know the exact background colour behind the image, tick <strong>Fill transparent areas</strong> to flatten the alpha channel and save even more bytes. See <a href="/avif-transparency">our transparency guide</a> for how alpha channels behave across formats.',
        'Quality defaults to 85, which keeps screenshots, UI labels and product cut-outs sharp while cutting file sizes dramatically. Raise the slider toward 92–95 for thin text and icons, or lower it to 75–80 for photographic stickers. Output is 8-bit sRGB so colours match across browsers.',
      ],
    },
    {
      id: 'webp-vs-avif',
      title: 'PNG to WebP vs PNG to AVIF',
      body: [
        'WebP encodes quickly in every browser and is accepted by nearly every CMS, e-commerce store and social tool. When you want even smaller files on sites where you control the HTML <code>&lt;picture&gt;</code> element, try <a href="/png-to-avif">PNG to AVIF</a> and compare real byte sizes side by side.',
        'Read <a href="/avif-vs-webp">AVIF vs WebP</a> to decide when to serve WebP alone and when to layer AVIF first. Converting photographs from JPEG? Use <a href="/jpg-to-webp">JPG to WebP</a>. Need to turn a WebP back into an editable PNG? Open <a href="/webp-to-png">WebP to PNG</a>.',
      ],
    },
    {
      id: 'animated-and-safari',
      title: 'Animated PNG and browser encoding',
      body: [
        'An animated PNG (APNG) is decoded frame by frame in Chrome, Edge and Firefox so you can keep individual frames as still WebP images. Standard still PNGs work identically in Chrome, Edge, Firefox and Safari: browsers with native WebP canvas encoding use it directly, and Safari falls back seamlessly to a local WebAssembly WebP encoder on your device.',
        'Keep your original PNG masters before deploying lossy WebP files to the web so you always have lossless copies for future edits.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'How do I convert PNG to WebP?',
      answer:
        'Drop your PNG files on the box above or press Choose files. Each image converts locally to WebP in your browser; download individual files or the full batch as a ZIP.',
    },
    {
      question: 'Does PNG to WebP keep transparent backgrounds?',
      answer:
        'Yes. Full 8-bit alpha transparency — including soft shadows and feathered edges — is preserved automatically unless you tick Fill transparent areas.',
    },
    {
      question: 'How much smaller is WebP than PNG?',
      answer:
        'Photos, illustrations and transparent product cut-outs typically shrink by 60–85% at quality 85. Flat icons that already use a tiny PNG palette shrink less, and the exact size difference is shown for every file.',
    },
    {
      question: 'Is PNG to WebP lossy?',
      answer:
        'Yes: the quality slider encodes lossy WebP with an alpha channel to deliver the biggest web savings. Keep your original PNG files as masters for future editing.',
    },
    {
      question: 'Should I use PNG to WebP or PNG to AVIF?',
      answer:
        'Choose WebP when you need fast encoding and broad support in CMS dashboards and apps. Choose <a href="/png-to-avif">PNG to AVIF</a> when squeezing the last 20–30% of bytes matters most.',
    },
    {
      question: 'Does PNG to WebP work in Safari?',
      answer:
        'Yes. When a browser does not encode WebP through its own canvas, AVIFBox loads a local WebAssembly WebP encoder on demand so conversion still runs entirely on your device.',
    },
    {
      question: 'Can I convert WebP back to PNG later?',
      answer:
        'Yes — <a href="/webp-to-png">WebP to PNG</a> converts WebP back into a lossless PNG, though detail removed by lossy compression cannot be restored.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'PNG (.png), including transparent and animated PNG',
  output: 'WebP (.webp), 8-bit sRGB, quality 1–100, transparency kept',
  metadata: 'Not copied: the WebP holds pixels only, with no metadata chunks',
  related: [RELATED.jpgToWebp, RELATED.pngToAvif, RELATED.webpToPng, RELATED.avifVsWebp],
};
