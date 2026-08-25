import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FlagIcon } from "@/components/ui/FlagIcon";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { countries } from "@/content/countries";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Export to [Country] from India | Country-by-Country Export Guides — ExportGTM" },
  description:
    "Explore export requirements, market opportunity, and buyer landscape for key destination markets. Country-specific guidance for Indian exporters, built by ExportGTM.",
  alternates: { canonical: "/countries" },
};

export default function CountriesPage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Country-by-Country Export Guides",
          url: `${siteMeta.url}/countries`,
          hasPart: countries.map((c) => ({
            "@type": "WebPage",
            name: c.name,
            url: `${siteMeta.url}/countries/${c.slug}`,
          })),
        }}
      />
      <DriftingOrbs variant="hero" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="COUNTRIES"
          heading="Where Are You Exporting To? Country-Specific Export Guidance for Indian Businesses"
          intro="Every export market has its own documentation, duty structure, and buyer behaviour — what works for the US won't work for Germany or the UAE. Browse country guides built specifically for Indian exporters, or talk to us about a market that isn't listed yet."
          as="h1"
        />

        <StaggerGrid className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {countries.map((country) => (
            <StaggerItem key={country.slug}>
              <Card href={`/countries/${country.slug}`} className="h-full p-6">
                <FlagIcon iso2={country.iso2} />
                <h2 className="mt-3 font-display text-base font-semibold text-heading">
                  {country.name}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-body">{country.snapshot}</p>
              </Card>
            </StaggerItem>
          ))}
          <StaggerItem>
            <Card href="/contact" className="flex h-full flex-col justify-center bg-panel p-6">
              <h2 className="font-display text-base font-semibold text-heading">
                Don&apos;t see your market?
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
