import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import type { ServiceContent } from "@/content/services";

export function ServiceHero({ service }: { service: ServiceContent }) {
  return (
    <section
      className="relative overflow-hidden border-b border-black/5 pt-32 pb-20"
      style={{
        background:
          "linear-gradient(160deg, var(--color-panel) 35%, rgba(205,62,45,0.09) 100%)",
      }}
    >
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-3xl">
          <span className="eyebrow text-body/60">{service.eyebrow}</span>
          <MaskedHeading
            as="h1"
            variant="hero"
            text={service.h1}
            className="mt-4 font-display text-[1.75rem] font-semibold leading-[1.2] text-heading sm:text-3xl md:text-4xl"
          />
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-body md:text-base">{service.intro}</p>
          <div className="mt-8">
            <Button href={service.ctaHref} trackEvent={service.ctaEvent}>
              {service.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="relative">
          <div
            aria-hidden
            className="absolute -right-3 -bottom-3 h-full w-full rounded-3xl opacity-20"
            style={{ background: "var(--gradient-accent)" }}
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)]">
            <Image
              src={`/images/services/${service.slug}.jpg`}
              alt=""
              fill
              priority
              sizes="(min-width: 1152px) 544px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
