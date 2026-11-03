import { TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import type { CaseStudyContent } from "@/content/types";

export function CaseStudyResults({ study }: { study: CaseStudyContent }) {
  return (
    <section className="relative overflow-hidden bg-moment px-6 py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-[2fr_3fr] lg:items-end lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
              <TrendingUp aria-hidden className="h-3.5 w-3.5 text-accent-alt" />
              <span className="eyebrow text-white/80">Results</span>
            </span>
            <MaskedHeading
              as="h2"
              text="What changed"
              className="mt-5 font-display text-3xl font-semibold text-white md:text-4xl"
            />
            {study.duration && (
              <p className="mt-3 text-sm text-white/50">Within {study.duration} of engagement</p>
            )}
          </div>
          <GsapReveal as="p" className="text-base leading-relaxed text-white/70 md:text-lg">
            {study.outcome}
          </GsapReveal>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-[1.25rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {study.outcomeStats.map((stat) => (
            <StaggerItem key={stat.label} className="bg-moment p-7 md:p-8">
              <p className="font-display text-4xl font-semibold text-gradient-accent md:text-5xl">
                {stat.value}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{stat.label}</p>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
