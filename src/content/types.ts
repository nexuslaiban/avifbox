import type { ConvertOptions, Target } from '../engine/types';

/** Strings marked "HTML" may contain inline markup (<a>, <strong>, <em>, <code>) and are rendered as is. */

export interface Step {
  title: string;
  /** HTML */
  body: string;
}

export interface Comparison {
  caption: string;
  columns: [string, string];
  /** [aspect, left format, right format] */
  rows: [string, string, string][];
}

export interface Section {
  id: string;
  title: string;
  /** HTML blocks: paragraphs, or a whole <ul>. */
  body: string[];
}

export interface Faq {
  question: string;
  /** HTML */
  answer: string;
}

export interface Related {
  href: string;
  label: string;
  note: string;
  kind: 'Converter' | 'Guide' | 'Viewer' | 'Extension';
}

export interface ToolPage {
  slug: string;
  /** Shipping-label fields, e.g. ".AVIF" -> ".PNG". */
  from: string;
  to: string;
  /** How the source reads in the drop zone ("AVIF"), and the picker filter. */
  sourceLabel: string;
  accept: string;
  target: Target;
  /** How an animated source is exported until the visitor chooses otherwise. Default: one file per frame. */
  animation?: ConvertOptions['animation'];
  /** The same source converted to the other output format, shown as a tab. */
  sibling?: { label: string; href: string };
  offerKeepJpeg?: boolean;
  title: string;
  description: string;
  /** HTML; wrap the word to highlight in <em>. */
  h1: string;
  lede: string;
  howToTitle: string;
  steps: Step[];
  comparison: Comparison;
  sections: Section[];
  /** Show the downloadable sample files (AVIF pages). */
  samples?: boolean;
  faq: Faq[];
  /** Fact sheet rows that differ per tool; the rest is shared. */
  input: string;
  output: string;
  metadata: string;
  related: Related[];
}

/** The words of a tool page: what a translation gives. The English page (`ToolPage`) adds what the converter does. */
export type ToolCopy = Pick<
  ToolPage,
  | 'title'
  | 'description'
  | 'h1'
  | 'lede'
  | 'howToTitle'
  | 'steps'
  | 'comparison'
  | 'sections'
  | 'faq'
  | 'input'
  | 'output'
  | 'metadata'
>;

export interface Feature {
  title: string;
  body: string;
}

/** The words of the home page. */
export interface HomeCopy {
  title: string;
  description: string;
  /** HTML; wrap the word to highlight in <em>. */
  h1: string;
  lede: string;
  /** HTML: where the outputs live that this page's converter does not make. A paragraph of its own, or its links jump when the web font arrives (AC-29). */
  otherOutputs: string;
  /** How the formats it takes read in the drop zone. */
  sourceLabel: string;
  convertersTitle: string;
  /** A line on each converter, by slug. */
  blurbs: Record<string, string>;
  howToTitle: string;
  steps: Step[];
  whyTitle: string;
  features: Feature[];
  formatsTitle: string;
  formatsCaption: string;
  /** The columns of the table of what each conversion keeps. */
  formatsColumns: [string, string, string];
  /** What survives each conversion, by slug: quality, transparency, animation. */
  keeps: Record<string, [string, string, string]>;
  faq: Faq[];
  guidesTitle: string;
  /** The converter's name in the structured data, after the site's. */
  appName: string;
}

/** The words of the viewer page. */
export interface ViewerCopy {
  title: string;
  description: string;
  /** HTML; wrap the word to highlight in <em>. */
  h1: string;
  lede: string;
  /** The shipping label: what the tool is, and what it looks at. */
  label: { tool: string; viewer: string; subject: string };
  howToTitle: string;
  steps: Step[];
  sections: Section[];
  faq: Faq[];
  /** The packing list: label and value. */
  facts: [string, string][];
  /** The viewer's name in the structured data, after the site's. */
  appName: string;
}

/** The words of the "What is AVIF?" guide. */
export interface WhatIsAvifCopy {
  title: string;
  description: string;
  /** HTML; wrap the word to highlight in <em>. */
  h1: string;
  headline: string;
  /** HTML */
  lede: string;
  shortAnswerTitle: string;
  /** HTML paragraphs */
  shortAnswer: string[];
  abilitiesTitle: string;
  abilitiesCaption: string;
  abilities: [string, string][];
  comparedTitle: string;
  comparedLabel: string;
  comparedCaption: string;
  comparedColumns: [string, string, string, string];
  versus: [string, string, string, string, string][];
  supportTitle: string;
  /** HTML paragraphs */
  support: string[];
  tradeOffsTitle: string;
  /** HTML list items (inner HTML of each <li>) */
  tradeOffs: string[];
  convertTitle: string;
  /** HTML paragraphs */
  convert: string[];
  faq: Faq[];
}

/** The words of the "How to open an AVIF file" guide. */
export interface HowToOpenAvifCopy {
  title: string;
  description: string;
  /** HTML; wrap the word to highlight in <em>. */
  h1: string;
  headline: string;
  lede: string;
  viewerNoscript: string;
  glanceTitle: string;
  glanceLabel: string;
  glanceCaption: string;
  glanceColumns: [string, string];
  glance: [string, string, string][];
  systems: Section[];
  convertTitle: string;
  /** HTML paragraphs */
  convert: string[];
  faq: Faq[];
}

/** The words of the browser extension page (`/extension`). */
export interface ExtensionCopy {
  title: string;
  description: string;
  /** HTML; wrap the word to highlight in <em>. */
  h1: string;
  lede: string;
  label: { kind: string; name: string; platform: string };
  statusTitle: string;
  /** HTML paragraphs */
  statusBody: string[];
  howToTitle: string;
  steps: Step[];
  installTitle: string;
  installSteps: Step[];
  permissionsTitle: string;
  permissionsLabel: string;
  permissionsCaption: string;
  permissionsColumns: [string, string];
  permissions: [string, string][];
  sections: Section[];
  faq: Faq[];
  facts: [string, string][];
  /** What it runs on, as its structured data says it. */
  browserRequirements: string;
  appName: string;
}

/** The words of the "Why images save as AVIF" troubleshooting guide. */
export interface WhySaveAsAvifCopy {
  title: string;
  description: string;
  /** HTML; wrap the word to highlight in <em>. */
  h1: string;
  headline: string;
  lede: string;
  converterNoscript: string;
  appsTitle: string;
  appsLabel: string;
  appsCaption: string;
  appsColumns: [string, string];
  apps: [string, string, string][];
  sections: Section[];
  faq: Faq[];
}

/** The words of the "AVIF vs WebP" comparison guide. */
export interface AvifVsWebpCopy {
  title: string;
  description: string;
  /** HTML; wrap the word to highlight in <em>. */
  h1: string;
  headline: string;
  lede: string;
  shortAnswerTitle: string;
  /** HTML paragraphs */
  shortAnswer: string[];
  tableTitle: string;
  tableLabel: string;
  tableCaption: string;
  tableColumns: [string, string];
  /** [aspect, AVIF, WebP]; the two formats are HTML */
  rows: [string, string, string][];
  sections: Section[];
  pictureTitle: string;
  pictureIntro: string;
  pictureNote: string;
  faq: Faq[];
}

/** A conversion guide with a worked example alongside its opening section. */
export interface ExampleGuideCopy {
  title: string;
  description: string;
  /** HTML */
  h1: string;
  lede: string;
  sections: [Section, ...Section[]];
  faq: Faq[];
}

/** Everything a language says on the pages that have versions. */
export interface PageCopy {
  home: HomeCopy;
  viewer: ViewerCopy;
  extension: ExtensionCopy;
  guides: {
    whatIsAvif: WhatIsAvifCopy;
    howToOpenAvif: HowToOpenAvifCopy;
    whySaveAsAvif: WhySaveAsAvifCopy;
    avifVsWebp: AvifVsWebpCopy;
    pngSize: ExampleGuideCopy;
    transparency: ExampleGuideCopy;
    animatedAvif: ExampleGuideCopy;
  };
  /** By slug. */
  tools: Record<string, ToolCopy>;
}
