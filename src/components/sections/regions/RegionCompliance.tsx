import { ArrowRight, FileCheck2, Handshake, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";

type Stage = { label: string; title: string; description: string };

const stageIcons: LucideIcon[] = [FileCheck2, Handshake];

export function RegionCompliance({
  heading,
  body,
  stages,
}: {
  heading: string;
  body: string;
  stages: Stage[];
}) {
  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Before you ship</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-4 text-body">{body}</p>
        </div>

        <div className="mt-12 rounded-3xl border border-black/8 bg-white p-6 shadow-sm md:p-10">
          <StaggerGrid className="grid items-stretch gap-4 md:grid-cols-[1fr_auto_1fr] md:gap-6">
            {stages.flatMap((stage, i) => {
              const Icon = stageIcons[i] ?? Handshake;
              const first = i === 0;
              return [
                i > 0 && (
                  <StaggerItem key={`arrow-${i}`} className="self-center justify-self-center">
                    <span
                      aria-hidden
                      className="grid h-10 w-10 shrink-0 rotate-90 place-items-center rounded-full text-white shadow-md md:rotate-0"
                      style={{ background: "var(--gradient-accent)" }}
                    >
                      <ArrowRight className="h-5 w-5" />
                    </span>
                  </StaggerItem>
                ),
                <StaggerItem key={stage.title} className="h-full">
                  <div
                    className={`h-full rounded-2xl p-6 md:p-7 ${
                      first ? "border border-black/8 bg-panel" : "bg-moment text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className={`grid h-11 w-11 place-items-center rounded-xl ${
                          first ? "bg-accent/10 text-accent" : "text-white"
                        }`}
                        style={first ? undefined : { background: "var(--gradient-accent)" }}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span
                        className={`eyebrow ${first ? "text-body/60" : "text-white/60"}`}
                      >
                        {stage.label}
                      </span>
                    </span>
                    <h3
                      className={`mt-5 font-display text-xl font-semibold ${
                        first ? "text-heading" : "text-gradient-accent"
                      }`}
                    >
                      {stage.title}
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed ${first ? "text-body" : "text-white/75"}`}>
                      {stage.description}
                    </p>
                  </div>
                </StaggerItem>,
              ];
            })}
          </StaggerGrid>

          <div className="mt-8">
            <div className="flex justify-between text-xs font-semibold uppercase tracking-wider text-body/60">
              <span>New relationship</span>
              <span>Trust builds</span>
            </div>
            <div aria-hidden className="mt-2 h-2 overflow-hidden rounded-full bg-black/5">
              <div className="h-full w-full rounded-full" style={{ background: "var(--gradient-accent)", opacity: 0.85 }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
