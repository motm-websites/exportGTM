import Link from "next/link";
import {
  ArrowUpRight,
  Crosshair,
  Globe2,
  Megaphone,
  Rocket,
  Target,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import type { RegionFullContent } from "@/content/regions";

// Icons follow the capabilities order in content: market selection, ICP, buyers, distributors, messaging, execution.
const icons: LucideIcon[] = [Globe2, Crosshair, Target, Truck, Megaphone, Rocket];

export function RegionHelp({
  heading,
  detail,
}: {
  heading: string;
  detail: NonNullable<RegionFullContent["howWeHelpDetail"]>;
}) {
  return (
    <section
      className="py-20 md:py-28"
      style={{
        background: "linear-gradient(180deg, rgb(205 62 45 / 0.07) 0%, rgb(226 108 73 / 0.04) 100%)",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[2fr_3fr] lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow text-body/60">How we help</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <p className="mt-4 text-body">{detail.intro}</p>

          <div className="relative mt-8 overflow-hidden rounded-2xl bg-moment p-7 text-white shadow-xl">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full opacity-30 blur-3xl"
              style={{ background: "var(--gradient-accent)" }}
            />
            <span className="eyebrow relative block text-white/60">The objective</span>
            <p className="relative mt-3 text-sm text-white/60 line-through decoration-white/40">
              {detail.notThis}
            </p>
            <p className="relative mt-2 font-display text-lg font-semibold leading-snug text-gradient-accent md:text-xl">
              {detail.butThis}
            </p>
          </div>
        </div>

        <StaggerGrid className="grid gap-4 sm:grid-cols-2" staggerDelay={0.08}>
          {detail.capabilities.map((cap, i) => {
            const Icon = icons[i] ?? Globe2;
            return (
              <StaggerItem key={cap.title} className="h-full">
                <Link
                  href={cap.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                    style={{ background: "var(--gradient-accent)" }}
                  />
                  <span className="flex items-center justify-between">
                    <span
                      aria-hidden
                      className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="h-5 w-5 text-body/30 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </span>
                  <h3 className="mt-5 font-display text-base font-semibold text-heading md:text-lg">
                    {cap.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-body">{cap.description}</p>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
