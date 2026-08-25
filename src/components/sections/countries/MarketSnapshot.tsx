import { AlertTriangle } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";

export function MarketSnapshot({
  body,
  verifyNote,
  heading = "What to Weigh Before You Commit",
}: {
  body: string;
  verifyNote: string;
  heading?: string;
}) {
  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-3xl">
        <span className="eyebrow text-body/60">Market Snapshot</span>
        <MaskedHeading
          as="h2"
          text={heading}
          className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
        />
        <GsapReveal
          as="p"
          className="mt-6 whitespace-pre-line text-base leading-relaxed text-body md:text-lg"
        >
          {body}
        </GsapReveal>

        <div className="mt-8 flex gap-3 rounded-2xl border border-accent/20 bg-white p-5">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <p className="text-sm leading-relaxed text-body">
            <strong className="text-heading">Verify before relying on this:</strong> {verifyNote}
          </p>
        </div>
      </div>
    </section>
  );
}
