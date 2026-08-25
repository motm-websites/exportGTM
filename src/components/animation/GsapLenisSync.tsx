"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";
import { ensureGsapRegistered, gsap, ScrollTrigger } from "@/lib/gsap";

/**
 * Drives Lenis's RAF loop from gsap.ticker (instead of Lenis's own internal
 * loop) and pushes every Lenis scroll tick into ScrollTrigger.update(), so
 * GSAP's scroll-triggered/scrubbed animations track the smoothed Lenis
 * scroll position instead of the raw (unsmoothed) window scroll.
 */
export function GsapLenisSync() {
  const lenis = useLenis(() => {
    ScrollTrigger.update();
  });

  useEffect(() => {
    ensureGsapRegistered();
    if (!lenis) return;

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
    };
  }, [lenis]);

  return null;
}
