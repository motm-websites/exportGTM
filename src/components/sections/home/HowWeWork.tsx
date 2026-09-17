import Image from "next/image";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DrawTimeline } from "@/components/animation/DrawTimeline";
import { howWeWorkContent } from "@/content/homepage";

export function HowWeWork() {
  return (
    <section className="relative overflow-hidden bg-panel px-6 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <Image
          src="/images/home/method-global-trade.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-panel from-25% via-panel/55 via-55% to-panel/0" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow={howWeWorkContent.eyebrow}
              heading={howWeWorkContent.heading}
            />

            <div className="mt-16">
              <DrawTimeline steps={howWeWorkContent.steps} />
            </div>
          </div>

          <div aria-hidden />
        </div>
      </div>
    </section>
  );
}
