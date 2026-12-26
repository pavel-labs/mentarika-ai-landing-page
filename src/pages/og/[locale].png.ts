import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { Resvg } from '@resvg/resvg-js';
import type { APIRoute, GetStaticPaths } from 'astro';
import satori, { type Font } from 'satori';
import { CARD, CARD_SCRIPTS, socialCard } from '../../features/social-card/card';
import { LOCALES, type Locale } from '../../i18n';

// One picture per language, drawn at build time: /og/<locale>.png. Slack, LinkedIn and the rest do
// not show SVG.
export const getStaticPaths: GetStaticPaths = () =>
  LOCALES.map((locale) => ({ params: { locale } }));

const FONT_FILES = resolve('node_modules/@fontsource/geist/files');
const fonts = CARD_SCRIPTS.flatMap((script) =>
  ([400, 600] as const).map(
    (weight): Font => ({
      name: script,
      weight,
      data: readFileSync(`${FONT_FILES}/geist-${script}-${String(weight)}-normal.woff`),
    }),
  ),
);

export const GET: APIRoute<never, { locale: Locale }> = async ({ params }) => {
  const svg = await satori(socialCard(params.locale), { ...CARD, fonts });
  const png = new Resvg(svg).render().asPng();

  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
