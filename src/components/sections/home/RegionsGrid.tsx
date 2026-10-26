import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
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
            intro={regionsContent.intro}
          />
          <Button href="/regions" variant="secondary" className="shrink-0 border-accent text-accent">
            View All Regions
          </Button>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {regionsContent.regions.map((region) => (
            <StaggerItem key={region.slug}>
              <Card href={`/regions/${region.slug}`} className="group h-full p-6">
                <div className="flex items-center justify-between">
                  <span
                    aria-hidden
                    className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                  >
                    <MapPin className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <ArrowUpRight
                    aria-hidden
                    className="h-5 w-5 text-body/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-heading">{region.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{region.snapshot}</p>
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
