import type { APIRoute } from 'astro';
import { SITE } from '../consts';
import { getDict } from '../i18n';
import { ICON_VERSION } from '../icon-version';

const icons = [
  { src: 'favicon.svg', sizes: 'any', type: 'image/svg+xml' },
  { src: 'icon-192.png', sizes: '192x192', type: 'image/png' },
  { src: 'icon-512.png', sizes: '512x512', type: 'image/png' },
  { src: 'icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
].map((icon) => ({ ...icon, src: `${icon.src}?v=${ICON_VERSION}` }));

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify({
      name: SITE.name,
      short_name: SITE.name,
      description: getDict('en').meta.description,
      start_url: '.',
      scope: '.',
      display: 'standalone',
      background_color: '#f7f8f4',
      theme_color: '#f7f8f4',
      icons,
    }),
    { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } },
  );
