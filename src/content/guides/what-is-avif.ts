import { cite } from '../sources';
import type { WhatIsAvifCopy } from '../types';

export const whatIsAvif: WhatIsAvifCopy = {
  title: 'What Is an AVIF File (.avif)? Format & How to Open | AVIFBox',
  description:
    'What is an AVIF file (.avif)? How the AV1 image format compares with JPG, PNG and WebP, which apps support the .avif extension, and how to open or convert it.',
  h1: 'What is <em>AVIF</em>?',
  headline: 'What is AVIF?',
  lede: 'AVIF is an image format that makes pictures much smaller than JPG or PNG without making them look worse. It is why some images you save from the web end in <code>.avif</code> — and why some programs refuse to open them.',
  shortAnswerTitle: 'The short answer',
  shortAnswer: [
    'AVIF stands for <strong>AV1 Image File Format</strong>. It stores a picture compressed with AV1 — a video codec — inside the same kind of container that HEIC uses. In effect, an AVIF is a single, very well compressed video frame.',
    `The format was ${cite('avifSpec', 'published in February 2019')} by the ${cite('aom', 'Alliance for Open Media')}, whose members include Google, Apple, Microsoft, Mozilla, Netflix and Amazon. It is royalty-free, which is why browsers adopted it quickly.`,
    `Websites use AVIF because it saves bandwidth: at the same visual quality an AVIF is ${cite('avifSavings', 'roughly half the size of a JPG')} and noticeably smaller than a WebP.`,
  ],
  abilitiesTitle: 'What AVIF can do',
  abilitiesCaption: 'AVIF at a glance',
  abilities: [
    ['Compression', 'Lossy and lossless, both from the AV1 codec'],
    ['Colour depth', '8, 10 or 12 bits per channel'],
    ['HDR', 'Yes — PQ and HLG, with wide colour gamut'],
    ['Transparency', 'Yes, a full alpha channel'],
    ['Animation', 'Yes, as an image sequence'],
    ['File extension', '.avif'],
    ['MIME type', 'image/avif'],
    ['Licence', 'Royalty-free'],
  ],
  comparedTitle: 'AVIF vs JPG, PNG and WebP',
  comparedLabel: 'AVIF compared with JPG, PNG and WebP',
  comparedCaption: 'AVIF compared with the formats it replaces',
  comparedColumns: ['AVIF', 'JPG', 'PNG', 'WebP'],
  versus: [
    ['Released', '2019', '1992', '1996', '2010'],
    ['Compression', 'Lossy or lossless', 'Lossy', 'Lossless', 'Lossy or lossless'],
    ['Photo size at similar quality', 'Smallest', 'About twice AVIF', 'Many times larger', 'Between AVIF and JPG'],
    ['Transparency', 'Yes', 'No', 'Yes', 'Yes'],
    ['Animation', 'Yes', 'No', 'Yes (APNG)', 'Yes'],
    ['HDR and 10-bit', 'Yes', 'No', '16-bit, HDR rarely supported', 'No'],
    ['Opens everywhere', 'Not yet', 'Yes', 'Yes', 'Mostly'],
  ],
  supportTitle: 'Where AVIF works',
  support: [
    `<strong>Browsers.</strong> Chrome has read AVIF since version 85 (2020), Firefox since 93 (2021), ${cite('safari16', 'Safari since 16')} (2022) and Edge since 121 (2024). Together that is ${cite('caniuseAvif', 'over 95% of browsers in use')}.`,
    `<strong>Operating systems.</strong> macOS 13, iOS 16 and ${cite('android12', 'Android 12')} and later open AVIF in their built-in apps. Windows 10 and 11 need the free ${cite('av1Extension', 'AV1 Video Extension')} from the Microsoft Store.`,
    `<strong>Software.</strong> Photoshop reads AVIF from ${cite('photoshop', 'version 26.8, released in June 2025')}, and GIMP from ${cite('gimp', 'version 2.10.22')}. Older editors, office suites, email clients and many upload forms still reject it.`,
    'The practical steps for each system are in <a href="/how-to-open-avif-file">how to open an AVIF file</a>.',
  ],
  tradeOffsTitle: 'The trade-offs',
  tradeOffs: [
    '<strong>Compatibility.</strong> The reason most people go looking for a converter: plenty of software has never heard of AVIF.',
    '<strong>Slow to create.</strong> Encoding an AVIF takes far longer than saving a JPG. Viewing one is fast.',
    '<strong>Smoothing.</strong> At very small file sizes AVIF blurs fine texture, such as skin and foliage, rather than showing blocks.',
    '<strong>No going back.</strong> Converting a lossy AVIF to another format cannot recover the detail it dropped, although nothing more is lost if the target is lossless.',
  ],
  convertTitle: 'Opening and converting AVIF',
  convert: [
    'If an AVIF will not open, or a website will not accept it, convert it. <a href="/avif-to-png">AVIF to PNG</a> gives a lossless copy and keeps transparency (see <a href="/why-avif-to-png-is-larger">why PNG gets bigger</a>); it also splits <a href="/animated-avif">animated AVIF</a> into frames and tone-maps HDR. <a href="/avif-to-jpg">AVIF to JPG</a> gives the smallest file that opens everywhere, <a href="/avif-to-webp">AVIF to WebP</a> balances light size and compatibility, and <a href="/avif-to-gif">AVIF to GIF</a> or <a href="/avif-to-apng">AVIF to APNG</a> keeps an animation moving in one file.',
    'To see what one file holds — its dimensions, bit depth, HDR and frames — open it in the <a href="/avif-viewer">AVIF viewer</a>, or compare formats in <a href="/avif-vs-webp">AVIF vs WebP</a>.',
    'Making AVIF files for a faster website goes the other way: <a href="/jpg-to-avif">JPG to AVIF</a>, <a href="/png-to-avif">PNG to AVIF</a> and <a href="/webp-to-avif">WebP to AVIF</a> encode them directly in your browser.',
    'AVIF is not the only format a website hands you. A picture saved as .webp opens in fewer programs than a JPG, and <a href="/webp-to-jpg">WebP to JPG</a> fixes that. A .jfif is already a JPEG under another name, so <a href="/jfif-to-jpg">JFIF to JPG</a> only has to rename it, or use <a href="/jfif-to-png">JFIF to PNG</a> for editing.',
    'The viewer and all the converters run in your browser. The image is decoded on your own device and never uploaded.',
  ],
  faq: [
    {
      question: 'Is AVIF better than JPG?',
      answer:
        'For file size, yes: an AVIF is typically about half the size of a JPG that looks the same, and it adds transparency, HDR and animation. JPG still wins on compatibility — it opens in everything.',
    },
    {
      question: 'Is AVIF lossless?',
      answer:
        'It can be, but most AVIF files are lossy, because that is where the format saves the most space. The file itself does not say which it is.',
    },
    {
      question: 'Does AVIF support transparency?',
      answer:
        'Yes. AVIF carries a full alpha channel, so it can replace PNG for logos and cut-outs where the software supports it.',
    },
    {
      question: 'Who created AVIF?',
      answer:
        'The Alliance for Open Media, an industry group whose members include Google, Apple, Microsoft, Mozilla, Netflix and Amazon. The specification was published in February 2019.',
    },
    {
      question: 'Is AVIF free to use?',
      answer:
        'Yes. The format and the AV1 codec underneath it are royalty-free, which is a large part of why browsers adopted them.',
    },
    {
      question: 'How do I convert an AVIF file?',
      answer:
        'Use <a href="/avif-to-png">AVIF to PNG</a> for a lossless copy with transparency, or <a href="/avif-to-jpg">AVIF to JPG</a> for a small file that opens anywhere. Both run in your browser without uploading anything.',
    },
  ],
};
