import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:items-end lg:gap-16">
          <SectionHeading
            variant="home"
            eyebrow={industriesContent.eyebrow}
            heading={industriesContent.heading}
          />
          <div>
            <p className="border-l-2 border-accent/30 pl-5 text-sm leading-relaxed text-body md:text-base">
              {industriesContent.intro}
            </p>
            <Button
              href="/industries"
              variant="secondary"
              className="mt-6 border-accent text-accent"
            >
              View All Industries
            </Button>
          </div>
        </div>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {industriesContent.industries.map((industry, i) => (
            <StaggerItem key={industry.slug}>
              <Link
                href={`/industries/${industry.slug}`}
                className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.3)] transition-shadow duration-500 hover:shadow-[0_32px_80px_-24px_rgba(205,62,45,0.35)] focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/40 lg:min-h-[26rem]"
              >
                {industryImages[industry.slug] && (
                  <Image
                    src={industryImages[industry.slug]}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/5"
                />

                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-white/90 font-display text-sm font-semibold text-accent shadow-md backdrop-blur">
                    0{i + 1}
                  </span>
                  <span
                    aria-hidden
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-colors duration-300 group-hover:bg-accent"
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>

                <div className="relative p-6 md:p-7">
                  <span
                    aria-hidden
                    className="block h-1 w-10 rounded-full transition-all duration-500 group-hover:w-16"
                    style={{ background: "var(--gradient-accent)" }}
                  />
                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">{industry.snapshot}</p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
