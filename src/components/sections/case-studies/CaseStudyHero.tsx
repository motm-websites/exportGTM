import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Clock, Globe2, Factory } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import type { CaseStudyContent } from "@/content/types";

export function CaseStudyHero({ study }: { study: CaseStudyContent }) {
  const meta = [
    { icon: Factory, label: "Industry", value: study.industry },
    { icon: Globe2, label: "Target market", value: study.targetCountry },
    ...(study.duration ? [{ icon: Clock, label: "Duration", value: study.duration }] : []),
  ];

  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-16 md:pb-24">
      <DriftingOrbs variant="hero" />
      <div className="absolute inset-0 bg-blueprint-grid-light opacity-40" aria-hidden />
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-16">
        <div>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-body/70 transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" />
            All case studies
          </Link>
          <span className="mt-6 block eyebrow text-gradient-accent">{study.clientLabel}</span>
          <MaskedHeading
            as="h1"
            variant="hero"
            text={study.h1}
            className="mt-4 font-display text-3xl font-semibold leading-[1.15] text-heading md:text-5xl"
          />
          <p className="mt-6 text-base text-body md:text-lg">{study.context}</p>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-black/10 pt-8 sm:grid-cols-3">
            {meta.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-accent/10 text-accent"
                >
                  <Icon className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <div>
                  <dt className="text-xs text-body/60">{label}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-heading">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.35)] sm:aspect-[4/3] lg:aspect-[4/5]">
          <Image
            src={study.image}
            alt={`${study.clientLabel} — ${study.industry}`}
            fill
            priority
            sizes="(min-width: 1024px) 440px, 100vw"
            className="object-cover"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent"
          />
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
            <span className="eyebrow text-white/70">Headline result</span>
            <p className="mt-2 font-display text-5xl font-semibold text-gradient-accent md:text-6xl">
              {study.headline.value}
            </p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/85">
              {study.headline.caption}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
