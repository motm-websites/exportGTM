"use client";

import { motion } from "framer-motion";
import { useMotionPreference } from "@/components/animation/MotionPreferenceProvider";

const INDIA = { x: 560, y: 220 };
const DESTINATIONS = [
  { x: 150, y: 150 }, // North America
  { x: 340, y: 90 }, // Europe
  { x: 470, y: 250 }, // Middle East
  { x: 690, y: 340 }, // Australia
  { x: 400, y: 330 }, // Africa
];

function routePath(to: { x: number; y: number }) {
  const midX = (INDIA.x + to.x) / 2;
  const midY = Math.min(INDIA.y, to.y) - 60;
  return `M ${INDIA.x} ${INDIA.y} Q ${midX} ${midY} ${to.x} ${to.y}`;
}

export function TradeRouteMap({ alt }: { alt?: string }) {
  const { prefersReducedMotion } = useMotionPreference();

  return (
    <svg
      viewBox="0 0 800 420"
      className="h-full w-full"
      fill="none"
      role={alt ? "img" : "presentation"}
      aria-hidden={alt ? undefined : true}
      aria-label={alt}
    >
      {alt && <title>{alt}</title>}
      {/* faint world dot-grid backdrop */}
      {Array.from({ length: 14 }).map((_, row) =>
        Array.from({ length: 26 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={col * 30 + 10}
            cy={row * 30 + 10}
            r={1}
            fill="rgba(0,0,0,0.06)"
          />
        ))
      )}

      {DESTINATIONS.map((d, i) => (
        <motion.path
          key={i}
          d={routePath(d)}
          stroke="url(#route-gradient)"
          strokeWidth={1.5}
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.55 }}
          transition={{ duration: 1.6, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}

      {!prefersReducedMotion &&
        DESTINATIONS.map((d, i) => (
          <motion.path
            key={`pulse-${i}`}
            d={routePath(d)}
            stroke="#E26C49"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeDasharray="6 220"
            initial={{ strokeDashoffset: 0, opacity: 0 }}
            animate={{ strokeDashoffset: -226, opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 2.8,
              delay: 1.6 + i * 0.35,
              repeat: Infinity,
              repeatDelay: 1,
              ease: "easeInOut",
            }}
          />
        ))}

      {DESTINATIONS.map((d, i) => (
        <motion.circle
          key={`dest-${i}`}
          cx={d.x}
          cy={d.y}
          r={5}
          fill="#CD3E2D"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 1.4 + i * 0.15 }}
        />
      ))}

      <circle cx={INDIA.x} cy={INDIA.y} r={7} fill="#0E0E0E" />
      <circle cx={INDIA.x} cy={INDIA.y} r={12} fill="none" stroke="#CD3E2D" strokeWidth={1.5} opacity={0.4} />

      <defs>
        <linearGradient id="route-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="30%" stopColor="#CD3E2D" />
          <stop offset="70%" stopColor="#E26C49" />
        </linearGradient>
      </defs>
    </svg>
  );
}
