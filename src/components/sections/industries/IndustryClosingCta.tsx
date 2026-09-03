import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";

export function IndustryClosingCta({
  industryName,
  ctaLabel,
}: {
  industryName: string;
  ctaLabel: string;
}) {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <DriftingOrbs variant="cta" />
      <div className="relative mx-auto max-w-2xl text-center">
        <MaskedHeading
          as="h2"
          variant="hero"
          text={`Ready to Export Your ${industryName}?`}
          className="mx-auto font-display text-2xl font-semibold text-heading md:text-4xl"
        />
        <p className="mx-auto mt-5 max-w-lg text-base text-body md:text-lg">
          Tell us about your product and target markets — we&apos;ll tell you honestly what it
          takes to compete internationally in this category.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href="/contact?intent=proposal">
            {ctaLabel}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button href="/contact?intent=proposal" variant="secondary">
            Build My Buyer Pipeline
          </Button>
        </div>
      </div>
    </section>
  );
}
