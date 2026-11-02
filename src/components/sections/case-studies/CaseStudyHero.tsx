import { CheckCircle2 } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import type { CaseStudyContent } from "@/content/types";

export function CaseStudyHero({ study }: { study: CaseStudyContent }) {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-16">
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-3xl">
        <span className="eyebrow text-gradient-accent">Featured Case</span>
        <MaskedHeading
          as="h1"
          variant="hero"
          text={study.h1}
          className="mt-4 font-display text-3xl font-semibold leading-[1.15] text-heading md:text-5xl"
        />
        <p className="mt-6 text-base text-body md:text-lg">{study.context}</p>

        <dl className="mt-8 grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-body/50">Industry</dt>
            <dd className="mt-1 font-medium text-heading">{study.industry}</dd>
          </div>
          <div>
            <dt className="text-body/50">Target Market</dt>
            <dd className="mt-1 font-medium text-heading">{study.targetCountry}</dd>
          </div>
          <div>
            <dt className="text-body/50">Services Used</dt>
            <dd className="mt-1 font-medium text-heading">{study.servicesUsed.join(", ")}</dd>
          </div>
          {study.duration && (
            <div>
              <dt className="text-body/50">Duration</dt>
              <dd className="mt-1 font-medium text-heading">{study.duration}</dd>
            </div>
          )}
        </dl>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {study.outcomeStats.map((stat) => (
            <li key={stat} className="flex items-center gap-2 text-sm font-medium text-heading">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              {stat}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
