import {
  ClipboardList,
  Flag,
  Gauge,
  ListChecks,
  ShieldCheck,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { ProcessStepper } from "./ProcessStepper";

// Flow icons follow the market-selection steps: Intake, Long list, Scoring, Validation, Recommendation.
const flowIcons = [ClipboardList, ListChecks, Gauge, ShieldCheck, Flag, TrendingUp];

export function ProcessTimeline({
  note,
  tone = "default",
  steps,
  variant = "stepper",
  intro,
  icons = flowIcons,
  heading = "How the Engagement Runs",
}: {
  note: React.ReactNode;
  tone?: "default" | "panel";
  steps?: { title: string; description: string }[];
  /** "flow" shows every step at once; needs `steps`. */
  variant?: "stepper" | "flow";
  /** Flow subtitle; defaults to the market-selection line. */
  intro?: string;
  /** Flow icons, one per step in order. */
  icons?: LucideIcon[];
  heading?: string;
}) {
  if (variant === "stepper" || !steps) {
    return <ProcessStepper note={note} tone={tone} steps={steps} />;
  }

  // shortcut: more than 5 steps wraps to rows of 3 on desktop and drops the horizontal connector.
  const wrap = steps.length > 5;

  return (
    <section className={tone === "panel" ? "bg-panel py-20 md:py-28" : "py-20 md:py-28"}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Process &amp; Timeline</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-4 text-body">
            {intro ?? `${steps.length} stages, from first intake to a ranked market recommendation.`}
          </p>
        </div>

        <div
          className="relative mt-14"
          style={{ "--steps": wrap ? 3 : steps.length } as React.CSSProperties}
        >
          {/* Connector: horizontal through the icons on desktop, vertical on smaller screens */}
          <div
            aria-hidden
            className={`absolute top-6 bottom-6 left-6 w-0.5 rounded-full opacity-30 ${
              wrap ? "lg:hidden" : "lg:top-6 lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-0.5 lg:w-auto"
            }`}
            style={{ background: "var(--gradient-accent)" }}
          />
          <StaggerGrid
            className="relative grid gap-8 lg:grid-cols-[repeat(var(--steps),minmax(0,1fr))] lg:gap-5"
            staggerDelay={0.1}
          >
              {steps.map((step, i) => {
                const Icon = icons[i] ?? ClipboardList;
                return (
                  <StaggerItem key={step.title} className="h-full">
                    <div className="group flex h-full gap-5 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                      <span
                        aria-hidden
                        className={`relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full text-white shadow-lg ring-8 ${tone === "panel" ? "ring-panel" : "ring-white"} transition-transform duration-300 group-hover:scale-110`}
                        style={{ background: "var(--gradient-accent)" }}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <div className="flex-1 rounded-2xl border border-black/8 bg-white p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/25 group-hover:shadow-lg lg:mt-6 lg:w-full">
                        <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                          Step {String(i + 1).padStart(2, "0")}
                        </span>
                        <h3 className="mt-1 font-display text-base font-semibold text-heading md:text-lg">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-body">{step.description}</p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
          </StaggerGrid>
        </div>

        {note && <div className="mt-12 text-center text-sm text-body/70">{note}</div>}
      </div>
    </section>
  );
}
