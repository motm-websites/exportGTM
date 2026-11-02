import type { Metadata } from "next";
import Link from "next/link";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { WhatThisCovers } from "@/components/sections/services/WhatThisCovers";
import { WhoThisIsFor } from "@/components/sections/services/WhoThisIsFor";
import { ProcessTimeline } from "@/components/sections/services/ProcessTimeline";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { ServiceProofCta } from "@/components/sections/services/ServiceProofCta";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  overseasDistributorIdentification as service,
  overseasDistributorIdentificationExtras as extras,
} from "@/content/services";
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
      <WhatThisCovers features={service.covers} heading={extras.coversHeading} />
      <ProcessTimeline
        steps={extras.steps}
        tone="panel"
        note={
          <>
            <p className="mx-auto max-w-3xl text-base text-body">
              <strong className="font-semibold text-heading">Qualification criteria:</strong>{" "}
              {extras.qualificationCriteria}
            </p>
            <Link
              href="/services"
              className="mt-4 inline-block font-semibold text-accent hover:underline"
            >
              Our five-step export growth method
            </Link>
          </>
        }
      />
      <WhoThisIsFor heading={service.framework.heading} body={service.framework.body} />
      <ProseBlock heading={extras.explainer.heading} body={extras.explainer.body} tone="panel" />
      <ServiceProofCta
        service={service}
        heading={extras.proof.heading}
        caseHref={extras.proof.href}
        caseLinkLabel={extras.proof.linkLabel}
      />
      <FaqAccordion faqs={service.faqs} tone="panel" variant="split" answersInHtml />
      <RelatedLinks links={extras.related} />
    </>
  );
}
