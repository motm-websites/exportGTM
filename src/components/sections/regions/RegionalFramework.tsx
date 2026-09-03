import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DrawTimeline } from "@/components/animation/DrawTimeline";
import { regionalFramework } from "@/content/regions";

export function RegionalFramework() {
  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <span className="eyebrow text-body/60">Framework</span>
        <MaskedHeading
          as="h2"
          text={regionalFramework.heading}
          className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
        />
        <div className="mt-12">
          <DrawTimeline steps={regionalFramework.steps} />
        </div>
      </div>
    </section>
  );
}
