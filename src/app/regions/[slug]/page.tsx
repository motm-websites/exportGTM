import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RegionHero } from "@/components/sections/regions/RegionHero";
import { RegionalFramework } from "@/components/sections/regions/RegionalFramework";
import { RegionClosingCta } from "@/components/sections/regions/RegionClosingCta";
import { IndustriesOpportunity } from "@/components/sections/countries/IndustriesOpportunity";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { regions, regionFullContent } from "@/content/regions";
import { siteMeta } from "@/content/site";

export function generateStaticParams() {
  return regions.map((r) => ({ slug: r.slug }));
}

function getRegion(slug: string) {
  return regions.find((r) => r.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) return {};

  const full = regionFullContent[slug];
  return {
    title: { absolute: full.metaTitle },
    description: full.metaDescription,
    alternates: { canonical: `/regions/${slug}` },
  };
}

export default async function RegionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();

  const full = regionFullContent[slug];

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
          url: `${siteMeta.url}/regions/${slug}`,
          isPartOf: { "@type": "CollectionPage", url: `${siteMeta.url}/regions` },
        }}
      />
      <RegionHero region={region} content={full} />
      <IndustriesOpportunity
        countryName={region.name}
        industries={full.whereFit}
        heading="Where Indian B2B Companies Can Fit"
      />
      <IndustriesOpportunity
        countryName={region.name}
        industries={full.buyerEvaluation}
        heading="What Buyers in This Region Typically Evaluate"
      />
      <ProseBlock heading="How ExportGTM Helps" body={full.howWeHelp} tone="panel" />
      <RegionalFramework />
      <FaqAccordion faqs={full.faqs} tone="panel" />
      <RegionClosingCta regionName={region.name} ctaLabel={full.ctaLabel} />
    </>
  );
}
