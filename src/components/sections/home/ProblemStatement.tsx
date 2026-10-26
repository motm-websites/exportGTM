import { Handshake, Inbox, Swords, Target, CircleDot, Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { problemContent } from "@/content/homepage";

// Same order as the signal sentences: trade fair, inbound enquiry, competitor.
const signalIcons = [Handshake, Inbox, Swords];

export function ProblemStatement() {
  // Content is two paragraphs: the scattered signals, then the decision ExportGTM provides.
  const [signals, decision] = problemContent.paragraphs;
  // Split the first paragraph into sentences: the example signals, then the closing takeaway.
  const sentences = signals.split(/(?<=\.)\s+/);
  const takeaway = sentences.pop();

  return (
    <section className="border-b border-black/5 bg-white px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          variant="home"
          gradientWords={1}
          align="center"
          eyebrow={problemContent.eyebrow}
          heading={problemContent.heading}
        />

        <div className="relative mt-14">
          {/* Dashed line linking the signal cards on desktop */}
          <div
            aria-hidden
            className="absolute top-12 right-[16%] left-[16%] hidden border-t-2 border-dashed border-accent/25 md:block"
          />
          <StaggerGrid className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
            {sentences.map((sentence, i) => {
              const Icon = signalIcons[i] ?? CircleDot;
              return (
                <StaggerItem key={sentence}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-black/8 bg-white p-5 shadow-[0_12px_30px_-24px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/20 hover:shadow-[0_20px_40px_-24px_rgba(205,62,45,0.35)] md:flex-col md:items-center md:p-6 md:text-center">
                    <span
                      aria-hidden
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent/10 text-accent ring-8 ring-white md:h-12 md:w-12"
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.75} />
                    </span>
                    <p className="text-sm leading-relaxed text-body md:mt-4 md:text-base">{sentence}</p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>

        {takeaway && (
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl bg-accent/[0.06] px-6 py-6 text-center md:px-10">
            <Quote aria-hidden className="mx-auto h-6 w-6 text-accent" />
            <GsapReveal
              as="p"
              className="mt-3 font-display text-lg font-semibold leading-snug text-heading md:text-2xl"
            >
              {takeaway}
            </GsapReveal>
          </div>
        )}

        <div className="relative mx-auto mt-8 max-w-4xl overflow-hidden rounded-3xl bg-moment p-7 shadow-[0_30px_70px_-30px_rgba(205,62,45,0.5)] md:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
            style={{ background: "var(--gradient-accent)" }}
          />
          <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start">
            <span
              aria-hidden
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl text-white shadow-lg"
              style={{ background: "var(--gradient-accent)" }}
            >
              <Target className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <GsapReveal as="p" className="text-base leading-relaxed text-white/85 md:text-lg">
              {decision}
            </GsapReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
