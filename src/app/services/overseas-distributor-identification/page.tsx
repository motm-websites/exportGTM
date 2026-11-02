import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  GraduationCap,
  Handshake,
  ListFilter,
  Map as MapIcon,
  MapPinned,
  MessagesSquare,
  ScanSearch,
  ShieldCheck,
  Warehouse,
  UserCheck,
  UserRoundSearch,
} from "lucide-react";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { WhatThisCovers } from "@/components/sections/services/WhatThisCovers";
import { WhoThisIsFor } from "@/components/sections/services/WhoThisIsFor";
import { ProcessTimeline } from "@/components/sections/services/ProcessTimeline";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { ServiceProofCta } from "@/components/sections/services/ServiceProofCta";
import { ComparisonBlock } from "@/components/sections/services/ComparisonBlock";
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

      <ServiceHero service={service} headingLeadWords={3} />
      <WhatThisCovers
        features={service.covers}
        heading={extras.coversHeading}
        variant="bento"
        intro="From a mapped partner universe to a vetted, onboarded distributor in your territory."
        icons={[MapIcon, MapPinned, UserCheck, Warehouse, Handshake, ShieldCheck, GraduationCap]}
      />
      <ProcessTimeline
        variant="flow"
        intro="Six stages, from a clear partner profile to an introduced and onboarded distributor."
        icons={[UserRoundSearch, ScanSearch, ListFilter, MessagesSquare, ShieldCheck, Handshake]}
        steps={extras.steps}
        tone="panel"
        note={
          <>
            <div className="mx-auto max-w-4xl rounded-2xl border border-black/8 bg-white p-6 text-left md:p-8">
              <span className="eyebrow flex items-center gap-2 text-accent">
                <BadgeCheck aria-hidden className="h-4 w-4" />
                Qualification criteria
              </span>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {extras.qualificationCriteria
                  .replace(/\.$/, "")
                  .split("; ")
                  .map((c) => (
                    <li
                      key={c}
                      className="rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-sm font-medium text-heading first-letter:uppercase"
                    >
                      {c}
                    </li>
                  ))}
              </ul>
            </div>
            <Link
              href="/services"
              className="mt-6 inline-block font-semibold text-accent hover:underline"
            >
              Our five-step export growth method
            </Link>
          </>
        }
      />
      <WhoThisIsFor
        heading={service.framework.heading}
        body={service.framework.body}
        fit={service.framework.fit}
      />
      <ComparisonBlock
        heading={extras.explainer.heading}
        intro="Two common routes to market, and how they differ in practice."
        sides={extras.explainer.sides}
        note={extras.explainer.note}
        tone="panel"
      />
      <ServiceProofCta
        service={service}
        heading={extras.proof.heading}
        caseHref={extras.proof.href}
        caseLinkLabel={extras.proof.linkLabel}
      />
      <FaqAccordion faqs={service.faqs} tone="panel" variant="split" answersInHtml />
      <RelatedLinks links={extras.related} heading="Related resources" variant="cards" />
    </>
  );
}
