import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { homeHeadingClass } from "@/components/ui/SectionHeading";
import { whyExportGtmContent } from "@/content/homepage";

export function WhyExportGtm() {
  // The last reason (MOTM backing) anchors the brand panel; the rest form the numbered list.
  const reasons = whyExportGtmContent.reasons.slice(0, -1);
  const backing = whyExportGtmContent.reasons.at(-1);
  // "Why" | "ExportGTM"
  const [lead, ...brand] = whyExportGtmContent.heading.split(" ");

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <GsapReveal className="h-full">
          <div
            className="relative flex h-full min-h-[18rem] flex-col justify-between overflow-hidden rounded-3xl bg-moment p-8 text-white shadow-[0_30px_70px_-30px_rgba(0,0,0,0.6)] md:p-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full opacity-30 blur-3xl"
              style={{ background: "var(--gradient-accent)" }}
            />
            <div aria-hidden className="absolute inset-0 bg-blueprint-grid-dark opacity-20" />
            <span
              aria-hidden
              className="pointer-events-none absolute -top-10 -right-4 select-none font-display text-[13rem] leading-none font-bold text-white/[0.06]"
            >
              ?
            </span>

            <div className="relative">
              <span className="eyebrow text-white/60">Why us</span>
              <h2 className={`mt-4 text-white ${homeHeadingClass}`}>
                <span className="block text-white/70">{lead}</span>{" "}
                <span className="block text-gradient-accent">{brand.join(" ")}</span>
              </h2>
            </div>

            {backing && (
              <div className="relative mt-12 flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur">
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                  style={{ background: "var(--gradient-accent)" }}
                >
                  <ShieldCheck className="h-5 w-5" strokeWidth={2} />
                </span>
                <div>
                  <p className="font-display text-lg font-semibold leading-snug">{backing}</p>
                  <Link
                    href="/about"
                    className="group mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-alt hover:text-white focus:outline-none focus-visible:underline"
                  >
                    About us
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </GsapReveal>

        <StaggerGrid className="flex flex-col justify-center">
          {reasons.map((reason, i) => {
            // "We find real buyers, not bought contact lists." -> bold claim, softer contrast.
            const [claim, rejected] = reason.split(/,\s(?=not )/);
            return (
              <StaggerItem key={reason}>
                <div className="group flex items-start gap-6 border-b border-black/10 py-7 md:gap-8 md:py-9">
                  <span
                    aria-hidden
                    className="text-gradient-accent w-14 shrink-0 font-display text-4xl leading-none font-bold tabular-nums transition-transform duration-300 group-hover:-translate-y-1 md:w-20 md:text-6xl"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="pt-1 font-display text-xl leading-snug font-semibold text-heading md:pt-2 md:text-[1.625rem]">
                    {rejected ? `${claim},` : claim}
                    {rejected && <span className="block pt-1 text-base font-normal text-body/70 md:text-lg">{rejected}</span>}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
