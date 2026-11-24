import type { Lang } from '../i18n/languages';
import { say } from '../i18n/say';
import { en, type UiMessages } from '../i18n/ui/en';

const UNITS = ['B', 'KB', 'MB', 'GB'];

/** `1536` -> `1.5 KB`, `1,5 KB` in Spanish. Three significant digits, binary units. */
export function formatBytes(bytes: number, lang: Lang = 'en'): string {
  let value = bytes;
  let unit = 0;
  while (value >= 999.5 && unit < UNITS.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 }).format(value)} ${UNITS[unit]}`;
}

/** How the output size compares with the input: `4.6× larger`, `40% larger`, `38% smaller`. */
export function sizeChange(input: number, output: number, { lang, size }: UiMessages = en): string {
  if (input <= 0 || output === input) return size.same;
  const percent = Math.max(1, Math.round(Math.abs(output / input - 1) * 100));
  if (output < input) return say(lang, size.smaller, { percent });
  if (output < input * 2) return say(lang, size.larger, { percent });
  const factor = new Intl.NumberFormat(lang, { maximumFractionDigits: 1, useGrouping: false }).format(output / input);
  return say(lang, size.times, { factor });
}
