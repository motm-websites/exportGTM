import type { Metadata } from "next";
import { StubPageTemplate } from "@/components/sections/shared/StubPageTemplate";
import { stubPages } from "@/content/stubs";

const content = stubPages["/privacy-policy"];

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <StubPageTemplate content={content} />;
}
