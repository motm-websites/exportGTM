import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import { homeHeadingClass } from "@/components/ui/SectionHeading";
import { closingCtaContent } from "@/content/homepage";

export function ClosingCta() {
  return (
    <section className="relative overflow-hidden px-6 py-28 md:py-36">
      <DriftingOrbs variant="cta" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-50" aria-hidden />
      <div className="relative mx-auto max-w-4xl text-center">
        <span
          aria-hidden
          className="mx-auto block h-1 w-16 rounded-full"
          style={{ background: "var(--gradient-accent)" }}
        />
        <MaskedHeading
          as="h2"
          variant="hero"
          text={closingCtaContent.heading}
          gradientWords={2}
          className={`mx-auto mt-6 text-balance text-heading ${homeHeadingClass}`}
        />
        <p className="mx-auto mt-6 max-w-2xl text-base text-body md:text-lg">
          {closingCtaContent.supporting}
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href={closingCtaContent.primaryCta.href} trackEvent="cta_home_primary">
            {closingCtaContent.primaryCta.label}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button href={closingCtaContent.secondaryCta.href} variant="secondary">
            {closingCtaContent.secondaryCta.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
