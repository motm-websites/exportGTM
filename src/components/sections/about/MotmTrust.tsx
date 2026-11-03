import { Building2, Check, ShieldCheck } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";

interface Block {
  heading: string;
  body: string;
}

export function MotmTrust({
  motm,
  trust,
  pillars,
}: {
  motm: Block;
  trust: Block;
  pillars: string[];
}) {
  const iconClass = "grid h-12 w-12 place-items-center rounded-xl text-white shadow-md";
  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-5 lg:grid-cols-[2fr_3fr]">
        <div className="relative flex flex-col overflow-hidden rounded-3xl bg-moment p-8 text-white md:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
            style={{ background: "var(--gradient-accent)" }}
          />
          <span aria-hidden className={iconClass} style={{ background: "var(--gradient-accent)" }}>
            <Building2 className="h-6 w-6" strokeWidth={1.75} />
          </span>
          <span className="eyebrow relative mt-8 text-white/60">Who we are</span>
          <MaskedHeading
            as="h2"
            text={motm.heading}
            className="relative mt-3 font-display text-2xl font-semibold text-white md:text-3xl"
          />
          <GsapReveal as="p" className="relative mt-5 leading-relaxed text-white/75 md:text-lg">
            {motm.body}
          </GsapReveal>
        </div>

        <div className="flex flex-col rounded-3xl border border-black/8 bg-white p-8 md:p-10">
          <span aria-hidden className={iconClass} style={{ background: "var(--gradient-accent)" }}>
            <ShieldCheck className="h-6 w-6" strokeWidth={1.75} />
          </span>
          <span className="eyebrow mt-8 text-accent">Our standard</span>
          <MaskedHeading
            as="h2"
            text={trust.heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
          <GsapReveal as="p" className="mt-5 leading-relaxed text-body md:text-lg">
            {trust.body}
          </GsapReveal>
          <ul className="mt-8 grid gap-3 border-t border-black/8 pt-8 sm:grid-cols-3">
            {pillars.map((p) => (
              <li
                key={p}
                className="flex items-center gap-2.5 rounded-xl bg-panel px-4 py-3 font-display text-sm font-semibold text-heading"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent/10 text-accent">
                  <Check aria-hidden className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
