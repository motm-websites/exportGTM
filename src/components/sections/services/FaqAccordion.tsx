"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { EASE } from "@/lib/motion";
import type { ServiceFaq } from "@/content/services";

export function FaqAccordion({
  faqs,
  tone = "default",
}: {
  faqs: ServiceFaq[];
  tone?: "default" | "panel";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className={tone === "panel" ? "bg-panel px-6 py-20 md:py-28" : "px-6 py-20 md:py-28"}>
      <div className="mx-auto max-w-3xl">
        <span className="eyebrow text-body/60">FAQs</span>
        <MaskedHeading
          as="h2"
          text="Frequently Asked Questions"
          className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
        />

        <GsapReveal as="div" className="mt-8 flex flex-col gap-3">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <div key={faq.question} className="rounded-2xl border border-black/8 bg-white">
                <button
                  onClick={() => setOpenIndex(open ? null : i)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-base font-semibold text-heading">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-accent transition-transform duration-300 ${
                      open ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm leading-relaxed text-body">{faq.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </GsapReveal>
      </div>
    </section>
  );
}
