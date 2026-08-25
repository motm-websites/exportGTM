import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { IntelligenceFilterGrid } from "@/components/sections/intelligence/IntelligenceFilterGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { intelligenceCombinations } from "@/content/intelligence";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Country × Industry Export Intelligence | ExportGTM" },
  description:
    "Combined country and industry export intelligence — demand, regulatory requirements, and buyer landscape for specific product-market combinations.",
  alternates: { canonical: "/intelligence" },
};

export default function IntelligencePage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Country × Industry Export Intelligence",
          url: `${siteMeta.url}/intelligence`,
          hasPart: intelligenceCombinations.map((c) => ({
            "@type": "WebPage",
            name: c.h1,
            url: `${siteMeta.url}/intelligence/${c.slug}`,
          })),
        }}
      />
      <DriftingOrbs variant="hero" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="INTELLIGENCE"
          heading="Export Intelligence: Demand, Regulation & Buyers for Your Exact Product-Market Combination"
          intro={
            'General country guides and general industry guides only take you so far — the real decision lives at the intersection of the two. "Auto components to the US" is a completely different question from "auto components to Germany." Filter by country and industry to see demand, regulatory requirements, and the buyer landscape for your specific combination.'
          }
          as="h1"
        />

        <div className="mt-14">
          <IntelligenceFilterGrid combinations={intelligenceCombinations} />
        </div>
      </div>
    </section>
  );
}
