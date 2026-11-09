import { ClipboardCheck, Compass, Crosshair, Rocket, TrendingUp } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { homeHeadingClass } from "@/components/ui/SectionHeading";
import { homeHowItWorksContent as content } from "@/content/homepage";

// Same order as the steps: check, choose, plan, start, grow.
const stepIcons = [ClipboardCheck, Crosshair, Compass, Rocket, TrendingUp];

/** Homepage-only roadmap; /services keeps the shared HowWeWork staircase. */
export function HomeHowItWorks() {
  return (
    <section className="relative overflow-hidden bg-moment px-6 py-24 text-white md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[40rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="absolute inset-0 bg-blueprint-grid-dark opacity-20" aria-hidden />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-white/60">{content.eyebrow}</span>
          <MaskedHeading
            as="h2"
            text={content.heading}
            gradientWords={3}
            className={`mt-3 text-white ${homeHeadingClass}`}
          />
        </div>

        <div className="relative mt-16">
          {/* Track: across the nodes on desktop, down the left on mobile/tablet. */}
          <div
            aria-hidden
            className="absolute top-8 right-[10%] left-[10%] hidden h-0.5 rounded-full lg:block"
            style={{ background: "linear-gradient(90deg, rgb(205 62 45 / 0.25), var(--color-accent))" }}
          />
          <div
            aria-hidden
            className="absolute top-8 bottom-8 left-8 w-0.5 rounded-full lg:hidden"
            style={{ background: "linear-gradient(180deg, rgb(205 62 45 / 0.25), var(--color-accent))" }}
          />

          <StaggerGrid className="relative grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-6" staggerDelay={0.12}>
            {content.steps.map((step, i) => {
              const Icon = stepIcons[i] ?? ClipboardCheck;
              return (
                <StaggerItem key={step.title}>
                  <div className="group flex items-start gap-6 lg:flex-col lg:items-center lg:gap-0 lg:text-center">
                    <span className="relative z-10 shrink-0">
                      <span
                        aria-hidden
                        className="grid h-16 w-16 place-items-center rounded-full text-white shadow-[0_14px_34px_-10px_rgba(205,62,45,0.7)] ring-8 ring-moment transition-transform duration-300 group-hover:scale-110"
                        style={{ background: "var(--gradient-accent)" }}
                      >
                        <Icon className="h-7 w-7" strokeWidth={1.75} />
                      </span>
                      <span
                        aria-hidden
                        className="absolute -top-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-white font-display text-xs font-bold text-accent"
                      >
                        {i + 1}
                      </span>
                    </span>
                    <div className="pt-2 lg:mt-7 lg:pt-0">
                      <p className="text-xs font-semibold tracking-wide text-white/50 uppercase">Step {i + 1}</p>
                      <h3 className="mt-1 font-display text-xl font-semibold text-white md:text-2xl">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/70 lg:mx-auto lg:max-w-[13rem]">
                        {step.description}
                      </p>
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
