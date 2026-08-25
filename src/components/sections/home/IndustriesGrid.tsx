import { Cog, Shirt, Pill, Factory, FlaskConical, Wheat, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { industriesContent } from "@/content/homepage";

const icons: Record<string, LucideIcon> = {
  Cog,
  Shirt,
  Pill,
  Factory,
  FlaskConical,
  Wheat,
};

export function IndustriesGrid() {
  return (
    <section className="bg-panel px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={industriesContent.eyebrow}
          heading={industriesContent.heading}
          intro={industriesContent.intro}
        />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industriesContent.industries.map((industry) => {
            const Icon = icons[industry.iconName] ?? Cog;
            return (
              <StaggerItem key={industry.slug}>
                <Card href={`/industries/${industry.slug}`} className="h-full">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ backgroundImage: "var(--gradient-accent)" }}
                  >
                    <Icon className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-heading">
                    {industry.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{industry.snapshot}</p>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
