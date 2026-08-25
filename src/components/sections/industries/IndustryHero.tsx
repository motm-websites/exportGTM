import { ArrowRight, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import type { IndustryFullContent } from "@/content/types";

export function IndustryHero({
  name,
  icon: Icon,
  content,
}: {
  name: string;
  icon: LucideIcon;
  content: IndustryFullContent;
}) {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-20">
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-3xl">
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl"
            style={{ backgroundImage: "var(--gradient-accent)" }}
          >
            <Icon className="h-5 w-5 text-white" />
          </div>
          <span className="eyebrow text-body/60">{name.toUpperCase()}</span>
        </div>
        <MaskedHeading
          as="h1"
          variant="hero"
          text={content.h1}
          className="mt-4 font-display text-3xl font-semibold leading-[1.15] text-heading md:text-5xl"
        />
        <p className="mt-6 whitespace-pre-line text-base text-body md:text-lg">{content.intro}</p>
        <div className="mt-8">
          <Button href="/contact?intent=proposal">
            {content.ctaLabel}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
