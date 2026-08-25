"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 40,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, backgroundImage: "var(--gradient-accent)" }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60]"
      aria-hidden
    />
  );
}
