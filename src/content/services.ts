export interface ServiceFeature {
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceContent {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  covers: ServiceFeature[];
  framework: { heading: string; body: string };
  differentiator?: { heading: string; body: string };
  processNote: string;
  faqs: ServiceFaq[];
  proofNote: string;
  ctaLabel: string;
  ctaHref: string;
}

export const processSteps = [
  {
    title: "Assess",
    description: "Assess your product, capacity, export readiness and current international footprint.",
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
    description: "Scale only after the market, message and sales motion show evidence of traction.",
  },
];

const whoThisIsFor = {
  heading: "Who This Is For",
  body: "Indian B2B manufacturers and industrial companies with meaningful order values, technical products, multi-stakeholder buying processes or distributor-led routes to market.",
};

export const exportMarketSelection: ServiceContent = {
  slug: "export-market-selection",
  name: "Export Market Selection",
  metaTitle: "Export Market Selection Services | ExportGTM",
  metaDescription:
    "Find the best export markets for your product using demand, buyer accessibility, competition, channel opportunity and entry-difficulty analysis.",
  eyebrow: "EXPORT MARKET SELECTION",
  h1: "Choose Your Next Export Market With Evidence—Not Guesswork.",
  intro:
    "Choosing an export market should not start with \"Which country is growing fastest?\" It should start with a harder question: \"Where is there a realistic opportunity for our specific product, at our price point, with buyers we can actually reach?\"\n\nExportGTM helps Indian manufacturers and industrial B2B companies screen, compare and prioritize international markets before they commit sales capacity, certifications, travel or distributor investment.",
  covers: [
    {
      title: "Market Screening",
      description:
        "We evaluate candidate markets against your product category, target industries, demand signals and commercial constraints.",
    },
    {
      title: "Demand & Opportunity Assessment",
      description:
        "We look beyond total market size to identify the buyer segments and applications your current product, capacity and certifications can realistically serve.",
    },
    {
      title: "Competitive Landscape",
      description:
        "We map the suppliers you will actually compete with, including established regional players, international suppliers and other Indian exporters.",
    },
    {
      title: "Buyer Accessibility",
      description:
        "A large market is not useful if the buyers are difficult to reach. We assess buyer concentration, procurement structure and practical routes to engagement.",
    },
    {
      title: "Channel Opportunity",
      description:
        "We evaluate whether the market is better suited to direct sales, distributors, agents or a hybrid model.",
    },
    {
      title: "Entry Difficulty",
      description:
        "Certification, regulatory, localization and competitive friction are included in the decision rather than discovered late.",
    },
    {
      title: "Market Prioritization",
      description:
        "You receive a practical sequence: where to focus first, what to prepare next and what to deprioritize.",
    },
  ],
  framework: whoThisIsFor,
  processNote: "",
  faqs: [
    {
      question: "Which region should we prioritize first?",
      answer:
        "It depends on your product fit, demand signals, buyer accessibility and entry difficulty — Market Prioritization gives you a ranked sequence rather than a single guess.",
    },
    {
      question: "Are there enough buyers for our exact product?",
      answer:
        "That's what the Demand & Opportunity Assessment answers — we look beyond total market size to the buyer segments and applications your current product, capacity and certifications can realistically serve.",
    },
    {
      question: "Should we sell direct or through distributors?",
      answer:
        "We evaluate this directly under Channel Opportunity — whether the market is better suited to direct sales, distributors, agents or a hybrid model.",
    },
    {
      question: "Who are the actual decision-makers?",
      answer:
        "Buyer Accessibility assesses buyer concentration and procurement structure, so you know who you'd actually need to reach in each candidate market before committing resources.",
    },
    {
      question: "How do we create qualified international meetings?",
      answer:
        "Market Selection identifies where the opportunity is; International Buyer Acquisition and International Sales Execution then turn that into qualified meetings.",
    },
    {
      question: "How do we validate demand before building a local team?",
      answer:
        "Market Screening and Demand & Opportunity Assessment are designed to validate real demand and buyer accessibility before you commit sales capacity, certifications, travel or distributor investment.",
    },
  ],
  proofNote:
    "The Industrial Belt Manufacturer engagement — buyer and market research at scale — is a strong fit for what this service delivers.",
  ctaLabel: "Build My International GTM",
  ctaHref: "/contact?intent=strategy-call",
};

export const internationalGtmStrategy: ServiceContent = {
  slug: "international-gtm-strategy",
  name: "International GTM Strategy",
  metaTitle: "International GTM Strategy for Indian Manufacturers | ExportGTM",
  metaDescription:
    "Build an international go-to-market strategy around your target region, ICP, buyer behavior, pricing, channel model and sales motion.",
  eyebrow: "INTERNATIONAL GTM STRATEGY",
  h1: "Build an International GTM Strategy Around How Buyers Actually Buy.",
  intro:
    "Your domestic sales playbook cannot simply be translated into another market. Industrial buyers evaluate suppliers differently across regions. Procurement processes, technical requirements, pricing expectations, partner models and trust-building cycles can all change.\n\nExportGTM builds a practical international GTM strategy that connects market insight directly to buyer acquisition and sales execution.",
  covers: [
    {
      title: "International ICP",
      description:
        "Define the companies, applications, buyer roles and commercial characteristics that make an account a strong fit.",
    },
    {
      title: "Segment Prioritization",
      description:
        "Rank target segments by reachability, deal potential, competition and likely sales-cycle complexity.",
    },
    {
      title: "Positioning",
      description:
        "Build a region-relevant value proposition that addresses quality, certification, delivery, support, total cost and competitive alternatives.",
    },
    {
      title: "Pricing & Commercial Model",
      description:
        "Consider landed economics, channel margins, Incoterms and buyer expectations without treating domestic pricing as a global price list.",
    },
    {
      title: "Route to Market",
      description:
        "Choose direct sales, distributor/agent-led entry or a hybrid model based on product complexity and buyer access.",
    },
    {
      title: "Launch Plan",
      description:
        "Translate strategy into target accounts, campaigns, channel actions, milestones and reporting.",
    },
    {
      title: "Sales Motion",
      description:
        "Design the sales process around the reality of industrial B2B deal cycles—from first contact to technical evaluation, quotation and commercial closure.",
    },
  ],
  framework: whoThisIsFor,
  processNote: "",
  faqs: [
    {
      question: "Which region should we prioritize first?",
      answer:
        "Segment Prioritization ranks target segments by reachability, deal potential, competition and likely sales-cycle complexity once a region has been shortlisted through Export Market Selection.",
    },
    {
      question: "Are there enough buyers for our exact product?",
      answer:
        "That's confirmed upstream in Market Selection and Buyer Acquisition; here we turn a validated segment into an International ICP and a Route to Market built around how those buyers actually purchase.",
    },
    {
      question: "Should we sell direct or through distributors?",
      answer:
        "Route to Market is decided here directly — direct sales, distributor/agent-led entry or a hybrid model, based on your product's complexity and buyer access.",
    },
    {
      question: "Who are the actual decision-makers?",
      answer:
        "Positioning and the Sales Motion are built around the buying committee identified in your International ICP, not a single generic contact.",
    },
    {
      question: "How do we create qualified international meetings?",
      answer:
        "The Launch Plan translates strategy into target accounts, campaigns, channel actions, milestones and reporting — the first commercial campaigns that create those meetings.",
    },
    {
      question: "How do we validate demand before building a local team?",
      answer:
        "Pricing & Commercial Model and Route to Market are built around landed economics and buyer expectations, so you validate the commercial case before adding fixed local investment.",
    },
  ],
  proofNote:
    "Our honest proof pattern applies here: the Industrial Belt Manufacturer engagement shows the same disciplined, hands-on approach we bring to GTM strategy.",
  ctaLabel: "Build My International GTM",
  ctaHref: "/contact?intent=strategy-call",
};

export const internationalBuyerAcquisition: ServiceContent = {
  slug: "international-buyer-acquisition",
  name: "International Buyer Acquisition",
  metaTitle: "International Buyer Acquisition for Indian Manufacturers | ExportGTM",
  metaDescription:
    "Find and reach qualified international buyers with target-account mapping, decision-maker research, outbound and opportunity development.",
  eyebrow: "INTERNATIONAL BUYER ACQUISITION",
  h1: "Find the International Buyers Most Likely to Buy What You Build.",
  intro:
    "International buyer acquisition is not a database exercise. A list of importers is not a pipeline.\n\nExportGTM builds a focused target-account universe around your product, target region and ideal customer profile, then uses buyer research and multichannel outreach to create qualified commercial conversations.",
  covers: [
    {
      title: "Target-Account Mapping",
      description:
        "Identify companies by industry, region, company size, application and buying relevance.",
    },
    {
      title: "Buyer & Procurement Research",
      description:
        "Understand what each account buys, who influences the decision, how procurement works and what objections are likely.",
    },
    {
      title: "Decision-Maker Identification",
      description:
        "Find relevant procurement, sourcing, engineering, operations, commercial and business leaders rather than generic inboxes.",
    },
    {
      title: "Multichannel Outreach",
      description:
        "Coordinate email, phone, LinkedIn and relevant event-led outreach with region-specific messaging.",
    },
    {
      title: "Qualification",
      description:
        "Prioritize conversations where there is genuine product fit, buying authority and a realistic commercial need.",
    },
    {
      title: "Opportunity Development",
      description:
        "Support follow-up, objection handling, quotation progression and CRM visibility so meetings do not disappear after the first call.",
    },
    {
      title: "Pipeline Reporting",
      description:
        "Track accounts contacted, responses, meetings, qualified opportunities and pipeline—not activity volume alone.",
    },
  ],
  framework: whoThisIsFor,
  processNote: "",
  faqs: [
    {
      question: "Which region should we prioritize first?",
      answer:
        "We build the target-account universe around whichever region Export Market Selection has already prioritized, rather than running generic outreach everywhere at once.",
    },
    {
      question: "Are there enough buyers for our exact product?",
      answer:
        "Target-Account Mapping and Buyer & Procurement Research answer this directly, identifying companies by industry, region, size, application and buying relevance before any outreach begins.",
    },
    {
      question: "Should we sell direct or through distributors?",
      answer:
        "This service focuses on direct buyer acquisition; where a distributor-led route makes more sense, see Overseas Distributor Identification, and we can run both in parallel.",
    },
    {
      question: "Who are the actual decision-makers?",
      answer:
        "Decision-Maker Identification finds the relevant procurement, sourcing, engineering, operations, commercial and business leaders — not generic inboxes.",
    },
    {
      question: "How do we create qualified international meetings?",
      answer:
        "Multichannel outreach across email, phone, LinkedIn and relevant events, combined with Qualification before any introduction, is what turns a contact list into qualified conversations.",
    },
    {
      question: "How do we validate demand before building a local team?",
      answer:
        "Opportunity Development and Pipeline Reporting track accounts contacted, responses, meetings and qualified opportunities, giving you real evidence before you commit to local hires.",
    },
  ],
  proofNote:
    "The Industrial Belt Manufacturer engagement — 120+ qualified importers identified — is an excellent, truthful fit for this service.",
  ctaLabel: "Build My International GTM",
  ctaHref: "/contact?intent=proposal",
};

export const overseasDistributorIdentification: ServiceContent = {
  slug: "overseas-distributor-identification",
  name: "Overseas Distributor Identification",
  metaTitle: "Find Overseas Distributors & Channel Partners | ExportGTM",
  metaDescription:
    "Identify, qualify and develop overseas distributors and channel partners for industrial and B2B products.",
  eyebrow: "OVERSEAS DISTRIBUTOR IDENTIFICATION",
  h1: "Find Overseas Distributors Who Can Actually Sell, Support and Grow Your Product.",
  intro:
    "The wrong distributor can cost more than no distributor. A partner without technical capability, customer access or commitment can consume a territory while creating the illusion of market presence.\n\nExportGTM maps and qualifies potential distributors, agents and channel partners around the commercial requirements of your product and target region.",
  covers: [
    {
      title: "Distributor Mapping",
      description:
        "Build a region-specific universe of potential partners by product category, industry and territory.",
    },
    {
      title: "Territory Analysis",
      description:
        "Understand where partner coverage is strong and where complementary coverage may be required.",
    },
    {
      title: "Partner Qualification",
      description:
        "Evaluate product conflicts, customer overlap, sales capability, technical depth and relevant market experience.",
    },
    {
      title: "Capability Assessment",
      description:
        "Review technical sales, service support, warehousing/logistics where relevant and commercial capacity.",
    },
    {
      title: "Partner Outreach",
      description: "Engage potential partners and qualify genuine interest before introductions.",
    },
    {
      title: "Due Diligence Support",
      description:
        "Structure reference checks, business verification and red-flag review before commitment.",
    },
    {
      title: "Onboarding Support",
      description:
        "Coordinate early training, commercial alignment and relationship management after selection.",
    },
  ],
  framework: whoThisIsFor,
  processNote: "",
  faqs: [
    {
      question: "Which region should we prioritize first?",
      answer:
        "Distributor Mapping builds a region-specific universe of potential partners once Export Market Selection has prioritized where to focus.",
    },
    {
      question: "Are there enough buyers for our exact product?",
      answer:
        "Territory Analysis shows where partner coverage is strong and where complementary coverage may be required, which tells you whether a distributor route can reach enough of the market.",
    },
    {
      question: "Should we sell direct or through distributors?",
      answer:
        "This service is built specifically for the distributor-led route — Partner Qualification and Capability Assessment tell you whether a distributor route beats going direct for your product.",
    },
    {
      question: "Who are the actual decision-makers?",
      answer:
        "Partner Outreach engages potential partners and qualifies genuine interest at the decision-making level before any introduction is made to you.",
    },
    {
      question: "How do we create qualified international meetings?",
      answer:
        "Due Diligence Support structures reference checks and business verification before commitment, so the meetings that reach you are with partners worth talking to.",
    },
    {
      question: "How do we validate demand before building a local team?",
      answer:
        "A qualified distributor is itself a way to validate and serve a market without building a local team — Capability Assessment confirms they can actually sell, support and grow your product first.",
    },
  ],
  proofNote:
    "Our honest proof pattern applies here: the Industrial Belt Manufacturer engagement shows the same rigor we bring to partner qualification.",
  ctaLabel: "Build My International GTM",
  ctaHref: "/contact?intent=proposal",
};

export const internationalSalesExecution: ServiceContent = {
  slug: "international-sales-execution",
  name: "International Sales Execution",
  metaTitle: "International Sales Execution for Indian Manufacturers | ExportGTM",
  metaDescription:
    "Launch and grow international sales with buyer outreach, account development, sales representation, pipeline management and reporting.",
  eyebrow: "INTERNATIONAL SALES EXECUTION",
  h1: "Enter New Regions Without Building a Full Overseas Sales Team on Day One.",
  intro:
    "A market strategy is only useful when somebody executes it. ExportGTM provides international sales execution for Indian B2B companies that want market presence and pipeline without immediately building a full local team.\n\nWe can support the launch, buyer outreach, account development and channel activity needed to validate a market before larger fixed investment.",
  covers: [
    {
      title: "Market Launch",
      description:
        "Turn the GTM plan into coordinated commercial activity, messaging and first-wave account outreach.",
    },
    {
      title: "Sales Representation",
      description:
        "Support meetings, industry interactions and buyer conversations where local presence improves trust and responsiveness.",
    },
    {
      title: "Outbound Execution",
      description: "Run ongoing prospecting, discovery, qualification and opportunity progression.",
    },
    {
      title: "Pipeline Generation",
      description: "Maintain defined stages, next actions and commercial visibility across active opportunities.",
    },
    {
      title: "Account Development",
      description: "Keep direct accounts and distributor relationships active after the first interaction or order.",
    },
    {
      title: "Reporting",
      description: "Provide structured visibility into meetings, opportunities, partner activity and agreed commercial targets.",
    },
    {
      title: "Scale Decision",
      description:
        "Use market evidence to decide when to add local hires, entities, inventory or deeper channel investment.",
    },
  ],
  framework: whoThisIsFor,
  processNote: "",
  faqs: [
    {
      question: "Which region should we prioritize first?",
      answer:
        "Market Launch turns the GTM plan into coordinated commercial activity for whichever region Export Market Selection and International GTM Strategy have already prioritized.",
    },
    {
      question: "Are there enough buyers for our exact product?",
      answer:
        "Outbound Execution and Pipeline Generation give you a running, evidence-based answer through ongoing prospecting, discovery and qualification rather than a one-time estimate.",
    },
    {
      question: "Should we sell direct or through distributors?",
      answer:
        "Account Development keeps both direct accounts and distributor relationships active after the first interaction, so the two routes aren't mutually exclusive here.",
    },
    {
      question: "Who are the actual decision-makers?",
      answer:
        "Sales Representation puts the right person in front of decision-makers for meetings and industry interactions where local presence improves trust and responsiveness.",
    },
    {
      question: "How do we create qualified international meetings?",
      answer:
        "That is the direct output of Market Launch and Outbound Execution — coordinated first-wave account outreach followed by ongoing prospecting and qualification.",
    },
    {
      question: "How do we validate demand before building a local team?",
      answer:
        "Reporting provides structured visibility into meetings, opportunities, partner activity and agreed commercial targets — the evidence behind the Scale Decision on local hires, entities or inventory.",
    },
  ],
  proofNote:
    "Our honest proof pattern applies here: the Industrial Belt Manufacturer engagement shows the same disciplined, hands-on approach we bring to launch and execution.",
  ctaLabel: "Build My International GTM",
  ctaHref: "/contact?intent=strategy-call",
};

export const services: ServiceContent[] = [
  exportMarketSelection,
  internationalGtmStrategy,
  internationalBuyerAcquisition,
  overseasDistributorIdentification,
  internationalSalesExecution,
];
