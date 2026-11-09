import { Quote } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { testimonialsContent } from "@/content/homepage";
import { cn } from "@/lib/utils";

// "Auto Components Exporter" -> "AC"; quotes stay anonymous, so the badge shows the role, not a person.
const initials = (text: string) =>
  text
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

export function Testimonials() {
  const middle = Math.floor(testimonialsContent.testimonials.length / 2);

  return (
    <section className="bg-panel px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          variant="home"
          eyebrow={testimonialsContent.eyebrow}
          heading={testimonialsContent.heading}
        />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonialsContent.testimonials.map((t, i) => {
            const dark = i === middle;
            return (
              <StaggerItem key={t.attribution} className="h-full">
                <figure
                  className={cn(
                    "group relative flex h-full flex-col overflow-hidden rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1 md:p-8",
                    dark
                      ? "bg-moment text-white shadow-[0_30px_70px_-30px_rgba(205,62,45,0.5)] lg:-translate-y-4 lg:hover:-translate-y-5"
                      : "border border-black/8 bg-white shadow-[0_20px_50px_-32px_rgba(0,0,0,0.35)]"
                  )}
                >
                  {dark && (
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full opacity-30 blur-3xl"
                      style={{ background: "var(--gradient-accent)" }}
                    />
                  )}
                  <Quote
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute -right-4 -bottom-6 h-36 w-36 rotate-180",
                      dark ? "text-white/[0.05]" : "text-accent/[0.06]"
                    )}
                    strokeWidth={1}
                  />

                  <span
                    aria-hidden
                    className="relative grid h-11 w-11 place-items-center rounded-2xl text-white shadow-md"
                    style={{ background: "var(--gradient-accent)" }}
                  >
                    <Quote className="h-5 w-5" fill="currentColor" strokeWidth={0} />
                  </span>

                  <blockquote
                    className={cn(
                      "relative mt-6 flex-1 font-display text-base leading-snug font-medium md:text-lg",
                      dark ? "text-white" : "text-heading"
                    )}
                  >
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>

                  <figcaption
                    className={cn(
                      "relative mt-8 flex items-center gap-3 border-t pt-5",
                      dark ? "border-white/10" : "border-black/8"
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-xs font-bold",
                        dark ? "bg-white text-accent" : "bg-accent/10 text-accent"
                      )}
                    >
                      {initials(t.attribution)}
                    </span>
                    <span className={cn("text-[0.8125rem] font-semibold", dark ? "text-white/85" : "text-heading")}>
                      {t.attribution}
                    </span>
                  </figcaption>
                </figure>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
