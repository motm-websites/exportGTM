import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Globe2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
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

        <GsapReveal
          as="div"
          className="mt-16 overflow-x-auto rounded-3xl border border-black/8 bg-white p-2 shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)]"
        >
          <table className="w-full min-w-[640px] border-separate border-spacing-0 text-left">
            <caption className="sr-only">Compare the six export regions</caption>
            <thead>
              <tr>
                {["Region", "Buyers, channels and compliance"].map((label) => (
                  <th
                    key={label}
                    scope="col"
                    className="eyebrow border-b-2 border-accent/30 px-5 py-4 text-heading/60"
                  >
                    {label}
                  </th>
                ))}
                <th scope="col" className="border-b-2 border-accent/30 px-5 py-4">
                  <span className="sr-only">Open region</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {regions.map((region, i) => (
                <tr
                  key={region.slug}
                  className="group align-top transition-colors duration-300 even:bg-panel hover:bg-accent/[0.04] [&>*]:border-b [&>*]:border-black/6 last:[&>*]:border-b-0"
                >
                  <th scope="row" className="w-[32%] rounded-l-2xl px-5 py-6 font-normal">
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundImage: "var(--gradient-accent)" }}
                      >
                        <Globe2 aria-hidden className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <span className="font-display text-xs font-semibold tabular-nums text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <Link
                          href={`/regions/${region.slug}`}
                          className="block font-display text-base font-semibold leading-snug text-heading transition-colors hover:text-accent md:text-lg"
                        >
                          {region.name}
                        </Link>
                      </div>
                    </div>
                  </th>
                  <td className="px-5 py-6 text-sm leading-relaxed text-heading md:text-base">
                    {hub.comparison[region.slug] ?? region.snapshot}
                  </td>
                  <td className="rounded-r-2xl px-5 py-6 text-right">
                    <Link
                      href={`/regions/${region.slug}`}
                      aria-label={`Open ${region.name} guide`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-accent transition-all duration-300 group-hover:border-transparent group-hover:bg-accent group-hover:text-white"
                    >
                      <ArrowUpRight aria-hidden className="h-4 w-4" />
                    </Link>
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
