import { ArrowRight, MapPin, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import type { RegionCardData, RegionFullContent } from "@/content/regions";
import { cn } from "@/lib/utils";

export function RegionHero({
  region,
  content,
  criteriaIcons,
}: {
  region: RegionCardData;
  content: RegionFullContent;
  /** Icons for the "criteria" panel, in buyerEvaluationCards order. */
  criteriaIcons?: LucideIcon[];
}) {
  // Regions opt in to the side card through content.heroPanel.
  const markets =
    content.heroPanel === "markets" ? (content.countrySnapshot?.filter((c) => c.code) ?? []) : [];
  const criteria = content.heroPanel === "criteria" ? (content.buyerEvaluationCards ?? []) : [];
  const hasPanel = markets.length > 0 || criteria.length > 0;

  return (
    <section
      className="relative overflow-hidden px-6 pt-32 pb-20"
      style={
        hasPanel
          ? {
              background:
                "linear-gradient(160deg, var(--color-panel) 35%, rgba(205,62,45,0.09) 100%)",
            }
          : undefined
      }
    >
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div
        className={cn(
          "relative mx-auto",
          hasPanel
            ? "grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-14"
            : "max-w-3xl"
        )}
      >
        <div className={cn(hasPanel && "flex flex-col justify-center lg:py-2")}>
          {hasPanel ? (
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-accent/20 bg-white/70 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-accent uppercase">
              <MapPin aria-hidden className="h-3.5 w-3.5" />
              {region.name}
            </span>
          ) : (
            <span className="eyebrow text-body/60">{region.name.toUpperCase()}</span>
          )}
          <MaskedHeading
            as="h1"
            variant="hero"
            text={content.h1}
            gradientWords={hasPanel ? 3 : undefined}
            className={cn(
              "mt-5 text-balance font-display font-semibold text-heading",
              hasPanel
                ? "text-[1.75rem] leading-[1.08] md:text-[2.625rem]"
                : "text-3xl leading-[1.15] md:text-5xl"
            )}
          />
          <p
            className={cn(
              "mt-6 whitespace-pre-line text-base text-body md:text-lg",
              hasPanel && "border-l-2 border-accent/30 pl-5 leading-relaxed"
            )}
          >
            {content.intro}
          </p>
          <div className={hasPanel ? "mt-6" : "mt-8"}>
            <Button href="/contact?intent=strategy-call">
              {content.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {hasPanel && (
          <div className="relative flex">
            {/* Accent strip along the top keeps the card's weight without offsetting it. */}
            <div className="relative flex w-full flex-col justify-center gap-6 overflow-hidden rounded-3xl border border-black/8 bg-white p-6 shadow-[0_20px_60px_-28px_rgba(0,0,0,0.25)] md:p-8">
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-1"
                style={{ background: "var(--gradient-accent)" }}
              />
              {markets.length > 0 && (
                <div>
                  <span className="eyebrow text-accent">Markets to understand first</span>
                  <ul className="mt-4 flex flex-col gap-3">
                    {markets.map((m) => (
                      <li
                        key={m.title}
                        className="flex items-center gap-4 rounded-2xl border border-black/6 bg-panel p-4"
                      >
                        <span
                          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-sm font-bold text-white shadow-md"
                          style={{ background: "var(--gradient-accent)" }}
                        >
                          {m.code}
                        </span>
                        <div className="min-w-0">
                          <p className="font-display font-semibold text-heading">{m.title}</p>
                          {m.tag && <p className="mt-0.5 text-sm text-body">{m.tag}</p>}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {criteria.length > 0 && (
                <div>
                  <span className="eyebrow text-accent">What buyers evaluate</span>
                  <ul className="mt-2 flex flex-col divide-y divide-black/6">
                    {criteria.map((c, i) => {
                      const Icon = criteriaIcons?.[i];
                      return (
                        <li key={c.title} className="flex items-center gap-3.5 py-2.5">
                          <span
                            aria-hidden
                            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-white shadow-sm"
                            style={{ background: "var(--gradient-accent)" }}
                          >
                            {Icon ? (
                              <Icon className="h-4 w-4" strokeWidth={1.75} />
                            ) : (
                              <span className="font-display text-xs font-semibold">{i + 1}</span>
                            )}
                          </span>
                          <div className="min-w-0">
                            <p className="font-display text-sm font-semibold text-heading">{c.title}</p>
                            <p className="mt-0.5 text-sm leading-snug text-body">{c.description}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <div className="border-t border-black/8 pt-6">
                <span className="eyebrow text-body/60">Where Indian B2B companies fit</span>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {content.whereFit.map((s) => (
                    <li
                      key={s}
                      className="rounded-full border border-accent/15 bg-accent/5 px-3 py-1.5 text-xs font-medium text-heading"
                    >
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
