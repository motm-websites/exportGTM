import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Chip } from "@/components/ui/Chip";
import { BlogCoverArt } from "./BlogCoverArt";
import { formatDate } from "@/lib/utils";
import { getReadTimeMinutes } from "@/lib/blog";
import type { BlogArticle } from "@/content/types";

export function ArticleHero({ article }: { article: BlogArticle }) {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-16">
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-3xl">
        <div className="flex flex-wrap gap-2">
          {article.topics.map((topic) => (
            <Chip key={topic}>{topic}</Chip>
          ))}
        </div>
        <MaskedHeading
          as="h1"
          variant="hero"
          text={article.title}
          className="mt-5 font-display text-3xl font-semibold leading-[1.15] text-heading md:text-5xl"
        />
        <p className="mt-6 text-sm text-body/70">
          {article.author ? `By ${article.author}` : "ExportGTM Editorial"} · Reviewed by{" "}
          {article.reviewer} ·{" "}
          <time dateTime={article.publishDate}>{formatDate(article.publishDate)}</time> ·{" "}
          {article.updatedDate && (
            <>
              Last updated{" "}
              <time dateTime={article.updatedDate}>{formatDate(article.updatedDate)}</time> ·{" "}
            </>
          )}
          {getReadTimeMinutes(article)} min read
        </p>

        <BlogCoverArt
          topic={article.topics[0]}
          title={article.title}
          src={article.coverImage}
          alt={article.coverAlt}
          sizes="(min-width: 1024px) 768px, 100vw"
          preload
          className="mt-10 rounded-2xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.25)]"
        />
      </div>
    </section>
  );
}
