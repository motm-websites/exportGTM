import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketSelectorContent as content } from "@/content/marketSelector";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: "/market-selector" },
};

export default function MarketSelectorPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: content.h1,
          url: `${siteMeta.url}/market-selector`,
        }}
      />

      <section className="relative overflow-hidden px-6 pt-32 pb-20">
        <DriftingOrbs variant="hero" />
        <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-3xl">
          <span className="eyebrow text-body/60">{content.eyebrow}</span>
          <MaskedHeading
            as="h1"
            variant="hero"
            text={content.h1}
            className="mt-4 font-display text-3xl font-semibold leading-[1.15] text-heading md:text-5xl"
          />
          <p className="mt-6 text-base text-body md:text-lg">{content.intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href="/contact?intent=strategy-call">
              {content.primaryCtaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="/contact?intent=proposal" variant="secondary">
              {content.secondaryCtaLabel}
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-panel px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow text-body/60">Inputs</span>
          <MaskedHeading
            as="h2"
            text={content.askHeading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {content.ask.map((item) => (
              <StaggerItem key={item}>
                <Card className="flex items-start gap-3 py-5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                  <span className="text-sm font-medium text-heading">{item}</span>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-5xl">
          <span className="eyebrow text-body/60">Framework</span>
          <MaskedHeading
            as="h2"
            text={content.scoringHeading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {content.scoring.map((row, i) => (
              <StaggerItem key={row.dimension}>
                <Card className="h-full">
                  <span className="font-display text-2xl font-semibold text-gradient-accent">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-heading">
                    {row.dimension}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{row.question}</p>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <DriftingOrbs variant="cta" />
        <div className="relative mx-auto max-w-2xl text-center">
          <MaskedHeading
            as="h2"
            variant="hero"
            text="Ready to Find Out Where You Stand?"
            className="mx-auto font-display text-2xl font-semibold text-heading md:text-4xl"
          />
          <p className="mx-auto mt-5 max-w-lg text-base text-body md:text-lg">
            Tell us about your product, export experience and growth goals — we&apos;ll score your
            export-market readiness and tell you honestly where your next commercial investment
            deserves deeper research.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact?intent=strategy-call">
              {content.primaryCtaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="/contact?intent=proposal" variant="secondary">
              {content.secondaryCtaLabel}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
