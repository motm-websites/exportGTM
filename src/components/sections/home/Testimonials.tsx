import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { testimonialsContent } from "@/content/homepage";

export function Testimonials() {
  return (
    <section className="bg-panel px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          variant="home"
          eyebrow={testimonialsContent.eyebrow}
          heading={testimonialsContent.heading}
        />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonialsContent.testimonials.map((t) => (
            <StaggerItem key={t.attribution}>
              <Card className="flex h-full flex-col">
                <Quote className="h-6 w-6 text-accent" />
                <p className="mt-4 flex-1 text-base leading-relaxed text-heading">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <span className="mt-6 text-sm font-medium text-body/70">— {t.attribution}</span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
