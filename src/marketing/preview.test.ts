import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import Footer from '../components/shared/Footer.astro';
import Nav from '../components/shared/Nav.astro';
import ArticleBody from '../features/blog/ArticleBody.astro';
import LandingBody from '../features/landing/LandingBody.astro';
import { defaultLanding } from './content';
import { drawArticle, drawLanding } from './preview';
import type { IMarketingLanding, IMarketingPublishedArticle } from './types.generated';

// The point of the preview: a draft looks exactly like the page that publishing it will build.

let astro: AstroContainer;
beforeAll(async () => {
  astro = await AstroContainer.create();
});

const inBrowser = (html: string): Element => {
  const { document } = new Window({ url: 'https://mentarika.app/preview/' });
  document.body.innerHTML = html;
  return document.body as unknown as Element;
};

const LOADING = ['width', 'height', 'loading', 'fetchpriority'];

/** What a visitor gets to see, one element per line. */
const visible = (page: Element): string => {
  for (const element of page.querySelectorAll('[hidden], script')) element.remove();
  for (const element of page.querySelectorAll('*'))
    for (const name of element.getAttributeNames())
      if (name.startsWith('data-astro-') || LOADING.includes(name)) element.removeAttribute(name);

  return page.innerHTML.replace(/\s+/g, ' ').replace(/ ?(<[^>]+>) ?/g, '\n$1\n');
};

const renderLanding = async (content: IMarketingLanding): Promise<string> => {
  const props = { locale: content.locale, content };
  const parts = [
    await astro.renderToString(Nav, { props: { ...props, homeHref: '#main' } }),
    await astro.renderToString(LandingBody, { props }),
    await astro.renderToString(Footer, { props }),
  ];
  return parts.join('');
};

const renderArticle = (article: IMarketingPublishedArticle): Promise<string> =>
  astro.renderToString(ArticleBody, { props: { article } });

const start = defaultLanding('en');
// Like the copies on the preview page: with one entry in every list and both stores.
const withLinks: IMarketingLanding = {
  ...start,
  links: {
    ...start.links,
    appStoreUrl: 'https://apps.apple.com/app/id1',
    googlePlayUrl: 'https://play.google.com/store/apps/details?id=preview',
    social: [{ label: 'Sample', url: 'https://example.com/' }],
  },
};

describe('landing page draft', () => {
  const [interviews, coding, practice, progress, teams] = start.features;
  const picture = { url: 'https://example.com/picture.png', alt: 'The new editor' };
  const draft: IMarketingLanding = {
    ...start,
    hero: { ...start.hero, heading: '<b>Practice</b> & learn', ctaLabel: 'Begin', image: picture },
    features: [
      { ...progress, title: 'See the change' },
      { ...interviews, enabled: false },
      { ...coding, image: picture },
      { ...practice, description: 'Ten questions a day.' },
      { ...teams, enabled: false },
    ],
    pricing: { ...start.pricing, heading: 'One free plan', freeDescription: 'Everything' },
    faq: [
      { question: 'First?', answer: 'Yes.', enabled: true },
      { question: 'Hidden?', answer: 'Yes.', enabled: false },
      { question: 'Second?', answer: 'Also.', enabled: true },
    ],
    links: {
      webAppUrl: null,
      appStoreUrl: 'https://apps.apple.com/app/id123456789',
      googlePlayUrl: null,
      social: [
        { label: 'LinkedIn', url: 'https://example.com/in' },
        { label: 'GitHub', url: 'https://example.com/git' },
      ],
    },
    footerDescription: 'A new line in the footer.',
  };

  it('looks like the published page', async () => {
    const page = inBrowser(await renderLanding(withLinks));
    drawLanding(page, draft);

    expect(visible(page)).toBe(visible(inBrowser(await renderLanding(draft))));
  });

  it('returns to where it was when the change is undone', async () => {
    const page = inBrowser(await renderLanding(withLinks));
    drawLanding(page, { ...draft, faq: [], links: { ...draft.links, social: [] } });
    drawLanding(page, start);

    expect(visible(page)).toBe(visible(inBrowser(await renderLanding(start))));
  });

  it('leaves out addresses the site would not publish', async () => {
    const page = inBrowser(await renderLanding(withLinks));
    const image = { url: 'javascript:alert(1)', alt: '' };
    drawLanding(page, { ...start, hero: { ...start.hero, image } });

    expect(page.querySelector('[data-preview-image="hero.image"] img')).toBeNull();
    expect(page.querySelector('[data-preview-image="hero.image"] [hidden]')).toBeNull();
  });
});

describe('article draft', () => {
  const base: IMarketingPublishedArticle = {
    locale: 'en',
    slug: 'preview',
    title: '…',
    excerpt: '…',
    cover: null,
    author: '…',
    tags: ['…'],
    blocks: [
      { type: 'heading', text: '…' },
      { type: 'heading', text: '…' },
    ],
    seo: start.seo,
    publishedAt: '2026-12-01T00:00:00.000Z',
  };
  const line = { date: 'December 1, 2026', minutes: '1 min read' };
  const draft: IMarketingPublishedArticle = {
    ...base,
    title: 'Ask <why>',
    excerpt: 'A short guide.',
    author: 'Alex Kim',
    cover: { url: 'https://example.com/cover.png', alt: 'A whiteboard' },
    tags: ['interviews', 'backend'],
    blocks: [
      { type: 'paragraph', text: '<img src=x onerror=alert(1)>' },
      { type: 'heading', text: 'Before' },
      { type: 'list', items: ['Read', 'Write'], ordered: true },
      { type: 'code', code: 'const a = 1 < 2;', language: 'ts' },
      { type: 'heading', text: 'After' },
      { type: 'quote', text: 'It depends.' },
      { type: 'link', label: 'More', url: 'https://example.com/more' },
      { type: 'image', url: 'https://example.com/a.png', alt: 'A chart' },
      { type: 'list', items: ['One'], ordered: false },
      { type: 'code', code: 'ls', language: '' },
    ],
  };

  it('looks like the published article', async () => {
    const page = inBrowser(await renderArticle(base));
    drawArticle(page, draft, line);

    expect(visible(page)).toBe(visible(inBrowser(await renderArticle(draft))));
  });

  it('keeps the parts that did not change', async () => {
    const page = inBrowser(await renderArticle(base));
    drawArticle(page, draft, line);
    const picture = page.querySelector('figure');
    drawArticle(
      page,
      { ...draft, blocks: [{ type: 'paragraph', text: 'New' }, ...draft.blocks.slice(1, 8)] },
      line,
    );

    expect(page.querySelector('figure')).toBe(picture);
    expect(page.querySelector('[data-preview-text]')?.children).toHaveLength(8);
    expect(page.querySelector('[data-preview-text]')?.firstElementChild?.textContent).toBe('New');
  });

  it('lists the parts of a text only when there are at least two', async () => {
    const page = inBrowser(await renderArticle(base));
    drawArticle(page, { ...draft, blocks: draft.blocks.slice(0, 2), tags: [] }, line);

    expect(page.querySelector('nav')?.hasAttribute('hidden')).toBe(true);
    expect(page.querySelector('[data-preview-list="tags"]')?.hasAttribute('hidden')).toBe(true);
  });
});
