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
}

export interface ServiceCardData {
  title: string;
  href: string;
  description: string;
  image: string;
  linkLabel?: string;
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

export type BlogBlock =
  | { kind: "h2"; text: string }
  /** `link.text` must appear verbatim in `text`; its first occurrence becomes the link. */
  | { kind: "p"; text: string; link?: { text: string; href: string } }
  | { kind: "ul"; items: string[] }
  /** First cell of each row is the row header; rows must have one cell per column. */
  | { kind: "table"; columns: string[]; rows: string[][] }
  /** Verbatim block such as an email template; one entry per line, "" for a blank line. */
  | { kind: "template"; lines: string[] }
  /** Boxed call-to-action inside the article body. */
  | { kind: "callout"; heading: string; text: string; cta: { label: string; href: string } };

export interface BlogArticle {
  slug: string;
  title: string;
  topics: BlogTopic[];
  metaTitle: string;
  metaDescription: string;
  excerpt: string;
  coverImage?: string;
  /** Descriptive alt text for the cover image; falls back to the title. */
  coverAlt?: string;
  reviewer: string;
  publishDate: string;
  body: BlogBlock[];
  /** Section 12 fields; each shows only once filled with supplied, real details. */
  author?: string;
  updatedDate?: string;
  faqs?: { question: string; answer: string }[];
  serviceLinks?: { label: string; href: string }[];
}

export interface CaseStudyContent {
  slug: string;
  clientLabel: string;
  industry: string;
  targetCountry: string;
  servicesUsed: string[];
  /** Card cover image and lead metric on the /case-studies listing. */
  image: string;
  headline: { value: string; caption: string };
  metaTitle: string;
  metaDescription: string;
  h1: string;
  context: string;
  challenge: string;
  approach: ProcessStep[];
  outcome: string;
  outcomeStats: { value: string; label: string }[];
  quote?: Testimonial;
  /** Section 11.3 template fields; shown only when filled. */
  duration?: string;
  learned?: string;
  links?: { label: string; href: string }[];
}

/**
 * Country x industry page. Template (brief Section 11.4) for new pages:
 * title "Export [Product] from India to [Country] | ExportGTM"; H1 "Exporting [Product] from India to [Country]";
 * key facts (HS codes, duty range, certifications, buyer tiers, payment terms, route to market), each with
 * source and year; demand; regulatory; buyer landscape; pricing and payment terms; route to market;
 * how ExportGTM helps (service links); 4+ unique FAQs; sources block with last and next review dates.
 * Publish (index) a page only when every data field has a source; until then set `noindex`.
 */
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
  dataAsOf?: string;
  noindex?: boolean;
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
  /** Optional Section 10.2 template sections; pages without them keep the older layout. */
  buyerSegments?: {
    heading: string;
    intro?: string;
    /** checks: description split into chips for the card layout. */
    items: { title: string; description: string; checks?: string[] }[];
  };
  regionLinks?: { heading: string; links: { label: string; href: string; description: string }[] };
  problemsHeading?: string;
  problemsIntro?: string;
  faqAnswersInHtml?: boolean;
  /** Hero photo; when set, the hero uses the two-column layout. */
  heroImage?: { src: string; alt: string; /** CSS object-position, e.g. "left center". */ position?: string };
  /** Short list shown on a card over the hero photo. */
  heroHighlights?: { label: string; items: string[] };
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
  linkLabel?: string;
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
