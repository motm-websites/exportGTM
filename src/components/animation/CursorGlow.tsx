"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotionPreference } from "./MotionPreferenceProvider";

export function CursorGlow() {
  const { prefersReducedMotion, hasHover } = useMotionPreference();
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const springX = useSpring(x, { stiffness: 120, damping: 25, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 120, damping: 25, mass: 0.5 });

  useEffect(() => {
    if (!hasHover || prefersReducedMotion) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [hasHover, prefersReducedMotion, x, y]);

  if (!hasHover || prefersReducedMotion) return null;

  return (
    <motion.div
      className="pointer-events-none fixed top-0 left-0 z-[1] h-[420px] w-[420px] rounded-full opacity-[0.10]"
      style={{
        translateX: springX,
        translateY: springY,
        x: "-50%",
        y: "-50%",
        background:
          "radial-gradient(circle, #CD3E2D 0%, transparent 70%)",
        filter: "blur(40px)",
      }}
      aria-hidden
    />
  );
}
