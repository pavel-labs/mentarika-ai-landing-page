// Line breaks that no browser gets right by itself: a dash never starts a line, and a short first
// word of a sentence never ends one. In Russian and Polish neither does a one-letter word, nor a
// Russian preposition.
const SHORT_WORDS: Readonly<Record<string, RegExp>> = {
  pl: /(^|[\s(„])((?:\p{L} )+)/gu,
  ru: /(^|[\s(«„])((?:(?:\p{L}|во|до|за|из|ко|на|об|от|по|со) )+)/giu,
};

export function typeset(text: string, locale: string): string {
  const result = text
    .replace(/ ([–—]) /g, '\u00a0$1 ')
    .replace(/([.!?…] \p{L}{1,3}) /gu, '$1\u00a0');
  const short = SHORT_WORDS[locale];

  return short
    ? result.replace(
        short,
        (_, before: string, words: string) => before + words.replaceAll(' ', '\u00a0'),
      )
    : result;
}

export function typesetAll<T>(value: T, locale: string): T {
  if (typeof value === 'string') return typeset(value, locale) as T;
  if (Array.isArray(value)) return value.map((item: unknown) => typesetAll(item, locale)) as T;
  if (value === null || typeof value !== 'object') return value;

  return Object.fromEntries(
    Object.entries(value).map(([key, item]) => [key, typesetAll<unknown>(item, locale)]),
  ) as T;
}

/** For places that take plain text only: search results, link previews, structured data. */
export const plainSpaces = (text: string): string => text.replaceAll('\u00a0', ' ');
