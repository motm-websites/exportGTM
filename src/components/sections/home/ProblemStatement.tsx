import { CheckCircle2, CircleDot, Globe2, Handshake, Inbox, Quote, Search, Store } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { problemContent } from "@/content/homepage";
import { cn } from "@/lib/utils";

// Same order as problemContent.quotes: enquiries, trade fair, country, distributors, buyers.
const quoteIcons = [Inbox, Handshake, Globe2, Store, Search];

/** The quotes read as a chat: manufacturers speak, ExportGTM replies last. */
export function ProblemStatement() {
  const { quotes, takeaway } = problemContent;

  return (
    <section className="relative overflow-hidden border-b border-black/5 bg-white px-6 py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full opacity-10 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-[2fr_3fr] lg:items-center lg:gap-20">
        <div className="relative">
          <Quote
            aria-hidden
            className="pointer-events-none absolute -top-10 -left-4 h-40 w-40 text-accent/[0.06] md:h-52 md:w-52"
            strokeWidth={1}
          />
          <div className="relative">
            <SectionHeading
              variant="home"
              gradientWords={1}
              eyebrow={problemContent.eyebrow}
              heading={problemContent.heading}
              intro={problemContent.intro}
            />
          </div>
        </div>

        <StaggerGrid className="flex flex-col gap-3" staggerDelay={0.08}>
          {quotes.map((quote, i) => {
            const Icon = quoteIcons[i] ?? CircleDot;
            const right = i % 2 === 1;
            return (
              <StaggerItem key={quote} className={cn("max-w-[92%] sm:max-w-md", right ? "self-end" : "self-start")}>
                <div
                  className={cn(
                    "flex items-start gap-3 rounded-2xl border border-black/8 bg-panel px-4 py-3.5 shadow-[0_12px_30px_-26px_rgba(0,0,0,0.35)] md:px-5 md:py-4",
                    right ? "rounded-br-md" : "rounded-bl-md"
                  )}
                >
                  <span
                    aria-hidden
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-accent shadow-sm"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <p className="pt-1.5 text-sm leading-relaxed text-heading md:text-base">&ldquo;{quote}&rdquo;</p>
                </div>
              </StaggerItem>
            );
          })}

          {takeaway && (
            <StaggerItem className="mt-3 max-w-[92%] self-end sm:max-w-md">
              <div
                className="rounded-2xl rounded-br-md px-5 py-4 text-white shadow-[0_20px_40px_-20px_rgba(205,62,45,0.6)] md:px-6 md:py-5"
                style={{ background: "var(--gradient-accent)" }}
              >
                <span className="eyebrow text-white/80">ExportGTM</span>
                <p className="mt-1.5 flex items-start gap-2.5 font-display text-lg font-semibold leading-snug md:text-xl">
                  <CheckCircle2 aria-hidden className="mt-0.5 h-5 w-5 shrink-0" strokeWidth={2} />
                  {takeaway}
                </p>
              </div>
            </StaggerItem>
          )}
        </StaggerGrid>
      </div>
    </section>
  );
}
