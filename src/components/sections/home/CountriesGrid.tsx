import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { FlagIcon } from "@/components/ui/FlagIcon";
import { StaggerGrid, StaggerItem } from "@/components/animation/StaggerGrid";
import { countriesContent } from "@/content/homepage";

export function CountriesGrid() {
  return (
    <section className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={countriesContent.eyebrow}
          heading={countriesContent.heading}
          intro={countriesContent.intro}
        />

        <StaggerGrid className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {countriesContent.countries.map((country) => (
            <StaggerItem key={country.slug}>
              <Card href={`/countries/${country.slug}`} className="h-full p-6">
                <FlagIcon iso2={country.iso2} />
                <h3 className="mt-3 font-display text-base font-semibold text-heading">
                  {country.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-body">{country.snapshot}</p>
              </Card>
            </StaggerItem>
          ))}
          <StaggerItem>
            <Card
              href={countriesContent.closingCard.href}
              className="flex h-full flex-col justify-center bg-panel p-6"
            >
              <h3 className="font-display text-base font-semibold text-heading">
                {countriesContent.closingCard.title}
              </h3>
              <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                Talk to us <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Card>
          </StaggerItem>
        </StaggerGrid>
      </div>
    </section>
  );
}
