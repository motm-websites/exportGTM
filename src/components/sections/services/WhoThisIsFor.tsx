import { UsersRound } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";

export function WhoThisIsFor({
  heading,
  body,
  tone = "default",
}: {
  heading: string;
  body: string;
  tone?: "default" | "panel";
}) {
  return (
    <section className={tone === "panel" ? "bg-panel py-20 md:py-28" : "py-20 md:py-28"}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="premium-card relative overflow-hidden p-6 sm:p-8 md:p-12">
          <div
            aria-hidden
            className="absolute inset-x-0 top-0 h-1"
            style={{ background: "var(--gradient-accent)" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-10 blur-3xl"
            style={{ background: "var(--gradient-accent)" }}
          />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
            <span
              className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl text-white shadow-lg"
              style={{ background: "var(--gradient-accent)" }}
            >
              <UsersRound aria-hidden className="h-8 w-8" strokeWidth={1.5} />
            </span>
            <div>
              <MaskedHeading
                as="h2"
                text={heading}
                className="font-display text-2xl font-semibold text-heading md:text-3xl"
              />
              <GsapReveal
                as="p"
                className="mt-5 max-w-3xl whitespace-pre-line border-l-2 border-accent/30 pl-5 text-base leading-relaxed text-body md:text-xl"
              >
                {body}
              </GsapReveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
