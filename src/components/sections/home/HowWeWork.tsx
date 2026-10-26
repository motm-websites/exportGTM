import Image from "next/image";
import { ClipboardCheck, Crosshair, Compass, Rocket, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { howWeWorkContent } from "@/content/homepage";

// Same order as howWeWorkContent.steps: Assess, Select, Design, Activate, Scale.
const stepIcons = [ClipboardCheck, Crosshair, Compass, Rocket, TrendingUp];

export function HowWeWork() {
  const steps = howWeWorkContent.steps;

  return (
    <section className="bg-panel px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading variant="home" eyebrow={howWeWorkContent.eyebrow} heading={howWeWorkContent.heading} />

          <div className="relative mt-10 aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)]">
            <Image
              src="/images/home/method-global-trade.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 440px, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent"
            />
            <div aria-hidden className="absolute bottom-5 left-5 flex gap-1.5">
              {steps.map((step) => (
                <span
                  key={step.title}
                  className="h-1.5 w-8 rounded-full"
                  style={{ background: "var(--gradient-accent)" }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="relative">
          {/* Spine through the centre of the number badges */}
          <div
            aria-hidden
            className="absolute top-8 bottom-8 left-8 w-px opacity-40 md:left-10"
            style={{ background: "var(--gradient-accent)" }}
          />

          <StaggerGrid className="relative flex flex-col gap-5">
            {steps.map((step, i) => {
              const Icon = stepIcons[i] ?? ClipboardCheck;
              return (
                <StaggerItem key={step.title}>
                  <div className="group flex items-start gap-4 sm:gap-5 md:gap-7">
                    <span className="relative z-10 grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-full border border-accent/20 bg-white font-display text-2xl font-semibold text-accent shadow-sm transition-all duration-300 group-hover:border-transparent group-hover:text-white group-hover:shadow-lg md:h-20 md:w-20 md:text-3xl">
                      <span
                        aria-hidden
                        className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        style={{ background: "var(--gradient-accent)" }}
                      />
                      <span className="relative">0{i + 1}</span>
                    </span>

                    <div className="flex-1 rounded-2xl border border-black/8 bg-white p-5 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:shadow-[0_24px_50px_-24px_rgba(205,62,45,0.3)] md:p-6">
                      <div className="flex items-center gap-3">
                        <Icon aria-hidden className="h-5 w-5 text-accent" strokeWidth={1.75} />
                        <h3 className="font-display text-xl font-semibold text-heading">
                          {step.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-body md:text-base">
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
