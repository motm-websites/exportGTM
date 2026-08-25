"use client";

import { useRef, useEffect, type ElementType, type ReactNode } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useMotionPreference } from "./MotionPreferenceProvider";

interface GsapRevealProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  y?: number;
  delay?: number;
  start?: string;
}

/**
 * One-shot scroll-triggered reveal (fade + rise) built on GSAP ScrollTrigger,
 * used for body content that Framer's MaskedHeading doesn't already animate
 * (e.g. paragraph copy under a section heading).
 */
export function GsapReveal({
  children,
  as: Tag = "div",
  className,
  y = 28,
  delay = 0,
  start = "top 85%",
}: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useMotionPreference();

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ref.current,
            start,
            toggleActions: "play none none reverse",
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [prefersReducedMotion, y, delay, start]);

  const Component = Tag as ElementType;
  return (
    <Component ref={ref} className={className}>
      {children}
    </Component>
  );
}
