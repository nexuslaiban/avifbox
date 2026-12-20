import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ, RELATED } from '../site';
import { cite } from '../sources';
import type { ToolPage } from '../types';

export const jpgToWebp: ToolPage = {
  slug: 'jpg-to-webp',
  from: '.JPG',
  to: '.WEBP',
  sourceLabel: 'JPG',
  accept: '.jpg,.jpeg,.jfif,.jfi,.jif,image/jpeg',
  target: 'webp',
  title: 'JPG to WebP Converter — Shrink Photos Free, No Upload | AVIFBox',
  description:
    'Convert JPG and JFIF photos to WebP in your browser for faster web pages. Adjust quality 1–100, batch up to 50 files and download a ZIP — nothing uploaded.',
  h1: 'JPG to <em>WebP</em> Converter',
  lede: 'Convert JPG, JPEG and JFIF photos into smaller WebP files for faster web pages and cleaner Core Web Vitals. Processed locally in your browser — nothing is uploaded.',
  howToTitle: 'How to convert JPG to WebP',
  steps: [
    {
      title: 'Add your JPG photos',
      body: `Drop JPG, JPEG or JFIF files on the box, press <strong>Choose files</strong>, or paste with Ctrl+V — up to ${LIMITS}. Conversion begins straight away.`,
    },
    {
      title: 'Tune the quality slider',
      body: 'Quality starts at 85, which keeps photos sharp while trimming file size. Drag it lower (75–80) for smaller thumbnails or higher (90+) for hero photography; sizes update live.',
    },
    {
      title: 'Download',
      body: 'Save each .webp photo individually, or take the whole batch in one ZIP archive.',
    },
  ],
  comparison: {
    caption: 'JPG and WebP side by side for web photos',
    columns: ['JPG', 'WebP'],
    rows: [
      ['Introduced', '1992', '2010, Google'],
      ['Compression', 'Lossy DCT blocks', 'Lossy VP8 prediction — fewer block artefacts'],
      ['File size at the same look', 'Reference', 'Typically 25–35% smaller'],
      ['Transparency', 'No', 'Yes (full alpha)'],
      ['Browser support', 'Universal', 'Over 97% of browsers in use'],
      ['CMS and storefronts', 'Universal', 'Widely accepted by WordPress, Shopify and CDNs'],
      ['Best for', 'Email attachments and legacy software', 'Website photos, blogs and product galleries'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'Why convert JPG to WebP',
      body: [
        `${cite('webp', 'WebP')} was built to replace heavy JPEG photos on the web. At comparable visual quality, a WebP photo is typically 25–35% smaller than a JPG, cutting page weight and improving load speed on mobile connections without requiring a complex build pipeline.`,
        `With ${cite('caniuseWebp', 'WebP browser support')} now universal across current Chrome, Safari, Firefox and Edge releases, most blogs, shops and documentation sites can serve WebP images directly and satisfy PageSpeed image format checks.`,
      ],
    },
    {
      id: 'quality',
      title: 'Avoiding double compression',
      body: [
        'Because JPG is already lossy, converting JPG to WebP compresses the photo a second time. Start from the highest-resolution, least-compressed JPG you have — ideally straight from your camera or editor — rather than re-encoding a tiny, heavily compressed thumbnail.',
        'Quality 85 is a dependable starting point for articles and product shots. Compare the before-and-after byte sizes shown on each row: if a source JPG was already squeezed aggressively, lowering WebP quality to 75–80 may be needed to beat its size. If you have a PNG original, start from <a href="/png-to-webp">PNG to WebP</a> instead.',
      ],
    },
    {
      id: 'jfif-and-avif',
      title: 'JFIF support, WebP vs AVIF and converting back',
      body: [
        `This converter accepts <code>.jpg</code>, <code>.jpeg</code> and <code>.jfif</code> (${cite('jfif', 'ITU-T T.871')}) files interchangeably. If you simply need a <code>.jfif</code> file renamed to <code>.jpg</code> with zero re-encoding, use <a href="/jfif-to-jpg">JFIF to JPG</a>.`,
        'Want even smaller photos for modern browsers? Compare results with <a href="/jpg-to-avif">JPG to AVIF</a> or read our <a href="/avif-vs-webp">AVIF vs WebP</a> comparison to plan a <code>&lt;picture&gt;</code> fallback. When someone sends you a WebP that an older tool rejects, switch to <a href="/webp-to-jpg">WebP to JPG</a>.',
      ],
    },
    {
      id: 'metadata-and-safari',
      title: 'Metadata, orientation and browser encoding',
      body: [
        'Converted WebP files contain image pixels in 8-bit sRGB only: EXIF camera settings, GPS coordinates and embedded thumbnails are stripped automatically, which both protects privacy and trims extra kilobytes from every photo.',
        'Chrome, Edge and Firefox encode WebP natively through the browser canvas; browsers without native canvas WebP support automatically load a local WebAssembly WebP encoder on demand so files never leave your device.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'How do I convert JPG to WebP?',
      answer:
        'Drop your JPG, JPEG or JFIF files on the box at the top of this page or press Choose files. They encode locally in your browser; save each WebP or download the batch as a ZIP.',
    },
    {
      question: 'How much smaller is WebP than JPG?',
      answer:
        'Typically 25–35% smaller at the same visual quality, depending on the photo and how heavily the original JPG was compressed. Every row displays the real measured file size.',
    },
    {
      question: 'Is it free to convert JPG to WebP?',
      answer: 'Yes — free, with no account, no watermark and no daily quota.',
    },
    {
      question: 'Does converting JPG to WebP lose quality?',
      answer:
        'WebP photo encoding is lossy, so very minor differences are normal. Start from a clean high-resolution JPG and use quality 80–90 to keep photos visually indistinguishable.',
    },
    {
      question: 'Does JPG to WebP remove EXIF and GPS data?',
      answer: 'Yes. Metadata such as GPS coordinates, camera model and timestamps is not copied into the WebP output.',
    },
    {
      question: 'Should I convert JPG to WebP or JPG to AVIF?',
      answer:
        'WebP encodes faster and works in more CMS upload tools; <a href="/jpg-to-avif">JPG to AVIF</a> produces even smaller files for sites that use HTML picture fallbacks.',
    },
    {
      question: 'Can I convert WebP back to JPG if needed?',
      answer:
        'Yes — use <a href="/webp-to-jpg">WebP to JPG</a> whenever an app, email client or upload form requires a standard JPG.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'JPG, JPEG, JFIF (.jpg, .jpeg, .jfif)',
  output: 'WebP (.webp), 8-bit sRGB, quality 1–100',
  metadata: 'Not copied: the WebP holds pixels only, with no EXIF or GPS data',
  related: [RELATED.pngToWebp, RELATED.jpgToAvif, RELATED.webpToJpg, RELATED.avifVsWebp],
};
