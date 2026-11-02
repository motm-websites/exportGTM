import { Search, Map as MapIcon, Scale, Hammer, Rocket, BarChart3 } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DrawTimeline } from "@/components/animation/DrawTimeline";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { regionalFramework } from "@/content/regions";

// Same order as regionalFramework.steps: Identify, Map, Compare, Build, Activate, Measure.
const stepIcons = [Search, MapIcon, Scale, Hammer, Rocket, BarChart3];

export function RegionalFramework({ variant = "timeline" }: { variant?: "timeline" | "cards" }) {
  if (variant === "timeline") {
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

  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Framework</span>
          <MaskedHeading
            as="h2"
            text={regionalFramework.heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-4 text-body">
            Six stages, run in order, from first fit to a regional model that is ready to scale.
          </p>
        </div>

        <StaggerGrid
          className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
          staggerDelay={0.08}
        >
          {regionalFramework.steps.map((step, i) => {
            const Icon = stepIcons[i] ?? Search;
            return (
              <StaggerItem key={step.title} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg md:p-7">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ background: "var(--gradient-accent)" }}
                  />
                  <span
                    aria-hidden
                    className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-bold text-black/[0.04] tabular-nums"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    aria-hidden
                    className="grid h-12 w-12 place-items-center rounded-xl text-white shadow-md"
                    style={{ background: "var(--gradient-accent)" }}
                  >
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <span className="mt-5 block text-xs font-semibold uppercase tracking-wider text-accent">
                    Step {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-heading">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{step.description}</p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
