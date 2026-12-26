# Frontend architecture

The site is a static Astro application. Keep URLs and locale variants in `src/pages`; route
files should remain thin and pass route data into a reusable feature view.

## Source boundaries

- `src/features/<area>` owns page-level views and behavior for a product area: landing, blog,
  the sample report, enterprise, legal, resources, compare, the 404 page, the social card, and
  analytics. The landing page shows a part of the sample report, so it uses the pieces of
  `src/features/report`.
- `src/components/shared` contains UI used by more than one feature, such as navigation,
  footer, locale switching, and small visual primitives. Keep feature-specific markup in its
  feature instead of promoting it to shared prematurely.
- `src/layouts` owns document structure, metadata, global styles, and shared layout concerns.
- `src/i18n` owns locale dictionaries, locale types, URL helpers, and the rules for line breaks.
- `src/product.ts` owns facts about the product that are the same in every language. Each one
  mirrors a constant of the monorepo.
- `src/content` owns authored content collections and their queries.
- `src/marketing` owns the generated marketing API contract, static snapshot, content
  adapters used by landing pages, and the code that writes a draft into a page for the CMS
  preview. The preview has no markup of its own: `src/pages/preview` renders the published
  views.

Prefer one-way dependencies: route files compose feature views; feature views may use shared
components, layouts, content, and domain helpers. Shared components must not import a feature
view. Keep feature logic in testable TypeScript modules and keep Astro components focused on
rendering and wiring their behavior.

## Routes and component boundaries

Localized route files intentionally reuse the same feature view with a locale prop. Do not
duplicate page markup for each locale. When a feature view grows to cover distinct sections
with their own data or behavior, extract those sections into feature-local Astro components;
keep truly reusable visual primitives in `src/components/shared`.

Client-side code should be loaded only where needed. Prefer what the browser does by itself:
menus and questions are `<details>`, the tabs and exercises are radio buttons, and the interview
setup is a form. Use bundled Astro scripts for application logic, a custom element where a script
belongs to one component, and dynamic imports for optional or consent-gated features.
`src/components/shared/before-paint.js` is the one script that runs before the first paint; it
sets the theme and the language. Preserve progressive enhancement, accessibility, and the site's
browser support target when extracting scripts.

The Content-Security-Policy allows inline scripts and styles by their hash, which Astro adds for
its own ones. It blocks `style="…"` attributes and `define:vars`: pass values through classes or
data attributes instead. See the Security section of `README.md`.

## Styles

Use BEM for project-owned classes: `block`, `block__element`, and `block--modifier`. Pair a
modifier with its block in markup. Shared design primitives are standalone blocks; page- or
component-specific elements stay namespaced to their block. Keep feature styles in the Astro
component that owns the markup so extraction also moves the styles and responsive rules.
Reserve `src/styles/global.css` for design tokens, resets, and cross-feature primitives;
`src/styles/reading.css` owns long-form reading styles.
