import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Factory, Cog, Wrench, Zap, Droplets, Package, type LucideIcon } from "lucide-react";
import { IndustryHero } from "@/components/sections/industries/IndustryHero";
import { CategoryApproach } from "@/components/sections/industries/CategoryApproach";
import { IndustryClosingCta } from "@/components/sections/industries/IndustryClosingCta";
import { IndustriesOpportunity } from "@/components/sections/countries/IndustriesOpportunity";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { WhatThisCovers } from "@/components/sections/services/WhatThisCovers";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { industries, industryFullContent } from "@/content/industries";
import { siteMeta } from "@/content/site";

const icons: Record<string, LucideIcon> = { Factory, Cog, Wrench, Zap, Droplets, Package };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  const full = industryFullContent[slug];
  return {
    title: { absolute: full.metaTitle },
    description: full.metaDescription,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const full = industryFullContent[slug];
  const Icon = icons[industry.iconName] ?? Factory;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: full.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: full.h1,
          url: `${siteMeta.url}/industries/${slug}`,
          isPartOf: { "@type": "CollectionPage", url: `${siteMeta.url}/industries` },
        }}
      />
      <IndustryHero name={industry.name} icon={Icon} content={full} />
      {full.buyerSegments ? (
        <WhatThisCovers features={full.buyerSegments.items} heading={full.buyerSegments.heading} />
      ) : (
        <IndustriesOpportunity
          countryName={industry.name}
          industries={full.whoWeTarget}
          heading="Who We Target"
        />
      )}
      {full.regionLinks && (
        <RelatedLinks links={full.regionLinks.links} heading={full.regionLinks.heading} tone="panel" />
      )}
      <IndustriesOpportunity
        countryName={industry.name}
        industries={full.whatWeSolve}
        heading={full.problemsHeading ?? "What We Solve"}
      />
      <CategoryApproach />
      {!full.regionLinks && (
        <ProseBlock heading="Regional Opportunities" body={full.regionalOpportunities} tone="panel" />
      )}
      <FaqAccordion faqs={full.faqs} answersInHtml={full.faqAnswersInHtml} />
      <IndustryClosingCta industryName={industry.name} ctaLabel={full.ctaLabel} />
    </>
  );
}
