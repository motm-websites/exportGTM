"use client";

import { createContext, useContext } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

interface MotionPreference {
  prefersReducedMotion: boolean;
  hasHover: boolean;
}

const MotionPreferenceContext = createContext<MotionPreference>({
  prefersReducedMotion: false,
  hasHover: false,
});

export function MotionPreferenceProvider({ children }: { children: React.ReactNode }) {
  // useMediaQuery is backed by useSyncExternalStore with an SSR-safe `false`
  // getServerSnapshot, so the client's first hydration pass always matches the
  // server's output. Framer Motion's own useReducedMotion() reads the media
  // query synchronously on the client (unlike SSR), which caused a hydration
  // mismatch in TradeRouteMap when the OS/browser had reduced motion enabled.
  const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const hasHover = useMediaQuery("(hover: hover) and (pointer: fine)");

  return (
    <MotionPreferenceContext.Provider value={{ prefersReducedMotion, hasHover }}>
      {children}
    </MotionPreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  return useContext(MotionPreferenceContext);
}
