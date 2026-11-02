import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import { HomeEyebrow } from "@/components/ui/SectionHeading";
import { AboutImageBlock } from "@/components/sections/about/AboutImageBlock";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { aboutContent } from "@/content/about";
import { contactInfo } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: aboutContent.metaTitle },
  description: aboutContent.metaDescription,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section
        className="relative overflow-hidden border-b border-black/5 pt-32 pb-20"
        style={{
          background:
            "linear-gradient(160deg, var(--color-panel) 35%, rgba(205,62,45,0.09) 100%)",
        }}
      >
        <DriftingOrbs variant="hero" />
        <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <HomeEyebrow>{aboutContent.eyebrow}</HomeEyebrow>
            <MaskedHeading
              as="h1"
              variant="hero"
              text={aboutContent.h1}
              gradientWords={3}
              className="mt-5 text-balance font-display text-[1.75rem] font-semibold leading-[1.2] tracking-tight text-heading sm:text-3xl md:text-4xl"
            />
            <div className="mt-6 flex flex-col gap-4 border-l-2 border-accent/30 pl-5">
              {aboutContent.opening.split("\n\n").map((paragraph) => (
                <p key={paragraph} className="text-[0.9375rem] leading-relaxed text-body md:text-base">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/contact">
                {aboutContent.ctaLabel}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden
              className="absolute -right-3 -bottom-3 h-full w-full rounded-3xl opacity-20"
              style={{ background: "var(--gradient-accent)" }}
            />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.25)]">
              <Image
                src="/images/blog/WhatsApp Image 2026-08-22 at 11.08.52 (1).jpeg"
                alt="Cargo ship, container marked 'From India to the World' and a glowing trade-route map, representing ExportGTM's India-to-world focus"
                fill
                priority
                sizes="(min-width: 1152px) 520px, (min-width: 1024px) 45vw, 100vw"
                className="object-cover object-[70%_center]"
              />
            </div>
          </div>
        </div>
      </section>

      <ProseBlock heading={aboutContent.motm.heading} body={aboutContent.motm.body} />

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

      <section className="bg-panel px-6 py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <MaskedHeading
            as="h2"
            text={aboutContent.findUsHeading}
            className="font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <address className="mt-6 flex flex-col gap-4 text-base not-italic text-body md:text-lg">
            <span className="flex items-start gap-3">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" /> {contactInfo.address}
            </span>
            {contactInfo.phones.map((phone) => (
              <a
                key={phone}
                href={`tel:${phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-3 hover:text-accent"
              >
                <Phone className="h-5 w-5 shrink-0 text-accent" /> {phone}
              </a>
            ))}
          </address>
        </div>
      </section>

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
            <Button href="/contact">
              {aboutContent.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
