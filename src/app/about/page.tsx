import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import { AboutImageBlock } from "@/components/sections/about/AboutImageBlock";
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

      <AboutImageBlock
        heading={aboutContent.whatWeBelieve.heading}
        body={aboutContent.whatWeBelieve.body}
        image="/images/about/trust-principle.jpg"
        alt="Colleagues reviewing a printed report together, representing sourced and verified client evidence"
        tone="panel"
      />

      <section className="relative overflow-hidden px-6 py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <Image
            src="/images/about/operating-model.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-background/85" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="max-w-3xl">
            <span className="eyebrow text-body/60">Process</span>
            <MaskedHeading
              as="h2"
              text={aboutContent.processFramework.heading}
              className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
            />
            <p className="mt-6 text-base leading-relaxed text-body md:text-lg">
              {aboutContent.processFramework.intro}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 lg:grid-cols-5 lg:gap-6">
            {aboutContent.processFramework.steps.map((step, i) => (
              <div key={step.title} className="flex flex-col gap-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-full font-display text-sm font-semibold text-white"
                  style={{ backgroundImage: "var(--gradient-accent)" }}
                >
                  {i + 1}
                </div>
                <h3 className="font-display text-base font-semibold text-heading">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-body">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AboutImageBlock
        heading={aboutContent.team.heading}
        body={aboutContent.team.body}
        image="/images/about/who-we-work-with.jpg"
        alt="Precision manufacturing press machines on an industrial factory floor"
        tone="panel"
      />

      <AboutImageBlock
        heading={aboutContent.trackRecord.heading}
        body={aboutContent.trackRecord.body}
        image="/images/about/what-we-measure.jpg"
        alt="Analyzing export pipeline and commercial metrics on a laptop"
        flip
      />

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
