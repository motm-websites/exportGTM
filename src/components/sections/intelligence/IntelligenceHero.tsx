import { ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import { DataCurrencyNote } from "./DataCurrencyNote";

export function IntelligenceHero({
  countryName,
  industryName,
  h1,
  dataAsOf,
  verifyAgainst,
}: {
  countryName: string;
  industryName: string;
  h1: string;
  dataAsOf?: string;
  verifyAgainst?: string;
}) {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-16">
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto max-w-3xl text-center">
        <span className="eyebrow text-body/60">
          {industryName.toUpperCase()} × {countryName.toUpperCase()}
        </span>
        <MaskedHeading
          as="h1"
          variant="hero"
          text={h1}
          className="mx-auto mt-4 font-display text-3xl font-semibold leading-[1.15] text-heading md:text-5xl"
        />
        <div className="mt-8 flex justify-center">
          <Button href="/contact?intent=strategy-call">
            Schedule a Strategy Call
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {dataAsOf && verifyAgainst && (
          <DataCurrencyNote dataAsOf={dataAsOf} verifyAgainst={verifyAgainst} />
        )}
      </div>
    </section>
  );
}
