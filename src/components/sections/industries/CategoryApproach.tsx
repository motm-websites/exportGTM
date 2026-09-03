import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DrawTimeline } from "@/components/animation/DrawTimeline";
import { industryApproach } from "@/content/industries";

export function CategoryApproach() {
  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <span className="eyebrow text-body/60">Approach</span>
        <MaskedHeading
          as="h2"
          text="Our Category-Specific Approach"
          className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
        />
        <div className="mt-12">
          <DrawTimeline steps={industryApproach} />
        </div>
      </div>
    </section>
  );
}
