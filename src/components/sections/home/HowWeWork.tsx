import type { CSSProperties } from "react";
import { ClipboardCheck, Crosshair, Compass, Rocket, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { howWeWorkContent } from "@/content/homepage";
import { cn } from "@/lib/utils";

// Same order as howWeWorkContent.steps: Assess, Select, Design, Activate, Scale.
const stepIcons = [ClipboardCheck, Crosshair, Compass, Rocket, TrendingUp];

export function HowWeWork() {
  const steps = howWeWorkContent.steps;
  const last = Math.max(steps.length - 1, 1);

  return (
    <section className="relative overflow-hidden bg-moment px-6 py-24 text-white md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -bottom-48 h-96 w-96 rounded-full opacity-15 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-20" aria-hidden />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-white/60">{howWeWorkContent.eyebrow}</span>
          <MaskedHeading
            as="h2"
            text={howWeWorkContent.heading}
            gradientWords={3}
            className="mt-3 font-display text-3xl font-semibold text-white md:text-4xl"
          />
        </div>

        {/* Cards rise left to right on desktop, like steps up a staircase. */}
        <StaggerGrid
          className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end"
          staggerDelay={0.1}
        >
          {steps.map((step, i) => {
            const Icon = stepIcons[i] ?? ClipboardCheck;
            const t = i / last;
            return (
              <StaggerItem
                key={step.title}
                // On the two-column tablet grid the odd last card spans the full row.
                className={cn("h-full lg:h-auto", i === steps.length - 1 && steps.length % 2 === 1 && "sm:col-span-2 lg:col-span-1")}
              >
                <div
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 lg:min-h-[var(--h)]"
                  style={
                    {
                      "--h": `${16 + i * 3}rem`,
                      background: `linear-gradient(170deg, rgb(205 62 45 / ${0.08 + t * 0.32}), rgb(255 255 255 / 0.03) 70%)`,
                    } as CSSProperties
                  }
                >
                  <div className="flex items-start justify-between">
                    <span
                      aria-hidden
                      className="grid h-11 w-11 place-items-center rounded-xl text-white shadow-md"
                      style={{ background: "var(--gradient-accent)" }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span className="font-display text-4xl font-bold text-white/10 tabular-nums transition-colors duration-300 group-hover:text-white/20">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="mt-auto pt-8">
                    <p className="text-xs font-semibold tracking-wide text-white/50 uppercase">
                      Step {i + 1}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70">{step.description}</p>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        {/* Baseline under the staircase. */}
        <div aria-hidden className="mt-4 hidden h-1 rounded-full lg:block" style={{ background: "var(--gradient-accent)", opacity: 0.6 }} />
      </div>
    </section>
  );
}
