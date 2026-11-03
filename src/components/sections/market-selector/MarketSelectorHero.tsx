import { ArrowRight, Compass, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";

export function MarketSelectorHero({
  eyebrow,
  h1,
  intro,
  primaryCtaLabel,
  secondaryCtaLabel,
  regions,
  dimensions,
  questions,
}: {
  eyebrow: string;
  h1: string;
  intro: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  regions: string[];
  dimensions: { title: string; icon: LucideIcon }[];
  questions: string[];
}) {
  return (
    <section
      className="relative overflow-hidden px-6 pt-32 pb-20"
      style={{
        background: "linear-gradient(160deg, var(--color-panel) 35%, rgba(205,62,45,0.09) 100%)",
      }}
    >
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-14">
        <div className="flex flex-col justify-center lg:py-2">
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-accent/20 bg-white/70 px-3.5 py-1.5 text-xs font-semibold tracking-wider text-accent uppercase">
            <Compass aria-hidden className="h-3.5 w-3.5" />
            {eyebrow}
          </span>
          <MaskedHeading
            as="h1"
            variant="hero"
            text={h1}
            gradientWords={2}
            className="mt-5 text-balance font-display text-[1.75rem] font-semibold leading-[1.08] text-heading md:text-[2.625rem]"
          />
          <p className="mt-6 border-l-2 border-accent/30 pl-5 text-base leading-relaxed text-body md:text-lg">
            {intro}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Button href="/contact">
              {primaryCtaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="/contact" variant="secondary">
              {secondaryCtaLabel}
            </Button>
          </div>
        </div>

        <div className="relative flex">
          <div className="relative flex w-full flex-col justify-center overflow-hidden rounded-3xl border border-black/8 bg-white p-6 shadow-[0_20px_60px_-28px_rgba(0,0,0,0.25)] md:p-8">
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 h-1"
              style={{ background: "var(--gradient-accent)" }}
            />
            <div className="flex items-center justify-between gap-4">
              <span className="eyebrow text-body/60">How the selector works</span>
              <span className="rounded-full bg-accent/10 px-2.5 py-1 text-[0.6875rem] font-semibold tracking-wider text-accent uppercase">
                Coming soon
              </span>
            </div>

            <ol className="mt-6 flex flex-col gap-6">
              <Step n={1} title={`Answer ${questions.length} questions`}>
                <ul className="flex flex-wrap gap-1.5">
                  {questions.slice(0, 3).map((q) => (
                    <li key={q} className="rounded-md border border-black/8 bg-panel px-2.5 py-1 text-xs text-body">
                      {q}
                    </li>
                  ))}
                  {questions.length > 3 && (
                    <li className="rounded-md px-1.5 py-1 text-xs font-medium text-accent">
                      +{questions.length - 3} more
                    </li>
                  )}
                </ul>
              </Step>

              <Step n={2} title={`Scored on ${dimensions.length} dimensions`}>
                <ul className="grid grid-cols-2 gap-1.5">
                  {dimensions.map(({ title, icon: Icon }) => (
                    <li key={title} className="flex items-center gap-2 text-xs font-medium text-heading">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-accent/10 text-accent">
                        <Icon aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                      {title}
                    </li>
                  ))}
                </ul>
              </Step>

              <Step n={3} last title={`Compared across ${regions.length} regions`}>
                <ul className="flex flex-wrap gap-1.5">
                  {regions.map((r) => (
                    <li
                      key={r}
                      className="rounded-full border border-accent/15 bg-accent/5 px-2.5 py-1 text-xs font-medium text-heading"
                    >
                      {r}
                    </li>
                  ))}
                </ul>
              </Step>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function Step({
  n,
  title,
  last = false,
  children,
}: {
  n: number;
  title: string;
  last?: boolean;
  children: React.ReactNode;
}) {
  return (
    <li className="relative flex gap-4">
      {/* Connector down to the next step's badge (gap-6 = 1.5rem). */}
      {!last && (
        <span
          aria-hidden
          className="absolute top-10 -bottom-6 left-5 w-px"
          style={{ background: "var(--gradient-accent)", opacity: 0.35 }}
        />
      )}
      <span
        className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-semibold text-white shadow-md ring-4 ring-white"
        style={{ background: "var(--gradient-accent)" }}
      >
        {n}
      </span>
      <div className="min-w-0 flex-1 pt-2">
        <p className="font-display font-semibold text-heading">{title}</p>
        <div className="mt-3">{children}</div>
      </div>
    </li>
  );
}
