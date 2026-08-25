import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StubPageTemplate } from "@/components/sections/shared/StubPageTemplate";
import { CountryHero } from "@/components/sections/countries/CountryHero";
import { MarketSnapshot } from "@/components/sections/countries/MarketSnapshot";
import { IndustriesOpportunity } from "@/components/sections/countries/IndustriesOpportunity";
import { CountryClosingCta } from "@/components/sections/countries/CountryClosingCta";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { CertificationSnapshot } from "@/components/sections/industries/CertificationSnapshot";
import { JsonLd } from "@/components/seo/JsonLd";
import { countries, countryFullContent } from "@/content/countries";

export function generateStaticParams() {
  return countries.map((c) => ({ slug: c.slug }));
}

function getCountry(slug: string) {
  return countries.find((c) => c.slug === slug);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) return {};

  const full = countryFullContent[slug];
  if (full) {
    return {
      title: { absolute: full.metaTitle },
      description: full.metaDescription,
      alternates: { canonical: `/countries/${slug}` },
    };
  }

  return {
    title: { absolute: `Export to ${country.name} from India | Market Entry Guide — ExportGTM` },
    description: `What Indian exporters need to know about entering ${country.name} — market opportunity, requirements, and buyer landscape.`,
    alternates: { canonical: `/countries/${slug}` },
  };
}

export default async function CountryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const country = getCountry(slug);
  if (!country) notFound();

  const full = countryFullContent[slug];

  if (full) {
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
        <CountryHero country={country} content={full} />
        {full.sections?.map((section, i) => (
          <ProseBlock
            key={section.heading}
            heading={section.heading}
            body={section.body}
            tone={i % 2 === 0 ? "default" : "panel"}
          />
        ))}
        <MarketSnapshot
          body={full.marketSnapshot}
          verifyNote={full.verifyNote}
          heading={full.marketSnapshotHeading}
        />
        {full.certifications && (
          <CertificationSnapshot
            certifications={full.certifications}
            verifyNote={full.certificationsVerifyNote ?? full.verifyNote}
            heading={full.certificationsHeading}
            eyebrow="Compliance"
          />
        )}
        <IndustriesOpportunity
          countryName={country.name}
          industries={full.industries}
          heading={full.industriesHeading}
        />
        <ProseBlock
          heading={full.howWeHelpHeading ?? `How We Help You Enter ${country.name}`}
          body={full.howWeHelp}
          tone="panel"
        />
        <FaqAccordion faqs={full.faqs} />
        <CountryClosingCta countryName={country.name} ctaLabel={full.ctaLabel} />
      </>
    );
  }

  return (
    <StubPageTemplate
      content={{
        eyebrow: country.name.toUpperCase(),
        heading: `Export to ${country.name} from India: Market Guide, Requirements & Opportunity`,
        paragraph: `${country.snapshot} Our full ${country.name} market guide — demand, regulatory requirements, and buyer landscape — is being verified before publishing. Schedule a call and we'll walk you through what we already know about this market.`,
        metaTitle: "",
        metaDescription: "",
      }}
    />
  );
}
