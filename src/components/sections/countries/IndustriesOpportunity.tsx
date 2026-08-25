import { CheckCircle2 } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { Card } from "@/components/ui/Card";

export function IndustriesOpportunity({
  countryName,
  industries,
  heading,
}: {
  countryName: string;
  industries: string[];
  heading?: string;
}) {
  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <span className="eyebrow text-body/60">Where the Opportunity Is</span>
        <MaskedHeading
          as="h2"
          text={heading ?? `Industries With Strong Opportunity in ${countryName}`}
          className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
        />

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {industries.map((industry) => (
            <StaggerItem key={industry}>
              <Card className="flex items-start gap-3 py-5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <span className="text-sm font-medium text-heading">{industry}</span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
