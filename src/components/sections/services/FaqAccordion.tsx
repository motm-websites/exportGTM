"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, MessagesSquare } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { HomeEyebrow, homeHeadingClass } from "@/components/ui/SectionHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { EASE } from "@/lib/motion";
import type { ServiceFaq } from "@/content/services";

export function FaqAccordion({
  faqs,
  tone = "default",
  variant = "default",
  heading = "Frequently Asked Questions",
  answersInHtml = false,
  homeHeading = false,
}: {
  faqs: ServiceFaq[];
  tone?: "default" | "panel";
  variant?: "default" | "split";
  heading?: string;
  /** Keep closed answers in the server HTML (hidden) so crawlers can read them. */
  answersInHtml?: boolean;
  /** Homepage heading style (pill eyebrow, larger heading, gradient on the last two words). */
  homeHeading?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const split = variant === "split";

  const list = (
    <GsapReveal as="div" className={split ? "flex flex-col gap-4" : "mt-8 flex flex-col gap-3"}>
      {faqs.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div
            key={faq.question}
            className={
              split
                ? `relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
                    open
                      ? "border-accent/30 shadow-lg"
                      : "border-black/8 hover:border-accent/20 hover:shadow-md"
                  }`
                : "rounded-2xl border border-black/8 bg-white"
            }
          >
            {split && (
              <span
                aria-hidden
                className={`absolute inset-y-0 left-0 w-1 transition-opacity duration-300 ${
                  open ? "opacity-100" : "opacity-0"
                }`}
                style={{ background: "var(--gradient-accent)" }}
              />
            )}
            <button
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className={`flex w-full items-center justify-between gap-4 text-left ${
                split ? "px-6 py-5 md:px-7 md:py-6" : "px-6 py-5"
              }`}
            >
              <span className="flex items-start gap-4">
                {split && (
                  <span
                    aria-hidden
                    className={`mt-0.5 font-display text-sm font-semibold tabular-nums ${
                      open ? "text-accent" : "text-body/40"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                )}
                <span
                  className={`font-display font-semibold text-heading ${
                    split ? "text-base md:text-lg" : "text-base"
                  }`}
                >
                  {faq.question}
                </span>
              </span>
              {split ? (
                <span
                  aria-hidden
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                    open ? "rotate-45 text-white" : "bg-accent/10 text-accent"
                  }`}
                  style={open ? { background: "var(--gradient-accent)" } : undefined}
                >
                  <Plus className="h-4 w-4" />
                </span>
              ) : (
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-accent transition-transform duration-300 ${
                    open ? "rotate-180" : ""
                  }`}
                />
              )}
            </button>
            <AnimatePresence initial={false}>
              {!open && answersInHtml && (
                <p key="hidden" hidden>
                  {faq.answer}
                </p>
              )}
              {open && (
                <motion.div
                  key="open"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p
                    className={
                      split
                        ? "px-6 pb-6 pl-[3.25rem] text-sm leading-relaxed text-body md:px-7 md:pl-[3.75rem] md:text-base"
                        : "px-6 pb-5 text-sm leading-relaxed text-body"
                    }
                  >
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </GsapReveal>
  );

  return (
    <section
      className={`${tone === "panel" ? "bg-panel " : ""}py-20 md:py-28 ${split ? "" : "px-6"}`}
    >
      {split ? (
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            {homeHeading ? (
              <>
                <HomeEyebrow>
                  <MessagesSquare aria-hidden className="h-3.5 w-3.5" strokeWidth={2} />
                  FAQs
                </HomeEyebrow>
                <MaskedHeading
                  as="h2"
                  text={heading}
                  gradientWords={2}
                  className={`mt-5 text-heading ${homeHeadingClass}`}
                />
              </>
            ) : (
              <>
                <span
                  aria-hidden
                  className="grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg"
                  style={{ background: "var(--gradient-accent)" }}
                >
                  <MessagesSquare className="h-7 w-7" strokeWidth={1.5} />
                </span>
                <span className="eyebrow mt-6 block text-body/60">FAQs</span>
                <MaskedHeading
                  as="h2"
                  text={heading}
                  className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
                />
              </>
            )}
            <div
              aria-hidden
              className="mt-6 h-1 w-16 rounded-full"
              style={{ background: "var(--gradient-accent)" }}
            />
          </div>
          {list}
        </div>
      ) : (
        <div className="mx-auto max-w-3xl">
          <span className="eyebrow text-body/60">FAQs</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          {list}
        </div>
      )}
    </section>
  );
}
