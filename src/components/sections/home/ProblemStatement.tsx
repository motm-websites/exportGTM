import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { problemContent } from "@/content/homepage";

export function ProblemStatement() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
          <SectionHeading
            eyebrow={problemContent.eyebrow}
            heading={problemContent.heading}
            className="md:max-w-sm"
          />

          <StaggerGrid>
            <StaggerItem>
              <Card className="relative flex h-full flex-col gap-4 overflow-hidden bg-white">
                <Quote
                  className="pointer-events-none absolute -right-2 -top-2 h-20 w-20 text-accent/[0.06]"
                  aria-hidden
                />
                {problemContent.paragraphs.map((paragraph, i) => (
                  <GsapReveal
                    key={i}
                    as="p"
                    className="relative text-base leading-relaxed text-body md:text-lg"
                  >
                    {paragraph}
                  </GsapReveal>
                ))}
              </Card>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}
