import type { Metadata } from "next";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { WhatThisCovers } from "@/components/sections/services/WhatThisCovers";
import { WhoThisIsFor } from "@/components/sections/services/WhoThisIsFor";
import { ProcessTimeline } from "@/components/sections/services/ProcessTimeline";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { ServiceProofCta } from "@/components/sections/services/ServiceProofCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { overseasDistributorIdentification as service } from "@/content/services";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: `/services/${service.slug}` },
};

export default function OverseasDistributorIdentificationPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          serviceType: service.name,
          description: service.metaDescription,
          provider: { "@type": "Organization", name: siteMeta.name, url: siteMeta.url },
          areaServed: "Worldwide",
          url: `${siteMeta.url}/services/${service.slug}`,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />

      <ServiceHero service={service} />
      <WhatThisCovers features={service.covers} />
      <WhoThisIsFor heading={service.framework.heading} body={service.framework.body} tone="panel" />
      <ProcessTimeline note={service.processNote} />
      <FaqAccordion faqs={service.faqs} tone="panel" variant="split" />
      <ServiceProofCta service={service} />
    </>
  );
}
