import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Factory, Cog, Wrench, Zap, Droplets, Package, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { industries, industriesHubContent as hub } from "@/content/industries";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: hub.metaTitle },
  description: hub.metaDescription,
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
        <SectionHeading eyebrow="INDUSTRIES" heading={hub.h1} as="h1" />
        <p className="mt-4 max-w-3xl font-display text-xl font-semibold text-heading md:text-2xl">
          {hub.subhead}
        </p>
        <p className="mt-5 max-w-2xl text-base text-body md:text-lg">{hub.intro}</p>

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

        <GsapReveal
          as="div"
          className="mt-16 overflow-x-auto rounded-3xl border border-black/8 bg-white shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)]"
        >
          <table className="w-full min-w-[760px] border-collapse text-left">
            <caption className="sr-only">Compare industries by typical products, buyers and priority regions</caption>
            <thead className="bg-moment text-white">
              <tr>
                <th scope="col" className="eyebrow px-6 py-4 text-white/80">Industry</th>
                <th scope="col" className="eyebrow px-6 py-4 text-white/80">Typical products</th>
                <th scope="col" className="eyebrow px-6 py-4 text-white/80">Typical buyers</th>
                <th scope="col" className="eyebrow px-6 py-4 text-white/80">Priority regions</th>
              </tr>
            </thead>
            <tbody>
              {hub.comparison.map((row) => {
                const industry = industries.find((i) => i.slug === row.slug);
                if (!industry) return null;
                return (
                  <tr
                    key={row.slug}
                    className="group border-t border-black/8 align-top transition-colors duration-300 hover:bg-accent/[0.03]"
                  >
                    <th scope="row" className="px-6 py-5 font-normal">
                      <Link
                        href={`/industries/${industry.slug}`}
                        className="inline-flex items-center gap-2 font-display text-base font-semibold text-heading transition-colors hover:text-accent"
                      >
                        {industry.name}
                        <ArrowUpRight
                          aria-hidden
                          className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </th>
                    {[row.products, row.buyers, row.regions].map((cell, i) => (
                      <td key={i} className="px-6 py-5 text-sm leading-relaxed text-body">
                        {cell ?? <span aria-label="Not yet listed">—</span>}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </GsapReveal>
      </div>
    </section>
  );
}
