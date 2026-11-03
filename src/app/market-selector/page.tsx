import type { Metadata } from "next";
import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Coins,
  Gauge,
  Globe2,
  MapPin,
  Mountain,
  Package,
  Route,
  ShieldCheck,
  Split,
  Swords,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { IndustriesOpportunity } from "@/components/sections/countries/IndustriesOpportunity";
import { BuyerCriteria } from "@/components/sections/regions/BuyerCriteria";
import { Button } from "@/components/ui/Button";
import { MarketSelectorHero } from "@/components/sections/market-selector/MarketSelectorHero";
import { JsonLd } from "@/components/seo/JsonLd";
import { marketSelectorContent as content } from "@/content/marketSelector";
import { siteMeta } from "@/content/site";
import { regions } from "@/content/regions";

const scoringIcons = [TrendingUp, UsersRound, Route, Swords, ShieldCheck, Mountain];

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: "/market-selector" },
};

export default function MarketSelectorPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: content.h1,
          url: `${siteMeta.url}/market-selector`,
        }}
      />

      <MarketSelectorHero
        eyebrow={content.eyebrow}
        h1={content.h1}
        intro={content.intro}
        primaryCtaLabel={content.primaryCtaLabel}
        secondaryCtaLabel={content.secondaryCtaLabel}
        regions={regions.map((r) => r.name)}
        // Icons follow the content.scoring order (same as the Scoring Framework section).
        dimensions={content.scoring.map((row, i) => ({ title: row.dimension, icon: scoringIcons[i] }))}
        questions={content.ask}
      />

      <IndustriesOpportunity
        countryName=""
        heading={content.askHeading}
        eyebrow="Inputs"
        intro={`${content.ask.length} questions about your product, capacity and growth goals.`}
        industries={content.ask}
        // Icons follow the content.ask order.
        icons={[Package, Globe2, TrendingUp, Coins, Gauge, MapPin, BadgeCheck, Split, CalendarClock]}
      />

      <BuyerCriteria
        heading={content.scoringHeading}
        eyebrow="Framework"
        intro={`Each region is scored on ${content.scoring.length} dimensions, each answering one practical question.`}
        items={content.scoring.map((row) => ({ title: row.dimension, description: row.question }))}
        // Icons follow the content.scoring order.
        icons={scoringIcons}
      />

      <section className="relative overflow-hidden px-6 py-24 md:py-32">
        <DriftingOrbs variant="cta" />
        <div className="relative mx-auto max-w-2xl text-center">
          <MaskedHeading
            as="h2"
            variant="hero"
            text="Ready to Find Out Where You Stand?"
            className="mx-auto font-display text-2xl font-semibold text-heading md:text-4xl"
          />
          <p className="mx-auto mt-5 max-w-lg text-base text-body md:text-lg">
            Tell us about your product, export experience and growth goals — we&apos;ll score your
            export-market readiness and tell you honestly where your next commercial investment
            deserves deeper research.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <Button href="/contact">
              {content.primaryCtaLabel}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button href="/contact" variant="secondary">
              {content.secondaryCtaLabel}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
