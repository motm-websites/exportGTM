import Image from "next/image";
import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { problemContent } from "@/content/homepage";

export function ProblemStatement() {
  return (
    <section className="border-b border-black/5 bg-panel px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-14">
          <div>
            <SectionHeading
              eyebrow={problemContent.eyebrow}
              heading={problemContent.heading}
              className="md:max-w-sm"
            />

            <div className="relative mt-10 h-64 w-full overflow-hidden rounded-3xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)] md:h-72">
              <Image
                src="/images/home/problem-world-map.jpg"
                alt="Globe representing ExportGTM's India-to-world international market focus"
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-left-bottom"
              />
            </div>
          </div>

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
