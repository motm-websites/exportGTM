import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";

export function RegionClosingCta({
  regionName,
  ctaLabel,
}: {
  regionName: string;
  ctaLabel: string;
}) {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <DriftingOrbs variant="cta" />
      <div className="relative mx-auto max-w-2xl text-center">
        <MaskedHeading
          as="h2"
          variant="hero"
          text={`Ready to Expand Into ${regionName}?`}
          className="mx-auto font-display text-2xl font-semibold text-heading md:text-4xl"
        />
        <p className="mx-auto mt-5 max-w-lg text-base text-body md:text-lg">
          Tell us about your product and we&apos;ll tell you honestly how {regionName} stacks up
          against your other options.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Button href="/contact?intent=strategy-call">
            {ctaLabel}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button href="/contact?intent=proposal" variant="secondary">
            Talk to an International GTM Expert
          </Button>
        </div>
      </div>
    </section>
  );
}
