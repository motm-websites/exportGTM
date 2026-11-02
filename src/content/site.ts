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
    href: "/services",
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
  {
    label: "Regions",
    href: "/regions",
    dropdown: [
      {
        label: "Middle East & GCC",
        href: "/regions/middle-east-gcc",
        description: "Industrial projects, infrastructure, energy, MRO, machinery and regional distribution.",
      },
      {
        label: "Europe",
        href: "/regions/europe",
        description: "Engineering, precision components, industrial equipment, OEM and quality-led procurement.",
      },
      {
        label: "North America",
        href: "/regions/north-america",
        description: "Industrial supply-chain diversification, specialized manufacturing and engineering products.",
      },
      {
        label: "Southeast Asia",
        href: "/regions/southeast-asia",
        description: "Industrial supply chains, machinery, components and regional manufacturing ecosystems.",
      },
      {
        label: "Asia-Pacific",
        href: "/regions/asia-pacific",
        description: "Industrial procurement, technology and specialized B2B opportunities across the region.",
      },
      {
        label: "Africa",
        href: "/regions/africa",
        description: "Infrastructure, industrial equipment, energy, engineering and distributor-led development.",
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    dropdown: [
      {
        label: "Manufacturing",
        href: "/industries/manufacturing",
        description: "Compare technical capability, quality evidence, cost and delivery reliability.",
      },
      {
        label: "Engineering & Precision Components",
        href: "/industries/engineering-precision-components",
        description: "International buyer acquisition for engineering and precision-component manufacturers.",
      },
      {
        label: "Machinery & Capital Equipment",
        href: "/industries/machinery-capital-equipment",
        description: "Build international demand through market selection, targeting and channel development.",
      },
      {
        label: "Industrial Automation & Electrical",
        href: "/industries/industrial-automation-electrical",
        description: "Enter priority regions with the right ICP, partners and buyer strategy.",
      },
      {
        label: "Pumps, Valves & Fluid Handling",
        href: "/industries/pumps-valves-fluid-handling",
        description: "International buyer and distributor pipelines for pumps, valves and compressors.",
      },
      {
        label: "Packaging & Process Equipment",
        href: "/industries/packaging-process-equipment",
        description: "Find overseas buyers and channel partners for packaging and process equipment.",
      },
    ],
  },
  { label: "Market Selector", href: "/market-selector" },
  {
    label: "About Us",
    href: "/about",
    dropdown: [
      {
        label: "Intelligence",
        href: "/intelligence",
        description: "Demand, regulation and buyer data by country and industry.",
      },
      {
        label: "Case Studies",
        href: "/case-studies",
        description: "Real results from Indian companies we've helped go global.",
      },
      {
        label: "Contact",
        href: "/contact",
        description: "Talk to an international GTM expert.",
      },
    ],
  },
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
      { label: "All Services", href: "/services" },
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
