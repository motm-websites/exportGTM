import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import type { RegionCardData, RegionFullContent } from "@/content/regions";

export function RegionHero({
  region,
  content,
}: {
  region: RegionCardData;
  content: RegionFullContent;
}) {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-20">
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-3xl">
        <span className="eyebrow text-body/60">{region.name.toUpperCase()}</span>
        <MaskedHeading
          as="h1"
          variant="hero"
          text={content.h1}
          className="mt-4 font-display text-3xl font-semibold leading-[1.15] text-heading md:text-5xl"
        />
        <p className="mt-6 whitespace-pre-line text-base text-body md:text-lg">{content.intro}</p>
        <div className="mt-8">
          <Button href="/contact?intent=strategy-call">
            {content.ctaLabel}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
