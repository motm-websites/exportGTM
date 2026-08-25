"use client";

import { ReactLenis } from "lenis/react";
import { useMotionPreference } from "./MotionPreferenceProvider";
import { GsapLenisSync } from "./GsapLenisSync";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const { prefersReducedMotion } = useMotionPreference();

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        duration: 1.2,
        smoothWheel: !prefersReducedMotion,
        syncTouch: false,
        autoRaf: false,
      }}
    >
      <GsapLenisSync />
      {children}
    </ReactLenis>
  );
}
