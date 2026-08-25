import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { MomentBlockBackground } from "@/components/animation/MomentBlockBackground";
import { whyExportGtmContent } from "@/content/homepage";

export function WhyExportGtm() {
  return (
    <section className="relative overflow-hidden bg-[#0E0E0E] px-6 py-28 md:py-36">
      <MomentBlockBackground />
      <div className="relative mx-auto max-w-3xl text-center">
        <Eyebrow tone="accent">{whyExportGtmContent.eyebrow}</Eyebrow>
        <MaskedHeading
          as="h2"
          variant="hero"
          text={whyExportGtmContent.statement}
          className="mx-auto mt-6 font-display text-3xl font-semibold leading-[1.2] text-white md:text-4xl lg:text-5xl"
        />
        <p className="mx-auto mt-8 max-w-xl text-base text-white/60 md:text-lg">
          {whyExportGtmContent.supporting}
        </p>
      </div>
    </section>
  );
}
