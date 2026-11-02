import Image from "next/image";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { serviceOverviewContent } from "@/content/homepage";

export function ServiceOverview() {
  const { cta } = serviceOverviewContent;

  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          variant="home"
          eyebrow={serviceOverviewContent.eyebrow}
          heading={serviceOverviewContent.heading}
          intro={serviceOverviewContent.intro}
        />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {serviceOverviewContent.cards.map((card, i) => (
            <StaggerItem key={card.title}>
              <Card href={card.href} className="group flex h-full flex-col p-0">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={card.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/5 to-transparent"
                  />
                  <span className="absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-full bg-white/90 font-display text-sm font-semibold text-accent shadow-md backdrop-blur">
                    0{i + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 md:p-7">
                  <h3 className="font-display text-xl font-semibold text-heading">{card.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-body">{card.description}</p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                    {card.linkLabel ?? "Learn more"}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Card>
            </StaggerItem>
          ))}

          <StaggerItem>
            <div className="relative flex h-full min-h-[22rem] flex-col justify-between overflow-hidden rounded-[1.25rem] bg-moment p-7 shadow-[0_30px_70px_-30px_rgba(205,62,45,0.45)] md:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
                style={{ background: "var(--gradient-accent)" }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full opacity-15 blur-3xl"
                style={{ background: "var(--gradient-accent)" }}
              />

              <div className="relative">
                <span
                  aria-hidden
                  className="grid h-12 w-12 place-items-center rounded-2xl text-white shadow-md"
                  style={{ background: "var(--gradient-accent)" }}
                >
                  <Sparkles className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold leading-tight text-white">
                  {cta.heading}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">{cta.text}</p>
              </div>

              <div className="relative mt-8">
                <Button href={cta.href}>
                  {cta.label}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}
