import { CheckCircle2, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { Card } from "@/components/ui/Card";

export function IndustriesOpportunity({
  countryName,
  industries,
  heading,
  intro,
  icons,
  eyebrow = "Where the Opportunity Is",
}: {
  countryName: string;
  industries: string[];
  heading?: string;
  intro?: string;
  /** When set, shows icon tiles (one icon per industry, in order) instead of the check list. */
  icons?: LucideIcon[];
  eyebrow?: string;
}) {
  if (icons) {
    return (
      <section className="px-6 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow text-body/60">{eyebrow}</span>
            <MaskedHeading
              as="h2"
              text={heading ?? `Industries With Strong Opportunity in ${countryName}`}
              className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
            />
            {intro && <p className="mt-4 text-body">{intro}</p>}
          </div>

          {/* Rows of three; a short last row is centered. */}
          <StaggerGrid className="mt-12 flex flex-wrap justify-center gap-5" staggerDelay={0.08}>
            {industries.map((industry, i) => {
              const Icon = icons[i] ?? CheckCircle2;
              return (
                <StaggerItem
                  key={industry}
                  className="w-full sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-13.334px)]"
                >
                  <div className="group relative flex h-full items-center gap-5 overflow-hidden rounded-2xl border border-black/8 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-xl md:p-7">
                    <span
                      aria-hidden
                      className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      style={{ background: "var(--gradient-accent)" }}
                    />
                    <span
                      aria-hidden
                      className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-white/20 group-hover:text-white"
                    >
                      <Icon className="h-7 w-7" strokeWidth={1.5} />
                    </span>
                    <span className="relative">
                      <span className="block font-display text-xs font-semibold tabular-nums text-body/40 transition-colors group-hover:text-white/70">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-0.5 block font-display text-base font-semibold leading-snug text-heading transition-colors group-hover:text-white md:text-lg">
                        {industry}
                      </span>
                    </span>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>
    );
  }

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <span className="eyebrow text-body/60">Where the Opportunity Is</span>
        <MaskedHeading
          as="h2"
          text={heading ?? `Industries With Strong Opportunity in ${countryName}`}
          className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
        />

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {industries.map((industry) => (
            <StaggerItem key={industry}>
              <Card className="flex items-start gap-3 py-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm font-medium text-heading">{industry}</span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
