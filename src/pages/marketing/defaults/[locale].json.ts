import { LOCALES, type Locale } from '../../../i18n';
import { plainSpaces } from '../../../i18n/typeset';
import { defaultLanding } from '../../../marketing/content';

export const getStaticPaths = () =>
  LOCALES.map((locale) => ({ params: { locale }, props: { locale } }));

// The console starts a page from these texts.
export const GET = ({ props }: { props: { locale: Locale } }) =>
  new Response(plainSpaces(JSON.stringify(defaultLanding(props.locale))), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
