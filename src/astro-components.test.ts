import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import { defaultLanding } from './marketing/content';
import type { BlogPost } from './content/blog';

type AstroComponent = Parameters<
  Awaited<ReturnType<typeof AstroContainer.create>>['renderToString']
>[0];

const components = import.meta.glob<{
  default: AstroComponent;
}>(
  ['./components/**/*.astro', './features/**/*.astro', './layouts/**/*.astro', './pages/**/*.astro'],
  { eager: true },
);

const landing = defaultLanding('en');
const article = {
  locale: 'en',
  slug: 'component-test',
  title: 'Component test',
  excerpt: 'A sample article for server-render tests.',
  cover: null,
  author: 'Mentarika',
  tags: ['test'],
  blocks: [{ type: 'paragraph' as const, text: 'Component test content.' }],
  publishedAt: '2026-01-15T00:00:00.000Z',
  seo: landing.seo,
};
const localizedArticle = { ...article, locale: 'de' as const };
// One set of props for every component: each takes what it knows.
const props = {
  locale: 'en',
  homeHref: '#main',
  class: 'component-test',
  id: 'component-test',
  name: 'component-test',
  title: 'Component test title',
  heading: 'Component test heading',
  lede: 'Component test introduction',
  summary: 'Component test summary',
  description: 'Component test description',
  label: 'Component test label',
  legend: 'Component test choice',
  labels: ['First', 'Second'],
  date: new Date('2026-01-15T00:00:00.000Z'),
  minutes: 3,
  href: '/component-test/',
  code: 'const answer = 42;',
  contents: [
    { id: 'first', text: 'First part' },
    { id: 'second', text: 'Second part' },
  ],
  content: landing,
  feature: landing.features[0],
  links: { ...landing.links, appStoreUrl: 'https://apps.apple.com/app/id1' },
  items: landing.faq,
  article,
  blocks: article.blocks,
  faqItems: [],
  doc: 'privacy',
  platform: 'web',
};

const blogPost = {
  id: 'component-test',
  collection: 'blog',
  data: {
    title: 'Blog component test',
    date: new Date('2026-01-15T00:00:00.000Z'),
    summary: 'A sample post for server-render tests.',
    locale: 'en',
    draft: false,
  },
  rendered: {
    html: '<p>Component test article body.</p>',
    metadata: { imagePaths: [] },
  },
} satisfies BlogPost;

let container: Awaited<ReturnType<typeof AstroContainer.create>>;

beforeAll(async () => {
  container = await AstroContainer.create();
});

describe('Astro component server rendering', () => {
  it.each(Object.entries(components))('renders %s without runtime errors', async (path, module) => {
    const componentProps = {
      ...props,
      ...(path.endsWith('/BlogPostView.astro') || path.includes('/blog/[slug].astro')
        ? { post: blogPost }
        : {}),
      ...(path.endsWith('/pages/[locale]/articles/index.astro') ? { locale: 'de' } : {}),
      ...(path.endsWith('/pages/[locale]/articles/[slug].astro')
        ? { article: localizedArticle }
        : {}),
    };
    const html = await container.renderToString(module.default, { props: componentProps });
    expect(html.trim().length).toBeGreaterThan(0);
  });
});
