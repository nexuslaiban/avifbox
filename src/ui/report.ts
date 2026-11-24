import { SITE } from '../content/identity';
import type { Failure } from '../engine/errors';
import { failureText } from '../i18n/failure';
import { en, type UiMessages } from '../i18n/ui/en';

/**
 * Where "report a failure" leads: a draft in the visitor's own mail program, which they read before it
 * leaves. It holds what it takes to reproduce the failure and nothing about the file — what a file is
 * called is the visitor's business. The question is asked in the language of the page; the rest is
 * for the site's owner, in English.
 */
export function reportHref(page: string, errors: Failure[], browser: string, messages: UiMessages = en): string {
  const lines = [
    messages.report.ask,
    '',
    `Page: ${SITE.url}${page}`,
    ...new Set(errors.map((failure) => `Error: ${failureText(failure)}`)),
    `Browser: ${browser}`,
  ];
  const subject = encodeURIComponent(`AVIFBox problem report: ${page}`);
  return `mailto:${SITE.email}?subject=${subject}&body=${encodeURIComponent(lines.join('\r\n'))}`;
}
