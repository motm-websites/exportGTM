"use client";

import { useRef, useEffect } from "react";
import { ensureGsapRegistered, gsap } from "@/lib/gsap";
import { useMotionPreference } from "./MotionPreferenceProvider";
import type { ProcessStep } from "@/content/types";

export function DrawTimeline({ steps }: { steps: ProcessStep[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useMotionPreference();

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return;
    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      // Progress line fills as the whole timeline scrolls through view.
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
            end: "bottom 60%",
            scrub: 0.4,
          },
        }
      );

      // Each step fades/scales in as its node crosses into view, scrubbed
      // to scroll so it feels tied to the timeline rather than time-based.
      const stepEls = gsap.utils.toArray<HTMLElement>("[data-timeline-step]");
      stepEls.forEach((el) => {
        const dot = el.querySelector("[data-timeline-dot]");
        const content = el.querySelector("[data-timeline-content]");
        gsap.fromTo(
          [dot, content],
          { opacity: 0.25, scale: 0.9 },
          {
            opacity: 1,
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "top 55%",
              scrub: 0.4,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <div ref={containerRef} className="relative">
      <div className="absolute top-0 bottom-0 left-[15px] w-px bg-black/10" />
      <div
        ref={lineRef}
        className="absolute top-0 bottom-0 left-[15px] w-px origin-top"
        style={{ background: "var(--gradient-accent)" }}
      />

      <div className="flex flex-col gap-12">
        {steps.map((step, i) => (
          <div key={step.title} data-timeline-step className="relative flex items-start gap-6 pl-10">
            <div
              data-timeline-dot
              className="absolute left-[9px] top-1.5 z-10 h-3.5 w-3.5 rounded-full border-2 bg-white"
              style={{
                borderColor: "var(--color-accent)",
                boxShadow: "0 0 0 6px rgba(205,62,45,0.08)",
              }}
            />
            <div data-timeline-content className="max-w-xl">
              <span className="eyebrow text-accent">Step {i + 1}</span>
              <h3 className="mt-2 font-display text-xl font-semibold text-heading">
                {step.title}
              </h3>
              <p className="mt-2 text-body">{step.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
