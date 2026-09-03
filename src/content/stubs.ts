import type { StubPageContent } from "./types";

export const stubPages: Record<string, StubPageContent> = {
  "/privacy-policy": {
    eyebrow: "LEGAL",
    heading: "Privacy Policy",
    paragraph:
      "Our full privacy policy is being finalised with legal review. In the meantime, we collect only the information you submit through our contact forms, and use it solely to respond to your enquiry. We do not sell your data. Contact hello@motm.tech with any questions.",
    metaTitle: "Privacy Policy | ExportGTM",
    metaDescription: "How ExportGTM collects, uses, and protects your information.",
  },
  "/terms": {
    eyebrow: "LEGAL",
    heading: "Terms of Use",
    paragraph:
      "Our full terms of use are being finalised with legal review. By using this site you agree to engage with ExportGTM in good faith and to the honest, no-pricing-figures nature of the guidance published here. Contact hello@motm.tech with any questions.",
    metaTitle: "Terms of Use | ExportGTM",
    metaDescription: "Terms governing use of the ExportGTM website.",
  },
};
