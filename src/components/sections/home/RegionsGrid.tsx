import Image from "next/image";
import { ArrowRight, Globe2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { regionsContent } from "@/content/homepage";

export function RegionsGrid() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 hidden md:block" aria-hidden>
        <Image
          src="/images/home/regions-world-map.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[right_top]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background from-15% via-background/45 via-45% to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background to-58%" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={regionsContent.eyebrow}
            heading={regionsContent.heading}
            intro={regionsContent.intro}
          />
          <Button href="/regions" variant="secondary" className="shrink-0 border-accent text-accent">
            View All Regions
          </Button>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {regionsContent.regions.map((region) => (
            <StaggerItem key={region.slug}>
              <Card href={`/regions/${region.slug}`} className="h-full">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundImage: "var(--gradient-accent)" }}
                >
                  <Globe2 className="h-5 w-5 text-white" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-heading">
                  {region.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{region.snapshot}</p>
              </Card>
            </StaggerItem>
          ))}
          <StaggerItem>
            <Card
              href={regionsContent.closingCard.href}
              className="flex h-full flex-col justify-center bg-panel p-6"
            >
              <h3 className="font-display text-base font-semibold text-heading">
                {regionsContent.closingCard.title}
              </h3>
              <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                Talk to us <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Card>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}
