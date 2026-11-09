import { regions } from "./regions";
import { navCta } from "./site";
import type {
  ProcessStep,
  ProofCardData,
  ServiceCardData,
  Testimonial,
  TrustStatement,
} from "./types";

export const heroContent = {
  eyebrow: "INDIA → WORLD",
  heading: "Export Consultants for Indian Manufacturers: Find the Right Countries, Buyers and Distributors",
  subhead:
    "Not sure where to sell your products abroad? We pick the best countries for you, find real buyers and distributors, and follow up until you get orders.",
  primaryCta: { label: "Find My Best Export Market", href: "/contact" },
  secondaryCta: { label: "Talk to an Export Expert", href: navCta.href },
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
      title: "One team, not five vendors.",
      description:
        "Market research, buyer search, distributor search and sales support in one plan.",
      iconName: "Route",
    },
    {
      title: "Built for technical products.",
      description:
        "Pumps, valves, machinery, automation, engineering parts, packaging and process equipment.",
      iconName: "Building2",
    },
    {
      title: "Backed by MOTM Technologies.",
      description: "B2B sales experience from the wider MOTM Group.",
      iconName: "ShieldCheck",
    },
  ],
  marqueeIndustries: [
    "Manufacturing & Industrial Products",
    "Engineering Components & Assemblies",
    "Machinery & Capital Equipment",
    "Industrial Automation & Electrical",
    "Pumps, Compressors, Valves & Fluid-Handling",
    "Precision Manufacturing & OEM Components",
    "Packaging & Process Equipment",
  ],
  marqueeMarkets: [
    "Middle East & GCC",
    "Europe",
    "North America",
    "Southeast Asia",
    "Asia-Pacific",
    "Africa",
  ],
};

export const problemContent = {
  eyebrow: "THE PROBLEM",
  heading: "Is this you?",
  intro: "Many Indian manufacturers tell us the same things:",
  quotes: [
    "We only get random export enquiries. We do not plan them.",
    "We went to a trade fair, but nothing came of it.",
    "We do not know which country to start with.",
    "We found distributors, but they never sold our product.",
    "We make a great product, but we do not know how to find buyers abroad.",
  ],
  takeaway: "If you nodded at any of these, we can help.",
};

export const whatWeDoContent = {
  heading: "What is ExportGTM?",
  definition: "ExportGTM is an export consulting company in India.",
  detail: "We help manufacturers sell their products in other countries. We do four things:",
  points: [
    "Choose the right countries for your product.",
    "Find real buyers and distributors there.",
    "Contact them for you and keep following up.",
    "Support pricing and negotiation until the order.",
  ],
  closing: "You always know what is happening and what comes next.",
};

// shortcut: the brief's "not a fit" sentence is held back until leadership approves it.
export const whoWeWorkWithContent = {
  heading: "Who we work with",
  // The brief's paragraph, split into scannable parts with the wording kept.
  lead: "We work with Indian manufacturers and industrial companies that:",
  criteria: [
    "Make technical products",
    "Have order values that justify international selling effort",
    "Can reliably supply overseas orders",
  ],
  industriesLead: "For example",
  industries: [
    { label: "Pump, valve and compressor manufacturers", href: "/industries/pumps-valves-fluid-handling" },
    { label: "Machinery and equipment makers", href: "/industries/machinery-capital-equipment" },
    { label: "Engineering and precision component suppliers", href: "/industries/engineering-precision-components" },
    { label: "Automation and electrical product companies", href: "/industries/industrial-automation-electrical" },
    { label: "Packaging and process equipment makers", href: "/industries/packaging-process-equipment" },
  ],
};

export const serviceOverviewContent: {
  eyebrow: string;
  heading: string;
  cards: ServiceCardData[];
  cta: { heading: string; text: string; label: string; href: string };
} = {
  eyebrow: "WHAT EXPORTGTM DOES",
  heading: "Our export services",
  cards: [
    {
      title: "Export Market Selection",
      href: "/services/export-market-selection",
      linkLabel: "Export market selection",
      description:
        "Which country should you sell to? We compare countries on demand, competition, price and how easy buyers are to reach. You get a ranked list of 2 to 3 countries to start with, not a list of 50.",
      image: "/images/services/export-market-selection.jpg",
    },
    {
      title: "Export Strategy (International GTM)",
      href: "/services/international-gtm-strategy",
      linkLabel: "International GTM strategy",
      description:
        "We decide who your ideal buyer is, how to position your product, what price to quote, and whether to sell direct or through a distributor.",
      image: "/images/services/international-gtm-strategy.jpg",
    },
    {
      title: "Find Overseas Buyers",
      href: "/services/international-buyer-acquisition",
      linkLabel: "Buyer acquisition",
      description:
        "We research companies that actually buy products like yours, find the right person, and start the conversation by email, LinkedIn, phone and WhatsApp.",
      image: "/images/services/international-buyer-acquisition.jpg",
    },
    {
      title: "Find Overseas Distributors",
      href: "/services/overseas-distributor-identification",
      linkLabel: "Overseas distributor identification",
      description:
        "We check each distributor for product knowledge, customers, area covered and willingness to invest in your brand. We introduce only those who qualify.",
      image: "/images/services/overseas-distributor-identification.jpg",
    },
    {
      title: "Export Sales Support",
      href: "/services/international-sales-execution",
      linkLabel: "Outsourced export sales",
      description:
        "We handle follow-ups, pricing guidance (including payment terms) and negotiation support, so you do not need an overseas sales team on day one.",
      image: "/images/services/international-sales-execution.jpg",
    },
  ],
  cta: {
    heading: "Not Sure Where to Start?",
    text: "Tell us about your product and export goals. We'll recommend the right markets, services and next steps for your business.",
    label: "Book a Strategy Call",
    href: "/contact",
  },
};

export const howWeWorkContent: {
  eyebrow: string;
  heading: string;
  steps: ProcessStep[];
} = {
  eyebrow: "THE EXPORTGTM METHOD",
  heading: "Our 5-Step Export Growth Method",
  steps: [
    {
      title: "Assess",
      description:
        "Assess your product, capacity, export readiness and current international footprint.",
    },
    {
      title: "Select",
      description: "Select the regions and market segments with the strongest commercial fit.",
    },
    {
      title: "Design",
      description: "Design the ICP, positioning, route to market and sales motion.",
    },
    {
      title: "Activate",
      description: "Activate buyer and distributor acquisition.",
    },
    {
      title: "Scale",
      description:
        "Scale only after the market, message and sales motion show evidence of traction.",
    },
  ],
};

export const homeHowItWorksContent: typeof howWeWorkContent = {
  eyebrow: "THE EXPORTGTM METHOD",
  heading: "How it works, in 5 simple steps",
  steps: [
    { title: "Check", description: "We review your product, capacity and export experience." },
    { title: "Choose", description: "We pick the best countries and buyer types." },
    { title: "Plan", description: "We decide your ideal buyer, message and route to market." },
    { title: "Start", description: "We begin finding and contacting buyers and distributors." },
    { title: "Grow", description: "We expand only when we see real buyer interest." },
  ],
};

export const regionsContent = {
  eyebrow: "THINK IN REGIONS",
  heading: "Where we help you sell",
  regions,
  // Homepage one-liners; region pages keep their own snapshot text.
  snapshots: {
    "middle-east-gcc":
      "UAE, Saudi Arabia, Qatar and more. Industrial projects, energy, maintenance spares and distributors.",
    europe: "Precision parts, equipment and quality-focused buyers.",
    "north-america": "USA and Canada. Buyers looking for suppliers beyond China.",
    "southeast-asia": "Machinery, components and electronics for regional factories.",
    "asia-pacific": "Industrial and technology buyers across mature and growing markets.",
    africa: "Infrastructure, equipment, energy and distributor-led growth.",
  } as Record<string, string>,
  closingCard: {
    title: "Don't see your region?",
    description: "Talk to us →",
    href: "/contact",
  },
};

// shortcut: the PDF's "weekly progress reports" and "years of B2B sales experience" claims are held back until the client confirms them.
export const whyExportGtmContent = {
  heading: "Why ExportGTM",
  reasons: [
    "We tell you honestly which markets to skip.",
    "We find real buyers, not bought contact lists.",
    "We focus on manufacturers and industrial companies, not every business.",
    "We are part of MOTM Technologies.",
  ],
};

export const proofContent: {
  eyebrow: string;
  heading: string;
  cards: ProofCardData[];
  href: string;
} = {
  eyebrow: "PROOF",
  heading: "Real result",
  href: "/case-studies",
  cards: [
    {
      kind: "featured",
      title: "Centrifugal pump manufacturer, Rajkot",
      description:
        "The company only got occasional export enquiries. We compared 14 countries and narrowed them to 3. Within nine months, it signed stocking distributors in the UAE and Kenya.",
      linkLabel: "Read the full case study",
      stats: ["14 markets screened", "3 chosen", "2 distributors signed"],
      href: "/case-studies/centrifugal-pump-manufacturer-gcc-east-africa",
    },
  ],
};

export const testimonialsContent: {
  eyebrow: string;
  heading: string;
  testimonials: Testimonial[];
} = {
  eyebrow: "IN THEIR WORDS",
  heading: "What exporters tell us",
  testimonials: [
    {
      quote:
        "They told us honestly which two markets to skip. That saved us a year of wasted effort.",
      attribution: "Auto Components Exporter",
    },
    {
      quote:
        "The introductions were real buyers who actually wanted our product, not a list to cold-email.",
      attribution: "Textile Manufacturer",
    },
    {
      quote:
        "Having someone who understood payment terms and pricing in the room changed how the negotiation went.",
      attribution: "Industrial Machinery Exporter",
    },
  ],
};

export const closingCtaContent = {
  heading: "Ready to sell your products abroad?",
  supporting:
    "Tell us what you make and where you want to grow. We will show you the best countries, real buyers and a clear plan.",
  primaryCta: heroContent.primaryCta,
  secondaryCta: heroContent.secondaryCta,
};

// shortcut: "free" is dropped from the get-started answer until the client confirms the call is free.
export const homeFaqContent = {
  heading: "Frequently asked questions about export consulting",
  faqs: [
    {
      question: "What does an export consultant do?",
      answer:
        "An export consultant helps a manufacturer decide which countries to sell in, who to sell to, and how to reach them. ExportGTM also finds the buyers and distributors and follows up until there are real conversations and opportunities.",
    },
    {
      question: "How do I find buyers for my products abroad?",
      answer:
        "Start by choosing one or two countries where demand fits your product. Then list the companies that import or use it, and contact the right decision-maker directly. ExportGTM does this research and outreach for you.",
    },
    {
      question: "How do I choose the best country to export to?",
      answer:
        "Compare demand, competition, the price you can get, how easily you can reach buyers, and shipping distance. One enquiry or one trade-fair chat is not enough to decide.",
    },
    {
      question: "What is the difference between an export consultant and an export house?",
      answer:
        "An export house usually buys from you and resells, and it often owns the customer relationship. An export consultant helps you build your own buyers and distributors, so the relationship stays with you.",
    },
    {
      question: "Do you find buyers, distributors, or both?",
      answer: "Both. We recommend which route suits your product and each country, then run it.",
    },
    {
      question: "Do you help with export licences, customs or government schemes?",
      answer:
        "No. ExportGTM focuses on market research, finding buyers and distributors, and sales support. For customs and shipping paperwork, we suggest a customs broker or freight forwarder.",
    },
    {
      question: "Which industries do you work with?",
      answer:
        "Pumps, valves and compressors, machinery and capital equipment, engineering and precision components, automation and electrical products, and packaging and process equipment.",
    },
    {
      question: "How do I get started?",
      answer:
        "Book a strategy call. Tell us what you make and where you sell today. We will suggest the best markets and next steps.",
    },
  ],
};
