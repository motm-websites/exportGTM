import type {
  ContactInfo,
  FooterColumn,
  NavItem,
  SocialLink,
} from "./types";

export const siteMeta = {
  name: "ExportGTM",
  tagline: "India → World Market Expansion",
  description:
    "We help Indian manufacturers and exporters choose the right markets, find verified overseas buyers, and close international deals.",
  url: "https://exportgtm.com",
};

export const primaryNav: NavItem[] = [
  {
    label: "Services",
    dropdown: [
      {
        label: "Export Market Selection",
        href: "/services/export-market-selection",
        description:
          "A prioritized sequence of markets, not a long list of countries.",
      },
      {
        label: "International GTM Strategy",
        href: "/services/international-gtm-strategy",
        description: "ICP, positioning, pricing and route to market.",
      },
      {
        label: "International Buyer Acquisition",
        href: "/services/international-buyer-acquisition",
        description: "Qualified international buyer conversations.",
      },
      {
        label: "Overseas Distributor Identification",
        href: "/services/overseas-distributor-identification",
        description: "Vetted distributors, agents and channel partners.",
      },
      {
        label: "International Sales Execution",
        href: "/services/international-sales-execution",
        description: "Launch, buyer outreach and pipeline management.",
      },
    ],
  },
  { label: "Regions", href: "/regions" },
  { label: "Industries", href: "/industries" },
  { label: "Market Selector", href: "/market-selector" },
  { label: "Intelligence", href: "/intelligence" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export const navCta = {
  label: "Schedule a Strategy Call",
  href: "https://calendar.google.com/calendar/u/0/appointments/schedules/AcZssZ1Fq49IiWrB2ZS85tokKUW_Oi3rFPPiUUDj_5A52HiZXbANmo6XOVlvIPh_cxtjQOrwFFqvKHX3",
};

export const secondaryCta = {
  label: "Request a Proposal",
  href: "/contact?intent=proposal",
};

export const footerColumns: FooterColumn[] = [
  {
    title: "Services",
    links: [
      { label: "Export Market Selection", href: "/services/export-market-selection" },
      { label: "International GTM Strategy", href: "/services/international-gtm-strategy" },
      { label: "International Buyer Acquisition", href: "/services/international-buyer-acquisition" },
      { label: "Overseas Distributor Identification", href: "/services/overseas-distributor-identification" },
      { label: "International Sales Execution", href: "/services/international-sales-execution" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Regions", href: "/regions" },
      { label: "Industries", href: "/industries" },
      { label: "Market Selector", href: "/market-selector" },
      { label: "Intelligence", href: "/intelligence" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export const contactInfo: ContactInfo = {
  email: "hello@motm.tech",
  phones: ["+91 8885831688"],
  address:
    "Beside Mahindra Showroom, First Floor, Reality Warehousing Pvt Ltd, Gat No.-1337/1, Pune-Nagar Road, Wagholi, Pune – 412207",
};

// TODO: replace with real MOTM group social profile URLs before launch.
export const socialLinks: SocialLink[] = [
  { platform: "linkedin", href: "#" },
  { platform: "x", href: "#" },
  { platform: "facebook", href: "#" },
  { platform: "instagram", href: "#" },
];
