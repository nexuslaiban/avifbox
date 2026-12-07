import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ, RELATED } from '../site';
import { cite } from '../sources';
import type { ToolPage } from '../types';

export const avifToWebp: ToolPage = {
  slug: 'avif-to-webp',
  from: '.AVIF',
  to: '.WEBP',
  sourceLabel: 'AVIF',
  accept: '.avif,image/avif',
  target: 'webp',
  title: 'AVIF to WebP Converter — Free, Keeps Transparency | AVIFBox',
  description:
    'Convert AVIF to WebP in your browser with transparency kept and HDR tone-mapped. Free, batch 50 files at once, no sign-up, nothing uploaded.',
  h1: 'AVIF to <em>WebP</em> Converter',
  lede: 'Convert AVIF images to WebP in your browser with transparency kept, adjustable quality and HDR tone-mapped to SDR. Nothing is uploaded.',
  howToTitle: 'How to convert AVIF to WebP',
  steps: [
    {
      title: 'Add your AVIF files',
      body: `Drop them on the box, press <strong>Choose files</strong>, or paste with Ctrl+V — up to ${LIMITS}. Conversion begins straight away.`,
    },
    {
      title: 'Adjust quality or background if needed',
      body: 'Quality starts at 85, which fits most web photos and graphics, and transparency is kept automatically. Tick <strong>Fill transparent areas</strong> only if you want a solid colour behind them.',
    },
    {
      title: 'Download',
      body: 'Save each WebP file individually, or download the whole batch in one ZIP archive.',
    },
  ],
  comparison: {
    caption: 'AVIF and WebP compared for delivery and compatibility',
    columns: ['AVIF', 'WebP'],
    rows: [
      ['Compression', 'AV1 — smallest files at the same quality', 'VP8 / VP8L — small, slightly larger than AVIF'],
      ['Transparency', 'Yes (full alpha)', 'Yes (full alpha)'],
      ['Colour depth', '8, 10 or 12 bits per channel', '8 bits per channel'],
      ['HDR (PQ / HLG)', 'Yes (tone-mapped to SDR here)', 'No — SDR only'],
      ['Browser support', 'Over 95% of browsers in use', 'Over 97% of browsers in use'],
      [
        'CMS and upload forms',
        'Still rejected by some older CMS and stores',
        'Widely accepted by WordPress, Shopify and web apps',
      ],
      ['Encoding speed', 'Slower to encode', 'Fast to encode in browsers and servers'],
      ['Best for', 'Smallest possible web delivery', 'Fast, broad web compatibility with transparency'],
    ],
  },
  sections: [
    {
      id: 'why',
      title: 'When to convert AVIF to WebP',
      body: [
        `AVIF compresses smaller than ${cite('webp', 'WebP')}, yet WebP still opens in more content management systems, e-commerce platforms, chat apps and older tools. Converting AVIF to WebP lets you keep files light and transparent when a platform refuses <code>.avif</code> uploads but accepts <code>.webp</code>.`,
        'If a form refuses WebP as well — Word, older email clients or strict portals — use <a href="/avif-to-jpg">AVIF to JPG</a> for photos or <a href="/avif-to-png">AVIF to PNG</a> when you need lossless pixels. Our <a href="/avif-vs-webp">AVIF vs WebP guide</a> walks through both formats in detail.',
      ],
    },
    {
      id: 'quality',
      title: 'Quality, transparency and colour',
      body: [
        'WebP output here defaults to quality 85 on a 1–100 scale: clean edges and natural textures without bloating the file. Drag the quality slider up toward 95 for sharp UI graphics, or down to 70–80 when smaller file size matters more.',
        'Transparency is preserved in full alpha by default, including soft shadows and anti-aliased edges. If the image will sit on a known page colour, tick <strong>Fill transparent areas</strong> and pick that background. Output is written as 8-bit sRGB so colours look consistent everywhere.',
      ],
    },
    {
      id: 'animated-hdr',
      title: 'Animated AVIF and HDR photos',
      body: [
        'An animated AVIF is decoded frame by frame in Chrome, Edge and Firefox so you can keep the exact frames you need as still WebP files. To keep the motion in one file instead, use <a href="/avif-to-gif">AVIF to GIF</a> or <a href="/avif-to-apng">AVIF to APNG</a>. You can also inspect every frame and colour tag first in the <a href="/avif-viewer">AVIF viewer</a>.',
        'Ten- and twelve-bit HDR AVIF files (PQ or HLG) are decoded through WebAssembly libavif and tone-mapped to SDR automatically, with a choice between <strong>Keep brightness</strong> and <strong>Keep colour</strong> under “Animation, HDR and colour profile”.',
      ],
    },
    {
      id: 'round-trip',
      title: 'Converting back and everyday saving',
      body: [
        `Going from AVIF to WebP is lossy-to-lossy, so keep your original files if you plan to edit them later. To go in the other direction for a faster website, use <a href="/webp-to-avif">WebP to AVIF</a> or <a href="/jpg-to-avif">JPG to AVIF</a>. ${cite('caniuseWebp', 'Browser support for WebP')} now spans every current desktop and mobile browser.`,
        'If websites keep handing you <code>.avif</code> downloads when you only wanted an ordinary image, read <a href="/why-images-save-as-avif">why images save as AVIF</a> or try our <a href="/extension">Chrome extension</a>.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'How do I convert AVIF to WebP?',
      answer:
        'Drop your AVIF files on the box at the top of this page or press Choose files. Each file converts locally to WebP in your browser; download them one by one or together as a ZIP.',
    },
    {
      question: 'Does AVIF to WebP keep transparency?',
      answer:
        'Yes. Full alpha transparency, including soft edges and shadows, is kept by default unless you tick Fill transparent areas.',
    },
    {
      question: 'Will the WebP file be larger than the AVIF?',
      answer:
        'Usually slightly larger at comparable visual quality, because AV1 compresses more tightly than WebP. Lowering the quality slider to 75–80 narrows the gap.',
    },
    {
      question: 'What happens to animated AVIF files?',
      answer:
        'Each frame becomes its own still WebP image, and you can untick frames you do not need before downloading. If you want one moving file instead, use <a href="/avif-to-gif">AVIF to GIF</a> or <a href="/avif-to-apng">AVIF to APNG</a>.',
    },
    {
      question: 'Does it work in Safari as well as Chrome and Firefox?',
      answer:
        'Yes. Browsers that encode WebP natively use their built-in canvas encoder; browsers without native WebP canvas encoding load a local WebAssembly WebP encoder automatically on demand.',
    },
    {
      question: 'Should I choose WebP, PNG or JPG?',
      answer:
        'Choose WebP when a website or CMS accepts it and you want small files with transparency. Choose <a href="/avif-to-png">PNG</a> for lossless editing, or <a href="/avif-to-jpg">JPG</a> when maximum compatibility with older apps matters most.',
    },
    {
      question: 'How are HDR AVIF files handled?',
      answer:
        'PQ and HLG HDR AVIFs are tone-mapped to 8-bit SDR by the converter before WebP encoding so highlights are compressed cleanly instead of clipping.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'AVIF (.avif) — still, animated, 8-, 10- and 12-bit, SDR and HDR',
  output: 'WebP (.webp), 8-bit sRGB, quality 1–100, transparency kept',
  metadata: 'Not copied: the WebP holds pixels only, with no EXIF or GPS tags',
  related: [RELATED.avifVsWebp, RELATED.webpToAvif, RELATED.avifToPng, RELATED.avifToJpg],
};
