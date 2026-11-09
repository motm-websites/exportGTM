import { ArrowRight, Compass, Eye, HandCoins, MessagesSquare, UserSearch } from "lucide-react";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { homeHeadingClass } from "@/components/ui/SectionHeading";
import { whatWeDoContent } from "@/content/homepage";

// Same order as whatWeDoContent.points: countries, buyers, outreach, negotiation.
const pointIcons = [Compass, UserSearch, MessagesSquare, HandCoins];

export function WhatWeDo() {
  const { definition, detail, points, closing } = whatWeDoContent;
  // "What is" | "ExportGTM?": the brand name carries the emphasis.
  const [lead1, lead2, brand, ...tail] = whatWeDoContent.heading.split(" ");

  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <div aria-hidden className="absolute inset-0 bg-blueprint-grid-light opacity-40" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[2fr_3fr] lg:items-end lg:gap-20">
          <div className="relative">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-16 -left-4 select-none font-display text-[11rem] leading-none font-bold text-accent/[0.06] md:text-[14rem]"
            >
              ?
            </span>
            <GsapReveal as="h2" className={`relative text-heading ${homeHeadingClass}`}>
              <span className="block text-body/55">
                {lead1} {lead2}
              </span>{" "}
              <span className="block">
                <span className="text-gradient-accent">{brand}</span> {tail.join(" ")}
              </span>
            </GsapReveal>
            <span
              aria-hidden
              className="mt-6 block h-1 w-14 rounded-full"
              style={{ background: "var(--gradient-accent)" }}
            />
          </div>

          <div>
            <GsapReveal
              as="p"
              className="font-display text-xl font-semibold leading-snug text-heading md:text-2xl lg:text-[1.75rem]"
            >
              {definition}
            </GsapReveal>
            <GsapReveal as="p" className="mt-4 text-base leading-relaxed text-body md:text-lg">
              {detail}
            </GsapReveal>
          </div>
        </div>

        {/* The four things, read left to right as one path to the order. */}
        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point, i) => {
            const Icon = pointIcons[i] ?? Compass;
            return (
              <StaggerItem key={point} className="relative">
                <div className="group flex h-full flex-col rounded-2xl border border-black/8 bg-white p-6 shadow-[0_12px_30px_-24px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/20 hover:shadow-[0_20px_40px_-24px_rgba(205,62,45,0.35)]">
                  <div className="flex items-start justify-between">
                    <span
                      aria-hidden
                      className="grid h-11 w-11 place-items-center rounded-xl text-white shadow-md"
                      style={{ background: "var(--gradient-accent)" }}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <span
                      aria-hidden
                      className="font-display text-4xl font-bold text-accent/15 tabular-nums transition-colors duration-300 group-hover:text-accent/30"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-8 text-base font-medium leading-snug text-heading md:text-lg">{point}</p>
                </div>
                {i < points.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute top-1/2 -right-6 z-10 hidden h-7 w-7 -translate-y-1/2 place-items-center rounded-full border border-black/8 bg-white text-accent shadow-sm lg:grid"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <GsapReveal className="relative mt-5 overflow-hidden rounded-2xl bg-moment px-6 py-5 md:px-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-30 blur-3xl"
            style={{ background: "var(--gradient-accent)" }}
          />
          <div className="relative flex items-center gap-4">
            <span
              aria-hidden
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
              style={{ background: "var(--gradient-accent)" }}
            >
              <Eye className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <p className="font-display text-base font-semibold text-white md:text-xl">{closing}</p>
          </div>
        </GsapReveal>
      </div>
    </section>
  );
}
