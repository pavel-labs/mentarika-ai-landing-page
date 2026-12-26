import type { MarketingArticleBlock } from '../../marketing/types.generated';

/** The anchor of a heading in an article from the CMS. */
export const blockId = (index: number): string => `part-${String(index)}`;

export const articleContents = (blocks: readonly MarketingArticleBlock[]) =>
  blocks.flatMap((block, index) =>
    block.type === 'heading' ? [{ id: blockId(index), text: block.text }] : [],
  );
