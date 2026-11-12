import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Factory, Cog, Wrench, Zap, Droplets, Package, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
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

        <GsapReveal
          as="div"
          className="mt-16 overflow-x-auto rounded-3xl border border-black/8 bg-white p-2 shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)]"
        >
          <table className="w-full min-w-[900px] border-separate border-spacing-0 text-left">
            <caption className="sr-only">Compare industries by typical products, buyers and priority regions</caption>
            <thead>
              <tr>
                {["Industry", "Typical products", "Typical buyers", "Priority regions"].map((label) => (
                  <th
                    key={label}
                    scope="col"
                    className="eyebrow border-b-2 border-accent/30 px-5 py-4 text-heading/60"
                  >
                    {label}
                  </th>
                ))}
                <th scope="col" className="border-b-2 border-accent/30 px-5 py-4">
                  <span className="sr-only">Open guide</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {hub.comparison.map((row, index) => {
                const industry = industries.find((i) => i.slug === row.slug);
                if (!industry) return null;
                const Icon = icons[industry.iconName] ?? Cog;
                const buyers = row.buyers?.split(", ");
                const regions = row.regions?.split(", ");
                const empty = <span aria-label="Not yet listed" className="text-body/40">—</span>;
                return (
                  <tr
                    key={row.slug}
                    className="group align-top transition-colors duration-300 even:bg-panel hover:bg-accent/[0.04] [&>*]:border-b [&>*]:border-black/6 last:[&>*]:border-b-0"
                  >
                    <th scope="row" className="w-[34%] rounded-l-2xl px-5 py-6 font-normal">
                      <div className="flex items-start gap-4">
                        <div
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                          style={{ backgroundImage: "var(--gradient-accent)" }}
                        >
                          <Icon aria-hidden className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <span className="font-display text-xs font-semibold tabular-nums text-accent">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <Link
                            href={`/industries/${industry.slug}`}
                            className="block font-display text-base font-semibold leading-snug text-heading transition-colors hover:text-accent"
                          >
                            {industry.name}
                          </Link>
                          <p className="mt-1.5 text-sm leading-relaxed text-body">{industry.snapshot}</p>
                        </div>
                      </div>
                    </th>
                    <td className="px-5 py-6 text-sm leading-relaxed text-heading">
                      {row.products ?? empty}
                    </td>
                    <td className="px-5 py-6">
                      {buyers ? (
                        <ul className="flex flex-wrap gap-1.5">
                          {buyers.map((b) => (
                            <li key={b} className="rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs text-body">
                              {b}
                            </li>
                          ))}
                        </ul>
                      ) : empty}
                    </td>
                    <td className="px-5 py-6">
                      {regions ? (
                        <ul className="flex flex-wrap gap-1.5">
                          {regions.map((r) => (
                            <li key={r} className="rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                              {r}
                            </li>
                          ))}
                        </ul>
                      ) : empty}
                    </td>
                    <td className="rounded-r-2xl px-5 py-6 text-right">
                      <Link
                        href={`/industries/${industry.slug}`}
                        aria-label={`Open ${industry.name} guide`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/10 text-accent transition-all duration-300 group-hover:border-transparent group-hover:bg-accent group-hover:text-white"
                      >
                        <ArrowUpRight aria-hidden className="h-4 w-4" />
                      </Link>
                    </td>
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
