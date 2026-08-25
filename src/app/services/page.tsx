import type { Metadata } from "next";
import { StubPageTemplate } from "@/components/sections/shared/StubPageTemplate";
import { stubPages } from "@/content/stubs";

const content = stubPages["/services"];

export const metadata: Metadata = {
  title: { absolute: content.metaTitle },
  description: content.metaDescription,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return <StubPageTemplate content={content} />;
}
