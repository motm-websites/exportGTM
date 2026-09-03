import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/Hero";
import { TrustStrip } from "@/components/sections/home/TrustStrip";
import { ProblemStatement } from "@/components/sections/home/ProblemStatement";
import { ServiceOverview } from "@/components/sections/home/ServiceOverview";
import { HowWeWork } from "@/components/sections/home/HowWeWork";
import { WhatSuccessLooksLike } from "@/components/sections/home/WhatSuccessLooksLike";
import { RegionsGrid } from "@/components/sections/home/RegionsGrid";
import { IndustriesGrid } from "@/components/sections/home/IndustriesGrid";
import { WhyExportGtm } from "@/components/sections/home/WhyExportGtm";
import { Proof } from "@/components/sections/home/Proof";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { ClosingCta } from "@/components/sections/home/ClosingCta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <ProblemStatement />
      <ServiceOverview />
      <HowWeWork />
      <WhatSuccessLooksLike />
      <RegionsGrid />
      <IndustriesGrid />
      <WhyExportGtm />
      <Proof />
      <Testimonials />
      <ClosingCta />
    </>
  );
}
