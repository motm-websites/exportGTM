import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";

export function MeasureFunnel({
  heading,
  intro,
  metrics,
}: {
  heading: string;
  intro: string;
  metrics: string[];
}) {
  const last = Math.max(metrics.length - 1, 1);
  return (
    <section className="relative overflow-hidden bg-moment px-6 py-20 text-white md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full opacity-20 blur-3xl"
        style={{ background: "var(--gradient-accent)" }}
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div>
          <span className="eyebrow text-white/60">Results</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-white md:text-3xl"
          />
          <p className="mt-4 leading-relaxed text-white/70">{intro}</p>
        </div>

        <StaggerGrid className="flex flex-col items-center gap-2" staggerDelay={0.07}>
          {metrics.map((m, i) => (
            <StaggerItem
              key={m}
              className="w-full"
            >
              <div
                className="mx-auto flex items-center gap-4 rounded-xl px-4 py-3 md:px-5"
                // Each stage narrows a little, like a pipeline funnel.
                style={{
                  width: `${100 - (i / last) * 40}%`,
                  background: `linear-gradient(90deg, rgb(205 62 45 / ${0.25 + (i / last) * 0.6}), rgb(226 108 73 / ${0.2 + (i / last) * 0.6}))`,
                }}
              >
                <span className="font-display text-xs font-semibold tabular-nums text-white/60">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-medium text-white first-letter:uppercase md:text-base">{m}</span>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

export function FindUs({
  heading,
  address,
  phones,
}: {
  heading: string;
  address: string;
  phones: string[];
}) {
  const cardClass =
    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-black/8 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/25 hover:shadow-lg md:p-8";
  const iconClass = "grid h-12 w-12 place-items-center rounded-xl text-white shadow-md";
  return (
    <section className="bg-panel px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="eyebrow text-body/60">Contact</span>
          <MaskedHeading
            as="h2"
            text={heading}
            className="mt-3 font-display text-2xl font-semibold text-heading md:text-3xl"
          />
        </div>

        <address className="mt-12 grid gap-5 not-italic md:grid-cols-[3fr_2fr]">
          <div className={cardClass}>
            <span aria-hidden className={iconClass} style={{ background: "var(--gradient-accent)" }}>
              <MapPin className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <span className="eyebrow mt-6 block text-accent">Office</span>
            <p className="mt-2 flex-1 leading-relaxed text-heading md:text-lg">{address}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-accent hover:underline"
            >
              Get directions
              <ArrowUpRight aria-hidden className="h-4 w-4" />
            </a>
          </div>

          <div className={cardClass}>
            <span aria-hidden className={iconClass} style={{ background: "var(--gradient-accent)" }}>
              <Phone className="h-6 w-6" strokeWidth={1.75} />
            </span>
            <span className="eyebrow mt-6 block text-accent">Phone</span>
            <div className="mt-2 flex flex-1 flex-col gap-2">
              {phones.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="font-display text-xl font-semibold text-heading transition-colors hover:text-accent md:text-2xl"
                >
                  {phone}
                </a>
              ))}
            </div>
            <span className="mt-6 text-sm text-body">Tap the number to call.</span>
          </div>
        </address>
      </div>
    </section>
  );
}
