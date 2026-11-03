import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { Button } from "@/components/ui/Button";
import { HomeEyebrow } from "@/components/ui/SectionHeading";
import type { ServiceContent } from "@/content/services";

type HeroExtras = {
  secondaryCta: { label: string; href: string };
  stats: { value: string; label: string }[];
  badge: { title: string; items: string[] };
  link?: { label: string; href: string };
};

export function ServiceHero({
  service,
  extras,
  headingLeadWords,
  ctaNote,
}: {
  service: ServiceContent;
  extras?: HeroExtras;
  /** Split the H1: first N words in gradient on their own, larger line. */
  headingLeadWords?: number;
  /** Small line under the primary CTA (default hero only). */
  ctaNote?: string;
}) {
  if (extras) {
    const [lead, ...rest] = service.intro.split("\n\n");
    return (
      <section
        className="relative overflow-hidden border-b border-black/5 pt-32 pb-20 md:pb-24"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 85% 20%, rgba(205,62,45,0.12), transparent 60%), linear-gradient(180deg, var(--color-panel) 0%, #ffffff 100%)",
        }}
      >
        <DriftingOrbs variant="hero" />
        <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <HomeEyebrow>{service.eyebrow}</HomeEyebrow>
            <MaskedHeading
              as="h1"
              variant="hero"
              text={service.h1}
              gradientWords={2}
              className="mt-5 font-display text-[1.75rem] font-semibold leading-[1.12] tracking-tight text-heading sm:text-[2rem] md:text-[2.625rem]"
            />
            <p className="mt-6 border-l-2 border-accent/40 pl-4 text-base font-medium leading-relaxed text-heading md:text-lg">
              {lead}
            </p>
            {rest.map((para) => (
              <p key={para} className="mt-4 text-[0.9375rem] leading-relaxed text-body md:text-base">
                {para}
              </p>
            ))}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={service.ctaHref} trackEvent={service.ctaEvent}>
                {service.ctaLabel}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button href={extras.secondaryCta.href} variant="secondary">
                {extras.secondaryCta.label}
              </Button>
            </div>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-black/8 pt-6">
              {extras.stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-semibold text-gradient-accent md:text-3xl">
                    {stat.value}
                  </dd>
                  <dd className="mt-1 text-xs leading-snug text-body md:text-sm">{stat.label}</dd>
                </div>
              ))}
            </dl>
            {extras.link && (
              <Link
                href={extras.link.href}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline"
              >
                {extras.link.label}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            )}
          </div>

          <div className="relative pb-10 lg:pb-0">
            <div
              aria-hidden
              className="absolute -right-3 -bottom-3 h-full w-full rounded-3xl opacity-20"
              style={{ background: "var(--gradient-accent)" }}
            />
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl shadow-[0_24px_70px_-28px_rgba(0,0,0,0.3)] sm:aspect-[4/3] lg:aspect-[4/5]">
              <Image
                src={`/images/services/${service.slug}.jpg`}
                alt=""
                fill
                priority
                sizes="(min-width: 1152px) 520px, (min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            <div className="absolute -bottom-2 left-4 w-[min(17rem,85%)] rounded-2xl border border-white/60 bg-white/90 p-5 shadow-xl backdrop-blur-md sm:left-6 lg:-left-10 lg:bottom-8">
              <span className="eyebrow block text-accent">{extras.badge.title}</span>
              <ul className="mt-3 space-y-2">
                {extras.badge.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-heading">
                    <span
                      aria-hidden
                      className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-white"
                      style={{ background: "var(--gradient-accent)" }}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className="relative overflow-hidden border-b border-black/5 pt-32 pb-20"
      style={{
        background:
          "linear-gradient(160deg, var(--color-panel) 35%, rgba(205,62,45,0.09) 100%)",
      }}
    >
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="max-w-3xl">
          <span className="eyebrow text-body/60">{service.eyebrow}</span>
          <MaskedHeading
            as="h1"
            variant="hero"
            text={service.h1}
            leadWords={headingLeadWords}
            className={
              headingLeadWords
                ? "mt-4 font-display text-[1.75rem] font-bold leading-[1.15] tracking-tight text-heading sm:text-[2rem] md:text-[2.5rem]"
                : "mt-4 font-display text-[1.75rem] font-semibold leading-[1.2] text-heading sm:text-3xl md:text-4xl"
            }
          />
          <p className="mt-6 text-[0.9375rem] leading-relaxed text-body md:text-base">{service.intro}</p>
          <div className="mt-8">
            <Button href={service.ctaHref} trackEvent={service.ctaEvent}>
              {service.ctaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            {ctaNote && <p className="mt-3 text-sm text-body/70">{ctaNote}</p>}
          </div>
        </div>
        <div className="relative">
          <div
            aria-hidden
            className="absolute -right-3 -bottom-3 h-full w-full rounded-3xl opacity-20"
            style={{ background: "var(--gradient-accent)" }}
          />
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-[0_20px_60px_-28px_rgba(0,0,0,0.18)]">
            <Image
              src={`/images/services/${service.slug}.jpg`}
              alt=""
              fill
              priority
              sizes="(min-width: 1152px) 544px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
