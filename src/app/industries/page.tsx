import type { Metadata } from "next";
import { Factory, Cog, Wrench, Zap, Droplets, Package, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { industries } from "@/content/industries";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Export Industries | Built for Complex B2B Sales — ExportGTM" },
  description:
    "Manufacturing, engineering, machinery, industrial automation, pumps/valves/fluid-handling and packaging/process equipment — export guidance by industry for Indian B2B manufacturers.",
  alternates: { canonical: "/industries" },
};

const icons: Record<string, LucideIcon> = { Factory, Cog, Wrench, Zap, Droplets, Package };

export default function IndustriesPage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Export Guidance by Industry",
          url: `${siteMeta.url}/industries`,
          hasPart: industries.map((i) => ({
            "@type": "WebPage",
            name: i.name,
            url: `${siteMeta.url}/industries/${i.slug}`,
          })),
        }}
      />
      <DriftingOrbs variant="hero" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="BUILT FOR COMPLEX B2B SALES"
          heading="Built for Complex B2B Sales"
          intro="Manufacturing and industrial products, engineering components and assemblies, machinery and capital equipment, industrial automation and electrical products, pumps, compressors, valves and fluid-handling equipment, and packaging and process equipment — explore export insights built for the categories where Indian B2B companies compete internationally."
          as="h1"
        />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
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
                  <h2 className="mt-4 font-display text-lg font-semibold text-heading">
                    {industry.name}
                  </h2>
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
