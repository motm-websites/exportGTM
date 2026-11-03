import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DrawTimeline } from "@/components/animation/DrawTimeline";
import type { CaseStudyContent } from "@/content/types";

export function CaseStudyApproach({ study }: { study: CaseStudyContent }) {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <span className="eyebrow text-body/60">What we did</span>
          <MaskedHeading
            as="h2"
            text="How we ran the engagement"
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-4 text-body">
            {study.approach.length} stages of the ExportGTM method, each built on the evidence from
            the last.
          </p>

          <p className="mt-8 eyebrow text-body/60">Services used</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {study.servicesUsed.map((service) => (
              <li
                key={service}
                className="rounded-full border border-accent/20 bg-accent/5 px-3 py-1.5 text-xs font-medium text-heading"
              >
                {service}
              </li>
            ))}
          </ul>
        </div>

        <DrawTimeline steps={study.approach} />
      </div>
    </section>
  );
}
