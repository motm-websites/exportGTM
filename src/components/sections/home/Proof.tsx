import { ArrowRight, ArrowUpRight, Globe2, Handshake, Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { CountUp } from "@/components/animation/CountUp";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { proofContent } from "@/content/homepage";

// Same order as the capability cards: buyer development, export sales support.
const capabilityIcons = [Globe2, Handshake];

// "300+ companies researched" -> number 300, suffix "+", label "companies researched".
function splitStat(stat: string) {
  const match = stat.match(/^(\d+)(\S*)\s+(.+)$/);
  return match ? { value: Number(match[1]), suffix: match[2], label: match[3] } : null;
}

export function Proof() {
  const featured = proofContent.cards.find((card) => card.kind === "featured");
  const capabilities = proofContent.cards.filter((card) => card.kind !== "featured");

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading variant="home" eyebrow={proofContent.eyebrow} heading={proofContent.heading} />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[3fr_2fr]">
          {featured && (
            <StaggerItem>
              <Card
                href={featured.href}
                className="group flex h-full flex-col justify-between p-7 md:p-10"
              >
                {/* .premium-card's unlayered white background beats bg-* utilities, so paint dark as a layer */}
                <div aria-hidden className="absolute inset-0 bg-moment" />
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
                  style={{ background: "var(--gradient-accent)" }}
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5">
                      <Briefcase aria-hidden className="h-3.5 w-3.5 text-accent-alt" />
                      <span className="eyebrow text-white/80">Featured Case</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="h-6 w-6 text-white/40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                    />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-semibold leading-tight text-white md:text-3xl">
                    {featured.title}
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-white/70 md:text-base">
                    {featured.description}
                  </p>
                  {featured.linkLabel && (
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                      {featured.linkLabel}
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  )}
                </div>

                {featured.stats && (
                  <ul className="relative mt-10 grid grid-cols-1 gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">
                    {featured.stats.map((stat) => {
                      const parts = splitStat(stat);
                      return (
                        <li key={stat}>
                          {parts ? (
                            <>
                              <CountUp
                                value={parts.value}
                                suffix={parts.suffix}
                                className="block font-display text-4xl font-semibold text-gradient-accent md:text-5xl"
                              />
                              <span className="mt-1 block text-sm text-white/70">{parts.label}</span>
                            </>
                          ) : (
                            <span className="text-sm font-medium text-white">{stat}</span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </Card>
            </StaggerItem>
          )}

          <div className="flex flex-col gap-6">
            {capabilities.map((card, i) => {
              const Icon = capabilityIcons[i] ?? Globe2;
              return (
                <StaggerItem key={card.title} className="flex-1">
                  <Card href={card.href} className="group flex h-full flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center gap-3">
                        <span
                          aria-hidden
                          className="grid h-11 w-11 place-items-center rounded-xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white"
                        >
                          <Icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <span className="eyebrow text-body/60">Capability</span>
                      </div>
                      <h3 className="mt-5 font-display text-lg font-semibold text-heading">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">{card.description}</p>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                      See more
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </Card>
                </StaggerItem>
              );
            })}
          </div>
        </StaggerGrid>
      </div>
    </section>
  );
}
