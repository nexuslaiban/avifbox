import { SITE } from '../../content/identity';
import {
  SAMPLE_BUTTONS,
  SAMPLE_SETS,
  type SampleButtonLabel,
  type SampleResultLabel,
  type SampleSource,
} from '../../content/samples';
import { LIMITS, NAV, RELATED, STAMPS } from '../../content/site';
import type { Related } from '../../content/types';
import type { Lang } from '../languages';

/** The English address of a page that has a version in every language, other than the home page. */
export type NamedPage =
  | (typeof NAV.converters)[number]['href']
  | typeof NAV.viewer.href
  | typeof NAV.extension.href
  | (typeof NAV.guides)[number]['href'];
/** The English address of a page a card can lead to. */
export type CardTarget = (typeof RELATED)[keyof typeof RELATED]['href'];
/** A heading of the Converters menu. */
export type Group = (typeof NAV.converters)[number]['group'];

/**
 * The messages of the page templates in English: header, footer, the parts every tool page and the
 * viewer share. What only one page says is that page's copy (`src/content/`). Where the English
 * already lives in `src/content/`, it is taken from there; a translation spells everything out.
 */
export const en = {
  lang: 'en' as Lang,
  header: {
    home: '{name} home',
    nav: 'Converters, viewer and guides',
    converters: 'Converters',
    guides: 'Guides',
    language: 'Language',
  },
  groups: { AVIF: 'AVIF', JFIF: 'JFIF', WebP: 'WebP', 'To AVIF': 'To AVIF', 'To WebP': 'To WebP' } satisfies Record<
    Group,
    string
  >,
  /** The names of the pages that have versions, as menus and cards list them. */
  names: Object.fromEntries(
    [...NAV.converters, NAV.viewer, NAV.extension, ...NAV.guides].map((link) => [link.href, link.label]),
  ) as Record<NamedPage, string>,
  /** What a card says about the page it leads to. */
  notes: Object.fromEntries(Object.values(RELATED).map((related) => [related.href, related.note])) as Record<
    CardTarget,
    string
  >,
  kinds: {
    Converter: 'Converter',
    Guide: 'Guide',
    Viewer: 'Viewer',
    Extension: 'Extension',
  } satisfies Record<Related['kind'], string>,
  footer: {
    about: `${SITE.tagline}. Your files are converted on your own device and are never uploaded.`,
    converters: 'Converters',
    guides: 'Guides',
    site: 'About',
    source: 'Source code (GitHub)',
    fine: 'No cookies, no tracking, no ads. AVIF decoding for HDR images uses libavif, © Alliance for Open Media and jSquash contributors.',
  },
  /** The shipping label at the top of a tool. */
  label: { from: 'From', to: 'To', handling: 'Handling', onDevice: 'On your device' },
  noscript: {
    converter: 'The converter needs JavaScript, because your browser does the converting. Nothing is sent to a server.',
    viewer: 'The viewer needs JavaScript, because your browser does the work. Nothing is sent to a server.',
  },
  stamps: {
    label: 'Why AVIFBox',
    items: STAMPS.map(({ title, note }): { title: string; note: string } => ({ title, note })),
  },
  tool: { outputFormat: 'Output format', convertTo: 'Convert to', versus: '{a} vs {b}' },
  /** What a tool runs on, as its structured data says it. */
  app: {
    operatingSystem: 'Any — runs in the web browser',
    browserRequirements: 'Requires JavaScript and a current version of Chrome, Edge, Firefox or Safari',
  },
  facts: {
    title: 'Packing list',
    caption: '{name} — details',
    converter: 'Converter details',
    viewer: 'Viewer details',
    price: 'Price',
    priceValue: 'Free — no account, no watermark, no quota',
    worksIn: 'Works in',
    worksInValue: 'Chrome, Edge, Firefox and Safari, on desktop and mobile',
    input: 'Input',
    output: 'Output',
    batch: 'Batch size',
    batchValue: LIMITS as string,
    processing: 'Processing',
    processingValue: 'On your device; nothing is uploaded',
    metadata: 'Metadata',
  },
  faq: 'Questions people ask',
  more: 'More from the box',
  guide: {
    home: 'Home',
    updated: 'Updated',
    guideKind: 'Guide',
    subject: 'Subject',
    whatIsLabel: 'File formats',
    howToLabel: 'How to',
    troubleshootLabel: 'Troubleshooting',
    compareLabel: 'Comparison',
  },
  samples: {
    title: 'Sample files, measured',
    intro:
      'Three AVIF files and what this converter makes of them. The sizes are read from the files themselves — download either side and check.',
    download: 'Download',
    downloadSample: 'Download sample {file}',
    /** One result's size against its source: "8.2× larger as Truecolor". */
    result: '{change} as {label}',
    /** Between the results of one sample, and around all of them. */
    separator: ', ',
    sentence: '{list}.',
    /** The labels of the sample buttons in the drop zone, by their English label. */
    buttons: Object.fromEntries(SAMPLE_BUTTONS.map(({ label }) => [label, label])) as Record<SampleButtonLabel, string>,
    /** The words of each sample, by its file. */
    sets: Object.fromEntries(
      SAMPLE_SETS.map(({ source, title, note, alt, credit }) => [source, { title, note, alt, credit }]),
    ) as Record<SampleSource, { title: string; note: string; alt: string; credit: string | undefined }>,
    /** Each result by its English name: its label, and the short form the size comparison uses. */
    results: Object.fromEntries(
      SAMPLE_SETS.flatMap((set) => set.results).map(({ label }) => [
        label,
        { label: label as string, short: label.replace('PNG · ', '') },
      ]),
    ) as Record<SampleResultLabel, { label: string; short: string }>,
  },
};

export type SiteMessages = typeof en;
