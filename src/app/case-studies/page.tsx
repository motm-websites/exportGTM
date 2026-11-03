import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { CaseStudyClosingCta } from "@/components/sections/case-studies/CaseStudyClosingCta";
import { caseStudies } from "@/content/caseStudies";

export const metadata: Metadata = {
  title: { absolute: "Export Case Studies for Indian Manufacturers | ExportGTM" },
  description:
    "See how Indian manufacturers built international buyer pipelines, distributor networks and export orders with ExportGTM.",
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
        <DriftingOrbs variant="hero" />
        <div className="relative mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="CASE STUDIES"
            heading="Export case studies from Indian manufacturers"
            intro="Four export engagements across pumps, precision components, valves and automation — each showing the challenge, what we did and what changed."
            as="h1"
          />

          <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {caseStudies.map((study) => (
              <StaggerItem key={study.slug}>
                <Card
                  href={`/case-studies/${study.slug}`}
                  className="group flex h-full flex-col p-0"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={study.image}
                      alt={`${study.clientLabel} — ${study.targetCountry} export case study`}
                      fill
                      sizes="(min-width: 768px) 560px, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-7 md:p-8">
                    <span className="eyebrow text-body/60">
                      {study.industry} · {study.targetCountry}
                    </span>
                    <p className="mt-5 font-display text-4xl font-semibold text-gradient-accent md:text-5xl">
                      {study.headline.value}
                    </p>
                    <p className="mt-2 text-sm text-body">{study.headline.caption}</p>
                    <h2 className="mt-6 border-t border-heading/10 pt-6 font-display text-xl font-semibold leading-snug text-heading">
                      {study.h1}
                    </h2>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-accent">
                      Read full case
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>
      <CaseStudyClosingCta />
    </>
  );
}
