import { Route, Building2, ShieldCheck, type LucideIcon } from "lucide-react";
import { Marquee } from "@/components/animation/Marquee";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { trustStripContent } from "@/content/homepage";

const icons: Record<string, LucideIcon> = { Route, Building2, ShieldCheck };

export function TrustStrip() {
  return (
    <section className="border-y border-black/5 bg-panel px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        {/* One panel, three columns: reads as a single trust statement rather than three separate cards. */}
        <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_30px_70px_-40px_rgba(0,0,0,0.35)]">
          <div aria-hidden className="h-1 w-full" style={{ background: "var(--gradient-accent)" }} />
          <StaggerGrid className="grid grid-cols-1 divide-y divide-black/8 md:grid-cols-3 md:divide-x md:divide-y-0">
            {trustStripContent.statements.map((s, i) => {
              const Icon = icons[s.iconName] ?? Route;
              return (
                <StaggerItem key={s.title}>
                  <div className="group flex h-full flex-col gap-5 p-6 transition-colors duration-300 hover:bg-accent/[0.03] md:gap-6 md:p-8">
                    <div className="flex items-start justify-between">
                      <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-accent/10 text-accent transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-white group-hover:shadow-[0_14px_30px_-12px_rgba(205,62,45,0.6)]">
                        <span
                          aria-hidden
                          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                          style={{ background: "var(--gradient-accent)" }}
                        />
                        <Icon aria-hidden className="relative h-6 w-6" strokeWidth={1.75} />
                      </span>
                      <span aria-hidden className="font-display text-4xl font-bold text-accent/10 tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-heading transition-colors duration-300 group-hover:text-accent md:text-xl">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-body">{s.description}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>

        <div className="mt-12 flex flex-col gap-4">
          <Marquee items={trustStripContent.marqueeIndustries} direction="left" />
          <Marquee items={trustStripContent.marqueeMarkets} direction="right" />
        </div>
      </div>
    </section>
  );
}
