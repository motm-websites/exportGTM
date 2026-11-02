import type { Metadata } from "next";
import Link from "next/link";
import {
  Calculator,
  CalendarCheck,
  Crosshair,
  Inbox,
  Layers,
  Megaphone,
  Route,
  UsersRound,
  Workflow,
} from "lucide-react";
import { ServiceHero } from "@/components/sections/services/ServiceHero";
import { WhatThisCovers } from "@/components/sections/services/WhatThisCovers";
import { WhoThisIsFor } from "@/components/sections/services/WhoThisIsFor";
import { ProcessTimeline } from "@/components/sections/services/ProcessTimeline";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { ServiceProofCta } from "@/components/sections/services/ServiceProofCta";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  internationalGtmStrategy as service,
  internationalGtmStrategyExtras as extras,
} from "@/content/services";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: service.metaTitle },
  description: service.metaDescription,
  alternates: { canonical: `/services/${service.slug}` },
};

export default function InternationalGtmStrategyPage() {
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
        intro="A complete go-to-market plan: who to target, how to position and price, and how to launch."
        icons={[Crosshair, Layers, Megaphone, Calculator, Route, CalendarCheck, Workflow]}
      />
      <ProcessTimeline
        variant="flow"
        intro="Five stages, from your market priorities to a launch plan with 90-day milestones."
        icons={[Inbox, UsersRound, Megaphone, Route, CalendarCheck]}
        steps={extras.steps}
        tone="panel"
        note={
          <Link href="/services" className="font-semibold text-accent hover:underline">
            Our five-step export growth method
          </Link>
        }
      />
      <WhoThisIsFor
        heading={service.framework.heading}
        body={service.framework.body}
        fit={service.framework.fit}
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
