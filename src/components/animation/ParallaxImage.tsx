"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { EASE } from "@/lib/motion";
import { useMotionPreference } from "./MotionPreferenceProvider";
import { cn } from "@/lib/utils";

interface ParallaxImageProps {
  src: string;
  alt: string;
  speed?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function ParallaxImage({
  src,
  alt,
  speed = 60,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
  className,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useMotionPreference();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [prefersReducedMotion ? 0 : -speed, prefersReducedMotion ? 0 : speed]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden rounded-2xl", className)}>
      <motion.div
        initial={{ clipPath: "inset(12% 12% 12% 12% round 1rem)", scale: 1.08 }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1rem)", scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1, ease: EASE }}
        style={{ y }}
        className="relative h-full w-full"
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </motion.div>
    </div>
  );
}
