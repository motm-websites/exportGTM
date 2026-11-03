import type { IndustryApproachStep, IndustryCardData, IndustryFullContent } from "./types";

export const industries: IndustryCardData[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    iconName: "Factory",
    snapshot:
      "Buyers compare technical capability, application fit, quality evidence, total cost, delivery reliability and after-sales support.",
    hasFullPage: true,
  },
  {
    slug: "engineering-precision-components",
    name: "Engineering & Precision Components",
    iconName: "Cog",
    snapshot:
      "International buyer acquisition for engineering and precision-component manufacturers — OEMs, industrial buyers and distributors.",
    hasFullPage: true,
  },
  {
    slug: "machinery-capital-equipment",
    name: "Machinery & Capital Equipment",
    iconName: "Wrench",
    snapshot:
      "Build international demand for machinery and capital equipment through regional market selection, buyer targeting and channel development.",
    hasFullPage: true,
  },
  {
    slug: "industrial-automation-electrical",
    name: "Industrial Automation & Electrical",
    iconName: "Zap",
    snapshot:
      "Help Indian automation and electrical product companies enter priority regions with the right ICP, partners and buyer acquisition strategy.",
    hasFullPage: true,
  },
  {
    slug: "pumps-valves-fluid-handling",
    name: "Pumps, Valves & Fluid Handling",
    iconName: "Droplets",
    snapshot:
      "Build international buyer and distributor pipelines for pumps, valves, compressors and fluid-handling products.",
    hasFullPage: true,
  },
  {
    slug: "packaging-process-equipment",
    name: "Packaging & Process Equipment",
    iconName: "Package",
    snapshot: "Find overseas buyers and channel partners for packaging machinery and process equipment.",
    hasFullPage: true,
  },
];

// /industries hub copy (brief Section 10.1).
// shortcut: cells tagged [CONFIRM] in the brief are left empty (all priority regions except
// Pumps, and Manufacturing's products and buyers); fill them in once confirmed.
export const industriesHubContent = {
  metaTitle: "Industry Export Guidance for Manufacturers | ExportGTM",
  metaDescription:
    "Export strategy for pumps and valves, machinery, automation, engineering components and packaging equipment: buyers, markets and channels.",
  h1: "Export guidance by industry for Indian B2B manufacturers",
  subhead: "Built for Complex B2B Sales",
  intro:
    "Buyers in each industry compare different things: certifications, test evidence, lead times, service. We build the market and buyer strategy around those criteria, not a generic export pitch.",
  comparison: [
    {
      slug: "pumps-valves-fluid-handling",
      products: "Centrifugal and dosing pumps, valves, compressors",
      buyers: "OEMs, EPC contractors, distributors, MRO buyers",
      regions: "Middle East & GCC, Africa, Europe",
    },
    {
      slug: "machinery-capital-equipment",
      products: "Production machinery and plant equipment",
      buyers: "Manufacturers, project companies, dealers",
    },
    {
      slug: "industrial-automation-electrical",
      products: "Panels, drives, controls, switchgear",
      buyers: "OEMs, system integrators, distributors",
    },
    {
      slug: "engineering-precision-components",
      products: "Castings, forgings, machined parts, assemblies",
      buyers: "OEMs, tier suppliers, distributors",
    },
    {
      slug: "packaging-process-equipment",
      products: "Packaging machinery and process lines",
      buyers: "Converters and processors, dealers",
    },
    { slug: "manufacturing" },
  ] as { slug: string; products?: string; buyers?: string; regions?: string }[],
};

const sharedIntro =
  "International growth for this category is rarely won by generic export promotion. Buyers compare technical capability, application fit, quality evidence, total cost, delivery reliability and after-sales support. ExportGTM builds the market and buyer strategy around those realities.";

// The six criteria sharedIntro names, shown on the hero photo card.
const sharedHeroHighlights = {
  label: "What buyers compare",
  items: [
    "Technical capability",
    "Application fit",
    "Quality evidence",
    "Total cost",
    "Delivery reliability",
    "After-sales support",
  ],
};

const sharedWhoWeTarget = [
  "OEM procurement teams",
  "Industrial distributors and channel partners",
  "Engineering and project companies",
  "Plant and operations leaders",
  "Sourcing and procurement teams",
  "Technical decision-makers",
  "Industrial MRO and replacement buyers",
];

const sharedWhatWeSolve = [
  "Too many markets and no clear priority",
  "Heavy dependence on trade fairs and referrals",
  "Weak international buyer pipeline",
  "Unqualified distributor lists",
  "Domestic messaging copied into overseas markets",
  "Long sales cycles without a defined follow-up motion",
  "No visibility into which region or buyer segment is converting",
];

export const industryApproach: IndustryApproachStep[] = [
  {
    title: "Map",
    description: "Map the applications where your product creates measurable value.",
  },
  {
    title: "Define",
    description: "Define the regional ICP and buying committee.",
  },
  {
    title: "Prioritize",
    description: "Prioritize industrial clusters and target accounts.",
  },
  {
    title: "Develop",
    description: "Develop buyer-facing positioning and proof.",
  },
  {
    title: "Select",
    description: "Select direct, distributor or hybrid route to market.",
  },
  {
    title: "Run",
    description: "Run buyer acquisition and partner development.",
  },
  {
    title: "Track",
    description: "Track qualified opportunities and pipeline progression.",
  },
];

const sharedRegionalOpportunities =
  "Relevant regional clusters may include Middle East & GCC, Europe, North America, Southeast Asia, Asia-Pacific and Africa. The correct sequence depends on product category, certification readiness, competitive position, buyer accessibility and channel economics.";

// Card version of sharedRegionalOpportunities.
export const regionalOpportunityCards = {
  intro: "Relevant regional clusters for Indian manufacturers. Choose where to start, then sequence the rest.",
  factors: [
    "product category",
    "certification readiness",
    "competitive position",
    "buyer accessibility",
    "channel economics",
  ],
};

const sharedFaqs = [
  {
    question: "Which region is best for this industry?",
    answer:
      "It depends on product category, certification readiness, competitive position, buyer accessibility and channel economics — relevant regional clusters include Middle East & GCC, Europe, North America, Southeast Asia, Asia-Pacific and Africa, and we sequence them rather than defaulting to one.",
  },
  {
    question: "How do we find qualified overseas buyers?",
    answer:
      "We prioritize industrial clusters and target accounts, then run buyer acquisition and partner development against OEM procurement teams, sourcing teams and technical decision-makers rather than generic contact lists.",
  },
  {
    question: "How do we identify technically capable distributors?",
    answer:
      "Selecting a direct, distributor or hybrid route to market starts with evaluating technical capability and market experience — the same qualification approach used across our Overseas Distributor Identification service.",
  },
  {
    question: "Should we sell directly or through a channel partner?",
    answer:
      "We select direct, distributor or hybrid route to market based on your product's complexity and buyer access, as part of our category-specific approach.",
  },
  {
    question: "How do we compete on more than price?",
    answer:
      "We develop buyer-facing positioning and proof built on technical capability, application fit, quality evidence, total cost, delivery reliability and after-sales support — the criteria buyers actually compare.",
  },
];

export const industryFullContent: Record<string, IndustryFullContent> = {
  manufacturing: {
    metaTitle: "Export Opportunities for Indian Manufacturers",
    metaDescription:
      "Build a focused export strategy for manufactured products, components and assemblies—market selection, buyer acquisition and international sales execution.",
    h1: "Export Opportunities for Indian Manufacturers",
    intro: sharedIntro,
    whoWeTarget: sharedWhoWeTarget,
    whatWeSolve: sharedWhatWeSolve,
    regionalOpportunities: sharedRegionalOpportunities,
    faqs: sharedFaqs,
    ctaLabel: "Find the Right International Market",
    heroImage: {
      src: "/images/industries/manufacturing.jpg",
      alt: "Overhead conveyor line inside an industrial manufacturing plant",
    },
    heroHighlights: sharedHeroHighlights,
  },
  "engineering-precision-components": {
    metaTitle: "International Buyer Acquisition for Indian Engineering Companies",
    metaDescription:
      "Help engineering and precision-component manufacturers identify international OEMs, industrial buyers and distributors.",
    h1: "International Buyer Acquisition for Indian Engineering Companies",
    intro: sharedIntro,
    whoWeTarget: sharedWhoWeTarget,
    whatWeSolve: sharedWhatWeSolve,
    regionalOpportunities: sharedRegionalOpportunities,
    faqs: sharedFaqs,
    ctaLabel: "Find the Right International Market",
    heroImage: {
      src: "/images/industries/engineering-precision-components.jpg",
      alt: "Close-up of a precision micro drill bit above a steel measuring rule",
    },
    heroHighlights: sharedHeroHighlights,
  },
  "machinery-capital-equipment": {
    metaTitle: "Export Market Expansion for Indian Machinery Manufacturers",
    metaDescription:
      "Build international demand for machinery and capital equipment through regional market selection, buyer targeting and channel development.",
    h1: "Export Market Expansion for Indian Machinery Manufacturers",
    intro: sharedIntro,
    whoWeTarget: sharedWhoWeTarget,
    whatWeSolve: sharedWhatWeSolve,
    regionalOpportunities: sharedRegionalOpportunities,
    faqs: sharedFaqs,
    ctaLabel: "Find the Right International Market",
    heroImage: {
      src: "/images/industries/machinery-capital-equipment.jpg",
      alt: "Heavy industrial cutting machine throwing sparks across a steel plate",
      // Anchored left so the third-party wall logo on the right stays out of frame.
      position: "left center",
    },
    heroHighlights: sharedHeroHighlights,
  },
  "industrial-automation-electrical": {
    metaTitle: "Export GTM for Industrial Automation & Electrical Companies",
    metaDescription:
      "Help Indian automation and electrical product companies enter priority regions with the right ICP, partners and buyer acquisition strategy.",
    h1: "Export GTM for Industrial Automation & Electrical Companies",
    intro: sharedIntro,
    whoWeTarget: sharedWhoWeTarget,
    whatWeSolve: sharedWhatWeSolve,
    regionalOpportunities: sharedRegionalOpportunities,
    faqs: sharedFaqs,
    ctaLabel: "Find the Right International Market",
    heroImage: {
      src: "/images/industries/industrial-automation-electrical.jpg",
      alt: "Yellow industrial robot arm on an automated assembly cell",
      // Keeps the robot arm in frame when the photo is cropped.
      position: "65% center",
    },
    heroHighlights: sharedHeroHighlights,
  },
  // Brief Section 10.2, the template for the other industry pages.
  // shortcut: "Products we help you export" [CONFIRM: product list] and "Standards and documents
  // buyers ask for" [VERIFY: standards per product line] are held back until approved.
  "pumps-valves-fluid-handling": {
    metaTitle: "Export Pumps and Valves from India | ExportGTM",
    metaDescription:
      "Export strategy for Indian pump, valve and compressor makers: target buyers, distributors, standards and regions, from market choice to qualified orders.",
    h1: "Export pumps, valves and fluid-handling equipment from India",
    heroImage: {
      src: "/images/industries/pumps-valves-fluid-handling.jpg",
      alt: "Yellow industrial pipelines with handwheel valves at a processing plant",
      // Keeps the valve handwheels in frame when the photo is cropped.
      position: "60% center",
    },
    // Same six criteria this page's intro names.
    heroHighlights: sharedHeroHighlights,
    intro:
      "International growth in this category is rarely won by generic export promotion. Buyers compare technical capability, application fit, quality evidence, total cost, delivery reliability and after-sales support. We build the market and buyer strategy around those criteria.",
    whoWeTarget: sharedWhoWeTarget,
    buyerSegments: {
      heading: "Who buys, and what they check",
      intro: "Four buyer groups, each judging a supplier on different evidence.",
      items: [
        {
          title: "OEMs and packagers",
          description: "Consistent quality, drawings and long-term supply.",
          checks: ["Consistent quality", "Drawings", "Long-term supply"],
        },
        {
          title: "EPC and project contractors",
          description:
            "Approved-vendor lists, standards compliance, test documentation and delivery schedules.",
          checks: [
            "Approved-vendor lists",
            "Standards compliance",
            "Test documentation",
            "Delivery schedules",
          ],
        },
        {
          title: "Industrial distributors and MRO buyers",
          description: "Availability, spares, price and technical support.",
          checks: ["Availability", "Spares", "Price", "Technical support"],
        },
        {
          title: "Utilities, water and process industries",
          description: "Performance data, materials and references.",
          checks: ["Performance data", "Materials", "References"],
        },
      ],
    },
    // shortcut: Intelligence pages for pumps or valves are linked per region once published.
    regionLinks: {
      heading: "Where to look first",
      links: [
        {
          label: "Middle East & GCC",
          href: "/regions/middle-east-gcc",
          description: "Industrial projects, energy and MRO with distributor-led channels.",
        },
        {
          label: "Europe",
          href: "/regions/europe",
          description: "Quality-led procurement that rewards documentation readiness.",
        },
        {
          label: "Africa",
          href: "/regions/africa",
          description: "Infrastructure and water projects through distributors.",
        },
      ],
    },
    problemsHeading: "Problems we solve",
    problemsIntro: "Export problems we help pump, valve and fluid-handling makers fix.",
    whatWeSolve: [
      "Too many markets and no clear priority.",
      "Heavy reliance on trade fairs and referrals.",
      "Unqualified distributor lists.",
      "Domestic messaging copied into overseas markets.",
      "Long sales cycles with no follow-up motion.",
      "No visibility into which region or segment converts.",
    ],
    regionalOpportunities: sharedRegionalOpportunities,
    faqAnswersInHtml: true,
    faqs: [
      {
        question: "Which region is best for Indian pump and valve exporters?",
        answer:
          "There is no single answer. The Gulf suits many first-time exporters because of project demand and fast buyer response. Europe rewards strong documentation. We score regions against your product range, certifications and margin needs.",
      },
      // HS code examples held back until [VERIFY: 6-digit codes per product].
      {
        question: "How do we find qualified overseas buyers for pumps and valves?",
        answer:
          "We start from your HS codes and the applications you serve, then map contractors, distributors and end users and verify decision-makers.",
      },
      {
        question: "How do we identify technically capable distributors?",
        answer:
          "We screen for product conflicts, customer overlap, technical sales and service ability, stock and spares support and financial standing, then check references before introducing anyone.",
      },
      {
        question: "Should we sell directly or through a channel partner?",
        answer:
          "Standard products with simple support can sell direct. Engineered products and replacement markets usually need local stock and service, which favours distributors. We recommend a route per market.",
      },
      {
        question: "How do we compete on more than price?",
        answer:
          "By showing evidence: test reports, material certificates, references, lead times and spares availability. We build these into your buyer-facing documents and outreach.",
      },
      {
        question: "What documents should we have ready before outreach?",
        answer:
          "A product catalogue with technical data, ISO and product certificates, sample test reports, a reference list with permission, and a price and lead-time structure for a first order. We review these during market selection.",
      },
    ],
    ctaLabel: "Find the Right International Market",
  },
  "packaging-process-equipment": {
    metaTitle: "Global Market Expansion for Indian Packaging & Process Equipment",
    metaDescription:
      "Find overseas buyers and channel partners for packaging machinery and process equipment.",
    h1: "Global Market Expansion for Indian Packaging & Process Equipment",
    heroImage: {
      src: "/images/industries/packaging-process-equipment.jpg",
      alt: "Filling nozzles above cans moving along an automated packaging line",
      // Keeps the filling head and can in frame when the photo is cropped.
      position: "45% center",
    },
    heroHighlights: sharedHeroHighlights,
    intro: sharedIntro,
    whoWeTarget: sharedWhoWeTarget,
    whatWeSolve: sharedWhatWeSolve,
    regionalOpportunities: sharedRegionalOpportunities,
    faqs: sharedFaqs,
    ctaLabel: "Find the Right International Market",
  },
};
