import { ArrowDown, CircleCheck, X } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { homeHeadingClass } from "@/components/ui/SectionHeading";
import { successContent } from "@/content/homepage";

export function WhatSuccessLooksLike() {
  // Content is two paragraphs: what success is not, then what it is.
  const [notThis, success] = successContent.paragraphs;
  const notItems = notThis.split(/(?<=\.)\s+/);

  return (
    <section className="border-t border-black/8 bg-white px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <span
            aria-hidden
            className="mx-auto block h-1 w-16 rounded-full"
            style={{ background: "var(--gradient-accent)" }}
          />
          <MaskedHeading
            as="h2"
            text={successContent.heading}
            gradientWords={2}
            className={`mx-auto mt-5 text-heading ${homeHeadingClass}`}
          />
        </div>

        <StaggerGrid className="mx-auto mt-12 grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          {notItems.map((item) => (
            <StaggerItem key={item}>
              <div className="flex h-full items-center gap-4 rounded-2xl border border-black/8 bg-white px-5 py-4 shadow-[0_12px_30px_-24px_rgba(0,0,0,0.3)]">
                <span
                  aria-hidden
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent/10 text-accent"
                >
                  <X className="h-4 w-4" strokeWidth={2.25} />
                </span>
                <p className="text-sm font-medium leading-snug text-heading">{item}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div aria-hidden className="flex flex-col items-center py-4">
          <span className="h-8 w-px" style={{ background: "var(--gradient-accent)" }} />
          <span
            className="grid h-10 w-10 place-items-center rounded-full text-white shadow-md"
            style={{ background: "var(--gradient-accent)" }}
          >
            <ArrowDown className="h-5 w-5" />
          </span>
        </div>

        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-moment p-8 text-center shadow-[0_30px_70px_-30px_rgba(205,62,45,0.55)] md:p-12">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-28 -left-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
            style={{ background: "var(--gradient-accent)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -bottom-32 h-72 w-72 rounded-full opacity-20 blur-3xl"
            style={{ background: "var(--gradient-accent)" }}
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-1"
            style={{ background: "var(--gradient-accent)" }}
          />
          <span
            aria-hidden
            className="relative mx-auto grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg"
            style={{ background: "var(--gradient-accent)" }}
          >
            <CircleCheck className="h-7 w-7" strokeWidth={1.75} />
          </span>
          <GsapReveal
            as="p"
            className="relative mx-auto mt-6 max-w-3xl text-base leading-relaxed font-medium text-white/90 md:text-xl"
          >
            {success}
          </GsapReveal>
        </div>
      </div>
    </section>
  );
}
