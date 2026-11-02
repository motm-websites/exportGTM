import type { Metadata } from "next";
import { IntelligenceHero } from "@/components/sections/intelligence/IntelligenceHero";
import { IntelligenceClosingCta } from "@/components/sections/intelligence/IntelligenceClosingCta";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { intelligenceCombinations } from "@/content/intelligence";

const combo = intelligenceCombinations.find(
  (c) => c.slug === "auto-components-united-states"
)!;

export const metadata: Metadata = {
  title: { absolute: combo.metaTitle },
  description: combo.metaDescription,
  alternates: { canonical: `/intelligence/${combo.slug}` },
  robots: combo.noindex ? { index: false, follow: true } : undefined,
};

const serviceLinks = [
  { label: "Export market selection", href: "/services/export-market-selection" },
  { label: "International buyer acquisition", href: "/services/international-buyer-acquisition" },
  { label: "Overseas distributor identification", href: "/services/overseas-distributor-identification" },
];

export default function AutoComponentsUnitedStatesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: combo.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <IntelligenceHero
        countryName={combo.countryName}
        industryName={combo.industryName}
        h1={combo.h1}
      />
      <ProseBlock heading="Demand and opportunity" body={combo.demandOpportunity} tone="panel" />
      <ProseBlock heading="Regulatory and import requirements" body={combo.regulatoryRequirements} />
      <ProseBlock heading="Buyer landscape" body={combo.buyerLandscape} tone="panel" />
      <RelatedLinks links={serviceLinks} heading="How ExportGTM helps" />
      <FaqAccordion faqs={combo.faqs} tone="panel" answersInHtml />
      <IntelligenceClosingCta industryName={combo.industryName} countryName={combo.countryName} />
    </>
  );
}
