import { AlertTriangle } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import type { CaseStudyContent } from "@/content/types";

export function CaseStudyChallenge({ study }: { study: CaseStudyContent }) {
  const points = study.challenge.split("\n");

  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="eyebrow text-body/60">Challenge</span>
          <MaskedHeading
            as="h2"
            text="Where the export effort was stuck"
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
        </div>

        <StaggerGrid
          className={`mt-12 grid grid-cols-1 gap-6 ${points.length > 2 ? "md:grid-cols-3" : "md:grid-cols-2"}`}
        >
          {points.map((point, i) => (
            <StaggerItem key={point}>
              <div className="group flex h-full flex-col rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg md:p-7">
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden
                    className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                  >
                    <AlertTriangle className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span aria-hidden className="font-display text-3xl font-semibold text-black/10">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-5 text-base leading-relaxed text-heading">{point}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
