import { Fragment } from "react";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { homeHeadingClass } from "@/components/ui/SectionHeading";
import { whatWeDoContent } from "@/content/homepage";

/** Wraps each highlight phrase found in `text`; the copy itself stays exactly as written. */
function withHighlights(text: string, phrases: string[]) {
  const parts = text.split(new RegExp(`(${phrases.join("|")})`));
  return parts.map((part, i) =>
    phrases.includes(part) ? (
      <span
        key={i}
        className="font-semibold text-heading underline decoration-accent/50 decoration-2 underline-offset-[6px]"
      >
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  );
}

export function WhatWeDo() {
  // Body is two sentences: the definition, then what we combine and what you get from it.
  const [definition, ...rest] = whatWeDoContent.body.split(/(?<=\.)\s+/);
  const detail = rest.join(" ");
  // "What does" | "ExportGTM" | "do?": the brand name carries the emphasis.
  const [lead1, lead2, brand, ...tail] = whatWeDoContent.heading.split(" ");

  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <div aria-hidden className="absolute inset-0 bg-blueprint-grid-light opacity-40" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div className="relative">
          <span
            aria-hidden
            className="pointer-events-none absolute -top-16 -left-4 select-none font-display text-[11rem] leading-none font-bold text-accent/[0.06] md:text-[14rem]"
          >
            ?
          </span>
          <GsapReveal as="h2" className={`relative text-heading ${homeHeadingClass}`}>
            <span className="block text-body/55">
              {lead1} {lead2}
            </span>{" "}
            <span className="block">
              <span className="text-gradient-accent">{brand}</span> {tail.join(" ")}
            </span>
          </GsapReveal>
          <span
            aria-hidden
            className="mt-6 block h-1 w-14 rounded-full"
            style={{ background: "var(--gradient-accent)" }}
          />
        </div>

        <div className="lg:border-l lg:border-black/10 lg:pl-12">
          <GsapReveal
            as="p"
            className="font-display text-xl font-semibold leading-snug text-heading md:text-2xl lg:text-[1.75rem]"
          >
            {definition}
          </GsapReveal>
          {detail && (
            <GsapReveal as="p" className="mt-6 text-base leading-relaxed text-body md:text-lg">
              {withHighlights(detail, whatWeDoContent.highlights)}
            </GsapReveal>
          )}
        </div>
      </div>
    </section>
  );
}
