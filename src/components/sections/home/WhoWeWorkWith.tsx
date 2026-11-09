import Link from "next/link";
import { ArrowUpRight, Check, Cog, Droplets, Factory, Package, Wrench, Zap, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { homeHeadingClass } from "@/components/ui/SectionHeading";
import { whoWeWorkWithContent as content } from "@/content/homepage";
import { industries } from "@/content/industries";
import { cn } from "@/lib/utils";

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
        <div className="mx-auto max-w-3xl text-center">
          <span aria-hidden className="mx-auto block h-1 w-14 rounded-full" style={{ background: "var(--gradient-accent)" }} />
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

        {/* Fit checklist */}
        <GsapReveal as="ul" className="mt-10 flex flex-wrap justify-center gap-3">
          {content.criteria.map((criterion) => (
            <li
              key={criterion}
              className="flex w-full items-center gap-3 rounded-full border border-black/8 bg-white py-2.5 pr-5 pl-2.5 sm:w-auto shadow-[0_12px_30px_-22px_rgba(0,0,0,0.35)]"
            >
              <span
                aria-hidden
                className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white"
                style={{ background: "var(--gradient-accent)" }}
              >
                <Check className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <span className="text-sm font-semibold text-heading md:text-base">{criterion}</span>
            </li>
          ))}
        </GsapReveal>

        <div className="mt-16 flex items-center gap-4">
          <span aria-hidden className="h-px flex-1 bg-black/10" />
          <p className="eyebrow text-accent">{content.industriesLead}</p>
          <span aria-hidden className="h-px flex-1 bg-black/10" />
        </div>

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {content.industries.map((industry, i) => {
            const iconName = industries.find((ind) => industry.href.endsWith(`/${ind.slug}`))?.iconName;
            const Icon = (iconName && icons[iconName]) || Cog;
            const last = i === content.industries.length - 1;
            return (
              <StaggerItem
                key={industry.href}
                // On the two-column tablet grid the odd last card spans the full row.
                className={cn("h-full", last && content.industries.length % 2 === 1 && "sm:col-span-2 lg:col-span-1")}
              >
                <Link
                  href={industry.href}
                  className="group relative flex h-full flex-col sm:min-h-[11rem] justify-between overflow-hidden rounded-3xl border border-black/8 bg-white p-6 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_50px_-24px_rgba(205,62,45,0.55)] focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 lg:min-h-[14rem]"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    style={{ background: "var(--gradient-accent)" }}
                  />
                  <span className="relative flex items-start justify-between">
                    <span
                      aria-hidden
                      className="grid h-12 w-12 place-items-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white"
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="h-5 w-5 text-body/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    />
                  </span>
                  <span className="relative mt-5 font-display sm:mt-8 text-base leading-snug font-semibold text-heading transition-colors duration-300 group-hover:text-white md:text-lg">
                    {industry.label}
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
