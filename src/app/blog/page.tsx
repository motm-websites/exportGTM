import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { BlogFilterGrid } from "@/components/sections/blog/BlogFilterGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogArticles, blogTopics } from "@/content/blog";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Export Guides for Indian Manufacturers | ExportGTM" },
  description:
    "Practical export guides for Indian manufacturers: choosing markets, finding buyers and distributors, pricing, documents and payment terms.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Export insights and guides for Indian manufacturers",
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
          heading="Export insights and guides for Indian manufacturers"
          intro="Practical guides on choosing export markets, finding buyers and distributors, pricing and payment terms, written by people who do this work. Updated regularly."
          as="h1"
        />

        <div className="mt-14">
          <BlogFilterGrid articles={blogArticles} topics={blogTopics} />
        </div>
      </div>
    </section>
  );
}
