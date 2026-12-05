"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { BlogCoverArt, blogTopicIcons } from "./BlogCoverArt";
import { cn, formatDate } from "@/lib/utils";
import { getReadTimeMinutes } from "@/lib/blog";
import type { BlogArticle, BlogTopic } from "@/content/types";

export function BlogFilterGrid({
  articles,
  topics,
}: {
  articles: BlogArticle[];
  topics: readonly BlogTopic[];
}) {
  const [active, setActive] = useState<BlogTopic | null>(null);

  const publishedTopics = topics.filter((t) => articles.some((a) => a.topics.includes(t)));
  const filtered = active ? articles.filter((a) => a.topics.includes(active)) : articles;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <FilterChip active={active === null} onClick={() => setActive(null)}>
          All
        </FilterChip>
        {publishedTopics.map((topic) => (
          <FilterChip key={topic} active={active === topic} onClick={() => setActive(topic)}>
            {topic}
          </FilterChip>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-14 text-sm text-body/70">
          No published articles in this topic yet.{" "}
          <a href="/contact" className="font-semibold text-accent">
            Talk to us
          </a>{" "}
          about your specific question in the meantime.
        </p>
      ) : (
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {filtered.map((article) => {
            const primaryTopic = article.topics[0];
            const TopicIcon = blogTopicIcons[primaryTopic];
            return (
              <StaggerItem key={article.slug}>
                <Link
                  href={`/blog/${article.slug}`}
                  className="premium-card flex h-full flex-col focus:outline-none"
                >
                  <BlogCoverArt
                    topic={primaryTopic}
                    title={article.title}
                    src={article.coverImage}
                    alt={article.coverAlt}
                  />
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
                          <TopicIcon className="h-3.5 w-3.5" />
                          {primaryTopic}
                        </span>
                        <span className="text-xs text-body/60">
                          {getReadTimeMinutes(article)} min read
                        </span>
                        <span className="text-xs text-body/60">
                          <time dateTime={article.publishDate}>
                            {formatDate(article.publishDate)}
                          </time>
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-lg font-semibold text-heading">
                        {article.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-body">{article.excerpt}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      Read article <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      )}
    </div>
  );
}

function FilterChip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors duration-200",
        active
          ? "border-transparent text-white"
          : "border-black/10 bg-white text-body hover:border-accent hover:text-accent"
      )}
      style={active ? { backgroundImage: "var(--gradient-accent)" } : undefined}
    >
      {children}
    </button>
  );
}
