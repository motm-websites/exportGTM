import type { Metadata } from "next";
import { StubPageTemplate } from "@/components/sections/shared/StubPageTemplate";
import { stubPages } from "@/content/stubs";

const content = stubPages["/terms"];

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return <StubPageTemplate content={content} />;
}
