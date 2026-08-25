import type { Metadata } from "next";
import { Hero } from "@/components/sections/home/Hero";
import { TrustStrip } from "@/components/sections/home/TrustStrip";
import { ServiceOverview } from "@/components/sections/home/ServiceOverview";
import { HowWeWork } from "@/components/sections/home/HowWeWork";
import { CountriesGrid } from "@/components/sections/home/CountriesGrid";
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
      <ServiceOverview />
      <HowWeWork />
      <CountriesGrid />
      <IndustriesGrid />
      <WhyExportGtm />
      <Proof />
      <Testimonials />
      <ClosingCta />
    </>
  );
}
