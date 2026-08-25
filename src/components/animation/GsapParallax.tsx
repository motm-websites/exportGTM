"use client";

import { useRef, useEffect, type ReactNode } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useMotionPreference } from "./MotionPreferenceProvider";

interface GsapParallaxProps {
  children: ReactNode;
  className?: string;
  /** Positive moves down slower than scroll (drifts up); negative drifts down. Pixels. */
  speed?: number;
}

/**
 * Scroll-scrubbed vertical parallax wrapper — moves its children a bit slower
 * or faster than the page scroll to add depth to background/decorative
 * elements (e.g. DriftingOrbs). Scrubbed to the Lenis-synced ScrollTrigger,
 * so it stays perfectly tied to scroll position rather than time.
 */
export function GsapParallax({ children, className, speed = -60 }: GsapParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useMotionPreference();

  useEffect(() => {
    if (prefersReducedMotion || !ref.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.to(ref.current, {
        y: speed,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current!.parentElement ?? ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [prefersReducedMotion, speed]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
