import type { Metadata } from "next";
import { ArrowRight, Globe2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { regions } from "@/content/regions";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Export Regions | International Market Expansion by Region — ExportGTM" },
  description:
    "ExportGTM's regional expansion model helps you prioritize commercial opportunities across major buying regions — Middle East & GCC, Europe, North America, Southeast Asia, Asia-Pacific and Africa.",
  alternates: { canonical: "/regions" },
};

export default function RegionsPage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Export Regions",
          url: `${siteMeta.url}/regions`,
          hasPart: regions.map((r) => ({
            "@type": "WebPage",
            name: r.name,
            url: `${siteMeta.url}/regions/${r.slug}`,
          })),
        }}
      />
      <DriftingOrbs variant="hero" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="THINK IN REGIONS"
          heading="Think in Regions. Sell to the Right Buyers."
          intro="ExportGTM's regional expansion model helps you prioritize commercial opportunities across major buying regions rather than treating every country as a separate experiment."
          as="h1"
        />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {regions.map((region) => (
            <StaggerItem key={region.slug}>
              <Card href={`/regions/${region.slug}`} className="h-full">
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl"
                  style={{ backgroundImage: "var(--gradient-accent)" }}
                >
                  <Globe2 className="h-5 w-5 text-white" />
                </div>
                <h2 className="mt-4 font-display text-lg font-semibold text-heading">
                  {region.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-body">{region.snapshot}</p>
              </Card>
            </StaggerItem>
          ))}
          <StaggerItem>
            <Card href="/contact" className="flex h-full flex-col justify-center bg-panel p-6">
              <h2 className="font-display text-base font-semibold text-heading">
                Don&apos;t see your region?
              </h2>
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
