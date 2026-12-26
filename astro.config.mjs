import { readFileSync } from 'node:fs';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';
import { contentSecurityPolicy } from './scripts/content-security-policy.mjs';

// Hosting config is env-overridable so pointing at a different domain is a one-liner —
// no code change.
//
// Deployed on Railway (Dockerfile.landing + nginx), which serves from the domain root, so
// BASE_PATH defaults to '/'.
//
// SITE_URL's production value is https://mentarika.app, set as a Railway build variable on
// the `landing` service (not here) — see README → "Railway Hosting & custom domain". Never
// point it at a domain the project does not actually serve: canonical / og:image / hreflang /
// sitemap URLs all derive from it, so a wrong value tells Google and every link preview that
// the real page lives somewhere it does not. The fallback below is for a local build with no
// SITE_URL set.
//
// `||` (not `??`) on purpose: unset GitHub Actions `vars.*` arrive as "" — empty must
// fall back to the default, otherwise an unconfigured deploy would break.
const SITE_URL = process.env.SITE_URL || 'https://mentarika.app';
const BASE_PATH = process.env.BASE_PATH || '/';

// The app's address comes from the environment or, per language, from the CMS.
const env = loadEnv('production', process.cwd(), 'PUBLIC_');
const { landing } = JSON.parse(
  readFileSync(new URL('./src/marketing/snapshot.generated.json', import.meta.url), 'utf8'),
);

export default defineConfig({
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  // English at the root (/), every other locale under /<code>/ (de, es, ru, pl).
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'de', 'es', 'ru', 'pl'],
    routing: { prefixDefaultLocale: false },
  },
  redirects: {
    '/articles': '/blog/',
    '/de/articles': '/de/blog/',
    '/es/articles': '/es/blog/',
    '/pl/articles': '/pl/blog/',
    '/ru/articles': '/ru/blog/',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !new URL(page).pathname.includes('/preview/') &&
        !new URL(page).pathname.includes('/marketing/defaults/'),
      i18n: {
        defaultLocale: 'en',
        locales: { en: 'en-US', de: 'de-DE', es: 'es-ES', ru: 'ru-RU', pl: 'pl-PL' },
      },
    }),
  ],
  security: {
    csp: contentSecurityPolicy({
      apiUrl: env.PUBLIC_API_URL,
      webAppUrls: [env.PUBLIC_WEB_APP_URL, ...landing.map((page) => page.links.webAppUrl)],
    }),
  },
  // Highlighted code would need inline styles, which the policy above does not allow.
  markdown: { syntaxHighlight: false },
  build: {
    inlineStylesheets: 'auto',
  },
  vite: {
    build: {
      target: ['chrome86', 'edge86', 'firefox78', 'safari13.1'],
      // Small fonts stay files: a browser loads only the scripts a page uses, and the policy
      // above does not allow fonts inside a stylesheet.
      assetsInlineLimit: (file) => (/\.woff2?$/.test(file) ? false : undefined),
    },
  },
  compressHTML: true,
});
