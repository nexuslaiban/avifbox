import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ, RELATED } from '../site';
import { cite } from '../sources';
import type { ToolPage } from '../types';

export const webpToGif: ToolPage = {
  slug: 'webp-to-gif',
  from: '.WEBP',
  to: '.GIF',
  sourceLabel: 'WebP',
  accept: '.webp,image/webp',
  target: 'gif',
  title: 'WebP to GIF Converter — Animated WebP to GIF, No Upload | AVIFBox',
  description:
    'Convert animated or still WebP to GIF in your browser. Keeps loops, 10 ms frame timing and transparency without uploading files. Free, batch 50 images.',
  h1: 'WebP to <em>GIF</em> Converter',
  lede: 'Turn animated WebP stickers and clips — or still WebP images — into universal GIF files that play in chat apps, email, forums and slides. Encoded locally in your browser with zero uploads.',
  howToTitle: 'How to convert WebP to GIF',
  steps: [
    {
      title: 'Add your WebP files',
      body: `Drop animated or still WebP files on the box, press <strong>Choose files</strong>, or paste with Ctrl+V — up to ${LIMITS}. Conversion begins straight away.`,
    },
    {
      title: 'Choose a background colour if needed',
      body: 'Animated WebP files automatically export as one animated GIF keeping the repeat count and frame delays to the nearest 10 ms. Tick <strong>Fill transparent areas</strong> if a sticker has soft shadows that look cleaner over a solid colour.',
    },
    {
      title: 'Download',
      body: 'Save each .gif file individually, or download the whole batch in one ZIP archive.',
    },
  ],
  comparison: {
    caption: 'Animated WebP and GIF compared',
    columns: ['Animated WebP', 'GIF (GIF89a)'],
    rows: [
      ['Colours per frame', 'Millions (24-bit RGB)', 'Up to 256 colours per frame'],
      ['File size', 'Reference — compact VP8 / VP8L compression', 'Larger, especially for long clips or photos'],
      ['Transparency', 'Full 8-bit alpha (soft shadows)', '1-bit on/off transparency'],
      [
        'Frame timing and loops',
        'Stored per frame in milliseconds',
        'From the WebP, in GIF’s 10 ms steps (20 ms minimum)',
      ],
      ['Chat, email and forums', 'Often rejected or frozen on frame one', 'Plays inline almost everywhere'],
      ['Best for', 'Fast animated stickers and web clips', 'Universal inline animations in every app'],
    ],
  },
  sections: [
    {
      id: 'why-gif',
      title: 'Why convert animated WebP to GIF',
      body: [
        `Chat platforms, sticker packs and websites serve animated ${cite('webp', 'WebP')} because it is far smaller and sharper than ${cite('gif89a', 'GIF89a')}. The catch is compatibility: many email clients, slide decks, forums, legacy messaging apps and upload forms still reject animated WebP or display only a frozen first frame.`,
        'Converting WebP to GIF trades colour depth for universal inline playback. Drop the resulting <code>.gif</code> into Slack, Discord, PowerPoint, newsletters or issue trackers and it plays immediately. If you want lossless frames or an animated PNG instead, use <a href="/webp-to-png">WebP to PNG</a>.',
      ],
    },
    {
      id: 'palette',
      title: '256 colours, dithering and transparency',
      body: [
        'Each GIF frame is limited to 256 colours. AVIFBox builds a dedicated local colour palette for every frame using median-cut clustering and Floyd–Steinberg dithering so gradients and moving scenes stay smooth instead of banding harshly.',
        'GIF supports binary transparency only — each pixel is either opaque or fully see-through. Pixels below 50% opacity become transparent, while semi-transparent shadows turn solid. For stickers with soft outlines, tick <strong>Fill transparent areas</strong> and pick the colour behind the image so the edges blend cleanly.',
      ],
    },
    {
      id: 'timing',
      title: 'Frame timing, looping and browser support',
      body: [
        'Repeat counts are read from the WebP container, and every frame delay is rounded to the nearest 10 milliseconds — the hundredth-of-a-second step GIF uses — with a 20 ms minimum so browsers play the clip consistently. A 25 fps WebP (40 ms per frame) keeps its exact pace, while a 30 fps clip (33 ms) plays at 30 ms per frame.',
        `Reading every frame of an animated WebP requires the browser’s ${cite('imageDecoder', 'ImageDecoder')} API, available in Chrome, Edge and Firefox. In Safari, web pages can only read the first frame of an animation, so switch to Chrome, Edge or Firefox when converting multi-frame clips. Working with animated AVIF instead? Use <a href="/avif-to-gif">AVIF to GIF</a> or read the <a href="/animated-avif">animated AVIF guide</a>.`,
      ],
    },
    {
      id: 'alternatives',
      title: 'When to pick PNG, JPG or AVIF instead',
      body: [
        'Because GIF stores each frame separately with 1980s LZW compression, converting a long photographic clip produces a much larger file than the WebP source. For still WebP images you want to edit or keep sharp with full alpha, choose <a href="/webp-to-png">WebP to PNG</a>; for photos, use <a href="/webp-to-jpg">WebP to JPG</a>.',
        'If you are optimizing images for a modern website rather than chasing GIF compatibility, <a href="/webp-to-avif">WebP to AVIF</a> shrinks stills further, and <a href="/avif-to-apng">AVIF to APNG</a> keeps full 24-bit colour and smooth alpha for animations.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'How do I convert an animated WebP to GIF?',
      answer:
        'Drop your WebP files on the box above or press Choose files. Every frame is decoded locally, quantized to its own 256-colour palette and written into a single animated .gif file.',
    },
    {
      question: 'Does WebP to GIF keep animation speed and looping?',
      answer:
        'Closely. The loop count is preserved from the WebP, and each frame delay is rounded to the nearest 10 ms (20 ms minimum), which is the smallest time unit GIF supports.',
    },
    {
      question: 'Does converting WebP to GIF keep transparent backgrounds?',
      answer:
        'Yes, as 1-bit transparency: fully transparent areas remain clear. Because GIF cannot represent partial opacity, tick Fill transparent areas if your sticker has soft drop shadows.',
    },
    {
      question: 'Why is the GIF larger than the animated WebP?',
      answer:
        'WebP compresses frames with modern video-derived algorithms, whereas GIF encodes each frame with 256-colour palettes and LZW compression. Larger files are normal for long or detailed clips.',
    },
    {
      question: 'Why did my animated WebP convert to a single frame in Safari?',
      answer:
        'Safari does not yet expose the ImageDecoder API to web pages, so only the first frame is accessible there. Use Chrome, Edge or Firefox to convert full animations.',
    },
    {
      question: 'Can I convert a still WebP to GIF too?',
      answer:
        'Yes. A still WebP produces a standard single-frame GIF89a image. For still photos or lossless graphics, <a href="/webp-to-jpg">WebP to JPG</a> or <a href="/webp-to-png">WebP to PNG</a> usually gives better quality.',
    },
    {
      question: 'Can I extract individual frames from an animated WebP instead?',
      answer:
        'Yes — open <a href="/webp-to-png">WebP to PNG</a> to split an animated WebP into numbered PNG frames and untick the frames you do not need.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'WebP (.webp) — animated or still, lossy or lossless',
  output: 'GIF89a (.gif), up to 256 colours per frame, animated in 10 ms steps',
  metadata: 'Not copied: only pixels, frame palettes, delays and loop count are written',
  related: [RELATED.webpToPng, RELATED.avifToGif, RELATED.animatedAvif, RELATED.webpToJpg],
};
