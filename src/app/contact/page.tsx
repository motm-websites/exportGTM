import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { MaskedHeading } from "@/components/animation/MaskedHeading";
import { DriftingOrbs } from "@/components/animation/DriftingOrbs";
import { FooterSocialIcons } from "@/components/layout/Footer/FooterSocialIcons";
import { LeadForm } from "@/components/forms/LeadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import { contactInfo, socialLinks, siteMeta } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "Contact ExportGTM | Schedule a Strategy Call or Request a Proposal" },
  description:
    "Talk to ExportGTM about export market selection, buyer development, or export sales support. Schedule a strategy call or request a tailored proposal.",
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
            text="Let's Talk About Where You're Exporting Next"
            className="mt-4 font-display text-3xl font-semibold leading-[1.1] text-heading md:text-5xl"
          />
          <p className="mt-6 text-base text-body md:text-lg">
            Tell us about your product and target markets — we&apos;ll respond within{" "}
            <strong className="text-heading">two business days</strong> with next steps, whether
            that&apos;s a strategy call or a scoped proposal. No pressure, no generic pitch: if
            we&apos;re not the right fit, we&apos;ll tell you.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.4fr_1fr]">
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
