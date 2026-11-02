"use client";

import { Fragment } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { useMotionPreference } from "@/components/animation/MotionPreferenceProvider";
import { Button } from "@/components/ui/Button";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { heroContent } from "@/content/homepage";
import { EASE } from "@/lib/motion";

const word = {
  hidden: { y: "110%", opacity: 0, filter: "blur(8px)" },
  visible: {
    y: "0%",
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
};

/** One H1 in two lines: the keyword phrase, then the promise after the colon in the accent gradient. */
function HeroHeading({ text }: { text: string }) {
  const { prefersReducedMotion } = useMotionPreference();
  const cut = text.indexOf(":") + 1;
  const lines = cut > 0 ? [text.slice(0, cut), text.slice(cut).trim()] : [text];

  const renderLine = (line: string, accent: boolean) =>
    prefersReducedMotion ? (
      <span className={accent ? "text-gradient-accent" : undefined}>
        {line}
      </span>
    ) : (
      line.split(" ").map((w, i, all) => (
        // The space sits outside the inline-block word box; inside it, browsers drop it.
        <Fragment key={i}>
          <span className="inline-block overflow-hidden pb-[0.15em] -mb-[0.1em] align-bottom">
            <motion.span
              variants={word}
              className={`inline-block will-change-transform ${accent ? "text-gradient-accent" : ""}`}
            >
              {w}
            </motion.span>
          </span>
          {i < all.length - 1 ? " " : ""}
        </Fragment>
      ))
    );

  return (
    <motion.h1
      initial={prefersReducedMotion ? false : "hidden"}
      animate="visible"
      transition={{ staggerChildren: 0.07 }}
      className="mt-4 font-display font-semibold tracking-tight text-balance"
    >
      <span className="block text-[1.75rem] leading-[1.12] text-heading sm:text-[2.25rem] lg:text-[2.625rem]">
        {renderLine(lines[0], false)}
      </span>{" "}
      {lines[1] && (
        <span className="mt-1 block text-[1.875rem] leading-[1.08] sm:text-[2.5rem] lg:text-[3rem]">
          {renderLine(lines[1], true)}
        </span>
      )}
    </motion.h1>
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
          priority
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
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-7 max-w-xl text-lg text-body"
          >
            {heroContent.subhead}
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
            className="mt-4 max-w-xl text-base text-body"
          >
            {heroContent.body}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
