import Link from "next/link";
import { ArrowUpRight, Globe2, ListOrdered } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { regions } from "@/content/regions";

export function RegionalOpportunities({
  intro,
  factors,
}: {
  intro: string;
  factors: string[];
}) {
  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Where to sell</span>
          <MaskedHeading
            as="h2"
            text="Regional Opportunities"
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-4 text-body">{intro}</p>
        </div>

        <StaggerGrid className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.08}>
          {regions.map((r) => (
            <StaggerItem key={r.slug} className="h-full">
              <Link
                href={`/regions/${r.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
              >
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
                    <Globe2 className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="h-5 w-5 text-body/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-heading transition-colors group-hover:text-accent">
                  {r.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{r.snapshot}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="mt-10 flex flex-col gap-4 rounded-2xl bg-moment p-6 text-white md:flex-row md:items-center md:gap-6 md:p-7">
          <span className="flex shrink-0 items-center gap-3">
            <span
              aria-hidden
              className="grid h-10 w-10 place-items-center rounded-xl"
              style={{ background: "var(--gradient-accent)" }}
            >
              <ListOrdered className="h-5 w-5" />
            </span>
            <span className="font-display text-base font-semibold">Sequence depends on</span>
          </span>
          <ul className="flex flex-wrap gap-2">
            {factors.map((f) => (
              <li
                key={f}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/85 first-letter:uppercase"
              >
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
