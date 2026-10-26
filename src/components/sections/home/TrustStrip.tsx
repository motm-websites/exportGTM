import { Route, Building2, ShieldCheck, type LucideIcon } from "lucide-react";
import { Marquee } from "@/components/animation/Marquee";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { trustStripContent } from "@/content/homepage";

const icons: Record<string, LucideIcon> = { Route, Building2, ShieldCheck };

export function TrustStrip() {
  return (
    <section className="border-y border-black/5 bg-panel px-6 py-16 md:py-20">
      <div className="mx-auto max-w-6xl">
        <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {trustStripContent.statements.map((s) => {
            const Icon = icons[s.iconName] ?? Route;
            return (
              <StaggerItem key={s.title}>
                <Card className="group flex h-full items-start gap-4 p-6 md:flex-col md:gap-0 md:p-7">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
                    <Icon aria-hidden className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <div className="md:mt-5">
                    <h3 className="font-display text-lg font-semibold text-heading">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-body">{s.description}</p>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </StaggerGrid>

        <div className="mt-12 flex flex-col gap-4">
          <Marquee items={trustStripContent.marqueeIndustries} direction="left" />
          <Marquee items={trustStripContent.marqueeMarkets} direction="right" />
        </div>
      </div>
    </section>
  );
}
