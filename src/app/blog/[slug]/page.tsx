import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleHero } from "@/components/sections/blog/ArticleHero";
import { ArticleBody } from "@/components/sections/blog/ArticleBody";
import { ArticleClosingCta } from "@/components/sections/blog/ArticleClosingCta";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogArticles } from "@/content/blog";
import { siteMeta } from "@/content/site";

export function generateStaticParams() {
  return blogArticles.map((a) => ({ slug: a.slug }));
}

function getArticle(slug: string) {
  return blogArticles.find((a) => a.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: { absolute: article.metaTitle },
    description: article.metaDescription,
    alternates: { canonical: `/blog/${slug}` },
  };
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.metaDescription,
          datePublished: article.publishDate,
          ...(article.updatedDate && { dateModified: article.updatedDate }),
          author: article.author
            ? { "@type": "Person", name: article.author }
            : { "@type": "Organization", name: siteMeta.name, url: siteMeta.url },
          reviewedBy: { "@type": "Organization", name: article.reviewer },
          publisher: { "@type": "Organization", name: siteMeta.name, url: siteMeta.url },
          mainEntityOfPage: `${siteMeta.url}/blog/${slug}`,
        }}
      />
      <ArticleHero article={article} />
      <ArticleBody blocks={article.body} />
      {article.faqs && (
        <>
          <JsonLd
            data={{
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: article.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.question,
                acceptedAnswer: { "@type": "Answer", text: faq.answer },
              })),
            }}
          />
          <FaqAccordion faqs={article.faqs} tone="panel" answersInHtml />
        </>
      )}
      {article.serviceLinks && <RelatedLinks links={article.serviceLinks} heading="Related service" />}
      <ArticleClosingCta />
    </>
  );
}
