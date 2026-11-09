import { ArrowRight, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { regionsContent } from "@/content/homepage";

export function RegionsGrid() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            variant="home"
            eyebrow={regionsContent.eyebrow}
            heading={regionsContent.heading}
          />
          <Button href="/regions" variant="secondary" className="shrink-0 border-accent text-accent">
            View All Regions
          </Button>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {regionsContent.regions.map((region, i) => (
            <StaggerItem key={region.slug} className="h-full">
              <Card
                href={`/regions/${region.slug}`}
                className="group h-full overflow-hidden p-7"
              >
                {/* Dark layer fades in on hover; .premium-card's own background can't be swapped with a utility. */}
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-moment opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />

                {/* Card renders as a block link, so the column layout lives on this inner wrapper. */}
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between">
                    <span className="text-gradient-accent font-display text-sm font-bold tracking-wider tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      aria-hidden
                      className="grid h-9 w-9 place-items-center rounded-full border border-black/10 text-body/50 transition-all duration-500 group-hover:rotate-45 group-hover:border-transparent group-hover:bg-white group-hover:text-accent"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-2xl font-semibold text-heading transition-colors duration-500 group-hover:text-white">
                    {region.name}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-body transition-colors duration-500 group-hover:text-white/70">
                    {regionsContent.snapshots[region.slug] ?? region.snapshot}
                  </p>

                  <span className="mt-6 flex items-center gap-1.5 border-t border-black/8 pt-5 text-sm font-semibold text-accent transition-colors duration-500 group-hover:border-white/10 group-hover:text-white">
                    Explore region
                    <ArrowRight
                      aria-hidden
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <Card
          href={regionsContent.closingCard.href}
          className="mt-5 flex flex-col items-start justify-between gap-3 bg-panel p-6 sm:flex-row sm:items-center md:px-8"
        >
          <h3 className="font-display text-base font-semibold text-heading md:text-lg">
            {regionsContent.closingCard.title}
          </h3>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
            Talk to us <ArrowRight className="h-4 w-4" />
          </span>
        </Card>
      </div>
    </section>
  );
}
