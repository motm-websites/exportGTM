import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { regions, regionsHubContent as hub } from "@/content/regions";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: hub.metaTitle },
  description: hub.metaDescription,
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
          intro={hub.intro}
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

        <GsapReveal
          as="div"
          className="mt-16 overflow-x-auto rounded-3xl border border-black/8 bg-white shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)]"
        >
          <table className="w-full min-w-[560px] border-collapse text-left">
            <caption className="sr-only">Compare the six export regions</caption>
            <thead className="bg-moment text-white">
              <tr>
                <th scope="col" className="eyebrow px-6 py-4 text-white/80">Region</th>
                <th scope="col" className="eyebrow px-6 py-4 text-white/80">Buyers, channels and compliance</th>
              </tr>
            </thead>
            <tbody>
              {regions.map((region) => (
                <tr
                  key={region.slug}
                  className="group border-t border-black/8 align-top transition-colors duration-300 hover:bg-accent/[0.03]"
                >
                  <th scope="row" className="px-6 py-5 font-normal whitespace-nowrap">
                    <Link
                      href={`/regions/${region.slug}`}
                      className="inline-flex items-center gap-2 font-display text-base font-semibold text-heading transition-colors hover:text-accent md:text-lg"
                    >
                      {region.name}
                      <ArrowUpRight
                        aria-hidden
                        className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </th>
                  <td className="px-6 py-5 text-sm leading-relaxed text-body md:text-base">
                    {hub.comparison[region.slug] ?? region.snapshot}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GsapReveal>

        <div className="mt-16 flex flex-col items-center gap-6 text-center">
          <p className="font-display text-xl font-semibold text-heading md:text-2xl">
            {hub.closing.text}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button href="/market-selector">
              {hub.closing.selectorLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="/contact" variant="secondary">
              {hub.closing.contactLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
