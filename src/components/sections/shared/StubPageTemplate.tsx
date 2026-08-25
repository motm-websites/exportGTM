import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import type { StubPageContent } from "@/content/types";

export function StubPageTemplate({ content }: { content: StubPageContent }) {
  return (
    <section className="relative overflow-hidden px-6 py-32 md:py-40">
      <DriftingOrbs variant="hero" />
      <div className="relative mx-auto max-w-2xl text-center">
        <SectionHeading
          eyebrow={content.eyebrow}
          heading={content.heading}
          intro={content.paragraph}
          align="center"
          as="h1"
        />
        <div className="mt-8 flex justify-center">
          <Button href="/contact" variant="primary">
            Talk to Us
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
