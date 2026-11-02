import { CheckCircle2, Factory, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";

type Segment = { title: string; description: string; checks?: string[] };

export function BuyerSegments({
  heading,
  intro,
  items,
  icons = [],
}: {
  heading: string;
  intro?: string;
  items: Segment[];
  /** One icon per segment, in order. */
  icons?: LucideIcon[];
}) {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Buyer groups</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          {intro && <p className="mt-4 text-body">{intro}</p>}
        </div>

        <StaggerGrid className="mt-12 grid gap-5 md:grid-cols-2" staggerDelay={0.08}>
          {items.map((seg, i) => {
            const Icon = icons[i] ?? Factory;
            return (
              <StaggerItem key={seg.title} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg md:p-8">
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ background: "var(--gradient-accent)" }}
                  />
                  <div className="flex items-center gap-4">
                    <span
                      aria-hidden
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-white shadow-lg"
                      style={{ background: "var(--gradient-accent)" }}
                    >
                      <Icon className="h-7 w-7" strokeWidth={1.5} />
                    </span>
                    <div>
                      <span className="block font-display text-xs font-semibold tabular-nums text-body/40">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display text-lg font-semibold leading-snug text-heading md:text-xl">
                        {seg.title}
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-black/6 pt-5">
                    <span className="eyebrow text-accent">What they check</span>
                    {seg.checks ? (
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {seg.checks.map((c) => (
                          <li
                            key={c}
                            className="inline-flex items-center gap-1.5 rounded-full border border-accent/15 bg-accent/5 px-3 py-1.5 text-sm font-medium text-heading"
                          >
                            <CheckCircle2 aria-hidden className="h-3.5 w-3.5 text-accent" />
                            {c}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-3 text-sm leading-relaxed text-body">{seg.description}</p>
                    )}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
