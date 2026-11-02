import {
  BarChart3,
  Crosshair,
  Map as MapIcon,
  Megaphone,
  Rocket,
  Route,
  UsersRound,
} from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DrawTimeline } from "@/components/animation/DrawTimeline";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { industryApproach } from "@/content/industries";

// Icons follow industryApproach order: Map, Define, Prioritize, Develop, Select, Run, Track.
const icons = [MapIcon, UsersRound, Crosshair, Megaphone, Route, Rocket, BarChart3];

export function CategoryApproach({ variant = "timeline" }: { variant?: "timeline" | "zigzag" }) {
  if (variant === "timeline") {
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

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Approach</span>
          <MaskedHeading
            as="h2"
            text="Our Category-Specific Approach"
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-4 text-body">
            {industryApproach.length} steps, from where your product creates value to a tracked pipeline.
          </p>
        </div>

        <div className="relative mt-14">
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-6 w-0.5 rounded-full opacity-30 md:left-1/2 md:-translate-x-1/2"
            style={{ background: "var(--gradient-accent)" }}
          />
          <StaggerGrid className="relative flex flex-col gap-6 md:gap-4" staggerDelay={0.08}>
            {industryApproach.map((step, i) => {
              const Icon = icons[i] ?? MapIcon;
              const right = i % 2 === 1;
              return (
                <StaggerItem key={step.title}>
                  <div className="group relative flex items-center gap-5 md:grid md:grid-cols-[1fr_auto_1fr] md:gap-8">
                    <div className={`hidden md:block ${right ? "" : "md:order-3"}`} />
                    <span
                      aria-hidden
                      className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white shadow-lg ring-8 ring-white transition-transform duration-300 group-hover:scale-110 md:order-2"
                      style={{ background: "var(--gradient-accent)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div
                      className={`flex-1 rounded-2xl border border-black/8 bg-white p-5 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/25 group-hover:shadow-lg md:p-6 ${
                        right ? "md:order-3" : "md:order-1 md:text-right"
                      }`}
                    >
                      <span
                        className={`flex items-center gap-3 ${right ? "" : "md:flex-row-reverse"}`}
                      >
                        <span
                          aria-hidden
                          className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <h3 className="font-display text-lg font-semibold text-heading">{step.title}</h3>
                      </span>
                      <p className="mt-3 text-sm leading-relaxed text-body">{step.description}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
