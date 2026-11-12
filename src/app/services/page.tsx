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
            className="mt-14 overflow-x-auto rounded-3xl border border-black/8 bg-white p-2 shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)]"
          >
            <table className="w-full min-w-[760px] border-separate border-spacing-0 text-left">
              <caption className="sr-only">Compare ExportGTM&apos;s five export consulting services</caption>
              <thead>
                <tr>
                  {["Service", "What it does", "Best fit"].map((label) => (
                    <th
                      key={label}
                      scope="col"
                      className="eyebrow border-b-2 border-accent/30 px-5 py-4 text-heading/60"
                    >
                      {label}
                    </th>
                  ))}
                  <th scope="col" className="border-b-2 border-accent/30 px-5 py-4">
                    <span className="sr-only">Open service</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((s, i) => (
                  <tr
                    key={s.slug}
                    className="group align-top transition-colors duration-300 even:bg-panel hover:bg-accent/[0.04] [&>*]:border-b [&>*]:border-black/6 last:[&>*]:border-b-0"
                  >
                    <th scope="row" className="w-[30%] rounded-l-2xl px-5 py-6 font-normal">
                      <div className="flex items-start gap-4">
                        <span
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-sm font-semibold tabular-nums text-white"
                          style={{ backgroundImage: "var(--gradient-accent)" }}
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <Link
                          href={`/services/${s.slug}`}
                          className="pt-2 font-display text-base font-semibold leading-snug text-heading transition-colors hover:text-accent md:text-lg"
                        >
                          {s.name}
                        </Link>
                      </div>
                    </th>
                    <td className="px-5 py-6 text-sm leading-relaxed text-heading md:text-base">{s.does}</td>
                    <td className="px-5 py-6">
                      <p className="border-l-2 border-accent/40 pl-3 text-sm leading-relaxed text-body">
                        {s.bestFit}
                      </p>
                    </td>
                    <td className="rounded-r-2xl px-5 py-6 text-right">
                      <Link
                        href={`/services/${s.slug}`}
                        aria-label={`Open ${s.name}`}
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
        </div>
      </section>
      <HowWeWork />
    </>
  );
}
