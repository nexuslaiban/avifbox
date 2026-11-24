/**
 * A message that counts: one text per plural category the language uses (`Intl.PluralRules`). `other`
 * is always there, and stands in for a category the message does not give.
 */
export type Plural = { other: string } & Partial<Record<Intl.LDMLPluralRule, string>>;

export type Message = string | Plural;

/** Marks a message of a catalog as one that counts, so that every language may give its own forms. */
export const plural = (forms: Plural): Plural => forms;

/**
 * The text of `message` in `lang`, its `{placeholders}` filled with `values` as they are: a number that
 * must be written in the language's way is formatted before it is passed. A message that counts is
 * chosen by `values.count`.
 */
export function say(lang: string, message: Message, values: Record<string, string | number> = {}): string {
  const text =
    typeof message === 'string'
      ? message
      : (message[new Intl.PluralRules(lang).select(Number(values.count))] ?? message.other);
  return text.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    name in values ? String(values[name]) : placeholder,
  );
}
