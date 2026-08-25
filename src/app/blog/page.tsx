import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { BlogFilterGrid } from "@/components/sections/blog/BlogFilterGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogArticles, blogTopics } from "@/content/blog";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Export Insights & Trade Commentary for Indian Businesses | ExportGTM Blog" },
  description:
    "Timely commentary on trade-policy changes, export-market trends, and buyer-development strategy for Indian exporters.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Export Insights for Indian Businesses Going Global",
          url: `${siteMeta.url}/blog`,
          hasPart: blogArticles.map((a) => ({
            "@type": "BlogPosting",
            headline: a.title,
            url: `${siteMeta.url}/blog/${a.slug}`,
          })),
        }}
      />
      <DriftingOrbs variant="hero" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="EXPORT INSIGHTS"
          heading="Export Insights for Indian Businesses Going Global"
          intro="Timely commentary on trade-policy changes, export-market trends, and buyer-development strategy for Indian exporters."
          as="h1"
        />

        <div className="mt-14">
          <BlogFilterGrid articles={blogArticles} topics={blogTopics} />
        </div>
      </div>
    </section>
  );
}
