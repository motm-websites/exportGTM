import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { serviceOverviewContent } from "@/content/homepage";

export function ServiceOverview() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={serviceOverviewContent.eyebrow}
          heading={serviceOverviewContent.heading}
          intro={serviceOverviewContent.intro}
        />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {serviceOverviewContent.cards.map((card, i) => (
            <StaggerItem key={card.title}>
              <Card
                href={card.href}
                className="relative flex h-full flex-col justify-between overflow-hidden"
              >
                <div className="pointer-events-none absolute inset-0" aria-hidden>
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white from-40% via-white/80 via-65% to-white/20" />
                </div>

                <div className="relative">
                  <span className="font-display text-3xl font-semibold text-gradient-accent">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-heading">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-body">{card.description}</p>
                </div>
                <span className="relative mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Learn more <ArrowRight className="h-4 w-4" />
                </span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
