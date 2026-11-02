import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Cog, Droplets, Factory, Package, Wrench, Zap, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { homeHeadingClass } from "@/components/ui/SectionHeading";
import { whoWeWorkWithContent as content } from "@/content/homepage";
import { industries } from "@/content/industries";

// Same icon set as the /industries page, keyed by each industry's iconName.
const icons: Record<string, LucideIcon> = { Factory, Cog, Wrench, Zap, Droplets, Package };

export function WhoWeWorkWith() {
  return (
    <section
      className="relative overflow-hidden px-6 py-24 md:py-32"
      style={{
        background: "linear-gradient(160deg, var(--color-panel) 30%, rgba(205,62,45,0.08) 100%)",
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 h-80 w-80 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
          <div>
            <span aria-hidden className="block h-1 w-14 rounded-full" style={{ background: "var(--gradient-accent)" }} />
            <MaskedHeading
              as="h2"
              text={content.heading}
              gradientWords={2}
              className={`mt-6 text-heading ${homeHeadingClass}`}
            />
            <GsapReveal as="p" className="mt-5 text-base leading-relaxed text-body md:text-lg">
              {content.lead}
            </GsapReveal>
          </div>

          <GsapReveal as="ul" className="flex flex-col gap-3">
            {content.criteria.map((criterion) => (
              <li
                key={criterion}
                className="flex items-center gap-4 rounded-2xl border border-black/8 bg-white px-5 py-4 shadow-[0_12px_30px_-24px_rgba(0,0,0,0.3)]"
              >
                <CheckCircle2 aria-hidden className="h-6 w-6 shrink-0 text-accent" strokeWidth={1.75} />
                <span className="text-base font-medium text-heading md:text-lg">{criterion}</span>
              </li>
            ))}
          </GsapReveal>
        </div>

        <div className="mt-14 rounded-3xl border border-black/8 bg-white p-6 shadow-[0_20px_60px_-32px_rgba(0,0,0,0.2)] md:p-8">
          <div className="flex items-center gap-3">
            <span aria-hidden className="h-1 w-8 rounded-full" style={{ background: "var(--gradient-accent)" }} />
            <p className="font-display text-lg font-semibold text-heading md:text-xl">{content.industriesLead}</p>
          </div>
          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {content.industries.map((industry) => {
              const iconName = industries.find((i) => industry.href.endsWith(`/${i.slug}`))?.iconName;
              const Icon = (iconName && icons[iconName]) || Cog;
              return (
                <li key={industry.href}>
                  <Link
                    href={industry.href}
                    className="group flex h-full items-center gap-3 rounded-2xl border border-black/8 bg-panel p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-white hover:shadow-[0_18px_40px_-24px_rgba(205,62,45,0.45)] focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 lg:flex-col lg:items-start lg:gap-4 lg:p-5"
                  >
                    <span
                      aria-hidden
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                      style={{ background: "var(--gradient-accent)" }}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="flex flex-1 items-start justify-between gap-2 lg:w-full">
                      <span className="text-sm leading-snug font-semibold text-heading transition-colors group-hover:text-accent md:text-base">
                        {industry.label}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="mt-0.5 h-4 w-4 shrink-0 text-body/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                      />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
