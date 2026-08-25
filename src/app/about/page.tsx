import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { DrawTimeline } from "@/components/animation/DrawTimeline";
import { Button } from "@/components/ui/Button";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { aboutContent } from "@/content/about";

export const metadata: Metadata = {
  title: { absolute: aboutContent.metaTitle },
  description: aboutContent.metaDescription,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pt-32 pb-16">
        <DriftingOrbs variant="hero" />
        <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-3xl">
          <span className="eyebrow text-body/60">{aboutContent.eyebrow}</span>
          <MaskedHeading
            as="h1"
            variant="hero"
            text={aboutContent.h1}
            className="mt-4 font-display text-3xl font-semibold leading-[1.15] text-heading md:text-5xl"
          />
          <p className="mt-6 text-base text-body md:text-lg">{aboutContent.opening}</p>
          <div className="mt-8">
            <Button href="/contact?intent=strategy-call">
              {aboutContent.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      <ProseBlock
        heading={aboutContent.whatWeBelieve.heading}
        body={aboutContent.whatWeBelieve.body}
        tone="panel"
      />

      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow text-body/60">Process</span>
          <MaskedHeading
            as="h2"
            text={aboutContent.processFramework.heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-6 text-base leading-relaxed text-body md:text-lg">
            {aboutContent.processFramework.intro}
          </p>
          <div className="mt-12">
            <DrawTimeline steps={aboutContent.processFramework.steps} />
          </div>
        </div>
      </section>

      <ProseBlock heading={aboutContent.team.heading} body={aboutContent.team.body} tone="panel" />

      <ProseBlock heading={aboutContent.trackRecord.heading} body={aboutContent.trackRecord.body} />

      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <DriftingOrbs variant="cta" />
        <div className="relative mx-auto max-w-2xl text-center">
          <MaskedHeading
            as="h2"
            variant="hero"
            text="Ready to Talk About Your Export Path?"
            className="mx-auto font-display text-2xl font-semibold text-heading md:text-4xl"
          />
          <div className="mt-9">
            <Button href="/contact?intent=strategy-call">
              {aboutContent.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
