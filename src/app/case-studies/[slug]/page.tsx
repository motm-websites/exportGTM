import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyHero } from "@/components/sections/case-studies/CaseStudyHero";
import { CaseStudyQuote } from "@/components/sections/case-studies/CaseStudyQuote";
import { CaseStudyClosingCta } from "@/components/sections/case-studies/CaseStudyClosingCta";
import { CaseStudyResults } from "@/components/sections/case-studies/CaseStudyResults";
import { CaseStudyApproach } from "@/components/sections/case-studies/CaseStudyApproach";
import { CaseStudyChallenge } from "@/components/sections/case-studies/CaseStudyChallenge";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { caseStudies } from "@/content/caseStudies";
import { siteMeta } from "@/content/site";

export function generateStaticParams() {
  return caseStudies.map((s) => ({ slug: s.slug }));
}

function getStudy(slug: string) {
  return caseStudies.find((s) => s.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getStudy(slug);
  if (!study) return {};
  return {
    title: { absolute: study.metaTitle },
    description: study.metaDescription,
    alternates: { canonical: `/case-studies/${slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getStudy(slug);
  if (!study) notFound();

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: study.h1,
          description: study.metaDescription,
          author: { "@type": "Organization", name: siteMeta.name, url: siteMeta.url },
          reviewedBy: { "@type": "Organization", name: siteMeta.name },
          publisher: { "@type": "Organization", name: siteMeta.name, url: siteMeta.url },
          mainEntityOfPage: `${siteMeta.url}/case-studies/${slug}`,
        }}
      />
      <CaseStudyHero study={study} />
      <CaseStudyChallenge study={study} />
      <CaseStudyApproach study={study} />
      <CaseStudyResults study={study} />
      {study.quote && <CaseStudyQuote quote={study.quote} />}
      {study.learned && <ProseBlock heading="What we learned" body={study.learned} />}
      {study.links && <RelatedLinks links={study.links} tone="panel" />}
      <CaseStudyClosingCta />
    </>
  );
}
