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
          "Data-backed answers to which countries you should export to first.",
      },
      {
        label: "Buyer Development",
        href: "/services/buyer-development",
        description:
          "Real, vetted overseas distributors, importers, and B2B buyers.",
      },
      {
        label: "Export Sales",
        href: "/services/export-sales",
        description:
          "From the first buyer conversation to a signed order.",
      },
    ],
  },
  { label: "Countries", href: "/countries" },
  { label: "Industries", href: "/industries" },
  { label: "Intelligence", href: "/intelligence" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "About Us", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export const navCta = {
  label: "Schedule a Strategy Call",
  href: "/contact?intent=strategy-call",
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
      { label: "Buyer Development", href: "/services/buyer-development" },
      { label: "Export Sales", href: "/services/export-sales" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Countries", href: "/countries" },
      { label: "Industries", href: "/industries" },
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
  phones: ["+91 99091 79802", "+91 77981 11017"],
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
