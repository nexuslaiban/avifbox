import { MAX_FILES, MAX_FILE_BYTES } from '../engine/limits';
import type { Faq, Related, Section } from './types';

export { SITE } from './identity';

export const LIMITS = `${MAX_FILES} files per batch, ${MAX_FILE_BYTES / (1024 * 1024)} MB each`;

const GUIDE_CARDS = {
  whatIsAvif: {
    href: '/what-is-avif',
    label: 'What is AVIF?',
    note: 'The format, its strengths and where it still falls short.',
    kind: 'Guide',
  },
  openAvif: {
    href: '/how-to-open-avif-file',
    label: 'Open an AVIF file',
    note: 'Windows, Mac, iPhone, Android, Photoshop — and a viewer.',
    kind: 'Guide',
  },
  whySaveAsAvif: {
    href: '/why-images-save-as-avif',
    label: 'Why images save as AVIF',
    note: 'Why Chrome saves .avif files and how to save PNG or JPG instead.',
    kind: 'Guide',
  },
  avifVsWebp: {
    href: '/avif-vs-webp',
    label: 'AVIF vs WebP',
    note: 'Size, quality, animation, HDR and when to use each format.',
    kind: 'Guide',
  },
  pngSize: {
    href: '/why-avif-to-png-is-larger',
    label: 'Why PNG gets bigger',
    note: 'Compare the same photo as AVIF and two kinds of PNG.',
    kind: 'Guide',
  },
  transparency: {
    href: '/avif-transparency',
    label: 'AVIF transparency',
    note: 'Keep soft shadows and find out where a white box came from.',
    kind: 'Guide',
  },
  animatedAvif: {
    href: '/animated-avif',
    label: 'Animated AVIF',
    note: 'Save the whole animation or pick a single frame.',
    kind: 'Guide',
  },
} as const satisfies Record<string, Related>;

export const NAV = {
  /** `group` is the source format, or the target for the converters that make AVIF; the header menu lists the converters under it. */
  converters: [
    { href: '/avif-to-png', label: 'AVIF to PNG', group: 'AVIF' },
    { href: '/avif-to-jpg', label: 'AVIF to JPG', group: 'AVIF' },
    { href: '/avif-to-webp', label: 'AVIF to WebP', group: 'AVIF' },
    { href: '/avif-to-gif', label: 'AVIF to GIF', group: 'AVIF' },
    { href: '/avif-to-apng', label: 'AVIF to APNG', group: 'AVIF' },
    { href: '/jfif-to-jpg', label: 'JFIF to JPG', group: 'JFIF' },
    { href: '/jfif-to-png', label: 'JFIF to PNG', group: 'JFIF' },
    { href: '/webp-to-png', label: 'WebP to PNG', group: 'WebP' },
    { href: '/webp-to-jpg', label: 'WebP to JPG', group: 'WebP' },
    { href: '/webp-to-gif', label: 'WebP to GIF', group: 'WebP' },
    { href: '/jpg-to-avif', label: 'JPG to AVIF', group: 'To AVIF' },
    { href: '/png-to-avif', label: 'PNG to AVIF', group: 'To AVIF' },
    { href: '/webp-to-avif', label: 'WebP to AVIF', group: 'To AVIF' },
    { href: '/jpg-to-webp', label: 'JPG to WebP', group: 'To WebP' },
    { href: '/png-to-webp', label: 'PNG to WebP', group: 'To WebP' },
  ],
  viewer: { href: '/avif-viewer', label: 'AVIF viewer' },
  extension: { href: '/extension', label: 'Chrome extension' },
  guides: Object.values(GUIDE_CARDS),
  about: [
    { href: '/about', label: 'About AVIFBox' },
    { href: '/privacy', label: 'Privacy' },
  ],
} as const;

/** Trust badges shown under every converter. */
export const STAMPS = [
  { title: 'No upload', note: 'Converted on your device' },
  { title: 'No account', note: 'Nothing to sign up for' },
  { title: 'No watermark', note: 'Your image, untouched' },
  { title: 'Free', note: 'No quota, no paid tier' },
] as const;

export const RELATED = {
  avifToPng: {
    href: '/avif-to-png',
    label: 'AVIF to PNG',
    note: 'Lossless, with transparency, animation and HDR handled.',
    kind: 'Converter',
  },
  avifToJpg: {
    href: '/avif-to-jpg',
    label: 'AVIF to JPG',
    note: 'Small files that every app and upload form accepts.',
    kind: 'Converter',
  },
  avifToApng: {
    href: '/avif-to-apng',
    label: 'AVIF to APNG',
    note: 'An animated AVIF as one PNG that still moves.',
    kind: 'Converter',
  },
  avifToWebp: {
    href: '/avif-to-webp',
    label: 'AVIF to WebP',
    note: 'Small web-ready WebP files with transparency kept.',
    kind: 'Converter',
  },
  avifToGif: {
    href: '/avif-to-gif',
    label: 'AVIF to GIF',
    note: 'Turn animated or still AVIF into a universal GIF.',
    kind: 'Converter',
  },
  jfifToJpg: {
    href: '/jfif-to-jpg',
    label: 'JFIF to JPG',
    note: 'A lossless rename: the image data is not touched.',
    kind: 'Converter',
  },
  jfifToPng: {
    href: '/jfif-to-png',
    label: 'JFIF to PNG',
    note: 'For editing and for tools that insist on PNG.',
    kind: 'Converter',
  },
  webpToPng: {
    href: '/webp-to-png',
    label: 'WebP to PNG',
    note: 'Keeps transparency; splits animated WebP into frames.',
    kind: 'Converter',
  },
  webpToJpg: {
    href: '/webp-to-jpg',
    label: 'WebP to JPG',
    note: 'Small files for anything that refuses WebP.',
    kind: 'Converter',
  },
  webpToGif: {
    href: '/webp-to-gif',
    label: 'WebP to GIF',
    note: 'Turn animated or still WebP into a GIF that plays everywhere.',
    kind: 'Converter',
  },
  jpgToAvif: {
    href: '/jpg-to-avif',
    label: 'JPG to AVIF',
    note: 'Photos about half the size, for a faster website.',
    kind: 'Converter',
  },
  pngToAvif: {
    href: '/png-to-avif',
    label: 'PNG to AVIF',
    note: 'Far smaller files that keep their transparency.',
    kind: 'Converter',
  },
  webpToAvif: {
    href: '/webp-to-avif',
    label: 'WebP to AVIF',
    note: 'The newer format, usually smaller again.',
    kind: 'Converter',
  },
  jpgToWebp: {
    href: '/jpg-to-webp',
    label: 'JPG to WebP',
    note: 'Shrink JPG and JFIF photos for faster web pages.',
    kind: 'Converter',
  },
  pngToWebp: {
    href: '/png-to-webp',
    label: 'PNG to WebP',
    note: 'Much smaller web images with full alpha transparency kept.',
    kind: 'Converter',
  },
  ...GUIDE_CARDS,
  extension: {
    href: '/extension',
    label: 'Chrome extension',
    note: 'Right-click any image on the web and save it as PNG or JPG locally.',
    kind: 'Extension',
  },
  viewer: {
    href: NAV.viewer.href,
    label: 'AVIF viewer',
    note: 'See the picture, its details and every frame of an animation.',
    kind: 'Viewer',
  },
} as const satisfies Record<string, Related>;

export const PRIVACY_FAQ: Faq = {
  question: 'Are my files uploaded to a server?',
  answer: 'No. Your browser decodes and re-encodes the images on your own device, and the files never leave it.',
};

export const BATCH_FAQ: Faq = {
  question: 'How many files can I convert at once?',
  answer: `Up to ${LIMITS}, and as many batches as you like. There is no daily limit; a very large image is bounded only by your device’s memory.`,
};

export const LIMITS_AND_PRIVACY: Section = {
  id: 'privacy',
  title: 'Limits and privacy, stated plainly',
  body: [
    `One batch holds ${LIMITS}. Those are guard rails, not a paywall: no daily quota, no account, no paid tier, and as many batches as you like. The real limit is your device’s memory, because that is where the work happens.`,
    'Your browser does the decoding and encoding, so the files are never sent anywhere. You need not take that on trust: this page’s security policy only lets it talk to avifbox.com, and your browser’s network panel will show that converting sends nothing.',
  ],
};
