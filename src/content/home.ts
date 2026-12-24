import { BATCH_FAQ, LIMITS, PRIVACY_FAQ } from './site';
import type { HomeCopy } from './types';

/** The words of the home page in English. */
export const home: HomeCopy = {
  title: 'AVIF Converter — Free AVIF to PNG, JPG, WebP & GIF | AVIFBox',
  description:
    'Free browser AVIF converter: convert AVIF, WebP and JFIF to PNG, JPG, WebP or GIF, or encode JPG and PNG to AVIF. Batch 50 files locally — nothing uploaded.',
  h1: 'AVIF <em>converter</em>',
  lede: 'Convert AVIF, WebP and JFIF to PNG, JPG, WebP, GIF or APNG — or encode JPG, PNG and WebP to AVIF. Your own browser does the work, so your images are never uploaded.',
  otherOutputs:
    'For WebP or GIF output, use <a href="/avif-to-webp">AVIF to WebP</a> or <a href="/avif-to-gif">AVIF to GIF</a>.',
  sourceLabel: 'AVIF, JPG, PNG, WebP or JFIF',
  convertersTitle: 'Pick a converter',
  blurbs: {
    'avif-to-png': 'Lossless PNG with transparency. Animated AVIF frame by frame, HDR tone-mapped.',
    'avif-to-jpg': 'Small, universal JPG with a quality slider and a background colour for transparency.',
    'avif-to-webp': 'Small web-ready WebP with full transparency kept and HDR tone-mapped.',
    'avif-to-gif': 'Turn animated or still AVIF into an animated GIF that plays everywhere.',
    'avif-to-apng': 'An animated AVIF as one animated PNG: every frame, its timing and its transparency.',
    'jfif-to-jpg': 'A lossless rename: the .jfif you saved becomes a .jpg, byte for byte.',
    'jfif-to-png': 'JFIF to PNG for editing and for tools that only take PNG.',
    'webp-to-png': 'WebP to PNG with transparency kept; animated WebP split into frames.',
    'webp-to-jpg': 'WebP to JPG for the apps and upload forms that still refuse WebP.',
    'webp-to-gif': 'Turn animated or still WebP into a GIF that plays everywhere.',
    'jpg-to-avif': 'Make AVIF: photos about half the size, for a faster website.',
    'png-to-avif': 'Make AVIF from PNG: far smaller, transparency kept.',
    'webp-to-avif': 'Make AVIF from WebP: the newer format, usually smaller again.',
    'jpg-to-webp': 'Shrink JPG photos to WebP for faster web pages.',
    'png-to-webp': 'Shrink PNG graphics to WebP with full alpha kept.',
  },
  howToTitle: 'How to convert an AVIF file',
  steps: [
    {
      title: 'Add your images',
      body: `Drop AVIF, JPG, PNG, WebP or JFIF files on the box, press <strong>Choose files</strong>, or paste with Ctrl+V — up to ${LIMITS}. Conversion starts immediately.`,
    },
    {
      title: 'Choose PNG, JPG or AVIF',
      body: 'PNG keeps every pixel and transparency, JPG opens everywhere, and AVIF shrinks photos for the web. Switch whenever you like: results update live.',
    },
    {
      title: 'Download',
      body: 'Save each image, or take the whole batch as one ZIP.',
    },
  ],
  whyTitle: 'What is in the box',
  features: [
    {
      title: 'Converted on your device',
      body: 'Your browser decodes and encodes the images. Nothing is uploaded, so there is no queue and no copy of your image on a server.',
    },
    {
      title: 'Animated AVIF, frame by frame',
      body: 'Every frame of an animated AVIF or WebP is decoded. Keep the frames you want as separate images, or export one animated PNG.',
    },
    {
      title: 'HDR handled on purpose',
      body: 'HDR AVIF is tone-mapped to SDR by the converter itself, with a choice between keeping brightness and keeping colour — not clipped by accident.',
    },
    {
      title: 'Batches without a paywall',
      body: 'Fifty files per batch, fifty megabytes each, download as one ZIP. No account, no watermark, no daily quota.',
    },
  ],
  formatsTitle: 'What each conversion keeps',
  formatsCaption: 'Quality, transparency and animation, conversion by conversion',
  formatsColumns: ['Quality', 'Transparency', 'Animation'],
  keeps: {
    'avif-to-png': ['Lossless', 'Kept', 'Every frame, or one animated PNG'],
    'avif-to-jpg': ['Lossy, quality 1–100', 'Filled with a colour you choose', 'One JPG per frame'],
    'avif-to-webp': ['Lossy, quality 1–100', 'Kept', 'One WebP per frame'],
    'avif-to-gif': ['256-colour palette', '1-bit kept, or filled', 'One animated GIF'],
    'avif-to-apng': ['Lossless', 'Kept', 'One animated PNG'],
    'jfif-to-jpg': ['Identical: a rename', 'JPEG has none', 'JPEG has none'],
    'jfif-to-png': ['Lossless', 'JPEG has none', 'JPEG has none'],
    'webp-to-png': ['Lossless', 'Kept', 'Every frame, or one animated PNG'],
    'webp-to-jpg': ['Lossy, quality 1–100', 'Filled with a colour you choose', 'One JPG per frame'],
    'webp-to-gif': ['256-colour palette', '1-bit kept, or filled', 'One animated GIF'],
    'jpg-to-avif': ['Lossy, quality 1–100', 'JPEG has none', 'JPEG has none'],
    'png-to-avif': ['Lossy, quality 1–100', 'Kept', 'One AVIF per frame'],
    'webp-to-avif': ['Lossy, quality 1–100', 'Kept', 'One AVIF per frame'],
    'jpg-to-webp': ['Lossy, quality 1–100', 'JPEG has none', 'JPEG has none'],
    'png-to-webp': ['Lossy, quality 1–100', 'Kept', 'One WebP per frame'],
  },
  faq: [
    {
      question: 'What is an AVIF converter?',
      answer:
        'A tool that converts AVIF to PNG or JPG so older software can open it — or creates AVIF from JPG, PNG or WebP for a faster website. The same box turns <a href="/jfif-to-jpg">JFIF into JPG</a> and <a href="/webp-to-jpg">WebP into JPG</a>.',
    },
    {
      question: 'How do I convert an AVIF file to JPG or PNG?',
      answer:
        'Drop the file on the box at the top of this page, choose PNG, JPG or AVIF, and download the result. Nothing is installed and no account is needed.',
    },
    {
      question: 'Should I convert AVIF to PNG or to JPG?',
      answer:
        'PNG for graphics, screenshots, transparency and anything you will edit: it is lossless. JPG for photos you only view or share: the file is far smaller. <a href="/avif-to-png">AVIF to PNG</a> and <a href="/avif-to-jpg">AVIF to JPG</a> go into the details.',
    },
    {
      question: 'Is this AVIF converter free?',
      answer: 'Yes — free, with no sign-up, no watermark and no daily limit.',
    },
    PRIVACY_FAQ,
    BATCH_FAQ,
    {
      question: 'Does it work on a phone?',
      answer:
        'Yes. It runs in the browser on Android, iPhone and iPad just as it does on a computer. A very large image is limited only by the phone’s memory.',
    },
    {
      question: 'Can it convert animated or HDR AVIF?',
      answer:
        'Yes. Every frame of an animated AVIF can be saved as its own image or as one animated PNG, and an HDR AVIF is tone-mapped to SDR, keeping either its brightness or its colour. In Safari only the first frame of an animation is converted.',
    },
    {
      question: 'What is an AVIF file?',
      answer:
        'An image compressed with the AV1 video codec, typically about half the size of a JPG that looks the same. <a href="/what-is-avif">What is AVIF?</a> explains the format, and <a href="/how-to-open-avif-file">how to open an AVIF file</a> covers the programs that read it.',
    },
  ],
  guidesTitle: 'New to AVIF?',
  appName: 'AVIF Converter',
};
