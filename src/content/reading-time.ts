import type { MarketingArticleBlock } from '../marketing/types.generated';

// Technical text with code in it reads slower than prose.
const WORDS_PER_MINUTE = 200;

export const readingMinutes = (text: string): number =>
  Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / WORDS_PER_MINUTE));

export const articleText = (blocks: readonly MarketingArticleBlock[]): string =>
  blocks
    .map((block) => {
      if (block.type === 'list') return block.items.join(' ');
      if (block.type === 'code') return block.code;
      return 'text' in block ? block.text : '';
    })
    .join(' ');
