import { SectionHeading } from "@/components/ui/SectionHeading";
import { DrawTimeline } from "@/components/animation/DrawTimeline";
import { howWeWorkContent } from "@/content/homepage";

export function HowWeWork() {
  return (
    <section className="bg-panel px-6 py-24 md:py-32">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow={howWeWorkContent.eyebrow}
          heading={howWeWorkContent.heading}
        />

        <div className="mt-16">
          <DrawTimeline steps={howWeWorkContent.steps} />
        </div>

        <p className="mt-12 pl-10 text-sm text-body/70">{howWeWorkContent.note}</p>
      </div>
    </section>
  );
}
