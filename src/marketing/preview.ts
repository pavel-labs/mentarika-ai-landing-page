import { articleContents, blockId } from '../features/blog/article-contents';
import { typeset, typesetAll } from '../i18n/typeset';
import type {
  IMarketingArticle,
  IMarketingFeature,
  IMarketingLanding,
  IMarketingMedia,
  MarketingArticleBlock,
} from './types.generated';
import { safeUrl, storeUrl } from './urls';

// The preview shows the published page itself. Its parts say which field of the CMS they hold
// (`data-preview…`), and a draft is written into those places. Text is never read as HTML.

const setText = (element: Element | null, text: string): void => {
  if (element && element.textContent !== text) element.textContent = text;
};

const setTexts = (page: Element, texts: Readonly<Record<string, string>>): void => {
  for (const element of page.querySelectorAll<HTMLElement>('[data-preview]')) {
    const text = texts[element.dataset.preview ?? ''];
    if (text !== undefined) setText(element, text);
  }
};

const setHidden = (element: Element | null | undefined, hidden: boolean): void => {
  element?.toggleAttribute('hidden', hidden);
};

/** A picture from the CMS takes the place of what is built into the page, or of nothing. */
const setImage = (page: Element, field: string, media: IMarketingMedia | null): void => {
  const place = page.querySelector(`[data-preview-image="${field}"]`);
  const url = safeUrl(media?.url);
  let image = place?.querySelector<HTMLImageElement>(':scope > img');

  setHidden(place?.querySelector('[data-built-in]'), url !== null);
  if (!place || !media || !url) {
    image?.remove();
    return;
  }

  image ??= place.appendChild(place.ownerDocument.createElement('img'));
  if (image.getAttribute('src') !== url) image.setAttribute('src', url);
  image.setAttribute('alt', media.alt);
};

const samples = new WeakMap<Element, Element>();

/** Entries are copies of the first one, which the page always comes with. */
const setList = <T>(
  page: Element,
  name: string,
  items: readonly T[],
  write: (entry: Element, item: T) => void,
): void => {
  const list = page.querySelector(`[data-preview-list="${name}"]`);
  const sample = list && (samples.get(list) ?? list.firstElementChild);
  if (!list || !sample) return;
  if (!samples.has(list)) samples.set(list, sample.cloneNode(true) as Element);

  while (list.children.length > items.length) list.lastElementChild?.remove();
  while (list.children.length < items.length)
    list.append((samples.get(list) ?? sample).cloneNode(true));
  items.forEach((item, index) => {
    const entry = list.children[index];
    if (entry) write(entry, item);
  });
  setHidden(list, items.length === 0);
};

const setLink = (entry: Element, label: string, href: string): void => {
  const link = entry.querySelector('a');
  setText(link, label);
  link?.setAttribute('href', href);
};

const setStores = (page: Element, ios: string | null, android: string | null): void => {
  for (const list of page.querySelectorAll('[data-store-links]')) {
    for (const [platform, url] of Object.entries({ ios, android })) {
      const entry = list.querySelector(`[data-store="${platform}"]`);
      if (url) entry?.querySelector('a')?.setAttribute('href', url);
      setHidden(entry, url === null);
    }
    setHidden(list, !ios && !android);
  }
  setHidden(page.querySelector('[data-apps-later]'), Boolean(ios || android));
};

const setFeatures = (page: Element, features: readonly IMarketingFeature[]): void => {
  const place = page.querySelector('[data-preview-section="features"]');
  const inOrder = features.flatMap(
    (feature) => page.querySelector(`[data-preview-feature="${feature.id}"]`) ?? [],
  );
  // Moving a part of the page resets what the reader has done in it, so only a new order does.
  if (place && inOrder.some((part, index) => place.children[index] !== part))
    place.append(...inOrder);

  for (const feature of features) {
    setImage(page, `features.${feature.id}.image`, feature.image);
    for (const part of page.querySelectorAll(
      `[data-preview-feature="${feature.id}"], [data-feature="${feature.id}"]`,
    ))
      setHidden(part, !feature.enabled);
  }
};

export const drawLanding = (page: Element, draft: IMarketingLanding): void => {
  const content = typesetAll(draft, draft.locale);
  const { hero, features, pricing, links } = content;
  const questions = content.faq.filter((item) => item.enabled);

  setTexts(page, {
    'hero.eyebrow': hero.eyebrow,
    'hero.heading': hero.heading,
    'hero.description': hero.description,
    'hero.ctaLabel': hero.ctaLabel,
    'pricing.heading': pricing.heading,
    'pricing.description': pricing.description,
    'pricing.freeDescription': pricing.freeDescription,
    footerDescription: content.footerDescription,
    ...Object.fromEntries(
      features.flatMap(({ id, title, description }) => [
        [`features.${id}.title`, title],
        [`features.${id}.description`, description],
      ]),
    ),
  });
  setImage(page, 'hero.image', hero.image);
  setFeatures(page, features);
  setList(page, 'faq', questions, (entry, item) => {
    setText(entry.querySelector('[data-preview="question"]'), item.question);
    setText(entry.querySelector('[data-preview="answer"]'), item.answer);
  });
  setHidden(page.querySelector('[data-preview-section="faq"]'), questions.length === 0);
  setList(page, 'social', links.social, (entry, link) => {
    setLink(entry, link.label, safeUrl(link.url) ?? '#');
  });
  setStores(
    page,
    storeUrl(links.appStoreUrl, 'apple'),
    storeUrl(links.googlePlayUrl, 'google'),
  );
};

/** The same elements as in ArticleBlocks.astro. */
const blockElement = (page: Document, block: MarketingArticleBlock, index: number): Element => {
  const make = (tag: string, text = '', attributes: Record<string, string> = {}): HTMLElement => {
    const element = page.createElement(tag);
    element.textContent = text;
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
    return element;
  };

  switch (block.type) {
    case 'heading':
      return make('h2', block.text, { id: blockId(index) });
    case 'paragraph':
      return make('p', block.text);
    case 'quote':
      return make('blockquote', block.text);
    case 'code': {
      const code = make('pre', '', { tabindex: '0' });
      const language = block.language ? { class: `language-${block.language}` } : undefined;
      code.append(make('code', block.code, language));
      return code;
    }
    case 'list': {
      const list = make(block.ordered ? 'ol' : 'ul');
      list.append(...block.items.map((item) => make('li', item)));
      return list;
    }
    case 'link': {
      const paragraph = make('p');
      const href = safeUrl(block.url) ?? '#';
      paragraph.append(make('a', block.label, { href, rel: 'noopener noreferrer' }));
      return paragraph;
    }
    case 'image': {
      const figure = make('figure');
      const src = safeUrl(block.url);
      if (src) figure.append(make('img', '', { src, alt: block.alt }));
      figure.append(make('figcaption', block.alt));
      return figure;
    }
  }
};

const drawn = new WeakMap<Element, string>();

/** Blocks that did not change stay as they are, so pictures do not flicker while someone types. */
const setBlocks = (text: Element, blocks: readonly MarketingArticleBlock[]): void => {
  blocks.forEach((block, index) => {
    const current = text.children[index];
    const key = JSON.stringify([index, block]);
    if (current && drawn.get(current) === key) return;

    const next = blockElement(text.ownerDocument, block, index);
    drawn.set(next, key);
    if (current) current.replaceWith(next);
    else text.append(next);
  });
  while (text.children.length > blocks.length) text.lastElementChild?.remove();
};

export const drawArticle = (
  page: Element,
  draft: IMarketingArticle,
  line: { date: string; minutes: string },
): void => {
  const contents = articleContents(draft.blocks);
  const text = page.querySelector('[data-preview-text]');

  setTexts(page, {
    title: typeset(draft.title, draft.locale),
    excerpt: typeset(draft.excerpt, draft.locale),
    author: draft.author,
    ...line,
  });
  setImage(page, 'cover', draft.cover);
  setList(page, 'tags', draft.tags, setText);
  setList(page, 'contents', contents, (entry, part) => {
    setLink(entry, part.text, `#${part.id}`);
  });
  setHidden(page.querySelector('[data-preview-list="contents"]')?.closest('nav'), contents.length < 2);
  if (text) setBlocks(text, draft.blocks);
};
