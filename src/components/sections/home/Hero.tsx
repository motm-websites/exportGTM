import { Fragment, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { heroContent } from "@/content/homepage";

// Entrance motion runs in CSS (@starting-style) so the hero is visible and animating from first paint,
// instead of sitting at opacity 0 until framer-motion hydrates. Same timing/easing as before.
const enter =
  "transition-[translate,opacity,filter] duration-800 ease-premium delay-(--d) motion-reduce:delay-0";
const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

/** One H1 in two lines: the keyword phrase, then the promise after the colon in the accent gradient. */
function HeroHeading({ text }: { text: string }) {
  const cut = text.indexOf(":") + 1;
  const lines = cut > 0 ? [text.slice(0, cut), text.slice(cut).trim()] : [text];
  let n = 0;

  const renderLine = (line: string, accent: boolean) =>
    line.split(" ").map((w, i, all) => (
      // The space sits outside the inline-block word box; inside it, browsers drop it.
      <Fragment key={i}>
        <span className="inline-block overflow-hidden pb-[0.15em] -mb-[0.1em] align-bottom">
          <span
            style={delay(0.07 * n++)}
            className={`inline-block ${enter} starting:translate-y-[110%] starting:opacity-0 starting:blur-sm ${accent ? "text-gradient-accent" : ""}`}
          >
            {w}
          </span>
        </span>
        {i < all.length - 1 ? " " : ""}
      </Fragment>
    ));

  return (
    <h1 className="mt-4 font-display font-semibold tracking-tight text-balance">
      <span className="block text-[1.75rem] leading-[1.12] text-heading sm:text-[2.25rem] lg:text-[2.625rem]">
        {renderLine(lines[0], false)}
      </span>{" "}
      {lines[1] && (
        <span className="mt-1 block text-[1.875rem] leading-[1.08] sm:text-[2.5rem] lg:text-[3rem]">
          {renderLine(lines[1], true)}
        </span>
      )}
    </h1>
  );
}

export function Hero() {
  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden px-6 pt-28 pb-16">
      <div className="absolute inset-0">
        <Image
          src="/images/blog/WhatsApp Image 2026-08-22 at 11.08.52 (1).jpeg"
          alt={heroContent.visualAlt}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30 md:via-background/70 md:to-background/10" />
      </div>
      <DriftingOrbs variant="hero" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-[7fr_5fr]">
        <div>
          <Eyebrow>{heroContent.eyebrow}</Eyebrow>
          <HeroHeading text={heroContent.heading} />
          <p
            style={delay(0.6)}
            className={`mt-7 max-w-xl text-lg text-body ${enter} starting:translate-y-4 starting:opacity-0`}
          >
            {heroContent.subhead}
          </p>
          <div
            style={delay(0.8)}
            className={`mt-9 flex flex-wrap items-center gap-4 ${enter} starting:translate-y-4 starting:opacity-0`}
          >
            <Button
              href={heroContent.primaryCta.href}
              trackEvent="cta_home_primary"
            >
              {heroContent.primaryCta.label}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href={heroContent.secondaryCta.href} variant="secondary">
              {heroContent.secondaryCta.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
