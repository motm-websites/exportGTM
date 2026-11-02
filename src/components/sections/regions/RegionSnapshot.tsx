import { Check } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import type { RegionFullContent } from "@/content/regions";

type Country = NonNullable<RegionFullContent["countrySnapshot"]>[number];

export function RegionSnapshot({
  heading,
  intro,
  countries,
}: {
  heading: string;
  intro?: string;
  countries: Country[];
}) {
  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Key markets</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          {intro && <p className="mt-4 text-body">{intro}</p>}
        </div>

        <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
          {countries.map((c, i) => (
            <StaggerItem key={c.title} className="h-full">
              <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-black/8 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-xl md:p-9">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1.5"
                  style={{ background: "var(--gradient-accent)" }}
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute -right-6 -bottom-10 font-display text-[9rem] leading-none font-bold text-black/[0.03] select-none"
                >
                  {c.code ?? String(i + 1).padStart(2, "0")}
                </span>

                <div className="relative flex items-center gap-4">
                  {c.code && (
                    <span
                      aria-hidden
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold text-white shadow-lg"
                      style={{ background: "var(--gradient-accent)" }}
                    >
                      {c.code}
                    </span>
                  )}
                  <div>
                    <h3 className="font-display text-xl font-semibold text-heading md:text-2xl">{c.title}</h3>
                    {c.tag && (
                      <span className="mt-1.5 inline-block rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
                        {c.tag}
                      </span>
                    )}
                  </div>
                </div>

                {c.points ? (
                  <ul className="relative mt-7 space-y-3.5 border-t border-black/6 pt-6">
                    {c.points.map((p) => (
                      <li key={p} className="flex items-start gap-3 text-sm leading-relaxed text-heading md:text-base">
                        <span
                          aria-hidden
                          className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"
                        >
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="relative mt-6 text-sm leading-relaxed text-body md:text-base">{c.description}</p>
                )}
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
