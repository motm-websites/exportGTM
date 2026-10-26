import { regions } from "./regions";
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
  heading: "Turn Your Export Potential Into International Growth",
  subhead:
    "Expand into the right markets, connect with qualified international buyers, and build a repeatable export sales pipeline. ExportGTM helps Indian manufacturers, engineering companies, industrial businesses, and B2B companies across sectors identify high-potential markets, develop focused go-to-market strategies, find the right buyers and distributors, and turn export opportunities into sustainable international growth.",
  primaryCta: { label: "Find the Right Export Market", href: "/contact?intent=strategy-call" },
  secondaryCta: { label: "Talk to an International GTM Expert", href: "/contact?intent=proposal" },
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
      title: "One System, Not Five Vendors",
      description:
        "Market selection, GTM strategy, buyer acquisition, distributor identification and sales execution — combined so your team always knows what needs to happen next.",
      iconName: "Route",
      image: "/images/trust/system-analytics.jpg",
    },
    {
      title: "Built for Complex B2B Sales",
      description:
        "Manufacturing, engineering, machinery, automation, fluid-handling, precision components, packaging, industrial services and B2B technology.",
      iconName: "Building2",
      image: "/images/trust/factory-engineer.jpg",
    },
    {
      title: "Backed by MOTM Technologies.",
      description: "Powered by the B2B execution experience of the wider MOTM Group.",
      iconName: "ShieldCheck",
      image: "/images/trust/cnc-precision.jpg",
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
    "Industrial Services & Energy",
    "B2B Technology & Industrial Software",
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
  heading: "Stop Choosing Export Markets by Guesswork",
  paragraphs: [
    "A trade-fair conversation can reveal an opportunity. One inbound enquiry can prove that someone is interested. A competitor entering a market can create urgency. None of those signals, by themselves, tell you where your next meaningful revenue should come from.",
    "For B2B manufacturing and industrial companies, market selection has to account for demand, buyer accessibility, competition, certifications, price realization, channel structure, sales-cycle length and your ability to serve the market. ExportGTM turns those variables into a practical market-priority decision.",
  ],
};

export const serviceOverviewContent: {
  eyebrow: string;
  heading: string;
  intro: string;
  cards: ServiceCardData[];
  cta: { heading: string; text: string; label: string; href: string };
} = {
  eyebrow: "WHAT EXPORTGTM DOES",
  heading: "Five Disciplines. One Path From Evidence to Revenue.",
  intro:
    "We combine market selection, international GTM strategy, buyer acquisition, distributor identification and sales execution so your team knows which markets to pursue, which buyers to target and what needs to happen next.",
  cards: [
    {
      title: "Export Market Selection",
      href: "/services/export-market-selection",
      description:
        "Compare potential markets using product fit, demand signals, competitive intensity, buyer accessibility, channel opportunity and entry difficulty. Get a prioritized sequence instead of a long list of countries.",
      image: "/images/services/export-market-selection.jpg",
    },
    {
      title: "International GTM Strategy",
      href: "/services/international-gtm-strategy",
      description:
        "Define the overseas ICP, target segments, positioning, pricing logic, route to market and first commercial campaigns around how buyers in the target region actually purchase.",
      image: "/images/services/international-gtm-strategy.jpg",
    },
    {
      title: "International Buyer Acquisition",
      href: "/services/international-buyer-acquisition",
      description:
        "Build target-account lists, identify decision-makers, research buying signals and run structured outbound to create qualified international conversations.",
      image: "/images/services/international-buyer-acquisition.jpg",
    },
    {
      title: "Overseas Distributor Identification",
      href: "/services/overseas-distributor-identification",
      description:
        "Map, qualify and engage distributors, agents and channel partners based on technical capability, customer fit, territory reach and commercial commitment—not just willingness to carry your product.",
      image: "/images/services/overseas-distributor-identification.jpg",
    },
    {
      title: "International Sales Execution",
      href: "/services/international-sales-execution",
      description:
        "Launch the market, develop accounts, support distributor relationships, generate pipeline and maintain reporting without forcing you to build a complete overseas sales organization on day one.",
      image: "/images/services/international-sales-execution.jpg",
    },
  ],
  cta: {
    heading: "Not Sure Where to Start?",
    text: "Tell us about your product and export goals. We'll recommend the right markets, services and next steps for your business.",
    label: "Book a Strategy Call",
    href: "/contact?intent=strategy-call",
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

export const regionsContent = {
  eyebrow: "THINK IN REGIONS",
  heading: "Think in Regions. Sell to the Right Buyers.",
  intro:
    "ExportGTM's regional expansion model helps you prioritize commercial opportunities across major buying regions rather than treating every country as a separate experiment.",
  regions,
  closingCard: {
    title: "Don't see your region?",
    description: "Talk to us →",
    href: "/contact",
  },
};

export const industriesContent = {
  eyebrow: "BUILT FOR COMPLEX B2B SALES",
  heading: "Built for Complex B2B Sales",
  intro:
    "Manufacturing and industrial products, engineering components and assemblies, machinery and capital equipment, industrial automation and electrical products, pumps, compressors, valves and fluid-handling equipment, precision manufacturing and OEM components, packaging and process equipment, industrial services and energy-related solutions, and B2B technology and industrial software — explore export insights built for the categories where Indian B2B companies compete internationally.",
  industries,
};

export const whyExportGtmContent = {
  eyebrow: "WHY EXPORTGTM",
  statement:
    "Not More Contact Lists. Commercial Pockets Where You Have a Defensible Reason to Win.",
  supporting:
    "We combine regional market selection, industry-specific ICP development, buyer and distributor mapping, region-aware messaging and sales execution into one commercial journey — from evidence to buyers, partners and revenue.",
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

export const successContent = {
  heading: "What Success Looks Like",
  paragraphs: [
    "Not more spreadsheets. Not more generic leads. Not a list of distributors who never reply.",
    "Success means a prioritized market strategy, verified target accounts, qualified buyer conversations, credible channel partners, active opportunities and a pipeline your leadership team can see and manage.",
  ],
};

export const closingCtaContent = {
  heading: "Ready to Turn Your Export Ambition Into a Focused International Growth Plan?",
  supporting:
    "Tell us what you manufacture, where you sell today and where you want to grow. We'll help you build a prioritized market strategy, verified target accounts, qualified buyer conversations and a pipeline your leadership team can see and manage.",
  primaryCta: { label: "Find My Best Export Market", href: "/contact?intent=strategy-call" },
  secondaryCta: { label: "Talk to an International GTM Expert", href: "/contact?intent=proposal" },
};
