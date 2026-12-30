# Mentarika – marketing site

The public site of **Mentarika**: AI interview practice, coding assessments and feedback for
developers, QA, DevOps, analysts and product managers, plus Mentarika for teams (Enterprise).
Static pages in five languages, built for search engines and for speed.

**Copy rule:** the site only claims what the product does today. Before adding a feature to
the copy, check it in the app (or `docs/en/*` in the monorepo); planned Enterprise items live
in the explicit "not available yet" list on `/enterprise`, never in a feature claim. No
invented users, customers, statistics, testimonials or logos. The sample report, the scripted
question, the team report and the candidate invitation are examples, and each one says so on the
page. The public release has one free plan, so the site shows one plan and no prices for the
others.

Built with **[Astro](https://astro.build)**: static output, a few kilobytes of script and
self-hosted fonts. What the product does is shown with working pieces in HTML and CSS rather than
with pictures: a question with two answers, the interview setup, a report, a coding task and three
exercises. They use the app's real labels, limits and tasks, follow the theme and translate with
the page.

## Develop

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # static output → dist/
npm run preview # serve the production build
npm test        # copy, contracts, preview, analytics, security rules
npm run check   # Astro templates and TypeScript
```

Node 22.12+ (required by Astro 6; CI runs Node 22).

## Tests

`npm test` (Vitest, no browser):

- `src/astro-components.test.ts` renders every `.astro` file under `src/` with Astro's container
  API, using representative props and published blog content.
- `src/i18n/` checks the locale helpers, that every dictionary has the shape of the English one
  (`parity.test.ts`), and the rules for line breaks (`typeset.test.ts`).
- `src/marketing/` checks the content from the CMS and its fallbacks, which draft messages the
  preview accepts, and that a draft is drawn on the published markup (`preview.test.ts`).
- `src/features/analytics/` checks consent, Do Not Track, Global Privacy Control and the scripts
  of the analytics providers.
- `src/legal-content/` checks that every translation has the sections, paragraphs and periods of
  the English text.
- `scripts/` checks the nginx headers, the cache rules, who may frame a page, the 404 pages, the
  Content-Security-Policy and the download of published content.

Pull requests run template/type checks, tests and a static build before Lighthouse.
For layout changes, also review the fallback and published-content homepages at 320px,
390px, 768px, 1024px and 1440px, in both themes, in a language with long words (German) and in
one with another script (Russian). Check the mobile menu, language picker, FAQ, reduced
motion and keyboard focus. Validate published images, disabled sections and CMS preview
markers as well as the default content.

The security policy is part of the production build only, so check scripts and forms with
`npm run build && npm run preview`, not with the dev server.

## Languages

Five languages: **English `/`**, **German `/de/`**, **Spanish `/es/`**, **Russian
`/ru/`**, **Polish `/pl/`** (Astro i18n, `prefixDefaultLocale: false`). Each route emits `hreflang`
alternates + `x-default`, a localized `<html lang>` / OG locale / JSON-LD, and the
sitemap carries `xhtml:link` alternates. The language menu keeps the reader on the same page.

To **edit copy**: every translatable string is in `src/i18n/{en,de,es,ru,pl}.ts`, all typed
against `src/i18n/types.ts` – a missing/renamed key is a TypeScript error, not a silent
untranslated string. Write plain spaces: `typeset.ts` adds the no-break spaces that keep short
words and numbers from hanging at the end of a line. Tasks and exercises exist in the app in
English only; pages in other languages mark them with `lang="en"` and say so.

To **add a locale**:

1. `src/i18n/xx.ts`, registered in `src/i18n/index.ts` (`LOCALES` and the dictionaries).
2. `src/legal-content/xx.ts`, registered in `src/legal.ts` and in its test.
3. `src/pages/xx/`: one thin file per page, like the other languages.
4. `astro.config.mjs` (`i18n.locales`, the sitemap, the `/articles` redirect),
   `src/content.config.ts` and the 404 map in `nginx.landing.conf`.
5. Articles in `src/content/blog/xx/`, and the CMS contract in the monorepo.

The type check and the tests name most of what is still missing.

## Structure

```
src/
  pages/                # routes: one thin file per page and language
  features/             # what the pages show: landing, blog, report, enterprise, compare,
                        #   resources, legal, not-found, social-card, analytics
  components/shared/    # header, footer, menus, tabs, icons and other shared pieces
  layouts/BaseLayout    # <head>: SEO, Open Graph, JSON-LD, hreflang, fonts; consent card
  i18n/                 # the copy, one typed dictionary per language
  product.ts            # facts about the product that are the same in every language
  content/blog/         # articles: English at the top, translations in de/ es/ pl/ ru/
  marketing/            # CMS contract (generated), published content, live preview
  legal-content/        # privacy policy and terms, one file per language
  styles/               # global.css: tokens, resets, shared classes; reading.css: long text
  consts.ts             # brand name, domain, backend origin
scripts/                # icons, download of published content, Content-Security-Policy
nginx.*                 # the server of the deployed site: routes, cache, headers
```

How the parts may depend on each other is in [docs/architecture.md](docs/architecture.md).

`src/product.ts` mirrors constants of the monorepo (roles, levels, lengths, interviewers) and names
the source of each. The limits of the free plan are in `pricing.limits` of every dictionary. Change
them together with the product.

Asset cache-busting is automatic; no release-time version bump is needed. Astro/Vite emits
content-hashed filenames for built scripts, stylesheets and imported fonts, so changing one
changes its URL. The public icon PNGs are generated from `favicon.svg`; its content hash is
appended to favicon and web-manifest URLs, so changing the icon also invalidates cached
browser and app icons.

## Look

The site, the app and the admin console share one look, and `src/styles/global.css` holds it as
tokens: surfaces, text, accent, states, radii and spacing. The palette is the app's own
(`apps/mobile/src/theme/palettes.ts` in the monorepo).

- Geist for text, JetBrains Mono for code. Nothing is smaller than 12px.
- Borders separate things. Only the consent card, which lies over the page, has a shadow. There is
  no decoration that carries no information.
- Two themes. A visitor starts with the theme of their system; the button in the header changes it
  and the choice is remembered. A component that uses the tokens works in both.
- `.theme--dark` keeps a product view dark on a light page, for views that look like the app itself.
- Text meets WCAG AA contrast, keyboard focus stays visible, and motion respects
  `prefers-reduced-motion`.
- The pages read and work without scripts. Scripts add the theme button, the search in the blog,
  the contact form, the consent card and the summary next to the interview setup. A control that
  needs one has the class `needs-script` and is hidden without it.

`docs/previews/` has pictures of the main pages. Retake them after a visible change.

## Pages beyond the landing

- **Sample report**: `/{locale}/sample-report` – a whole report as the app shows it after an
  interview, for an invented person.
- **Enterprise**: `/{locale}/enterprise` – Mentarika for teams: the two use cases (upskilling,
  hiring), how a trial starts, what the organization can and cannot see, roles, a "not
  available yet" list, and the contact form. The team report and the candidate invitation are
  examples built from the app's real labels.
- **Contact form** (`EnterpriseForm.astro`): POSTs JSON to the backend's public
  `POST {PUBLIC_API_URL}/enterprise/inquiries` (fields mirror `EnterpriseInquiryBodySchema`
  in `@mentarika/shared`; `website` is the server-side honeypot), so leads show up in the admin
  console. A sent form adds a virtual `…/enterprise/success` page view for web analytics. While the
  backend's organizations API is switched off, `ENTERPRISE.inquiriesOpen` in `src/consts.ts` is
  `false` and the page shows an email address instead.
- **Legal**: `/{locale}/privacy` + `/{locale}/terms`. The English text in `src/legal-content/en.ts`
  is authoritative; the other languages are translations of it, section for section, and link to
  it. Bump `LEGAL_EFFECTIVE_DATE` in `src/legal-content/shared.ts` when the text changes. **These
  are unreviewed drafts – have counsel review them.**
- **Blog**: one editorial archive at `/{locale}/blog` combines localized Markdown posts
  (`src/content/blog/*.md` in English and `src/content/blog/{de,es,ru,pl}/*.md`) with
  localized CMS articles; article detail URLs remain `/{locale}/articles/<slug>` for
  compatibility. The old `/articles` archive redirects to the matching blog page. English
  originals and translations have separate localized URLs. Translated posts use the same
  slug in each locale, with locale-specific canonical and hreflang metadata; all translations
  appear in the sitemap. Posts carry `BlogPosting` + `BreadcrumbList` JSON-LD. The archive has a
  search and a topic filter; the topics are in `src/content/blog-clusters.ts`.
- **Compare** and **Resources**: `/{locale}/compare` and `/{locale}/resources` – ways into the blog
  by question and by topic.
- **404**: one page per language. nginx picks it by the start of the address and answers with
  status 404.
- **Language redirect** (`src/components/shared/before-paint.js`): only the root home `/` sends a
  first-time visitor to their browser's language. An explicit `/de/`, `/ru/`, … URL is never
  overridden by browser language (a shared link or a search result already chose it, and crawlers
  render with an English locale); a pick in the language menu wins on every home page.
- **hreflang**: every localized page lists the same page in each locale (not the locale
  homes); `FAQPage` JSON-LD is emitted only on the home page, where the FAQ is rendered.
- **Social card**: `/og/<locale>.png`, 1200×630, drawn at build time from
  `src/features/social-card/card.ts` (satori and resvg, with the site's own font); each page
  references the one of its language.

### The interview setup

The form on the home page opens the app at `/interview/setup` with the visitor's choices in the
address: `prefillRole`, `prefillLevel`, `prefillDuration` and `prefillPersona`. It is an ordinary
form, so it works without scripts. The names and values are the app's: check
`apps/mobile/app/interview/setup.tsx` in the monorepo before changing them.

Every link to the app from a page that is not in English also names the language of the page
(`lang=ru`), in the Markdown posts too. On the visitor's first visit the app opens in that language,
if it has it; someone who already uses the app keeps theirs.

## Security

- **Content-Security-Policy.** Every page carries a policy: scripts and styles only from the site,
  each inline one by its hash, and data only to the API and the two analytics services. The rules
  are in `scripts/content-security-policy.mjs`; Astro adds the hashes during the build. A page that
  needs another host has to add it there. The policy also blocks `style="…"` attributes, so use a
  class or a data attribute.
- **Frames.** No site may show a page in a frame. The exception is `/preview/`, which the consoles
  in `PUBLIC_ADMIN_ORIGINS` may frame. This rule needs a header, so it is in
  `nginx.security-headers.conf`; `nginx.preview-origins.envsh` fills in the addresses when the
  container starts.
- **Other headers.** HSTS, `nosniff`, a referrer policy, no access to camera, microphone, location
  and payment, and `Cross-Origin-Opener-Policy`. They are in one nginx include, which is repeated
  in every location with response headers of its own, because nginx does not inherit parent
  `add_header` directives into such locations.
- **Content.** Published content is validated before pages are generated; article text and JSON-LD
  are escaped. The preview accepts drafts only from the consoles above and never reads text as HTML.
- If the domain is proxied by Cloudflare, its JavaScript Detections may put a script of their own
  into a page. The policy stops it, the browser console says so, and the page works without it.

## Configuration (env)

See `.env.example`. All `PUBLIC_*` (inlined into the static build – no secrets):

- External analytics is configured in the app admin (Configuration → Availability), not at
  build time. `PUBLIC_CF_BEACON_TOKEN` is no longer read. See [SEO and analytics](docs/seo-and-analytics.md).
- `PUBLIC_API_URL` – API base for the Enterprise contact form, the anonymous counters and, after
  explicit activation, published content (no trailing slash). In production it is this site's own
  proxy, `https://mentarika.app/api`: nginx forwards `/api/*` (prefix stripped) to
  `BACKEND_UPSTREAM`, so the page never names the backend host. Empty → the form renders a disabled
  note. See the monorepo's `docs/en/environment.md`. The build fetches the published content through
  it, so switch it to the proxy only after a deploy that serves `/api/`.
- `MARKETING_CONTENT_ENABLED` – defaults to `false`. Set `true` only after the deployed backend
  returns HTTP 200 and a valid snapshot from `GET /marketing/export`. An enabled build requires
  `PUBLIC_API_URL` and stops on a fetch/validation error. Keep it enabled once CMS content is live.
- `PUBLIC_WEB_APP_URL` – where "Start free" and the interview setup lead. Absent → both lead to the
  `#waitlist` anchor of the home page.
- `PUBLIC_APP_STORE_URL`, `PUBLIC_GOOGLE_PLAY_URL` – app detail URLs; a store without one is not
  shown. The first store link also removes "apps come later" from the first screen. The answer to
  "When can I use it?" is ordinary FAQ content and has to be changed by hand.
- `PUBLIC_ADMIN_ORIGINS` – comma-separated exact origins of the admin consoles that may show
  `/preview/` and send drafts to it.
- `BACKEND_UPSTREAM` – runtime variable (not build): the backend's private Railway address that
  `/api/` proxies to (`http://<service>.railway.internal:<port>`). Unset, the local default answers
  502.
- `SITE_URL` / `BASE_PATH` – hosting overrides (production default = `https://mentarika.app`,
  set as a Railway build variable on the `landing` service — see below).

Links published in the CMS override the product and store destinations above, on every page.

## Railway Hosting & custom domain

Deployed on **Railway** (`Dockerfile.landing`, multi-stage: `npm run build` produces the
static `dist/`, then nginx serves it — `nginx.landing.conf`). This replaced Firebase Hosting
so the whole product lives on one platform instead of two — there is no Firebase project or
config left in this repo.

- **Service**: `landing`, in the same Railway project as `frontend`/`backend`/`admin-console`,
  source repo `pavel-labs/mentara-ai-landing-page` (this repo, not the monorepo — Railway
  builds it as its own deploy source, the monorepo only carries it as a read-only git
  submodule). Build settings: `build.builder = DOCKERFILE`,
  `build.dockerfilePath = Dockerfile.landing`.
- **Custom domain**: `mentarika.app` (root) is a Railway custom domain on the `landing`
  service; `www.mentarika.app` redirects to it. Both need a CNAME (and Railway's ownership
  TXT record) at the DNS provider — `railway domain list --service landing --json` shows the
  exact records once added. Keep the DNS record **unproxied** ("DNS only") at the provider
  while Railway issues the certificate; a proxying provider terminates TLS itself and Railway
  can never validate the domain.
- **Build variables** (Railway → `landing` service → Variables, build-time — same
  `PUBLIC_*`/`SITE_URL` set as [above](#configuration-env)): `SITE_URL`, in production
  `https://mentarika.app`; `PUBLIC_WEB_APP_URL=https://app.mentarika.app` (the mobile web app,
  on its own subdomain — see the monorepo's `docs/en/devops-playbook.md` → "Mentarika domain
  rollout"); the rest default safely to off/empty until configured.
- Every `SITE_URL`-derived URL (canonical, OG, hreflang, sitemap, `robots.txt`) still needs no
  code change to move domains — only the Railway build variable.
- nginx serves Astro's content-hashed `/_astro/` assets as immutable for a year, revalidates
  stable-URL public images/styles/scripts after an hour, and marks prerendered pages `no-cache`
  so browsers check for updated HTML after deploys.
- A **non-blocking** Lighthouse CI `audit` job runs in `.github/workflows/lighthouse.yml`
  (`lighthouserc.json`, ≥0.9 budgets as warnings).

Another static host can serve `dist/` too, but the frame rule, the other headers, the 404 page in
the right language and `/api/` come from nginx and would have to be set up there again.

### Redeploying after a CMS publish

Publishing/unpublishing/archiving managed content in the admin console doesn't push a commit,
so Railway's own push-triggered deploy never fires for it. The backend's optional
`MARKETING_GITHUB_TOKEN` sends a `repository_dispatch` (`marketing-content-published`) instead,
picked up by `.github/workflows/redeploy.yml`, which triggers a Railway redeploy via a
`RAILWAY_TOKEN` repo secret (a Railway *project* token — dashboard → Project settings →
Tokens). With no token, that workflow skips with a warning and the content ships on the next
ordinary push, or trigger one by hand: `railway redeploy --service landing`.

## Admin-managed marketing content

The Website section of the admin console owns content; this site owns layout, responsive styles and
animation. Normal edits need no source change. The build receives only published content from
`/marketing/export`, validates the generated shared contract and emits static HTML. If a configured
managed API is unavailable or invalid, the build fails before deployment and the live site remains.
Managed content is off by default: without `MARKETING_CONTENT_ENABLED=true`, builds use the content
of this repository and no managed articles, even when `PUBLIC_API_URL` is already configured for
Enterprise enquiries.

Managed homepages cover the hero, the order, visibility, headings and texts of the product
sections, the pricing texts, the FAQ, SEO, the footer and the links, in five languages. What a
section shows (the setup, the report, the coding task) is part of the site; a published image takes
its place. `/articles/<slug>/` and localized equivalents render complete Article metadata, canonical
URLs, sitemap and RSS entries next to the articles of this repository. Slugs stay fixed. Text and
code are escaped; arbitrary HTML is not supported. Hosted HTTPS images require alt text; image
uploads and scheduled publishing are not added. Users can choose any available platform; there is no
forced platform redirect.

The backend can trigger `.github/workflows/redeploy.yml` with repository-dispatch event
`marketing-content-published` (see "Redeploying after a CMS publish" above), or an operator can
run it manually. Content save and publish are separate; a failed dispatch/build is retriable.
Automated publication requires explicit activation; disabled content cannot trigger a
deployment of local defaults. The Railway build itself reads the activation flag from the
`landing` service's own Build Variables (set once, not per-dispatch); the Lighthouse build in
CI sets it from the repo variable of the same name. `/marketing/defaults/<locale>.json` lets the
admin copy current local content into a draft.

Contracts are generated from the main repo with `bun run marketing:contract`, which builds
`@mentarika/shared` first. Keep generated JSON/types with both coordinated PRs. Run
`npm test` and `npm run build` before review.

### Live preview

The console shows `/preview/` in a frame next to its form and sends the draft with every change.
The page holds one copy of the published landing page and of an article per language, and
`src/marketing/preview.ts` writes the draft into the copy, so the preview cannot drift from the
site. It finds the places by these attributes, which have to stay in the markup:

- `data-preview="<field>"` for a text, `data-preview-image="<field>"` for a picture;
- `data-preview-section="<section>"` for the part the console scrolls to;
- `data-preview-feature="<id>"` for a product section that can be moved or hidden, and that the
  console scrolls to while its fields are open;
- `data-preview-list="<list>"` for the questions, the social links, the tags and the contents.

Drafts are checked against the contract, never enter addresses or the public export, and are
gone when the frame closes. The page is noindex, excluded from the sitemap and has no analytics.

### Anonymous funnel counters

After a visitor allows analytics, the site reads `GET /marketing/tracking` from `PUBLIC_API_URL`.
Only an explicit `{ enabled: true }` permits a landing-view or CTA event. A missing endpoint,
network failure, DNT or GPC prevents collection; preview pages load no tracking script. The API
enforces the admin switch again before storing a counter.

Payloads contain only the allowlisted event and document locale, with credentials omitted.
There are no tracking cookies or persistent visitor IDs. Totals are events, not unique users
or linked conversion rates. Optional web analytics is configured independently.

## Notes

- **`robots.txt`** is a generated route (`src/pages/robots.txt.ts`) – its Sitemap URL
  tracks `site`/`base`, so the custom-domain switch needs no manual edit.
- **Icons** (`favicon-32.png`, `apple-touch-icon.png`, `icon-*.png`) are generated from
  `public/favicon.svg` by `npm run prebuild` and are gitignored (regenerated in CI).
  `BrandMark.astro` draws the same mark on the pages.
- **SEO**: JSON-LD `@graph` (Organization + SoftwareApplication + `FAQPage`), sitemap,
  robots, manifest. The FAQ is rich-result eligible.
- The site collects no early-access emails. The `#waitlist` anchor remains for existing inbound
  links and for builds without a product address.

## Relationship to the main repo

This repository is consumed as a **git submodule** at `landing/` inside the
`mentara-ai` monorepo (kept outside its workspaces so it stays fully
independent – its own `package.json`, lockfile, and deploy). Develop here; the monorepo
just pins a commit.
