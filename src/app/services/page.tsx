import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { services } from "@/content/services";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Export Services | Market Selection, GTM Strategy, Buyer & Distributor Development, Sales Execution — ExportGTM" },
  description:
    "Market selection, international GTM strategy, buyer acquisition, distributor identification and sales execution — one commercial journey for Indian B2B manufacturers.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "ExportGTM Services",
          url: `${siteMeta.url}/services`,
          hasPart: services.map((s) => ({
            "@type": "WebPage",
            name: s.name,
            url: `${siteMeta.url}/services/${s.slug}`,
          })),
        }}
      />
      <DriftingOrbs variant="hero" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="WHAT EXPORTGTM DOES"
          heading="Five Disciplines. One Path From Evidence to Revenue."
          intro="We combine market selection, international GTM strategy, buyer acquisition, distributor identification and sales execution so your team knows which markets to pursue, which buyers to target and what needs to happen next."
          as="h1"
        />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <StaggerItem key={service.slug}>
              <Card href={`/services/${service.slug}`} className="flex h-full flex-col justify-between">
                <div>
                  <span className="font-display text-3xl font-semibold text-gradient-accent">
                    0{i + 1}
                  </span>
                  <h2 className="mt-4 font-display text-xl font-semibold text-heading">
                    {service.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body">{service.metaDescription}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Learn more <ArrowRight className="h-4 w-4" />
                </span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
