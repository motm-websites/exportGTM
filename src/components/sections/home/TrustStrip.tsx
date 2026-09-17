import Image from "next/image";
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
        <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {trustStripContent.statements.map((s) => {
            const Icon = icons[s.iconName] ?? Route;
            return (
              <StaggerItem key={s.title}>
                <Card className="relative h-full overflow-hidden bg-white p-7">
                  <div className="pointer-events-none absolute inset-0" aria-hidden>
                    <Image
                      src={s.image}
                      alt=""
                      fill
                      sizes="(min-width: 640px) 33vw, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-white/85" />
                  </div>

                  <div className="relative">
                    <div
                      className="flex h-11 w-11 items-center justify-center rounded-xl"
                      style={{ backgroundImage: "var(--gradient-accent)" }}
                    >
                      <Icon className="h-5 w-5 text-white" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-heading">
                      {s.title}
                    </h3>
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
