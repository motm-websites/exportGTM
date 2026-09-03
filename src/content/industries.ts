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

const sharedIntro =
  "International growth for this category is rarely won by generic export promotion. Buyers compare technical capability, application fit, quality evidence, total cost, delivery reliability and after-sales support. ExportGTM builds the market and buyer strategy around those realities.";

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
  },
  "pumps-valves-fluid-handling": {
    metaTitle: "Export Opportunities for Indian Pumps, Valves & Fluid Equipment",
    metaDescription:
      "Build international buyer and distributor pipelines for pumps, valves, compressors and fluid-handling products.",
    h1: "Export Opportunities for Indian Pumps, Valves & Fluid Equipment",
    intro: sharedIntro,
    whoWeTarget: sharedWhoWeTarget,
    whatWeSolve: sharedWhatWeSolve,
    regionalOpportunities: sharedRegionalOpportunities,
    faqs: sharedFaqs,
    ctaLabel: "Find the Right International Market",
  },
  "packaging-process-equipment": {
    metaTitle: "Global Market Expansion for Indian Packaging & Process Equipment",
    metaDescription:
      "Find overseas buyers and channel partners for packaging machinery and process equipment.",
    h1: "Global Market Expansion for Indian Packaging & Process Equipment",
    intro: sharedIntro,
    whoWeTarget: sharedWhoWeTarget,
    whatWeSolve: sharedWhatWeSolve,
    regionalOpportunities: sharedRegionalOpportunities,
    faqs: sharedFaqs,
    ctaLabel: "Find the Right International Market",
  },
};
