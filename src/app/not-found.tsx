import type { Metadata } from "next";
import { StubPageTemplate } from "@/components/sections/shared/StubPageTemplate";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | ExportGTM" },
  description: "The page you're looking for doesn't exist. Talk to us about what you were after.",
};

export default function NotFound() {
  return (
    <StubPageTemplate
      content={{
        eyebrow: "404",
        heading: "That Page Doesn't Exist",
        paragraph:
          "The page you're looking for may have moved, or the link may be out of date. Tell us what you were after and we'll point you in the right direction — or head back to the homepage using the navigation above.",
        metaTitle: "",
        metaDescription: "",
      }}
    />
  );
}
