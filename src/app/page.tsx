import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/Hero";
import { TrustStrip } from "@/components/sections/home/TrustStrip";
import { ProblemStatement } from "@/components/sections/home/ProblemStatement";
import { ServiceOverview } from "@/components/sections/home/ServiceOverview";
import { HowWeWork } from "@/components/sections/home/HowWeWork";
import { WhatSuccessLooksLike } from "@/components/sections/home/WhatSuccessLooksLike";
import { RegionsGrid } from "@/components/sections/home/RegionsGrid";
import { IndustriesGrid } from "@/components/sections/home/IndustriesGrid";
import { WhyExportGtm } from "@/components/sections/home/WhyExportGtm";
import { Proof } from "@/components/sections/home/Proof";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { ClosingCta } from "@/components/sections/home/ClosingCta";
import { WhatWeDo } from "@/components/sections/home/WhatWeDo";
import { WhoWeWorkWith } from "@/components/sections/home/WhoWeWorkWith";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteMeta } from "@/content/site";
import { homeFaqContent } from "@/content/homepage";

export const metadata: Metadata = {
  title: { absolute: "Export Consulting for Indian Manufacturers | ExportGTM" },
  description:
    "Export consultants for Indian manufacturers: choose the right overseas markets, find verified buyers and distributors, and build an export sales pipeline.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: siteMeta.name,
          url: siteMeta.url,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: homeFaqContent.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <Hero />
      <TrustStrip />
      <WhatWeDo />
      <ProblemStatement />
      <ServiceOverview />
      <WhoWeWorkWith />
      <HowWeWork />
      <WhatSuccessLooksLike />
      <RegionsGrid />
      <IndustriesGrid />
      <WhyExportGtm />
      <Proof />
      <Testimonials />
      <FaqAccordion
        faqs={homeFaqContent.faqs}
        heading={homeFaqContent.heading}
        variant="split"
        answersInHtml
        homeHeading
      />
      <ClosingCta />
    </>
  );
}
