import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { caseStudies } from "@/content/caseStudies";

export const metadata: Metadata = {
  title: { absolute: "Export Case Studies for Indian Manufacturers | ExportGTM" },
  description:
    "See how Indian manufacturers built international buyer pipelines, distributor networks and export orders with ExportGTM.",
  alternates: { canonical: "/case-studies" },
};

const [featured, ...rest] = caseStudies;

export default function CaseStudiesPage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
      <DriftingOrbs variant="hero" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="CASE STUDIES"
          heading="Export case studies from Indian manufacturers"
          // shortcut: "Real engagements, real numbers, published with permission." is held back until
          // every listed case has permissioned figures.
          intro="Each case shows the challenge, what we did and what changed."
          as="h1"
        />

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <StaggerItem className="lg:col-span-2">
            <Card href={`/case-studies/${featured.slug}`} className="flex h-full flex-col justify-between">
              <div>
                <span className="eyebrow text-gradient-accent">Featured Case</span>
                <h2 className="mt-3 font-display text-2xl font-semibold text-heading">
                  {featured.clientLabel} — Export Expansion
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-body">
                  {featured.challenge}
                </p>
              </div>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
                {featured.outcomeStats.map((stat) => (
                  <li key={stat} className="flex items-center gap-2 text-sm font-medium text-heading">
                    <CheckCircle2 className="h-4 w-4 text-accent" />
                    {stat}
                  </li>
                ))}
              </ul>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                Read the full case <ArrowRight className="h-4 w-4" />
              </span>
            </Card>
          </StaggerItem>

          {rest.map((study) => (
            <StaggerItem key={study.slug}>
              <Card href={`/case-studies/${study.slug}`} className="flex h-full flex-col justify-between">
                <div>
                  <span className="eyebrow text-body/60">
                    {study.industry} · {study.targetCountry}
                  </span>
                  <h2 className="mt-3 font-display text-lg font-semibold text-heading">
                    {study.clientLabel}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {study.challenge.split("\n")[0]}
                  </p>
                </div>
                <ul className="mt-6 flex flex-col gap-2">
                  {study.outcomeStats.slice(0, 2).map((stat) => (
                    <li key={stat} className="flex items-start gap-2 text-xs font-medium text-heading">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      {stat}
                    </li>
                  ))}
                </ul>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Read the full case <ArrowRight className="h-4 w-4" />
                </span>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>

        <div className="mt-16 flex justify-center">
          <Button href="/contact">Schedule a Strategy Call</Button>
        </div>
      </div>
    </section>
  );
}
