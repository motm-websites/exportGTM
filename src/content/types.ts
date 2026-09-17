export interface NavDropdownItem {
  label: string;
  href: string;
  description: string;
}

export interface NavItem {
  label: string;
  href?: string;
  dropdown?: NavDropdownItem[];
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export type SocialPlatform = "linkedin" | "x" | "facebook" | "instagram";

export interface SocialLink {
  platform: SocialPlatform;
  href: string;
}

export interface ContactInfo {
  email: string;
  phones: string[];
  address: string;
}

export interface TrustStatement {
  title: string;
  description: string;
  iconName: string;
  image: string;
}

export interface ServiceCardData {
  title: string;
  href: string;
  description: string;
  image: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface CountryCardData {
  slug: string;
  name: string;
  iso2: string;
  snapshot: string;
  hasFullPage: boolean;
}

export interface CountryFullContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections?: { heading: string; body: string }[];
  marketSnapshot: string;
  marketSnapshotHeading?: string;
  verifyNote: string;
  certifications?: string[];
  certificationsHeading?: string;
  certificationsVerifyNote?: string;
  industries: string[];
  industriesHeading?: string;
  howWeHelp: string;
  howWeHelpHeading?: string;
  faqs: { question: string; answer: string }[];
  ctaLabel: string;
}

export type BlogTopic =
  | "Market Selection"
  | "Buyer Development"
  | "Export Sales"
  | "Country Insights"
  | "Trade Policy";

export type BlogBlock = { kind: "h2"; text: string } | { kind: "p"; text: string };

export interface BlogArticle {
  slug: string;
  title: string;
  topics: BlogTopic[];
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  coverImage?: string;
  reviewer: string;
  publishDate: string;
  body: BlogBlock[];
}

export interface CaseStudyContent {
  slug: string;
  clientLabel: string;
  industry: string;
  targetCountry: string;
  servicesUsed: string[];
  metaTitle: string;
  metaDescription: string;
  h1: string;
  context: string;
  challenge: string;
  approach: string;
  outcome: string;
  outcomeStats: string[];
  quote?: Testimonial;
}

export interface IntelligenceCombination {
  slug: string;
  countrySlug: string;
  countryName: string;
  industrySlug: string;
  industryName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  cardSnapshot: string;
  dataAsOf: string;
  demandOpportunity: string;
  regulatoryRequirements: string;
  buyerLandscape: string;
  howWeHelp: string;
  faqs: { question: string; answer: string }[];
}

export interface IndustryFullContent {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  whoWeTarget: string[];
  whatWeSolve: string[];
  regionalOpportunities: string;
  faqs: { question: string; answer: string }[];
  ctaLabel: string;
}

export interface IndustryApproachStep {
  title: string;
  description: string;
}

export interface IndustryCardData {
  slug: string;
  name: string;
  iconName: string;
  snapshot: string;
  hasFullPage: boolean;
}

export interface ProofCardData {
  kind: "featured" | "capability";
  title: string;
  description: string;
  stats?: string[];
  href: string;
}

export interface Testimonial {
  quote: string;
  attribution: string;
}

export interface StubPageContent {
  eyebrow: string;
  heading: string;
  paragraph: string;
  metaTitle: string;
  metaDescription: string;
}
