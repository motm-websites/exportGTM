import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RegionHero } from "@/components/sections/regions/RegionHero";
import { RegionalFramework } from "@/components/sections/regions/RegionalFramework";
import { RegionClosingCta } from "@/components/sections/regions/RegionClosingCta";
import { IndustriesOpportunity } from "@/components/sections/countries/IndustriesOpportunity";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { WhatThisCovers } from "@/components/sections/services/WhatThisCovers";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { regions, regionFullContent, countryPages } from "@/content/regions";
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

  // Country pages appear here once marked live in countryPages.
  const liveCountries = countryPages
    .filter((c) => c.region === slug && c.live)
    .map((c) => ({ label: c.name, href: c.href }));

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
      {full.countrySnapshot && (
        <WhatThisCovers features={full.countrySnapshot} heading="Country snapshot" tone="panel" />
      )}
      <IndustriesOpportunity
        countryName={region.name}
        industries={full.whereFit}
        heading="Where Indian B2B Companies Can Fit"
      />
      <IndustriesOpportunity
        countryName={region.name}
        industries={full.buyerEvaluation}
        heading={full.buyerEvaluationHeading ?? "What Buyers in This Region Typically Evaluate"}
      />
      {full.compliance && (
        <ProseBlock heading={full.compliance.heading} body={full.compliance.body} tone="panel" />
      )}
      <ProseBlock
        heading="How ExportGTM Helps"
        body={full.howWeHelp}
        tone={full.compliance ? "default" : "panel"}
      />
      <RegionalFramework variant={slug === "middle-east-gcc" ? "cards" : "timeline"} />
      <FaqAccordion
        faqs={full.faqs}
        tone="panel"
        variant={slug === "middle-east-gcc" ? "split" : "default"}
        answersInHtml={slug === "middle-east-gcc"}
      />
      {liveCountries.length > 0 && (
        <RelatedLinks heading={`Countries in ${region.name}`} links={liveCountries} />
      )}
      <RegionClosingCta regionName={region.name} ctaLabel={full.ctaLabel} />
    </>
  );
}
