import type { Metadata } from "next";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { FooterSocialIcons } from "@/components/layout/Footer/FooterSocialIcons";
import { LeadForm } from "@/components/forms/LeadForm";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactInfo, socialLinks, siteMeta } from "@/content/site";

const whatHappensNextSteps = [
  {
    title: "Discovery",
    description: "understand your product, export footprint and commercial goals.",
  },
  {
    title: "Fit assessment",
    description: "identify the stage where ExportGTM can create the most value.",
  },
  {
    title: "Recommendation",
    description: "define the next practical action and scope.",
  },
  {
    title: "Execution",
    description: "move from market evidence to buyers, partners and pipeline.",
  },
];

export const metadata: Metadata = {
  title: { absolute: "Contact ExportGTM | International GTM Experts" },
  description:
    "Talk to ExportGTM about international market selection, buyer acquisition, distributor development or export sales execution.",
  alternates: { canonical: "/contact" },
};

const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
  contactInfo.address
)}&output=embed`;

export default function ContactPage() {
  return (
    <section className="relative overflow-hidden px-6 pt-32 pb-24 md:pb-32">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact ExportGTM",
          url: `${siteMeta.url}/contact`,
        }}
      />
      <DriftingOrbs variant="hero" />
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <span className="eyebrow text-body/60">CONTACT</span>
          <MaskedHeading
            as="h1"
            variant="hero"
            text="Let's Build Your Next International Revenue Market."
            className="mt-4 font-display text-3xl font-semibold leading-[1.1] text-heading md:text-5xl"
          />
          <p className="mt-6 text-base text-body md:text-lg">
            Tell us what you manufacture, where you sell today and where you want to grow. We
            will help determine whether the right next step is market selection, international
            GTM strategy, buyer acquisition, distributor development or sales execution.
          </p>
          <div className="mt-8">
            <Button href="#contact-form">
              Talk to an International GTM Expert
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="mt-14">
          <div className="premium-card p-8">
            <h2 className="font-display text-lg font-semibold text-heading">What Happens Next</h2>
            <div className="mt-8 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {whatHappensNextSteps.map((step, i) => (
                <div key={step.title} className="flex gap-4">
                  <div
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-white"
                    style={{ backgroundImage: "var(--gradient-accent)" }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <h3 className="font-display text-base font-semibold text-heading">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-body">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div id="contact-form" className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="premium-card p-6 sm:p-10">
            <LeadForm />
          </div>

          <div className="flex flex-col gap-8">
            <div className="premium-card p-8">
              <h2 className="font-display text-lg font-semibold text-heading">Reach us directly</h2>
              <div className="mt-5 flex flex-col gap-4 text-sm text-body">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-2.5 hover:text-accent"
                >
                  <Mail className="h-4 w-4 shrink-0 text-accent" /> {contactInfo.email}
                </a>
                {contactInfo.phones.map((phone) => (
                  <a
                    key={phone}
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="flex items-center gap-2.5 hover:text-accent"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-accent" /> {phone}
                  </a>
                ))}
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {contactInfo.address}
                </p>
              </div>
              <div className="mt-6">
                <FooterSocialIcons social={socialLinks} tone="light" />
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-black/8">
              <iframe
                title="ExportGTM office location"
                src={mapSrc}
                className="h-64 w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
