"use client";

import { usePageLoaded } from "@/hooks/usePageLoaded";

export function GrainOverlay() {
  // Full-screen feTurbulence + mix-blend layer is costly to rasterize; keep it out of the first frame (LCP).
  if (!usePageLoaded()) return null;
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[55] bg-grain"
      aria-hidden
    />
  );
}
