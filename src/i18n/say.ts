/**
 * A message that counts: one text per plural category the language uses (`Intl.PluralRules`). `other`
 * is always there, and stands in for a category the message does not give.
 */
export type Plural = { other: string } & Partial<Record<Intl.LDMLPluralRule, string>>;

export type Message = string | Plural;

/** Marks a message of a catalog as one that counts, so that every language may give its own forms. */
export const plural = (forms: Plural): Plural => forms;

/**
 * Whether `values` was given `name` itself, and does not merely inherit it as every object inherits
 * `toString`. Not `Object.hasOwn`: Chrome before 93 has none, and the converter does not ask for it.
 */
const given = (values: object, name: string): boolean => Object.prototype.hasOwnProperty.call(values, name);

/** The text of `message` for `count`, by the plural rules of `lang`. */
function form(lang: string, message: Message, count: unknown): string {
  if (typeof message === 'string') return message;
  return message[new Intl.PluralRules(lang).select(Number(count))] ?? message.other;
}

/**
 * The text of `message` in `lang`, its `{placeholders}` filled with `values` as they are: a number that
 * must be written in the language's way is formatted before it is passed. A message that counts is
 * chosen by `values.count`, which the types require for it.
 */
export function say(lang: string, message: Plural, values: Record<string, string | number> & { count: number }): string;
export function say(lang: string, message: string, values?: Record<string, string | number>): string;
export function say(lang: string, message: Message, values: Record<string, string | number> = {}): string {
  return form(lang, message, values.count).replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    given(values, name) ? String(values[name]) : placeholder,
  );
}

/**
 * `say` for a message whose placeholders stand for markup (`<strong>`, `<kbd>`, a link): the text cut
 * at its placeholders, with the values in their place, for a component to render. A message that
 * counts is chosen by `values.count`, which need not appear in it.
 */
export function parts<T>(
  lang: string,
  message: Plural,
  values: Record<string, T | string | number> & { count: number },
): (T | string)[];
export function parts<T>(lang: string, message: string, values: Record<string, T | string | number>): (T | string)[];
export function parts<T>(lang: string, message: Message, values: Record<string, T | string | number>): (T | string)[] {
  return form(lang, message, values.count)
    .split(/(\{\w+\})/)
    .filter((piece) => piece !== '')
    .map((piece) => {
      const name = /^\{(\w+)\}$/.exec(piece)?.[1];
      if (name === undefined || !given(values, name)) return piece;
      const value = values[name];
      return typeof value === 'number' ? String(value) : value;
    });
}
