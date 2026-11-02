import Link from "next/link";
import { ArrowRight, Check, UsersRound, X } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { GsapReveal } from "@/components/animation/GsapReveal";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import type { ServiceContent } from "@/content/services";

export function WhoThisIsFor({
  heading,
  body,
  tone = "default",
  fit,
}: {
  heading: string;
  body: string;
  tone?: "default" | "panel";
  fit?: ServiceContent["framework"]["fit"];
}) {
  if (fit) {
    return (
      <section
        className="relative overflow-hidden py-20 md:py-28"
        style={{
          background:
            "linear-gradient(180deg, rgb(205 62 45 / 0.07) 0%, rgb(226 108 73 / 0.04) 100%)",
        }}
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage: "radial-gradient(rgb(205 62 45 / 0.12) 1px, transparent 1px)",
            backgroundSize: "22px 22px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span
              aria-hidden
              className="mx-auto grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg"
              style={{ background: "var(--gradient-accent)" }}
            >
              <UsersRound className="h-7 w-7" strokeWidth={1.5} />
            </span>
            <MaskedHeading
              as="h2"
              text={heading}
              className="mt-5 font-display text-2xl font-semibold text-heading md:text-3xl"
            />
            <p className="mt-4 text-body">A quick check before you start, so the work fits where you are.</p>
          </div>

          <StaggerGrid className="mt-12 grid gap-5 lg:grid-cols-[3fr_2fr]">
            <StaggerItem className="h-full">
              <div className="relative h-full overflow-hidden rounded-2xl border border-accent/20 bg-white p-7 shadow-md md:p-9">
                <span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1"
                  style={{ background: "var(--gradient-accent)" }}
                />
                <span className="eyebrow text-accent">A good fit if you are</span>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {fit.good.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden
                        className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white"
                        style={{ background: "var(--gradient-accent)" }}
                      >
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="font-medium leading-snug text-heading">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>

            <StaggerItem className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-black/8 bg-white/70 p-7 backdrop-blur-sm md:p-9">
                <span className="eyebrow text-body/60">{fit.notFitLabel ?? "Not the right fit if"}</span>
                <p className="mt-6 flex flex-1 items-start gap-3 leading-relaxed text-body">
                  <span
                    aria-hidden
                    className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-black/8 text-body/70"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  {fit.notFit}
                </p>
                <Link
                  href={fit.alternative.href}
                  className="group mt-6 inline-flex items-center gap-2 self-start rounded-full border border-accent/30 px-5 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-accent hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-accent/30"
                >
                  {fit.alternative.label}
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>
    );
  }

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
