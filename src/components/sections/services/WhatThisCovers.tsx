import {
  CircleCheck,
  LineChart,
  ListOrdered,
  Route,
  ShieldAlert,
  Swords,
  Trophy,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import type { ServiceFeature } from "@/content/services";

// Bento icons follow the market-selection deliverables order; the first item is the featured card.
const bentoIcons = [Trophy, LineChart, Swords, UsersRound, Route, ShieldAlert, ListOrdered];

export function WhatThisCovers({
  features,
  tone = "default",
  heading = "What This Service Covers",
  variant = "default",
  intro,
  icons = bentoIcons,
}: {
  features: ServiceFeature[];
  heading?: string;
  tone?: "default" | "panel";
  variant?: "default" | "bento";
  /** Bento subtitle; defaults to the market-selection line. */
  intro?: string;
  /** Bento icons, one per feature in order. */
  icons?: LucideIcon[];
}) {
  if (variant === "bento") {
    const [lead, ...rest] = features;
    const LeadIcon = icons[0] ?? CircleCheck;
    return (
      <section className={tone === "panel" ? "bg-panel py-20 md:py-28" : "py-20 md:py-28"}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <span className="eyebrow text-body/60">Deliverables</span>
            <MaskedHeading
              as="h2"
              text={heading}
              className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
            />
            <p className="mt-4 text-body">
              {intro ?? `${features.length} concrete outputs you keep, built around your product and HS codes.`}
            </p>
          </div>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
            <StaggerItem className="sm:col-span-2 lg:col-span-3">
              <div
                className="relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-white/10 bg-moment p-7 text-white shadow-xl md:flex-row md:items-center md:p-9"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
                  style={{ background: "var(--gradient-accent)" }}
                />
                <span
                  aria-hidden
                  className="relative grid h-16 w-16 shrink-0 place-items-center rounded-2xl shadow-lg"
                  style={{ background: "var(--gradient-accent)" }}
                >
                  <LeadIcon className="h-8 w-8" strokeWidth={1.5} />
                </span>
                <div className="relative">
                  <span className="eyebrow block text-white/60">The headline deliverable</span>
                  <h3 className="mt-2 font-display text-xl font-semibold text-gradient-accent md:text-3xl">
                    {lead.title}
                  </h3>
                  <p className="mt-2 text-white/75 first-letter:uppercase md:text-lg">{lead.description}</p>
                </div>
              </div>
            </StaggerItem>

            {rest.map((feature, i) => {
              const Icon = icons[i + 1] ?? CircleCheck;
              return (
                <StaggerItem key={feature.title} className="h-full">
                  <div className="group relative h-full overflow-hidden rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg">
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                      style={{ background: "var(--gradient-accent)" }}
                    />
                    <span className="flex items-center justify-between">
                      <span
                        aria-hidden
                        className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span aria-hidden className="font-display text-sm font-semibold tabular-nums text-body/30">
                        {String(i + 2).padStart(2, "0")}
                      </span>
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-heading">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-body first-letter:uppercase">
                      {feature.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    );
  }

  return (
    <section className={tone === "panel" ? "bg-panel py-20 md:py-28" : "py-20 md:py-28"}>
      <div className="mx-auto max-w-6xl px-6">
        <MaskedHeading
          as="h2"
          text={heading}
          className="font-display text-2xl font-semibold text-heading md:text-3xl"
        />
        <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {features.map((feature, i) => (
            <StaggerItem key={feature.title}>
              <Card className="h-full">
                <span className="font-display text-2xl font-semibold text-gradient-accent">
                  0{i + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-heading">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{feature.description}</p>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
