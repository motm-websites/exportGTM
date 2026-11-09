import { ArrowRight, Briefcase, Handshake, Inbox, ListFilter, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { CountUp } from "@/components/animation/CountUp";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { proofContent } from "@/content/homepage";
import { cn } from "@/lib/utils";

// "300+ companies researched" -> number 300, suffix "+", label "companies researched".
function splitStat(stat: string) {
  const match = stat.match(/^(\d+)(\S*)\s+(.+)$/);
  return match ? { value: Number(match[1]), suffix: match[2], label: match[3] } : null;
}

function Stat({ stat, light }: { stat?: string; light?: boolean }) {
  const parts = stat ? splitStat(stat) : null;
  if (!parts) return null;
  return (
    <span className="block">
      <CountUp
        value={parts.value}
        suffix={parts.suffix}
        className={cn("block font-display text-4xl font-semibold md:text-5xl", light ? "text-white" : "text-gradient-accent")}
      />
      <span className={cn("mt-1 block text-sm", light ? "text-white/80" : "text-body")}>{parts.label}</span>
    </span>
  );
}

// The case description is three sentences: where they started, what we did, where they ended up.
const stages: { label: string; icon: LucideIcon }[] = [
  { label: "Before", icon: Inbox },
  { label: "What we did", icon: ListFilter },
  { label: "After", icon: Handshake },
];

export function Proof() {
  const featured = proofContent.cards.find((card) => card.kind === "featured");
  if (!featured) return null;
  const sentences = featured.description.split(/(?<=\.)\s+/);
  const [screened, chosen, signed] = featured.stats ?? [];

  return (
    <section
      className="relative overflow-hidden border-y border-black/5 px-6 py-24 md:py-32"
      style={{ background: "linear-gradient(180deg, #ffffff 0%, var(--color-panel) 55%, rgba(205,62,45,0.06) 100%)" }}
    >
      <div aria-hidden className="absolute inset-0 bg-blueprint-grid-light opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -right-32 h-[28rem] w-[28rem] rounded-full opacity-[0.12] blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full opacity-[0.08] blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading variant="home" eyebrow={proofContent.eyebrow} heading={proofContent.heading} />

        <div className="mt-14 rounded-3xl border border-black/5 bg-white p-6 shadow-[0_40px_90px_-40px_rgba(205,62,45,0.35)] md:p-10">
          <div className="flex flex-col gap-6 border-b border-black/8 pb-8 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1.5">
                <Briefcase aria-hidden className="h-3.5 w-3.5 text-accent" />
                <span className="eyebrow text-accent">Featured Case</span>
              </span>
              <h3 className="mt-4 font-display text-2xl leading-tight font-semibold text-heading md:text-3xl">
                {featured.title}
              </h3>
            </div>
            <div className="shrink-0">
              <Button href={featured.href}>
                {featured.linkLabel ?? "Read the case study"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3" staggerDelay={0.15}>
            {stages.map(({ label, icon: Icon }, i) => {
              const after = i === stages.length - 1;
              return (
                <StaggerItem key={label} className="relative h-full">
                  <div
                    className={cn(
                      "relative flex h-full flex-col overflow-hidden rounded-2xl p-6 md:p-7",
                      after ? "text-white shadow-[0_24px_50px_-24px_rgba(205,62,45,0.6)]" : "border border-black/8 bg-panel"
                    )}
                    style={after ? { background: "var(--gradient-accent)" } : undefined}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        aria-hidden
                        className={cn(
                          "grid h-10 w-10 place-items-center rounded-xl",
                          after ? "bg-white/20 text-white" : "bg-white text-accent shadow-sm"
                        )}
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </span>
                      <span className={cn("eyebrow", after ? "text-white/85" : "text-body/60")}>{label}</span>
                    </div>
                    <p
                      className={cn(
                        "mt-6 flex-1 text-base leading-relaxed md:text-lg",
                        after ? "font-medium text-white" : "text-heading"
                      )}
                    >
                      {sentences[i]}
                    </p>

                    {i === 1 && (
                      <div className="mt-6 flex items-end gap-4 border-t border-black/8 pt-5">
                        <Stat stat={screened} />
                        <ArrowRight aria-hidden className="mb-8 h-5 w-5 shrink-0 text-accent" />
                        <Stat stat={chosen} />
                      </div>
                    )}
                    {after && (
                      <div className="mt-6 border-t border-white/20 pt-5">
                        <Stat stat={signed} light />
                      </div>
                    )}
                  </div>
                  {i < stages.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute top-1/2 -right-[1.375rem] z-10 hidden h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-black/8 bg-white text-accent shadow-sm lg:grid"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  )}
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
