import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Target,
  BadgeCheck,
  Ban,
  CalendarRange,
  Check,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  Landmark,
  LifeBuoy,
  Star,
  Swords,
  UsersRound,
  Wrench,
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
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { ComparisonBlock } from "@/components/sections/services/ComparisonBlock";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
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

const pageUrl = `${siteMeta.url}/services/${service.slug}`;
const [whyMatters, whoItSuits] = service.framework.body.split("\n\n");
const [scope, needs, notDo, team] = extras.engagement.items;
// "A, B, C, and D." -> ["A", "B", "C", "D"] for the checklist.
const needsList = needs.body.replace(/\.$/, "").split(/,\s*(?:and\s+)?/);

// Desktop columns for the sample shortlist: rank, distributor, fit, depth, service, risk, status.
const sampleGrid = "lg:grid-cols-[2.5rem_1.3fr_1.4fr_0.9fr_1.2fr_0.9fr_1.4fr]";

function SamplePill({ good, children }: { good: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
        good ? "bg-accent/10 text-accent" : "bg-black/[0.05] text-body"
      }`}
    >
      {children}
    </span>
  );
}

// One icon per vetting criterion, in content order.
const vettingIcons = [Swords, UsersRound, Wrench, LifeBuoy, Landmark, MapPinned, Warehouse, Handshake, Star];
const processIcons = [UserRoundSearch, ScanSearch, ListFilter, MessagesSquare, ShieldCheck, Handshake];

function SectionHeading({ eyebrow, heading, intro }: { eyebrow: string; heading: string; intro?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="eyebrow text-body/60">{eyebrow}</span>
      <MaskedHeading
        as="h2"
        text={heading}
        className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
      />
      {intro && <p className="mt-4 text-body">{intro}</p>}
    </div>
  );
}

export default function OverseasDistributorIdentificationPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.h1,
          serviceType: "Distributor identification",
          description: service.metaDescription,
          provider: { "@type": "Organization", name: siteMeta.name, url: siteMeta.url },
          areaServed: { "@type": "Country", name: "India" },
          url: pageUrl,
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: siteMeta.url },
            { "@type": "ListItem", position: 2, name: "Services", item: `${siteMeta.url}/services` },
            { "@type": "ListItem", position: 3, name: "Distributor Identification", item: pageUrl },
          ],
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

      <ServiceHero service={service} extras={extras.hero} />

      {/* Why it matters */}
      <section
        className="relative overflow-hidden py-20 md:py-28"
        style={{
          background: "linear-gradient(180deg, rgb(205 62 45 / 0.06) 0%, rgb(226 108 73 / 0.03) 100%)",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: "radial-gradient(rgb(205 62 45 / 0.12) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          <div>
            <span className="eyebrow flex items-center gap-2 text-accent">
              <AlertTriangle aria-hidden className="h-4 w-4" />
              Why it matters
            </span>
            <MaskedHeading
              as="h2"
              text={service.framework.heading}
              className="mt-3 font-display text-2xl font-semibold leading-snug text-heading md:text-3xl"
            />
            <p className="mt-6 border-l-2 border-accent/40 pl-5 text-base leading-relaxed text-body md:text-lg">
              {whyMatters}
            </p>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-accent/20 bg-white p-7 shadow-md md:p-9">
            <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: "var(--gradient-accent)" }} />
            <span
              aria-hidden
              className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-lg"
              style={{ background: "var(--gradient-accent)" }}
            >
              <Target className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <span className="eyebrow mt-5 block text-body/60">Who it suits</span>
            <p className="mt-3 leading-relaxed text-body">{whoItSuits}</p>
            <Link
              href="/services/international-buyer-acquisition"
              className="group mt-6 inline-flex items-center gap-2 rounded-full border border-accent/30 px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
            >
              See buyer acquisition
              <ArrowRight aria-hidden className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Search process */}
      <section className="bg-panel py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow text-body/60">Process &amp; Timeline</span>
            <MaskedHeading
              as="h2"
              text={extras.processHeading}
              className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
            />
            <p className="mt-4 text-body">
              Six stages, from a clear partner profile to an introduced and onboarded distributor.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-black/8 pt-6">
              <div>
                <dt className="sr-only">Stages</dt>
                <dd className="font-display text-3xl font-semibold text-gradient-accent">6</dd>
                <dd className="mt-1 text-sm text-body">stages, one shared scoring sheet</dd>
              </div>
              <div>
                <dt className="sr-only">Timeline</dt>
                <dd className="font-display text-3xl font-semibold text-gradient-accent">6-10</dd>
                <dd className="mt-1 text-sm text-body">weeks to a vetted shortlist and introductions</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm italic text-body/70">{extras.processNote}</p>
          </div>

          <ol className="relative">
            <span
              aria-hidden
              className="absolute top-6 bottom-6 left-6 w-0.5 rounded-full opacity-30"
              style={{ background: "var(--gradient-accent)" }}
            />
            {extras.steps.map((step, i) => {
              const Icon = processIcons[i];
              return (
                <li key={step.title} className="group relative flex gap-5 pb-6 last:pb-0 md:gap-6">
                  <span
                    aria-hidden
                    className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full text-white shadow-lg ring-8 ring-panel transition-transform duration-300 group-hover:scale-110"
                    style={{ background: "var(--gradient-accent)" }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <div className="flex-1 rounded-2xl border border-black/8 bg-white p-5 transition-all duration-300 group-hover:border-accent/25 group-hover:shadow-lg md:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                        Step {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
                        {step.week}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-heading">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body md:text-[0.9375rem]">{step.description}</p>
                    <p className="mt-4 flex items-start gap-2.5 rounded-xl bg-panel px-4 py-3 text-sm leading-relaxed text-heading">
                      <FileCheck2 aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span>
                        <strong className="font-semibold">Output:</strong> {step.output}
                      </span>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* Vetting criteria */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Scoring sheet" heading={extras.vetting.heading} intro={extras.vetting.intro} />
          <StaggerGrid
            className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
            staggerDelay={0.06}
          >
            {extras.vetting.rows.map((row, i) => {
              const Icon = vettingIcons[i] ?? BadgeCheck;
              return (
                <StaggerItem key={row.criterion} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg">
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                      style={{ background: "var(--gradient-accent)" }}
                    />
                    <span className="flex items-center justify-between">
                      <span
                        aria-hidden
                        className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span aria-hidden className="font-display text-sm font-semibold tabular-nums text-body/30">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-heading">{row.criterion}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">
                      <span className="sr-only">What we check: </span>
                      {row.check}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      <WhatThisCovers
        features={service.covers}
        heading={extras.coversHeading}
        variant="bento"
        tone="panel"
        intro="From a mapped partner universe to a vetted, onboarded distributor in your territory."
        icons={[MapIcon, MapPinned, UserCheck, Warehouse, MessagesSquare, ShieldCheck, GraduationCap]}
      />

      {/* Sample shortlist */}
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="Sample output" heading={extras.sample.heading} intro={extras.sample.note} />
          {/* Report-style preview: one row per distributor, stacked cards below lg */}
          <div className="relative mt-12">
            <div
              aria-hidden
              className="absolute -right-3 -bottom-3 h-full w-full rounded-3xl opacity-15"
              style={{ background: "var(--gradient-accent)" }}
            />
            <div className="relative overflow-hidden rounded-3xl border border-black/8 bg-white shadow-[0_24px_70px_-28px_rgba(0,0,0,0.25)]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/8 bg-panel px-5 py-4 md:px-7">
                <span className="flex items-center gap-3">
                  <span
                    aria-hidden
                    className="grid h-9 w-9 place-items-center rounded-xl text-white"
                    style={{ background: "var(--gradient-accent)" }}
                  >
                    <ListFilter className="h-4 w-4" />
                  </span>
                  <span className="font-display text-base font-semibold text-heading">Scored shortlist</span>
                </span>
                <span className="rounded-full border border-accent/25 bg-accent/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                  Illustrative
                </span>
              </div>

              {/* Column labels (desktop) */}
              <div
                aria-hidden
                className={`hidden border-b border-black/8 px-7 py-3 lg:grid ${sampleGrid} eyebrow gap-4 text-body/60`}
              >
                <span>{extras.sample.columns[0]}</span>
                <span>{extras.sample.columns[1]}</span>
                <span>{extras.sample.columns[3]}</span>
                <span>{extras.sample.columns[4]}</span>
                <span>{extras.sample.columns[5]}</span>
                <span>{extras.sample.columns[6]}</span>
                <span>{extras.sample.columns[7]}</span>
              </div>

              <ol>
                {extras.sample.rows.map(([rank, name, country, fit, depth, service, risk, status]) => {
                  const score = parseInt(fit, 10);
                  const [, labelDepth, labelService, labelRisk, labelStatus] = extras.sample.columns.slice(3);
                  return (
                    <li
                      key={rank}
                      className={`grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-4 border-b border-black/8 px-5 py-5 transition-colors last:border-b-0 hover:bg-accent/[0.03] md:px-7 lg:items-center lg:gap-4 ${sampleGrid}`}
                    >
                      <span
                        className={`grid h-10 w-10 place-items-center rounded-full font-display text-sm font-semibold ${
                          rank === "1" ? "text-white shadow-md" : "bg-accent/10 text-accent"
                        }`}
                        style={rank === "1" ? { background: "var(--gradient-accent)" } : undefined}
                      >
                        <span className="sr-only">Rank </span>
                        {rank}
                      </span>
                      <span className="self-center">
                        <span className="block font-display font-semibold text-heading">{name}</span>
                        <span className="mt-0.5 flex items-center gap-1.5 text-sm text-body">
                          <MapPinned aria-hidden className="h-3.5 w-3.5 text-accent" />
                          {country}
                        </span>
                      </span>

                      <dl className="col-span-2 grid grid-cols-2 gap-x-4 gap-y-4 lg:contents">
                        <div className="col-span-2 lg:col-span-1">
                          <dt className="eyebrow text-body/60 lg:sr-only">{extras.sample.columns[3]}</dt>
                          <dd className="mt-1.5 flex items-center gap-3 lg:mt-0">
                            <span className="h-2 flex-1 overflow-hidden rounded-full bg-black/[0.06]">
                              <span
                                className="block h-full rounded-full"
                                style={{ width: `${score}%`, background: "var(--gradient-accent)" }}
                              />
                            </span>
                            <span className="text-sm font-semibold tabular-nums text-heading">{fit}</span>
                          </dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-body/60 lg:sr-only">{labelDepth}</dt>
                          <dd className="mt-1.5 lg:mt-0">
                            <SamplePill good={depth === "High"}>{depth}</SamplePill>
                          </dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-body/60 lg:sr-only">{labelService}</dt>
                          <dd className="mt-1.5 text-sm text-body lg:mt-0">{service}</dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-body/60 lg:sr-only">{labelRisk}</dt>
                          <dd className="mt-1.5 lg:mt-0">
                            <SamplePill good={risk === "Low"}>{risk}</SamplePill>
                          </dd>
                        </div>
                        <div>
                          <dt className="eyebrow text-body/60 lg:sr-only">{labelStatus}</dt>
                          <dd className="mt-1.5 flex items-start gap-2 text-sm font-medium text-heading lg:mt-0">
                            <span
                              aria-hidden
                              className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                                status.startsWith("Contacted") ? "bg-black/20" : "bg-accent"
                              }`}
                            />
                            {status}
                          </dd>
                        </div>
                      </dl>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Button href={extras.sample.cta.href} variant="secondary">
              {extras.sample.cta.label}
            </Button>
          </div>
        </div>
      </section>

      {/* Engagement model */}
      <section className="bg-panel py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="How we work" heading={extras.engagement.heading} />
          <StaggerGrid className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.5fr]" staggerDelay={0.08}>
            {/* Typical scope: headline card */}
            <StaggerItem className="h-full lg:row-span-2">
              <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-moment p-7 text-white shadow-xl md:p-9">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
                  style={{ background: "var(--gradient-accent)" }}
                />
                <span
                  aria-hidden
                  className="relative grid h-14 w-14 place-items-center rounded-2xl shadow-lg"
                  style={{ background: "var(--gradient-accent)" }}
                >
                  <CalendarRange className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <h3 className="relative mt-6 font-display text-xl font-semibold md:text-2xl">{scope.title}</h3>
                <dl className="relative mt-6 grid grid-cols-2 gap-4 border-y border-white/10 py-6">
                  <div>
                    <dt className="sr-only">Countries per engagement</dt>
                    <dd className="font-display text-3xl font-semibold text-gradient-accent md:text-4xl">1-3</dd>
                    <dd className="mt-1 text-sm text-white/70">countries per engagement</dd>
                  </div>
                  <div>
                    <dt className="sr-only">Weeks to shortlist</dt>
                    <dd className="font-display text-3xl font-semibold text-gradient-accent md:text-4xl">6-10</dd>
                    <dd className="mt-1 text-sm text-white/70">weeks to shortlist and introductions</dd>
                  </div>
                </dl>
                <p className="relative mt-6 leading-relaxed text-white/75">{scope.body}</p>
              </div>
            </StaggerItem>

            {/* What we need from you: checklist */}
            <StaggerItem className="h-full">
              <div className="relative h-full overflow-hidden rounded-2xl border border-accent/20 bg-white p-7 shadow-md md:p-8">
                <span aria-hidden className="absolute inset-x-0 top-0 h-1" style={{ background: "var(--gradient-accent)" }} />
                <span className="flex items-center gap-3">
                  <span aria-hidden className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent">
                    <ClipboardList className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-heading">{needs.title}</h3>
                </span>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {needsList.map((need) => (
                    <li key={need} className="flex items-start gap-2.5 text-sm leading-snug text-heading">
                      <span
                        aria-hidden
                        className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-white"
                        style={{ background: "var(--gradient-accent)" }}
                      >
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="first-letter:uppercase">{need}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>

            {/* What we do not do + Who you work with */}
            <StaggerItem className="h-full">
              <div className="grid h-full gap-5 sm:grid-cols-2">
                {[
                  { item: notDo, Icon: Ban },
                  { item: team, Icon: UsersRound },
                ].map(({ item, Icon }) => (
                  <div
                    key={item.title}
                    className="group relative h-full overflow-hidden rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                      style={{ background: "var(--gradient-accent)" }}
                    />
                    <span
                      aria-hidden
                      className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-heading">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{item.body}</p>
                  </div>
                ))}
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      <ComparisonBlock
        heading={extras.explainer.heading}
        intro={extras.explainer.intro}
        sides={extras.explainer.sides}
        note={extras.explainer.note}
      />

      {/* Case study */}
      <section className="bg-panel px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Proof" heading={extras.proof.heading} />
          <Card href={extras.proof.href} className="mt-10 text-left">
            <span className="eyebrow text-gradient-accent">Featured Case</span>
            <h3 className="mt-3 font-display text-xl font-semibold text-heading">{extras.proof.title}</h3>
            <ul className="mt-5 space-y-3">
              {extras.proof.points.map((p) => (
                <li key={p.label} className="flex items-start gap-2.5 text-sm leading-relaxed text-body">
                  <CheckCircle2 aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>
                    <strong className="font-semibold text-heading">{p.label}:</strong> {p.text}
                  </span>
                </li>
              ))}
            </ul>
            <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
              {extras.proof.linkLabel}
              <ArrowRight className="h-4 w-4" />
            </span>
          </Card>
        </div>
      </section>

      <FaqAccordion faqs={service.faqs} variant="split" answersInHtml />
      <RelatedLinks links={extras.related} heading="Related resources" variant="cards" />

      {/* Final CTA */}
      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <DriftingOrbs variant="cta" />
        <div className="relative mx-auto max-w-2xl text-center">
          <MaskedHeading
            as="h2"
            variant="hero"
            text={extras.finalCta.heading}
            className="mx-auto font-display text-2xl font-semibold text-heading md:text-4xl"
          />
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href={service.ctaHref} trackEvent={service.ctaEvent}>
              {service.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href={extras.finalCta.secondary.href} variant="secondary">
              {extras.finalCta.secondary.label}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
