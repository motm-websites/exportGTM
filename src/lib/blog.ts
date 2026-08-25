import type { BlogArticle } from "@/content/types";

const WORDS_PER_MINUTE = 200;

export function getReadTimeMinutes(article: BlogArticle): number {
  const wordCount = article.body.reduce((count, block) => {
    return count + block.text.trim().split(/\s+/).length;
  }, 0);
  return Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE));
}
