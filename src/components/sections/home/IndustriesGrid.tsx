import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { industriesContent } from "@/content/homepage";

const industryImages: Record<string, string> = {
  manufacturing: "/images/industries/manufacturing.jpg",
  "engineering-precision-components": "/images/industries/engineering-precision-components.jpg",
  "machinery-capital-equipment": "/images/industries/machinery-capital-equipment.jpg",
  "industrial-automation-electrical": "/images/industries/industrial-automation-electrical.jpg",
  "pumps-valves-fluid-handling": "/images/industries/pumps-valves-fluid-handling.jpg",
  "packaging-process-equipment": "/images/industries/packaging-process-equipment.jpg",
};

export function IndustriesGrid() {
  return (
    <section className="bg-panel px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={industriesContent.eyebrow}
            heading={industriesContent.heading}
            intro={industriesContent.intro}
          />
          <Button href="/industries" variant="secondary" className="shrink-0 border-accent text-accent">
            View All Industries
          </Button>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industriesContent.industries.map((industry) => {
            const image = industryImages[industry.slug];
            return (
              <StaggerItem key={industry.slug}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="premium-card flex h-full flex-col focus:outline-none"
                >
                  <div className="relative aspect-video w-full overflow-hidden">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8">
                    <h3 className="font-display text-lg font-semibold text-heading">
                      {industry.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-body">{industry.snapshot}</p>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
