import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DrawTimeline } from "@/components/animation/DrawTimeline";
import { processSteps } from "@/content/services";

export function ProcessTimeline({
  note,
  tone = "default",
}: {
  note: string;
  tone?: "default" | "panel";
}) {
  return (
    <section className={tone === "panel" ? "bg-panel px-6 py-20 md:py-28" : "px-6 py-20 md:py-28"}>
      <div className="mx-auto max-w-3xl">
        <span className="eyebrow text-body/60">Process &amp; Timeline</span>
        <MaskedHeading
          as="h2"
          text="How the Engagement Runs"
          className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
        />
        <div className="mt-12">
          <DrawTimeline steps={processSteps} />
        </div>
        {note && <p className="mt-10 pl-10 text-sm text-body/70">{note}</p>}
      </div>
    </section>
  );
}
