"use client";

import { useMotionPreference } from "./MotionPreferenceProvider";
import { GsapParallax } from "./GsapParallax";
import { cn } from "@/lib/utils";
import { usePageLoaded } from "@/hooks/usePageLoaded";

interface DriftingOrbsProps {
  variant?: "hero" | "cta";
  className?: string;
}

export function DriftingOrbs({ variant = "hero", className }: DriftingOrbsProps) {
  const { prefersReducedMotion } = useMotionPreference();
  // 100px+ animated blurs are costly to rasterize; keep them out of the first frame (LCP) and fade in after load.
  const loaded = usePageLoaded();

  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden
    >
      {loaded && (
        <div className="absolute inset-0 transition-opacity duration-1000 starting:opacity-0">
          <GsapParallax speed={-70} className="absolute inset-0">
            <div
              className={cn(
                "absolute h-[420px] w-[420px] rounded-full opacity-30 blur-[110px]",
                variant === "hero" ? "-top-24 -left-16" : "top-1/3 -left-24",
                !prefersReducedMotion && "animate-orb-drift-a"
              )}
              style={{ background: "var(--gradient-accent)" }}
            />
          </GsapParallax>
          <GsapParallax speed={50} className="absolute inset-0">
            <div
              className={cn(
                "absolute h-[360px] w-[360px] rounded-full opacity-20 blur-[100px]",
                variant === "hero" ? "top-1/4 -right-10" : "-bottom-16 right-0",
                !prefersReducedMotion && "animate-orb-drift-b"
              )}
              style={{ background: "var(--gradient-accent)" }}
            />
          </GsapParallax>
        </div>
      )}
    </div>
  );
}
