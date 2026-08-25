import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cog, Shirt, Pill, Factory, FlaskConical, Wheat, type LucideIcon } from "lucide-react";
import { StubPageTemplate } from "@/components/sections/shared/StubPageTemplate";
import { IndustryHero } from "@/components/sections/industries/IndustryHero";
import { CertificationSnapshot } from "@/components/sections/industries/CertificationSnapshot";
import { IndustryClosingCta } from "@/components/sections/industries/IndustryClosingCta";
import { ProseBlock } from "@/components/sections/services/ProseBlock";
import { FaqAccordion } from "@/components/sections/services/FaqAccordion";
import { JsonLd } from "@/components/seo/JsonLd";
import { industries, industryFullContent } from "@/content/industries";

const icons: Record<string, LucideIcon> = { Cog, Shirt, Pill, Factory, FlaskConical, Wheat };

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
  if (full) {
    return {
      title: { absolute: full.metaTitle },
      description: full.metaDescription,
      alternates: { canonical: `/industries/${slug}` },
    };
  }

  return {
    title: { absolute: `Export ${industry.name} from India | Global Buyer Guide — ExportGTM` },
    description: `Helping Indian ${industry.name.toLowerCase()} companies find overseas buyers and enter new export markets.`,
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

  if (full) {
    const Icon = icons[industry.iconName] ?? Cog;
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
        <IndustryHero name={industry.name} icon={Icon} content={full} />
        <CertificationSnapshot certifications={full.certifications} verifyNote={full.verifyNote} />
        <ProseBlock heading={`How We Help ${industry.name} Companies Export`} body={full.howWeHelp} />
        <FaqAccordion faqs={full.faqs} tone="panel" />
        <IndustryClosingCta industryName={industry.name} ctaLabel={full.ctaLabel} />
      </>
    );
  }

  return (
    <StubPageTemplate
      content={{
        eyebrow: industry.name.toUpperCase(),
        heading: `Export ${industry.name} From India: Global Opportunity & What Buyers Expect`,
        paragraph: `${industry.snapshot} Our full ${industry.name} export guide — certification requirements, buyer expectations, and how we help — is being verified before publishing. Schedule a call and we'll walk you through what we already know about this category.`,
        metaTitle: "",
        metaDescription: "",
      }}
    />
  );
}
