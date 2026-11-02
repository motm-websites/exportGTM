import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ClipboardList,
  Compass,
  Copy,
  EyeOff,
  Hourglass,
  ListX,
  Tent,
  TrendingDown,
  Cog,
  Droplets,
  Factory,
  HardHat,
  Network,
  Package,
  UserCog,
  Warehouse,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { IndustryHero } from "@/components/sections/industries/IndustryHero";
import { CategoryApproach } from "@/components/sections/industries/CategoryApproach";
import { IndustryClosingCta } from "@/components/sections/industries/IndustryClosingCta";
import { IndustriesOpportunity } from "@/components/sections/countries/IndustriesOpportunity";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { BuyerCriteria } from "@/components/sections/regions/BuyerCriteria";
import { RegionalOpportunities } from "@/components/sections/industries/RegionalOpportunities";
import { BuyerSegments } from "@/components/sections/industries/BuyerSegments";
import { WhatThisCovers } from "@/components/sections/services/WhatThisCovers";
import { RelatedLinks } from "@/components/sections/services/RelatedLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { industries, industryFullContent, regionalOpportunityCards } from "@/content/industries";
import { siteMeta } from "@/content/site";

const icons: Record<string, LucideIcon> = { Factory, Cog, Wrench, Zap, Droplets, Package };

// Buyer-segment icons per industry, in the same order as buyerSegments.items.
const buyerSegmentIcons: Record<string, LucideIcon[]> = {
  "pumps-valves-fluid-handling": [Factory, HardHat, Warehouse, Droplets],
};

// Problem-card icons for industries with their own whatWeSolve list; others use sharedProblemIcons.
const sharedProblemIcons = [Compass, Tent, TrendingDown, ListX, Copy, Hourglass, EyeOff];
const problemIcons: Record<string, LucideIcon[]> = {
  "pumps-valves-fluid-handling": [Compass, Tent, ListX, Copy, Hourglass, EyeOff],
};

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};

  const full = industryFullContent[slug];
  return {
    title: { absolute: full.metaTitle },
    description: full.metaDescription,
    alternates: { canonical: `/industries/${slug}` },
  };
}

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const full = industryFullContent[slug];
  const Icon = icons[industry.iconName] ?? Factory;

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
          url: `${siteMeta.url}/industries/${slug}`,
          isPartOf: { "@type": "CollectionPage", url: `${siteMeta.url}/industries` },
        }}
      />
      <IndustryHero name={industry.name} icon={Icon} content={full} />
      {full.buyerSegments ? (
        full.buyerSegments.items.some((s) => s.checks) ? (
          <BuyerSegments
            heading={full.buyerSegments.heading}
            intro={full.buyerSegments.intro}
            items={full.buyerSegments.items}
            icons={buyerSegmentIcons[slug]}
          />
        ) : (
          <WhatThisCovers features={full.buyerSegments.items} heading={full.buyerSegments.heading} />
        )
      ) : (
        <IndustriesOpportunity
          countryName={industry.name}
          industries={full.whoWeTarget}
          heading="Who We Target"
          eyebrow="Buyer groups"
          intro="The buyer groups we map and reach for Indian manufacturers."
          // Icons follow the shared whoWeTarget order.
          icons={[Factory, Network, HardHat, Cog, ClipboardList, UserCog, Wrench]}
        />
      )}
      {full.regionLinks && (
        <RelatedLinks
          links={full.regionLinks.links}
          heading={full.regionLinks.heading}
          eyebrow="Priority regions"
          variant="cards"
          tone="panel"
        />
      )}
      <BuyerCriteria
        heading={full.problemsHeading ?? "What We Solve"}
        eyebrow="Common problems"
        intro={full.problemsIntro ?? "Export problems we help Indian manufacturers fix."}
        items={full.whatWeSolve.map((title) => ({ title: title.replace(/\.$/, "") }))}
        icons={problemIcons[slug] ?? sharedProblemIcons}
      />
      <CategoryApproach variant="zigzag" />
      {!full.regionLinks && (
        <RegionalOpportunities
          intro={regionalOpportunityCards.intro}
          factors={regionalOpportunityCards.factors}
        />
      )}
      <FaqAccordion
        faqs={full.faqs}
        answersInHtml={full.faqAnswersInHtml}
        variant="split"
      />
      <IndustryClosingCta industryName={industry.name} ctaLabel={full.ctaLabel} />
    </>
  );
}
