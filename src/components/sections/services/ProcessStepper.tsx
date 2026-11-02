"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ClipboardCheck,
  Crosshair,
  Compass,
  Rocket,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { processSteps as defaultSteps } from "@/content/services";

// Same order as the default processSteps: Assess, Select, Design, Activate, Scale.
const stepIcons = [ClipboardCheck, Crosshair, Compass, Rocket, TrendingUp, BarChart3];

export function ProcessStepper({
  note,
  tone,
  steps: processSteps = defaultSteps,
}: {
  note: React.ReactNode;
  tone: "default" | "panel";
  steps?: { title: string; description: string }[];
}) {
  const [active, setActive] = useState(0);
  const last = processSteps.length - 1;
  const step = processSteps[active];
  const Icon = stepIcons[active] ?? ClipboardCheck;
  const go = (i: number) => setActive(Math.min(last, Math.max(0, i)));

  return (
    <section className={tone === "panel" ? "bg-panel py-20 md:py-28" : "py-20 md:py-28"}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Process &amp; Timeline</span>
          <MaskedHeading
            as="h2"
            text="How the Engagement Runs"
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-4 text-body">
            Tap a stage to see what happens at each step of the engagement.
          </p>
        </div>

        <div className="relative mt-12">
          {/* Track behind the step buttons, filling up to the active step */}
          <div aria-hidden className="absolute top-6 right-[10%] left-[10%] h-1 rounded-full bg-black/10">
            <motion.div
              className="h-full origin-left rounded-full"
              style={{ background: "var(--gradient-accent)" }}
              animate={{ scaleX: active / last }}
              transition={{ duration: 0.4 }}
            />
          </div>

          <div
            role="tablist"
            aria-label="Engagement stages"
            className="relative grid"
            style={{ gridTemplateColumns: `repeat(${processSteps.length}, minmax(0, 1fr))` }}
            onKeyDown={(e) => {
              const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!delta) return;
              const next = Math.min(last, Math.max(0, active + delta));
              setActive(next);
              document.getElementById(`process-tab-${next}`)?.focus();
            }}
          >
            {processSteps.map((s, i) => {
              const StepIcon = stepIcons[i] ?? ClipboardCheck;
              const done = i <= active;
              return (
                <button
                  key={s.title}
                  type="button"
                  role="tab"
                  id={`process-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls="process-panel"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  className="group flex flex-col items-center gap-2 focus:outline-none"
                >
                  <span
                    className={`grid h-12 w-12 place-items-center rounded-full border-2 transition-all duration-300 group-focus-visible:ring-4 group-focus-visible:ring-accent/30 ${
                      done
                        ? "border-transparent text-white"
                        : "border-black/10 bg-white text-body/60 group-hover:border-accent group-hover:text-accent"
                    } ${i === active ? "scale-110 shadow-lg" : ""}`}
                    style={done ? { background: "var(--gradient-accent)" } : undefined}
                  >
                    <StepIcon aria-hidden className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span
                    className={`text-xs font-semibold sm:text-sm ${
                      i === active ? "text-heading" : "text-body/60"
                    }`}
                  >
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          id="process-panel"
          role="tabpanel"
          aria-labelledby={`process-tab-${active}`}
          className="premium-card mx-auto mt-10 max-w-3xl p-7 md:p-10"
        >
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-6 sm:flex-row sm:items-start"
          >
            <span
              className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-white"
              style={{ background: "var(--gradient-accent)" }}
            >
              <Icon aria-hidden className="h-8 w-8" strokeWidth={1.5} />
            </span>
            <div>
              <span className="eyebrow text-accent">
                Step {active + 1} of {last + 1}
              </span>
              <h3 className="mt-2 font-display text-2xl font-semibold text-heading">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-body md:text-lg">{step.description}</p>
            </div>
          </motion.div>

          <div className="mt-8 flex items-center justify-between border-t border-black/5 pt-6">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              className="inline-flex items-center gap-2 text-sm font-semibold text-body transition-colors hover:text-accent disabled:pointer-events-none disabled:opacity-30"
            >
              <ArrowLeft aria-hidden className="h-4 w-4" /> Back
            </button>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === last}
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-opacity hover:opacity-80 disabled:pointer-events-none disabled:opacity-30"
            >
              Next: {processSteps[Math.min(active + 1, last)].title}{" "}
              <ArrowRight aria-hidden className="h-4 w-4" />
            </button>
          </div>
        </div>

        {note && <div className="mt-10 text-center text-sm text-body/70">{note}</div>}
      </div>
    </section>
  );
}
