import type { Locale } from '../i18n';

const DATE_LOCALES: Record<Locale, string> = {
  en: 'en-US',
  de: 'de-DE',
  es: 'es-ES',
  ru: 'ru-RU',
  pl: 'pl-PL',
};

export const formatPostDate = (date: Date, locale: Locale): string =>
  date.toLocaleDateString(DATE_LOCALES[locale], { year: 'numeric', month: 'long', day: 'numeric' });
