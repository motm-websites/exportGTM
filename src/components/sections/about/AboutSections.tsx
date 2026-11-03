import type { LucideIcon } from "lucide-react";
import { ArrowRight, MapPin, Phone } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";

export function WhatWeMeasure({
  heading,
  intro,
  phases,
  icons,
}: {
  heading: string;
  intro: string;
  phases: { label: string; metrics: string[] }[];
  /** One icon per metric, in reading order across all phases. */
  icons: LucideIcon[];
}) {
  let n = 0;
  return (
    <section className="relative overflow-hidden bg-moment px-6 py-20 text-white md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 -left-24 h-96 w-96 rounded-full opacity-10 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="eyebrow text-white/60">Results</span>
            <MaskedHeading
              as="h2"
              text={heading}
              className="mt-3 font-display text-2xl font-semibold text-white md:text-3xl"
            />
          </div>
          <p className="leading-relaxed text-white/70 md:text-lg">{intro}</p>
        </div>

        <StaggerGrid className="mt-14 grid gap-5 lg:grid-cols-3 lg:gap-8" staggerDelay={0.12}>
          {phases.map((phase, p) => {
            const isLast = p === phases.length - 1;
            return (
              <StaggerItem key={phase.label} className="relative">
                <div
                  className="flex h-full flex-col rounded-2xl border border-white/10 p-6 md:p-7"
                  // Cards warm up from left to right, like value building through the pipeline.
                  style={{
                    background: `linear-gradient(160deg, rgb(205 62 45 / ${0.06 + p * 0.1}), rgb(255 255 255 / 0.03))`,
                  }}
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-lg font-semibold text-white">{phase.label}</span>
                    <span className="font-display text-xs font-semibold tabular-nums text-white/40">
                      {String(p + 1).padStart(2, "0")} / {String(phases.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="mt-5 flex flex-col divide-y divide-white/10 border-t border-white/10">
                    {phase.metrics.map((m) => {
                      const Icon = icons[n++];
                      return (
                        <li key={m} className="flex items-center gap-3.5 py-3.5">
                          <span
                            aria-hidden
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white"
                            style={{ background: "var(--gradient-accent)" }}
                          >
                            {Icon && <Icon className="h-4.5 w-4.5" strokeWidth={1.75} />}
                          </span>
                          <span className="text-sm font-medium text-white/90 md:text-base">{m}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
                {!isLast && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 -right-6 z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-moment text-white/70 lg:grid"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </span>
                )}
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}

export function OperatingModel({
  heading,
  intro,
  steps,
}: {
  heading: string;
  intro: string;
  steps: { title: string; description: string }[];
}) {
  return (
    <section
      className="relative overflow-hidden px-6 py-20 md:py-28"
      style={{
        background:
          "linear-gradient(160deg, rgba(205,62,45,0.10) 0%, var(--color-panel) 50%, rgba(226,108,73,0.12) 100%)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-30" aria-hidden />
      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Process</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-4 leading-relaxed text-body">{intro}</p>
        </div>

        <div className="relative mt-14">
          {/* Connecting line: vertical on mobile, horizontal on desktop. */}
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-6 w-px lg:top-6 lg:right-[10%] lg:bottom-auto lg:left-[10%] lg:h-px lg:w-auto"
            style={{ background: "var(--gradient-accent)", opacity: 0.4 }}
          />
          <StaggerGrid className="relative grid gap-6 lg:grid-cols-5 lg:gap-5" staggerDelay={0.1}>
            {steps.map((step, i) => (
              <StaggerItem
                key={step.title}
                className="flex gap-5 lg:flex-col lg:items-center lg:text-center"
              >
                <span
                  className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full font-display text-sm font-semibold text-white shadow-md ring-8 ring-white"
                  style={{ backgroundImage: "var(--gradient-accent)" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 rounded-2xl border border-black/8 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg lg:w-full">
                  <span className="eyebrow text-accent">Step {i + 1}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-heading">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}

export function FindUs({
  heading,
  address,
  phones,
}: {
  heading: string;
  address: string;
  phones: string[];
}) {
  const iconClass =
    "grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white shadow-md";
  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-black/8 bg-white shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)] md:grid md:grid-cols-[2fr_3fr]">
        <div
          className="relative flex flex-col justify-end overflow-hidden p-8 text-white md:p-10"
          style={{ background: "var(--gradient-accent)" }}
        >
          <div className="absolute inset-0 bg-blueprint-grid-dark opacity-30" aria-hidden />
          <span className="eyebrow relative text-white/75">Contact</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="relative mt-3 font-display text-2xl font-semibold text-white md:text-3xl"
          />
          <p className="relative mt-4 leading-relaxed text-white/85">
            Visit our office or call us directly.
          </p>
        </div>

        <address className="flex flex-col divide-y divide-black/8 not-italic">
          <div className="flex gap-5 p-8 md:p-10">
            <span aria-hidden className={iconClass} style={{ background: "var(--gradient-accent)" }}>
              <MapPin className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <span className="eyebrow block text-accent">Office</span>
              <p className="mt-2 leading-relaxed text-heading md:text-lg">{address}</p>
            </div>
          </div>

          <div className="flex gap-5 p-8 md:p-10">
            <span aria-hidden className={iconClass} style={{ background: "var(--gradient-accent)" }}>
              <Phone className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <span className="eyebrow block text-accent">Phone</span>
              <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
                {phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="font-display text-xl font-semibold text-heading transition-colors hover:text-accent md:text-2xl"
                  >
                    {phone}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </address>
      </div>
    </section>
  );
}
