import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";

export function IntelligenceClosingCta({
  industryName,
  countryName,
}: {
  industryName: string;
  countryName: string;
}) {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <DriftingOrbs variant="cta" />
      <div className="relative mx-auto max-w-2xl text-center">
        <MaskedHeading
          as="h2"
          variant="hero"
          text={`Ready to Validate ${industryName} in ${countryName}?`}
          className="mx-auto font-display text-2xl font-semibold text-heading md:text-4xl"
        />
        <p className="mx-auto mt-5 max-w-lg text-base text-body md:text-lg">
          Tell us about your product and we&apos;ll confirm whether this combination is your best
          move — or point you to a better-sequenced one.
        </p>
        <div className="mt-9">
          <Button href="/contact?intent=strategy-call">
            Schedule a Strategy Call
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
