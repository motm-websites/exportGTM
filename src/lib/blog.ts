import type { BlogArticle } from "@/content/types";

const WORDS_PER_MINUTE = 200;

export function getReadTimeMinutes(article: BlogArticle): number {
  const wordCount = article.body.reduce((count, block) => {
    const text =
      block.kind === "ul" ? block.items.join(" ")
      : block.kind === "table" ? [...block.columns, ...block.rows.flat()].join(" ")
      : block.kind === "template" ? block.lines.join(" ")
      : block.kind === "callout" ? `${block.heading} ${block.text}`
      : block.text;
    return count + text.trim().split(/\s+/).length;
  }, 0);
  return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
}
