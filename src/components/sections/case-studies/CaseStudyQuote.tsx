import { Quote } from "lucide-react";
import { GsapReveal } from "@/components/animation/GsapReveal";
import type { Testimonial } from "@/content/types";

export function CaseStudyQuote({ quote }: { quote: Testimonial }) {
  return (
    <section className="px-6 py-20 md:py-28">
      <GsapReveal as="div" className="mx-auto max-w-2xl text-center">
        <Quote className="mx-auto h-7 w-7 text-accent" aria-hidden />
        <p className="mt-5 font-display text-xl font-medium leading-relaxed text-heading md:text-2xl">
          &ldquo;{quote.quote}&rdquo;
        </p>
        <span className="mt-6 block text-sm font-medium text-body/70">— {quote.attribution}</span>
      </GsapReveal>
    </section>
  );
}
