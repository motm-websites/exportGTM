import Image from "next/image";
import { ArrowRight, Check, type LucideIcon } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import type { IndustryFullContent } from "@/content/types";

export function IndustryHero({
  name,
  icon: Icon,
  content,
}: {
  name: string;
  icon: LucideIcon;
  content: IndustryFullContent;
}) {
  const image = content.heroImage;

  // Industries without a hero photo keep the original single-column layout.
  if (!image) {
    return (
      <section className="relative overflow-hidden px-6 pt-32 pb-20">
        <DriftingOrbs variant="hero" />
        <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-3xl">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ backgroundImage: "var(--gradient-accent)" }}
            >
              <Icon className="h-5 w-5 text-white" />
            </div>
            <span className="eyebrow text-body/60">{name.toUpperCase()}</span>
          </div>
          <MaskedHeading
            as="h1"
            variant="hero"
            text={content.h1}
            className="mt-4 font-display text-3xl font-semibold leading-[1.15] text-heading md:text-5xl"
          />
          <p className="mt-6 whitespace-pre-line text-base text-body md:text-lg">{content.intro}</p>
          <div className="mt-8">
            <Button href="/contact?intent=proposal">
              {content.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>
    );
  }

  const highlights = content.heroHighlights;

  return (
    <section
      className="relative overflow-hidden px-6 pt-32 pb-20"
      style={{
        background: "linear-gradient(160deg, var(--color-panel) 35%, rgba(205,62,45,0.09) 100%)",
      }}
    >
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-14">
        <div className="flex flex-col justify-center lg:py-2">
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-accent/20 bg-white/70 py-1 pr-3.5 pl-1 text-xs font-semibold tracking-wider text-accent uppercase">
            <span
              aria-hidden
              className="grid h-6 w-6 place-items-center rounded-full text-white"
              style={{ backgroundImage: "var(--gradient-accent)" }}
            >
              <Icon className="h-3.5 w-3.5" />
            </span>
            {name}
          </span>
          <MaskedHeading
            as="h1"
            variant="hero"
            text={content.h1}
            gradientWords={2}
            className="mt-5 text-balance font-display text-[1.75rem] font-semibold leading-[1.08] text-heading md:text-[2.625rem]"
          />
          <p className="mt-6 whitespace-pre-line border-l-2 border-accent/30 pl-5 text-base leading-relaxed text-body md:text-lg">
            {content.intro}
          </p>
          <div className="mt-6">
            <Button href="/contact?intent=proposal">
              {content.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden rounded-3xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.3)] sm:min-h-[420px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1152px) 552px, (min-width: 1024px) 48vw, 100vw"
            className="object-cover"
            style={image.position ? { objectPosition: image.position } : undefined}
          />
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-1"
            style={{ background: "var(--gradient-accent)" }}
          />
          {highlights && (
            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/60 bg-white/90 p-5 shadow-lg backdrop-blur-md md:inset-x-6 md:bottom-6">
              <span className="eyebrow text-accent">{highlights.label}</span>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {highlights.items.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-accent/15 bg-accent/5 py-1 pr-3 pl-1.5 text-xs font-medium text-heading"
                  >
                    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent text-white">
                      <Check aria-hidden className="h-2.5 w-2.5" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
