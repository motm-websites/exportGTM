import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import type { ServiceContent } from "@/content/services";

export function ServiceProofCta({ service }: { service: ServiceContent }) {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <DriftingOrbs variant="cta" />
      <div className="relative mx-auto max-w-3xl text-center">
        <span className="eyebrow text-body/60">Proof</span>
        <MaskedHeading
          as="h2"
          variant="hero"
          text="Real Indian Companies. Real Export Outcomes."
          className="mx-auto mt-3 font-display text-2xl font-semibold text-heading md:text-4xl"
        />

        <Card href="/case-studies" className="mt-10 text-left">
          <span className="eyebrow text-gradient-accent">Featured Case</span>
          <h3 className="mt-3 font-display text-xl font-semibold text-heading">
            Industrial Belt Manufacturer — Export Expansion
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-body">{service.proofNote}</p>
          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {["300+ companies researched", "120+ qualified importers identified"].map((stat) => (
              <li key={stat} className="flex items-center gap-2 text-sm font-medium text-heading">
                <CheckCircle2 className="h-4 w-4 text-accent" />
                {stat}
              </li>
            ))}
          </ul>
        </Card>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button href={service.ctaHref}>
            {service.ctaLabel}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
          <Button href="/contact?intent=proposal" variant="secondary">
            Talk to an International GTM Expert
          </Button>
        </div>
      </div>
    </section>
  );
}
