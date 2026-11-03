import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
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
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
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

      <ServiceHero service={service} headingLeadWords={3} ctaNote={extras.ctaNote} />
      <WhatThisCovers
        features={service.covers}
        heading={extras.coversHeading}
        variant="bento"
        intro={extras.coversIntro}
        icons={[Crosshair, Layers, Megaphone, Calculator, Route, CalendarCheck, Workflow]}
      />

      {/* GTM framework + 90-day plan */}
      <section className="bg-panel py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-body/60">Framework</span>
            <MaskedHeading
              as="h2"
              text={extras.framework.heading}
              className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
            />
            <p className="mt-4 text-body">{extras.framework.intro}</p>
          </div>
          <div className="mt-12 overflow-x-auto rounded-2xl border border-black/8 bg-white shadow-sm">
            <table className="w-full min-w-[44rem] text-left text-sm md:text-base">
              <thead className="bg-panel">
                <tr>
                  <th scope="col" className="eyebrow px-5 py-4 text-body/70 md:px-6">Pillar</th>
                  <th scope="col" className="eyebrow px-5 py-4 text-body/70 md:px-6">Key question</th>
                  <th scope="col" className="eyebrow px-5 py-4 text-body/70 md:px-6">How we answer it</th>
                </tr>
              </thead>
              <tbody>
                {extras.framework.pillars.map((p) => (
                  <tr key={p.pillar} className="border-t border-black/8 align-top">
                    <th scope="row" className="px-5 py-4 font-display font-semibold text-accent md:px-6">
                      {p.pillar}
                    </th>
                    <td className="px-5 py-4 font-semibold text-heading md:px-6">{p.question}</td>
                    <td className="px-5 py-4 leading-relaxed text-body md:px-6">{p.answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="mt-16 text-center font-display text-xl font-semibold text-heading md:text-2xl">
            {extras.ninetyDays.heading}
          </h3>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {extras.ninetyDays.phases.map((p) => (
              <div key={p.phase} className="relative overflow-hidden rounded-2xl border border-black/8 bg-white p-6 md:p-7">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: "var(--gradient-accent)" }} />
                <h4 className="font-display text-lg font-semibold text-heading">{p.phase}</h4>
                <p className="mt-3 text-sm leading-relaxed text-body">{p.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline
        variant="flow"
        intro="Five stages, from your market priorities to a launch plan with 90-day milestones."
        icons={[Inbox, UsersRound, Megaphone, Route, CalendarCheck]}
        steps={extras.steps}
        note={
          <>
            Want the full picture? See our{" "}
            <Link href="/services" className="font-semibold text-accent hover:underline">
              five-step export growth method
            </Link>
            .
          </>
        }
      />
      <WhoThisIsFor
        heading={service.framework.heading}
        body={service.framework.body}
        fit={service.framework.fit}
      />

      {/* Proof */}
      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <DriftingOrbs variant="cta" />
        <div className="relative mx-auto max-w-3xl text-center">
          <span className="eyebrow text-body/60">Proof</span>
          <MaskedHeading
            as="h2"
            variant="hero"
            text={extras.proof.heading}
            className="mx-auto mt-3 font-display text-2xl font-semibold text-heading md:text-4xl"
          />
          <Card href={extras.proof.href} className="mt-10 text-left">
            <span className="eyebrow text-gradient-accent">Featured Case</span>
            <h3 className="mt-3 font-display text-xl font-semibold text-heading">{extras.proof.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-body">{service.proofNote}</p>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              {extras.proof.linkLabel}
              <ArrowRight className="h-4 w-4" />
            </span>
          </Card>
          <Link href="/case-studies" className="mt-6 inline-block font-semibold text-accent hover:underline">
            {extras.proof.allLabel}
          </Link>
          <div className="mt-10 flex justify-center">
            <Button href={service.ctaHref} trackEvent={service.ctaEvent}>
              {service.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <FaqAccordion faqs={service.faqs} tone="panel" variant="split" answersInHtml />
      <RelatedLinks links={extras.related} heading="Keep exploring" eyebrow="Related resources" variant="cards" />
    </>
  );
}
