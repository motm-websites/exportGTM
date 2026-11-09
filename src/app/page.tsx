import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/Hero";
import { TrustStrip } from "@/components/sections/home/TrustStrip";
import { ProblemStatement } from "@/components/sections/home/ProblemStatement";
import { ServiceOverview } from "@/components/sections/home/ServiceOverview";
import { HomeHowItWorks } from "@/components/sections/home/HomeHowItWorks";
import { RegionsGrid } from "@/components/sections/home/RegionsGrid";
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
  title: { absolute: "Export Consultant India | Find Overseas Buyers | ExportGTM" },
  description:
    "ExportGTM helps Indian manufacturers choose the right export markets, find genuine overseas buyers and distributors, and win international orders.",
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
      {/* "What we do / do not do" goes here once the Section 1.2 table is supplied. */}
      <WhoWeWorkWith />
      <HomeHowItWorks />
      <RegionsGrid />
      <Proof />
      <WhyExportGtm />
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
