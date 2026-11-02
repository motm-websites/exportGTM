import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { HowWeWork } from "@/components/sections/home/HowWeWork";
import { JsonLd } from "@/components/seo/JsonLd";
import { servicesHubContent } from "@/content/servicesHub";
import { siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Export Consulting Services for Manufacturers | ExportGTM" },
  description:
    "Five export consulting services for Indian manufacturers: market selection, GTM strategy, buyer acquisition, distributor identification and outsourced sales.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  const { comparison } = servicesHubContent;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: servicesHubContent.h1,
          url: `${siteMeta.url}/services`,
          hasPart: comparison.map((s) => ({
            "@type": "WebPage",
            name: s.name,
            url: `${siteMeta.url}/services/${s.slug}`,
          })),
        }}
      />
      <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
        <DriftingOrbs variant="hero" />
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            eyebrow={servicesHubContent.eyebrow}
            heading={servicesHubContent.h1}
            intro={servicesHubContent.intro}
            as="h1"
          />

          <GsapReveal
            as="div"
            className="mt-14 overflow-x-auto rounded-3xl border border-black/8 bg-white shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)]"
          >
            <table className="w-full min-w-[640px] border-collapse text-left">
              <caption className="sr-only">Compare ExportGTM&apos;s five export consulting services</caption>
              <thead className="bg-moment text-white">
                <tr>
                  <th scope="col" className="eyebrow px-6 py-4 text-white/80">Service</th>
                  <th scope="col" className="eyebrow px-6 py-4 text-white/80">What it does</th>
                  <th scope="col" className="eyebrow px-6 py-4 text-white/80">Best fit</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((s, i) => (
                  <tr
                    key={s.slug}
                    className="group border-t border-black/8 align-top transition-colors duration-300 hover:bg-accent/[0.03]"
                  >
                    <th scope="row" className="px-6 py-5 font-normal">
                      <Link
                        href={`/services/${s.slug}`}
                        className="inline-flex items-start gap-3 font-display text-base font-semibold text-heading transition-colors hover:text-accent md:text-lg"
                      >
                        <span className="font-display text-sm font-semibold text-gradient-accent tabular-nums md:text-base">
                          0{i + 1}
                        </span>
                        <span>{s.name}</span>
                        <ArrowUpRight
                          aria-hidden
                          className="mt-1 h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </Link>
                    </th>
                    <td className="px-6 py-5 text-sm leading-relaxed text-body md:text-base">{s.does}</td>
                    <td className="px-6 py-5 text-sm leading-relaxed text-body md:text-base">{s.bestFit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GsapReveal>
        </div>
      </section>
      <HowWeWork />
    </>
  );
}
