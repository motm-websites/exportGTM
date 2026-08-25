import { countries } from "./countries";
import { industries } from "./industries";
import type {
  ProcessStep,
  ProofCardData,
  ServiceCardData,
  Testimonial,
  TrustStatement,
} from "./types";

export const heroContent = {
  eyebrow: "INDIA → WORLD",
  heading: "Take Your Business Global — Without the Guesswork of Export",
  subhead:
    "ExportGTM helps Indian manufacturers and business owners choose the right international markets, connect with real buyers, and close their first export sales — without burning a year finding out the hard way what doesn't work.",
  primaryCta: { label: "Schedule a Strategy Call", href: "/contact?intent=strategy-call" },
  secondaryCta: { label: "Request a Proposal", href: "/contact?intent=proposal" },
  visualAlt:
    "Indian port shipping container labelled 'From India to the World' with a cargo ship, plane and world trade map — Homepage — ExportGTM",
};

export const trustStripContent: {
  statements: TrustStatement[];
  marqueeIndustries: string[];
  marqueeMarkets: string[];
} = {
  statements: [
    {
      title: "One partner. The full export journey.",
      description: "From market selection to buyer development to export sales.",
      iconName: "Route",
    },
    {
      title: "Built for Indian exporters.",
      description:
        "Helping manufacturers and service businesses win customers in global markets.",
      iconName: "Building2",
    },
    {
      title: "Backed by MOTM Technologies.",
      description: "Powered by the B2B execution experience of the wider MOTM Group.",
      iconName: "ShieldCheck",
    },
  ],
  marqueeIndustries: [
    "Auto Components",
    "Textiles & Apparel",
    "Pharmaceuticals",
    "Industrial Machinery",
    "Chemicals",
    "Food & Agri",
  ],
  marqueeMarkets: [
    "United States",
    "Germany",
    "UAE",
    "United Kingdom",
    "Saudi Arabia",
    "Australia",
    "Netherlands",
    "South Africa",
  ],
};

export const serviceOverviewContent: {
  eyebrow: string;
  heading: string;
  intro: string;
  cards: ServiceCardData[];
} = {
  eyebrow: "WHAT WE DO",
  heading: "Three Services, One Path to Revenue",
  intro:
    "Most Indian exporters don't fail because their product isn't good enough. They fail because they pick the wrong market, chase the wrong buyers, or lose the deal at the negotiation table. We fix all three.",
  cards: [
    {
      title: "Export Market Selection",
      href: "/services/export-market-selection",
      description:
        "Not sure which export market to enter? We help businesses identify the best countries for international expansion using export market research, demand analysis, competitor mapping, and market-entry data — so you can invest in the markets with the strongest opportunity.",
    },
    {
      title: "Buyer Development",
      href: "/services/buyer-development",
      description:
        "A buyer list isn't the same as a buyer relationship. We source and vet distributors and import partners who are actively buying in your category, so your first call is with someone who can say yes, not someone who forwards your email to nowhere.",
    },
    {
      title: "Export Sales",
      href: "/services/export-sales",
      description:
        "Interest doesn't close deals. We stay in the room through pricing, negotiation, documentation, and the first shipment, so momentum doesn't die in the paperwork stage — which is where most first-time exporters actually lose the deal.",
    },
  ],
};

export const howWeWorkContent: {
  eyebrow: string;
  heading: string;
  steps: ProcessStep[];
  note: string;
} = {
  eyebrow: "OUR PROCESS",
  heading: "From \"Should We Export?\" to \"Order Closed.\"",
  steps: [
    {
      title: "Discovery Call",
      description:
        "We start by understanding your business — what you sell, your production capacity, where you currently operate, and how ready you are to enter international markets.",
    },
    {
      title: "Define the Opportunity",
      description:
        "Together, we clarify what you need to know and identify the right questions to answer. Then we gather the trade data, market information, and buyer requirements needed to make a confident decision.",
    },
    {
      title: "Market Research & Buyer Sourcing",
      description:
        "This is where the real work happens. Depending on your goals, we identify and rank the most promising export markets, find and vet potential international buyers, or develop the right pricing and deal strategy.",
    },
    {
      title: "Insights You Can Act On",
      description:
        "We turn the research into a clear, practical deliverable — not a pile of spreadsheets. You'll know where the opportunity is, who to approach, what to offer, and what to do next. We also walk you through the findings so you can act with confidence.",
    },
    {
      title: "From Leads to Orders",
      description:
        "Our support doesn't have to stop when the report is delivered. We can stay involved as you approach buyers, build relationships, navigate conversations, and move promising opportunities toward real export orders.",
    },
  ],
  note: "Typical timeline: Your initial export market research, buyer sourcing, or strategy engagement takes 4–8 weeks, depending on the scope and complexity of the project.",
};

export const countriesContent = {
  eyebrow: "COUNTRIES",
  heading: "Country-Specific Export Guides for Indian Businesses",
  intro:
    "What works in the US may not work in Germany or the UAE. Every market has its own import regulations, documentation, duties, buyer expectations, and business practices. Explore country-specific export guides designed to help Indian exporters understand the market before they enter it.",
  countries,
  closingCard: {
    title: "Don't see your market?",
    description: "Talk to us →",
    href: "/contact",
  },
};

export const industriesContent = {
  eyebrow: "INDUSTRIES",
  heading: "Industry-Specific Export Insights for Indian Businesses",
  intro:
    "Every product category comes with different certifications, regulations, buyer requirements, pricing, and competition in international markets. Explore industry-specific insights designed to help Indian exporters understand what it takes to enter and grow in global markets.",
  industries,
};

export const whyExportGtmContent = {
  eyebrow: "WHY EXPORTGTM",
  statement:
    "Market Research, Verified Buyers & Export Support for Indian Businesses",
  supporting:
    "From finding the right export market to connecting with genuine buyers and supporting negotiations, we help Indian businesses turn international opportunities into real business.",
};

export const proofContent: {
  eyebrow: string;
  heading: string;
  cards: ProofCardData[];
  href: string;
} = {
  eyebrow: "PROOF",
  heading: "Real Indian Companies. Real Export Outcomes.",
  href: "/case-studies",
  cards: [
    {
      kind: "featured",
      title: "Industrial Belt Manufacturer — Export Expansion",
      description:
        "Built an international pipeline from zero: 300+ companies researched, 120+ qualified importers identified, and sustained international growth over a multi-year engagement — operating as an extension of the client's internal export team.",
      stats: ["300+ companies researched", "120+ qualified importers identified"],
      href: "/case-studies/industrial-belt-manufacturer",
    },
    {
      kind: "capability",
      title: "Buyer Development across the US, Germany & UAE",
      description:
        "Verified importer sourcing matched to your exact product and MOQ.",
      href: "/case-studies",
    },
    {
      kind: "capability",
      title: "Export Sales support",
      description:
        "Landed-cost pricing, LC/Incoterms guidance, and negotiation help to a signed order.",
      href: "/case-studies",
    },
  ],
};

export const testimonialsContent: {
  eyebrow: string;
  heading: string;
  testimonials: Testimonial[];
} = {
  eyebrow: "IN THEIR WORDS",
  heading: "What Exporters Tell Us Matters Most",
  testimonials: [
    {
      quote:
        "They told us honestly which two markets to skip. That saved us a year of wasted effort.",
      attribution: "Auto Components Exporter",
    },
    {
      quote:
        "The introductions were real buyers who actually wanted our product — not a list to cold-email.",
      attribution: "Textile Manufacturer",
    },
    {
      quote:
        "Having someone who understood LC terms and pricing in the room changed how the negotiation went.",
      attribution: "Industrial Machinery Exporter",
    },
  ],
};

export const closingCtaContent = {
  heading: "Ready to Sell Internationally?",
  supporting:
    "Tell us about your product and where you want to grow. We'll tell you honestly whether we can help — and what the first step looks like.",
  primaryCta: { label: "Schedule a Strategy Call", href: "/contact?intent=strategy-call" },
  secondaryCta: { label: "Request a Proposal", href: "/contact?intent=proposal" },
};
