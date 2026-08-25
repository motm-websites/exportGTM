import type { Metadata } from "next";
import { IntelligenceHero } from "@/components/sections/intelligence/IntelligenceHero";
import { IntelligenceClosingCta } from "@/components/sections/intelligence/IntelligenceClosingCta";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { intelligenceCombinations } from "@/content/intelligence";

const combo = intelligenceCombinations.find(
  (c) => c.slug === "auto-components-united-states"
)!;

export const metadata: Metadata = {
  title: { absolute: combo.metaTitle },
  description: combo.metaDescription,
  alternates: { canonical: `/intelligence/${combo.slug}` },
};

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
        dataAsOf={combo.dataAsOf}
        verifyAgainst="DGFT and US customs authorities"
      />
      <ProseBlock heading="Demand & Opportunity" body={combo.demandOpportunity} tone="panel" />
      <ProseBlock heading="Regulatory & Import Requirements" body={combo.regulatoryRequirements} />
      <ProseBlock heading="Buyer Landscape" body={combo.buyerLandscape} tone="panel" />
      <ProseBlock heading="How ExportGTM Helps Here" body={combo.howWeHelp} />
      <FaqAccordion faqs={combo.faqs} tone="panel" />
      <IntelligenceClosingCta industryName={combo.industryName} countryName={combo.countryName} />
    </>
  );
}
