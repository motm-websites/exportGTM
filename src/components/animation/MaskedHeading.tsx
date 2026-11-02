"use client";

import { motion } from "framer-motion";
import { createElement } from "react";
import { EASE } from "@/lib/motion";
import { useMotionPreference } from "./MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface MaskedHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  variant?: "default" | "hero";
  className?: string;
  gradientWords?: number;
  /** First N words in gradient on their own line, rest below. */
  leadWords?: number;
}

const word = {
  hidden: { y: "110%", opacity: 0, filter: "blur(8px)" },
  visible: {
    y: "0%",
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: EASE },
  },
};

export function MaskedHeading({
  text,
  as = "h2",
  variant = "default",
  className,
  gradientWords = 0,
  leadWords = 0,
}: MaskedHeadingProps) {
  const { prefersReducedMotion } = useMotionPreference();
  const words = text.split(" ");

  if (prefersReducedMotion) {
    if (leadWords > 0) {
      return createElement(
        as,
        { className },
        <span className="text-gradient-accent">{words.slice(0, leadWords).join(" ")}</span>,
        <br />,
        words.slice(leadWords).join(" ")
      );
    }
    return createElement(
      as,
      { className },
      <span
        className={gradientWords > 0 ? undefined : undefined}
      >
        {text}
      </span>
    );
  }

  return createElement(
    as,
    { className: cn("overflow-visible", className) },
    <motion.span
      className="inline"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: variant === "hero" ? 0.2 : 0.6 }}
      transition={{ staggerChildren: variant === "hero" ? 0.09 : 0.06 }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.15em] align-bottom">
          <motion.span
            variants={word}
            className={cn(
              "inline-block will-change-transform",
              (i >= words.length - gradientWords || i < leadWords) && "text-gradient-accent"
            )}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      )).flatMap((el, i) => (i === leadWords - 1 ? [el, <br key="lead-break" />] : [el]))}
    </motion.span>
  );
}
