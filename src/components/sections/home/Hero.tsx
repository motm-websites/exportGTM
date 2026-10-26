"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { Button } from "@/components/ui/Button";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { heroContent } from "@/content/homepage";
import { EASE } from "@/lib/motion";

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
          <MaskedHeading
            as="h1"
            variant="hero"
            text={heroContent.heading}
            gradientWords={3}
            className="mt-5 text-balance font-display text-[1.875rem] font-semibold leading-[1.12] sm:text-[2.5rem] lg:text-[2.875rem]"
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            className="mt-6 max-w-xl text-lg text-body"
          >
            {heroContent.subhead}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button href={heroContent.primaryCta.href}>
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
