import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { successContent } from "@/content/homepage";

export function WhatSuccessLooksLike() {
  return (
    <section className="bg-panel px-6 pb-24 md:pb-32">
      <div className="mx-auto max-w-4xl">
        <div className="border-t border-black/8 pt-12 pl-10 md:pt-16">
          <MaskedHeading
            as="h2"
            text={successContent.heading}
            className="font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <div className="mt-4 flex max-w-xl flex-col gap-3">
            {successContent.paragraphs.map((paragraph, i) => (
              <GsapReveal
                key={i}
                as="p"
                className="text-base leading-relaxed text-body md:text-lg"
              >
                {paragraph}
              </GsapReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
