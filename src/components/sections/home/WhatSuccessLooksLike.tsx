import Image from "next/image";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { successContent } from "@/content/homepage";

export function WhatSuccessLooksLike() {
  return (
    <section className="border-t border-black/8 bg-panel px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)] lg:aspect-auto lg:h-full">
            <Image
              src="/images/home/success-handshake.jpg"
              alt="Business partners shaking hands, representing a closed international deal"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div>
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
      </div>
    </section>
  );
}
