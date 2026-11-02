import { Handshake, Lightbulb, Warehouse, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";

type Side = { name: string; summary: string; rows: { label: string; value: string }[] };

const sideIcons: LucideIcon[] = [Warehouse, Handshake];

export function ComparisonBlock({
  heading,
  intro,
  sides,
  note,
  tone = "default",
}: {
  heading: string;
  intro?: string;
  sides: Side[];
  note?: string;
  tone?: "default" | "panel";
}) {
  return (
    <section className={tone === "panel" ? "bg-panel py-20 md:py-28" : "py-20 md:py-28"}>
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Explainer</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          {intro && <p className="mt-4 text-body">{intro}</p>}
        </div>

        <div className="relative mt-12">
          <StaggerGrid className="grid gap-5 md:grid-cols-2 md:gap-8">
            {sides.map((side, i) => {
              const Icon = sideIcons[i] ?? Handshake;
              const primary = i === 0;
              return (
                <StaggerItem key={side.name} className="h-full">
                  <div
                    className={`relative h-full overflow-hidden rounded-2xl border bg-white p-7 md:p-8 ${
                      primary ? "border-accent/25 shadow-lg" : "border-black/8 shadow-sm"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="absolute inset-x-0 top-0 h-1"
                      style={{ background: primary ? "var(--gradient-accent)" : "rgb(0 0 0 / 0.12)" }}
                    />
                    <div className="flex items-center gap-4">
                      <span
                        aria-hidden
                        className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${
                          primary ? "text-white shadow-md" : "bg-black/5 text-heading"
                        }`}
                        style={primary ? { background: "var(--gradient-accent)" } : undefined}
                      >
                        <Icon className="h-6 w-6" strokeWidth={1.75} />
                      </span>
                      <div>
                        <h3 className="font-display text-xl font-semibold text-heading">{side.name}</h3>
                        <p className="text-sm text-body">{side.summary}</p>
                      </div>
                    </div>
                    <dl className="mt-6 divide-y divide-black/6 border-t border-black/6">
                      {side.rows.map((row) => (
                        <div key={row.label} className="grid grid-cols-[7.5rem_1fr] gap-4 py-3.5">
                          <dt className="text-xs font-semibold uppercase tracking-wider text-body/60">
                            {row.label}
                          </dt>
                          <dd className="text-sm font-medium text-heading">{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-4 border-panel bg-heading font-display text-sm font-bold text-white md:grid"
          >
            VS
          </span>
        </div>

        {note && (
          <p className="mx-auto mt-8 flex max-w-3xl items-start gap-3 rounded-2xl border border-accent/20 bg-accent/5 px-5 py-4 text-sm leading-relaxed text-heading md:text-base">
            <Lightbulb aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
