import { DEFAULT_LOCALE, getDict, LOCALES, type Locale } from '../i18n';
import { typesetAll } from '../i18n/typeset';
import snapshot from './snapshot.generated.json';
import type {
  IMarketingFeature,
  IMarketingLanding,
  IMarketingLinks,
  IMarketingSnapshot,
} from './types.generated';
import { safeUrl, storeUrl } from './urls';

export type MarketingSnapshot = Omit<IMarketingSnapshot, 'pricing'> & {
  pricing: IMarketingSnapshot['pricing'] | null;
};
// The prebuild fetch validates this JSON against the generated shared contract.
export const marketingSnapshot = snapshot as MarketingSnapshot;
export const marketingLinks = (locale: Locale): IMarketingLinks =>
  marketingSnapshot.landing.find((page) => page.locale === locale)?.links ?? {
    webAppUrl: safeUrl(import.meta.env.PUBLIC_WEB_APP_URL),
    appStoreUrl: storeUrl(import.meta.env.PUBLIC_APP_STORE_URL, 'apple'),
    googlePlayUrl: storeUrl(import.meta.env.PUBLIC_GOOGLE_PLAY_URL, 'google'),
    social: [],
  };
/** The language a link asks the app for. An English page asks for none: the app starts in English. */
export const appLanguage = (locale: Locale): string | undefined =>
  locale === DEFAULT_LOCALE ? undefined : locale;
/** The app's first page in the language of this one, or null until the app has an address. */
export const appHome = (locale: Locale): string | null => {
  const { webAppUrl } = marketingLinks(locale);
  const language = appLanguage(locale);
  if (!webAppUrl || !language) return webAppUrl;

  const url = new URL(webAppUrl);
  url.searchParams.set('lang', language);
  return url.href;
};
export const hasCompleteLocalizedLanding = (
  landing: readonly Pick<IMarketingLanding, 'locale'>[],
  locales: readonly Locale[] = LOCALES,
) => locales.every((locale) => landing.some((page) => page.locale === locale));
const hasLocalizedLanding = hasCompleteLocalizedLanding(marketingSnapshot.landing);
export const marketingLanding = (locale: Locale) =>
  hasLocalizedLanding
    ? (marketingSnapshot.landing.find((page) => page.locale === locale) ?? null)
    : null;
// The page as it is written in this repository. The console starts from it, and the site shows it
// until the CMS has a page for every language.
export const defaultLanding = (locale: Locale): IMarketingLanding => {
  const t = getDict(locale);
  const feature = (
    id: IMarketingFeature['id'],
    { heading, lede }: { heading: string; lede: string },
  ): IMarketingFeature => ({ id, title: heading, description: lede, enabled: true, image: null });

  return {
    locale,
    hero: {
      eyebrow: t.hero.eyebrow,
      heading: t.hero.title,
      description: t.hero.lede,
      ctaLabel: t.header.start,
      image: null,
    },
    features: [
      feature('mock-interviews', t.interview),
      feature('coding-assessments', t.assessment),
      feature('quick-practice', t.quickPractice),
      feature('progress', t.progress),
      feature('enterprise', t.teamsBand),
    ],
    pricing: {
      heading: t.pricing.heading,
      description: t.pricing.foot,
      freeDescription: t.pricing.blurb,
      proDescription: t.pricing.proBlurb,
      enterpriseDescription: t.pricing.enterpriseBlurb,
    },
    faq: t.faq.items.map((item) => ({ question: item.q, answer: item.a, enabled: true })),
    links: marketingLinks(locale),
    seo: { title: t.meta.title, description: t.meta.description, image: null },
    footerDescription: t.footer.blurb,
  };
};
// What the home page shows. The header and the footer read it too, so that they never link to a
// section that is switched off.
export const landingContent = (locale: Locale): IMarketingLanding =>
  typesetAll(marketingLanding(locale) ?? defaultLanding(locale), locale);
export const enabledFeatures = (content: IMarketingLanding): IMarketingFeature[] =>
  content.features.filter((feature) => feature.enabled);
/** Links into a feature that is switched off lead nowhere, so they go with it. */
export const withFeature = <T extends { feature?: string | undefined }>(
  links: readonly T[],
  content: IMarketingLanding,
): T[] => {
  const enabled = enabledFeatures(content).map((feature): string => feature.id);
  return links.filter((link) => !link.feature || enabled.includes(link.feature));
};
export const publishedArticles = (locale: Locale) =>
  marketingSnapshot.articles
    .filter((article) => article.locale === locale)
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
