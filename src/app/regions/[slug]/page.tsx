import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  BadgeCheck,
  Handshake,
  Boxes,
  Gauge,
  ListOrdered,
  SlidersHorizontal,
  Crosshair,
  Globe2,
  LayoutGrid,
  Split,
  CircuitBoard,
  Package,
  Building2,
  Calculator,
  ClipboardCheck,
  Timer,
  ClipboardList,
  FileCheck2,
  Hourglass,
  Network,
  Swords,
  Car,
  Cog,
  Cpu,
  Droplets,
  Factory,
  HardHat,
  Microscope,
  Ruler,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { RegionHero } from "@/components/sections/regions/RegionHero";
import { RegionalFramework } from "@/components/sections/regions/RegionalFramework";
import { RegionClosingCta } from "@/components/sections/regions/RegionClosingCta";
import { RegionHelp } from "@/components/sections/regions/RegionHelp";
import { RegionSnapshot } from "@/components/sections/regions/RegionSnapshot";
import { BuyerCriteria } from "@/components/sections/regions/BuyerCriteria";
import { RegionCompliance } from "@/components/sections/regions/RegionCompliance";
import { IndustriesOpportunity } from "@/components/sections/countries/IndustriesOpportunity";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { WhatThisCovers } from "@/components/sections/services/WhatThisCovers";
import { JsonLd } from "@/components/seo/JsonLd";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { regions, regionFullContent, countryPages } from "@/content/regions";
import { siteMeta } from "@/content/site";

// Sector tile icons per region, in the same order as that region's whereFit list.
const whereFitIcons: Record<string, LucideIcon[]> = {
  "middle-east-gcc": [Factory, Cog, Cpu, Droplets, HardHat, Zap],
  europe: [Ruler, Factory, Car, Cpu, Boxes, Microscope],
  "north-america": [Cog, Wrench, Factory, Cpu, Boxes, HardHat],
  "southeast-asia": [Factory, Cog, Zap, CircuitBoard, Package, Cpu],
  "asia-pacific": [Ruler, Factory, SlidersHorizontal, CircuitBoard, Wrench, Cpu],
  africa: [Factory, Cog, Zap, Droplets, HardHat, Cpu],
};

// Buyer-criteria icons per region, in the same order as buyerEvaluationCards (GCC uses the defaults).
const buyerCriteriaIcons: Record<string, LucideIcon[]> = {
  europe: [ClipboardList, Hourglass, FileCheck2, Swords, Network],
  "north-america": [ClipboardCheck, Timer, Building2, Network, Calculator],
  "southeast-asia": [LayoutGrid, Split, Globe2, Timer, Crosshair],
  "asia-pacific": [Gauge, Factory, BadgeCheck, Network, ListOrdered],
  africa: [Network, ClipboardList, Wrench, Handshake, ListOrdered],
};

export function generateStaticParams() {
  return regions.map((r) => ({ slug: r.slug }));
}

function getRegion(slug: string) {
  return regions.find((r) => r.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) return {};

  const full = regionFullContent[slug];
  return {
    title: { absolute: full.metaTitle },
    description: full.metaDescription,
    alternates: { canonical: `/regions/${slug}` },
  };
}

export default async function RegionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const region = getRegion(slug);
  if (!region) notFound();

  const full = regionFullContent[slug];

  // Country pages appear here once marked live in countryPages.
  const liveCountries = countryPages
    .filter((c) => c.region === slug && c.live)
    .map((c) => ({ label: c.name, href: c.href }));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: full.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: full.h1,
          url: `${siteMeta.url}/regions/${slug}`,
          isPartOf: { "@type": "CollectionPage", url: `${siteMeta.url}/regions` },
        }}
      />
      <RegionHero region={region} content={full} criteriaIcons={buyerCriteriaIcons[slug]} />
      {full.countrySnapshot && (
        full.countrySnapshot.some((c) => c.points) ? (
          <RegionSnapshot
            heading="Country snapshot"
            intro={full.countrySnapshotIntro}
            countries={full.countrySnapshot}
          />
        ) : (
          <WhatThisCovers features={full.countrySnapshot} heading="Country snapshot" tone="panel" />
        )
      )}
      <IndustriesOpportunity
        countryName={region.name}
        industries={full.whereFit}
        heading="Where Indian B2B Companies Can Fit"
        intro={full.whereFitIntro}
        icons={whereFitIcons[slug]}
      />
      {full.buyerEvaluationCards ? (
        <BuyerCriteria
          heading={full.buyerEvaluationHeading ?? "What Buyers in This Region Typically Evaluate"}
          intro={full.buyerEvaluationIntro}
          items={full.buyerEvaluationCards}
          icons={buyerCriteriaIcons[slug]}
        />
      ) : (
        <IndustriesOpportunity
          countryName={region.name}
          industries={full.buyerEvaluation}
          heading={full.buyerEvaluationHeading ?? "What Buyers in This Region Typically Evaluate"}
        />
      )}
      {full.compliance &&
        (full.compliance.stages ? (
          <RegionCompliance
            heading={full.compliance.heading}
            body={full.compliance.body}
            stages={full.compliance.stages}
          />
        ) : (
          <ProseBlock heading={full.compliance.heading} body={full.compliance.body} tone="panel" />
        ))}
      {full.howWeHelpDetail ? (
        <RegionHelp heading="How ExportGTM Helps" detail={full.howWeHelpDetail} />
      ) : (
        <ProseBlock
          heading="How ExportGTM Helps"
          body={full.howWeHelp}
          tone={full.compliance ? "default" : "panel"}
        />
      )}
      <RegionalFramework variant="cards" />
      <FaqAccordion
        faqs={full.faqs}
        tone="panel"
        variant="split"
        answersInHtml={slug === "middle-east-gcc"}
      />
      {liveCountries.length > 0 && (
        <RelatedLinks heading={`Countries in ${region.name}`} links={liveCountries} />
      )}
      <RegionClosingCta regionName={region.name} ctaLabel={full.ctaLabel} />
    </>
  );
}
