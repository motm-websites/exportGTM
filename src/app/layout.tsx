import type { Metadata } from "next";
import Script from "next/script";
import { spaceGrotesk, inter } from "./fonts";
import { siteMeta, contactInfo, socialLinks } from "@/content/site";
import { MotionPreferenceProvider } from "@/components/animation/MotionPreferenceProvider";
import { ContactModalProvider } from "@/components/forms/ContactModalProvider";
import { LenisProvider } from "@/components/animation/LenisProvider";
import { RouteScrollReset } from "@/components/animation/RouteScrollReset";
import { ScrollProgressBar } from "@/components/animation/ScrollProgressBar";
import { GrainOverlay } from "@/components/animation/GrainOverlay";
import { CursorGlow } from "@/components/animation/CursorGlow";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";
import { PopupLeadForm } from "@/components/forms/PopupLeadForm";
import { JsonLd } from "@/components/seo/JsonLd";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.url),
  title: {
    default: "Export Consulting for Indian Companies | Market Entry & Buyer Development",
    template: `%s | ${siteMeta.name}`,
  },
  description:
    "ExportGTM helps Indian manufacturers and exporters select the right overseas markets, find verified international buyers, and close export sales. Schedule a strategy call.",
  icons: {
    icon: "/images/favicon-motm.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body
        className="min-h-screen bg-background font-body text-body antialiased"
        suppressHydrationWarning
      >
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: siteMeta.name,
            description: siteMeta.description,
            slogan: siteMeta.tagline,
            url: siteMeta.url,
            logo: `${siteMeta.url}/logo-mark.svg`,
            email: contactInfo.email,
            telephone: contactInfo.phones[0],
            address: { "@type": "PostalAddress", streetAddress: contactInfo.address },
            parentOrganization: { "@type": "Organization", name: "MOTM Technologies" },
            sameAs: socialLinks.filter((s) => s.href !== "#").map((s) => s.href),
          }}
        />
        <MotionPreferenceProvider>
          <ContactModalProvider>
            <LenisProvider>
              <RouteScrollReset />
              <ScrollProgressBar />
              <GrainOverlay />
              <CursorGlow />
              <Navbar />
              <main>{children}</main>
              <Footer />
              <PopupLeadForm />
            </LenisProvider>
          </ContactModalProvider>
        </MotionPreferenceProvider>
      </body>
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-NHX8J5SRK9"
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-NHX8J5SRK9');
        `}
      </Script>
    </html>
  );
}
