import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { proofContent } from "@/content/homepage";

export function Proof() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow={proofContent.eyebrow} heading={proofContent.heading} />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {proofContent.cards.map((card) =>
            card.kind === "featured" ? (
              <StaggerItem key={card.title} className="lg:col-span-2">
                <Card href={card.href} className="flex h-full flex-col justify-between">
                  <div>
                    <span className="eyebrow text-gradient-accent">Featured Case</span>
                    <h3 className="mt-3 font-display text-2xl font-semibold text-heading">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-body">{card.description}</p>
                  </div>
                  {card.stats && (
                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                      {card.stats.map((stat) => (
                        <li
                          key={stat}
                          className="flex items-center gap-2 text-sm font-medium text-heading"
                        >
                          <CheckCircle2 className="h-4 w-4 text-accent" />
                          {stat}
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </StaggerItem>
            ) : (
              <StaggerItem key={card.title}>
                <Card href={card.href} className="flex h-full flex-col justify-between">
                  <div>
                    <span className="eyebrow text-body/60">Capability</span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-heading">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-body">{card.description}</p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    See more <ArrowRight className="h-4 w-4" />
                  </span>
                </Card>
              </StaggerItem>
            )
          )}
        </StaggerGrid>
      </div>
    </section>
  );
}
