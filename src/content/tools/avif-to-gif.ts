import { BATCH_FAQ, LIMITS, LIMITS_AND_PRIVACY, PRIVACY_FAQ, RELATED } from '../site';
import { cite } from '../sources';
import type { ToolPage } from '../types';

export const avifToGif: ToolPage = {
  slug: 'avif-to-gif',
  from: '.AVIF',
  to: '.GIF',
  sourceLabel: 'AVIF',
  accept: '.avif,image/avif',
  target: 'gif',
  title: 'AVIF to GIF Converter — Animated & Still AVIF to GIF | AVIFBox',
  description:
    'Convert animated or still AVIF files to GIF in your browser. Keeps repeats, 10 ms frame timing and transparency without uploading a byte. Free, batch 50.',
  h1: 'AVIF to <em>GIF</em> Converter',
  lede: 'Turn an animated or still AVIF into a universal GIF that plays in chat apps, email, forums and slide decks. Encoded locally in your browser — nothing is uploaded.',
  howToTitle: 'How to convert AVIF to GIF',
  steps: [
    {
      title: 'Add your AVIF files',
      body: `Drop animated or still AVIF files on the box, press <strong>Choose files</strong>, or paste with Ctrl+V — up to ${LIMITS}. Conversion starts at once.`,
    },
    {
      title: 'Choose transparency handling if needed',
      body: 'Animated AVIF files automatically export as one animated GIF that follows each frame’s timing and repeats as often as the AVIF. Tick <strong>Fill transparent areas</strong> if your animation has soft semi-transparent edges that look cleaner over a solid background.',
    },
    {
      title: 'Download',
      body: 'Save each .gif file right away, or download the whole batch in a single ZIP archive.',
    },
  ],
  comparison: {
    caption: 'Animated AVIF and GIF compared',
    columns: ['Animated AVIF', 'GIF (GIF89a)'],
    rows: [
      ['Colours per frame', 'Millions (8-, 10- or 12-bit)', 'Up to 256 colours per frame'],
      ['File size', 'Reference — video-style AV1 compression', 'Larger, especially for long or detailed clips'],
      ['Transparency', 'Full 8-bit alpha (soft shadows)', '1-bit on/off transparency'],
      ['Frame timing and loops', 'Stored in the container', 'From the AVIF, in GIF’s 10 ms steps (20 ms minimum)'],
      ['Chat, email and forums', 'Often blocked or shown as a download link', 'Plays inline almost everywhere'],
      ['HDR support', 'Yes (tone-mapped to SDR here)', 'No — 8-bit sRGB palette only'],
      ['Best for', 'Modern web delivery at tiny file sizes', 'Universal inline animations that work everywhere'],
    ],
  },
  sections: [
    {
      id: 'why-gif',
      title: 'Why convert animated AVIF to GIF',
      body: [
        `An animated AVIF (${cite('avifSpec', 'AVIF image sequence')}) is dramatically smaller and sharper than a ${cite('gif89a', 'GIF89a')} file, yet many messaging apps, issue trackers, forums, newsletters and presentation tools still reject animated AVIF or refuse to play it inline.`,
        'Converting to GIF trades colour depth for near-universal playback: drop the resulting <code>.gif</code> into Slack, Discord, GitHub comments, PowerPoint or email and it plays without plugins. If you want lossless 24-bit colour and smooth alpha in modern browsers instead, try <a href="/avif-to-apng">AVIF to APNG</a>.',
      ],
    },
    {
      id: 'palette',
      title: '256 colours, dithering and transparency',
      body: [
        'Every GIF frame can hold at most 256 colours. AVIFBox builds a dedicated local colour palette for each frame using median-cut clustering and Floyd–Steinberg dithering, so gradients stay smooth even when an animation shifts through many scenes.',
        'Because GIF only supports binary transparency (fully visible or fully invisible), pixels below 50% opacity become transparent and the rest stay opaque. For stickers with glowing shadows or soft anti-aliased outlines, tick <strong>Fill transparent areas</strong> and match the page background colour to avoid jagged fringes.',
      ],
    },
    {
      id: 'timing',
      title: 'Frame timing, looping and still images',
      body: [
        'Each frame’s delay and the animation’s loop count come from the AVIF container. GIF counts time in hundredths of a second, so each delay is rounded to the nearest 10 milliseconds: an animation of 30 frames a second (33 ms a frame) plays at 30 ms a frame, about a tenth faster. Very short frame delays below 20 milliseconds are raised to 20 ms because browsers and viewers normalize zero-delay GIFs inconsistently. Check frame counts and timing before converting in the <a href="/avif-viewer">AVIF viewer</a>.',
        `A still AVIF produces an ordinary single-frame GIF. In Safari, pages cannot step through animation frames because ${cite('imageDecoder', 'ImageDecoder')} is unavailable, so only the first frame is exported there; use Chrome, Edge or Firefox for multi-frame animations.`,
      ],
    },
    {
      id: 'alternatives',
      title: 'When another format fits better',
      body: [
        'GIF files grow quickly on large photographic animations because every frame stores its own palette and LZW data rather than inter-frame video deltas. For smaller web stills with transparency, use <a href="/avif-to-webp">AVIF to WebP</a> or <a href="/avif-to-png">AVIF to PNG</a>; for photos, use <a href="/avif-to-jpg">AVIF to JPG</a>.',
        'Need to inspect an animation’s individual frames and save only one moment? Open it in the <a href="/avif-viewer">AVIF viewer</a> or extract every frame separately with <a href="/avif-to-png">AVIF to PNG</a>.',
      ],
    },
    LIMITS_AND_PRIVACY,
  ],
  faq: [
    {
      question: 'How do I convert an animated AVIF to GIF?',
      answer:
        'Drop your animated AVIF on the box above or press Choose files. Every frame is decoded, quantized to a local 256-colour palette and written into one animated .gif file directly in your browser.',
    },
    {
      question: 'Does AVIF to GIF preserve animation speed and looping?',
      answer:
        'Closely. The repeat count (usually an infinite loop) is copied from the AVIF, and each frame delay is rounded to the nearest 10 ms, the smallest step a GIF can store, with a 20 ms minimum. An animation of 5 or 25 frames a second keeps its exact speed; one of 30 plays about a tenth faster.',
    },
    {
      question: 'Does GIF keep transparent backgrounds?',
      answer:
        'Yes, as 1-bit transparency: fully transparent pixels stay see-through. Because GIF cannot store partial translucency, tick Fill transparent areas if your image has soft drop shadows.',
    },
    {
      question: 'Why is the GIF file larger than the animated AVIF?',
      answer:
        'Animated AVIF uses modern AV1 video compression across frames, while GIF stores each frame separately with LZW compression, a method from the 1980s. A much larger GIF file is expected for photographic clips.',
    },
    {
      question: 'Why did my animated AVIF turn into a still GIF in Safari?',
      answer:
        'Safari does not expose the ImageDecoder API that lets web pages step through animation frames, so only the first frame can be read there. Use Chrome, Edge or Firefox to convert full animations.',
    },
    {
      question: 'Should I use GIF or APNG?',
      answer:
        'Use GIF when you need animations to play in email, forums, chat apps or older tools. Use <a href="/avif-to-apng">APNG</a> when you need millions of colours and smooth semi-transparent shadows in modern browsers.',
    },
    {
      question: 'Can I convert a still AVIF to GIF too?',
      answer: 'Yes. A still AVIF converts into a single-frame GIF89a image, with HDR photos tone-mapped to SDR first.',
    },
    BATCH_FAQ,
    PRIVACY_FAQ,
  ],
  input: 'AVIF (.avif) — animated or still, 8-, 10- and 12-bit, SDR and HDR',
  output: 'GIF89a (.gif), up to 256 colours per frame, animated in 10 ms steps',
  metadata: 'Not copied: only image pixels, palettes, frame delays and loop count are written',
  related: [RELATED.avifToApng, RELATED.avifToPng, RELATED.avifToWebp, RELATED.viewer],
};
