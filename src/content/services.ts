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
  framework: {
    heading: string;
    body: string;
    /** Structured version of body, shown as good-fit / not-fit cards when present. */
    fit?: {
      good: string[];
      notFit: string;
      /** Label above notFit; defaults to "Not the right fit if". */
      notFitLabel?: string;
      alternative: { label: string; href: string };
    };
  };
  differentiator?: { heading: string; body: string };
  processNote: string;
  faqs: ServiceFaq[];
  proofNote: string;
  ctaLabel: string;
  ctaHref: string;
  /** GTM event fired by the primary CTA (brief Section 1.3). */
  ctaEvent?: string;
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

export const exportMarketSelection: ServiceContent = {
  slug: "export-market-selection",
  name: "Export Market Selection",
  metaTitle: "Export Market Selection for Indian Manufacturers | ExportGTM",
  metaDescription:
    "Find which export markets fit your product. We score demand, buyer access, competition, channels and entry barriers, then rank where to sell first.",
  eyebrow: "EXPORT MARKET SELECTION",
  h1: "Export Market Selection Services for Indian Manufacturers",
  intro:
    "Most export plans start with the wrong question: which country is growing fastest? The better question is where your specific product, at your price point, can win buyers you can actually reach.\n\nOur export market selection service screens and ranks candidate markets on demand, competition, buyer accessibility, channel options and entry difficulty, so you commit sales time, certifications and travel to the right markets first.",
  covers: [
    { title: "A ranked shortlist of markets", description: "with the scoring reasons behind each rank." },
    {
      title: "Demand and application analysis",
      description: "for your product category and HS codes, beyond total market size.",
    },
    {
      title: "A competitor map",
      description: "regional suppliers, international suppliers and other Indian exporters you will face.",
    },
    {
      title: "A buyer-accessibility view",
      description:
        "how concentrated buyers are, how procurement works and the practical routes to reach them.",
    },
    {
      title: "A channel recommendation per market",
      description: "direct sales, distributors, agents or a hybrid.",
    },
    {
      title: "An entry-difficulty summary",
      description:
        "certifications, regulation, duties and localisation, so none of it is discovered late.",
    },
    { title: "A priority sequence", description: "enter first, prepare next, deprioritise, and why." },
  ],
  framework: {
    heading: "Who this is for",
    body: "Indian B2B manufacturers and industrial companies with technical products, meaningful order values and multi-stakeholder buying processes, who are choosing a first or next export market.\n\nIt is less useful if you have already chosen your market and only need buyer introductions. In that case start with buyer acquisition.",
    fit: {
      good: [
        "Indian B2B manufacturers and industrial companies",
        "Technical products with meaningful order values",
        "Multi-stakeholder buying processes",
        "Choosing a first or next export market",
      ],
      notFit:
        "You have already chosen your market and only need buyer introductions.",
      alternative: {
        label: "Start with buyer acquisition",
        href: "/services/international-buyer-acquisition",
      },
    },
  },
  processNote: "",
  faqs: [
    {
      question: "Which region should we prioritise first?",
      answer:
        "It depends on your product, certification readiness and margin needs. Markets with lower documentation barriers and fast buyer response can suit a first entry, while markets with stricter requirements can reward readiness with longer, higher-margin relationships. Our scoring weighs your situation instead of defaulting to a favourite region.",
    },
    {
      question: "Are there enough buyers for our exact product?",
      answer:
        "We test this before recommending a market. We look at import data for your HS codes, the number and type of relevant importers and distributors, and how well your product fits their applications. A market with too few reachable buyers drops down the ranking.",
    },
    {
      question: "Should we sell direct or through distributors?",
      answer:
        "It depends on product complexity, service needs, order size and how local buyers purchase. We recommend a route market by market. If distributors suit you, our distributor identification service finds and qualifies them.",
    },
    {
      question: "Who are the actual decision-makers?",
      answer:
        "It varies by segment: sourcing or procurement for OEM buyers, engineering for technical specification, plant or maintenance leaders for replacement and MRO, and project procurement for engineering contractors. We map the roles for each target segment in the strategy and buyer acquisition stages.",
    },
    {
      question: "How is this different from a market research report?",
      answer:
        "A report describes a market. We recommend an order of entry for your product and connect it to buyer and distributor work, so the decision turns into action.",
    },
    {
      question: "How do we validate demand before building a local team?",
      answer:
        "We test demand in stages: a target-account list, outreach to qualified accounts and measured meetings and opportunities. Only then do we advise on local hires, entities or inventory. Our sales execution service runs this validation.",
    },
  ],
  proofNote:
    "An Indian industrial belt manufacturer used our market and buyer research to move from no international route to market to a researched universe of 300+ companies and 120+ qualified importers.",
  ctaLabel: "Get My Market Ranking",
  ctaHref: "/contact",
  ctaEvent: "cta_market_selection",
};

// Page-only sections for /services/export-market-selection (brief Section 4).
export const exportMarketSelectionExtras = {
  hero: {
    secondaryCta: { label: "Try the Market Selector", href: "/market-selector" },
    // Figures from the industrial belt manufacturer case study.
    stats: [
      { value: "300+", label: "companies researched" },
      { value: "120+", label: "qualified importers found" },
      { value: "6", label: "scoring factors per market" },
    ],
    badge: {
      title: "Every market scored on",
      items: [
        "Market attractiveness",
        "Buyer accessibility",
        "Channel opportunity",
        "Competitive position",
        "Market readiness",
        "Entry difficulty",
      ],
    },
  },
  coversHeading: "What you receive",
  // shortcut: step 4's [CONFIRM: validation methods] detail is held back until delivery confirms it.
  steps: [
    {
      title: "Intake",
      description:
        "We review your product range, capacity, certifications, price position and current international footprint.",
    },
    {
      title: "Long list",
      description:
        "We build a long list of countries from import data for your HS codes and from the applications your product serves.",
    },
    {
      title: "Screening and scoring",
      description:
        "Each candidate is scored on six factors: market attractiveness, buyer accessibility, channel opportunity, competitive position, market readiness and entry difficulty.",
    },
    {
      title: "Validation",
      description:
        "We check the top markets against buyer-side evidence such as the number and type of relevant importers and distributors.",
    },
    {
      title: "Recommendation",
      description: "You receive the ranked sequence and a clear next step for the first market.",
    },
  ],
  proof: {
    heading: "Proof",
    href: "/case-studies/industrial-belt-manufacturer",
    linkLabel: "Read the case study",
  },
  related: [
    { label: "Export Market Selector tool", href: "/market-selector" },
    { label: "Export intelligence by industry and country", href: "/intelligence" },
    {
      label: "UAE vs. Germany: Which Should Be Your First Export Market?",
      href: "/blog/uae-vs-germany-first-export-market",
    },
    { label: "Export to the Middle East & GCC", href: "/regions/middle-east-gcc" },
    { label: "Export to Europe", href: "/regions/europe" },
    {
      label: "International GTM strategy",
      href: "/services/international-gtm-strategy",
      description: "Turn the chosen market into a go-to-market plan: ICP, positioning, pricing and route to market.",
      featured: true,
    },
  ],
};

export const internationalGtmStrategy: ServiceContent = {
  slug: "international-gtm-strategy",
  name: "International GTM Strategy",
  metaTitle: "International GTM Strategy for Manufacturers | ExportGTM",
  metaDescription:
    "Build an international go-to-market plan: overseas ICP, positioning, pricing and route to market designed around how industrial buyers actually purchase.",
  eyebrow: "INTERNATIONAL GTM STRATEGY",
  h1: "International Go-to-Market Strategy for Indian Manufacturers",
  intro:
    "Your domestic sales playbook cannot simply be translated into another market. Industrial buyers evaluate suppliers differently across regions: procurement processes, technical requirements, pricing expectations, partner models and trust-building cycles all change.\n\nWe build a practical international go-to-market strategy that connects market insight directly to buyer acquisition and sales execution, so the plan becomes campaigns, accounts and meetings, not a slide deck.",
  covers: [
    {
      title: "International ideal customer profile (ICP)",
      description:
        "the companies, applications, buyer roles and commercial traits that make an account a strong fit.",
    },
    {
      title: "Segment prioritisation",
      description:
        "target segments ranked by reachability, deal potential, competition and sales-cycle complexity.",
    },
    {
      title: "Positioning by region",
      description:
        "a value proposition built on quality evidence, certifications, delivery, total cost and support, compared with the alternatives buyers consider.",
    },
    {
      title: "Pricing and commercial model",
      description:
        "landed cost, channel margins, Incoterms and buyer expectations, instead of a domestic price list.",
    },
    {
      title: "Route to market",
      description: "direct, distributor or hybrid, chosen for your product complexity and buyer access.",
    },
    {
      title: "Launch plan",
      description: "first accounts, campaigns, channel actions, milestones and reporting.",
    },
    {
      title: "Sales motion",
      description:
        "stages from first contact to technical evaluation, quotation and commercial closure, with the CRM stages to match.",
    },
  ],
  framework: {
    heading: "Who this is for",
    body: "Indian manufacturers with technical products that have chosen a target region and need a clear plan before committing sales resources.\n\nIf you are still deciding which region to enter, start with export market selection.",
    fit: {
      good: [
        "Indian manufacturers with technical products",
        "A target region already chosen",
        "Need a clear plan before committing sales resources",
        "Want positioning, pricing and route to market decided first",
      ],
      notFitLabel: "Start one step earlier if",
      notFit: "You are still deciding which region or country to enter.",
      alternative: { label: "Start with export market selection", href: "/services/export-market-selection" },
    },
  },
  processNote: "",
  faqs: [
    {
      question: "What is an international go-to-market strategy?",
      answer:
        "It is the plan for how you will win customers in a specific overseas region: who you target, what you promise, how you price, how you reach buyers and what the sales process looks like. For manufacturers it also covers certification evidence and channel choice.",
    },
    {
      question: "How is it different from our domestic sales plan?",
      answer:
        "Buyers, procurement rules, competitors and trust signals change by region. A plan that works domestically usually needs a new customer profile, new proof points, landed-cost pricing and a different channel model.",
    },
    {
      question: "Do we need a separate strategy for each country?",
      answer:
        "We plan at region level first, because many buyer behaviours and channel structures are shared within a region. We then adapt messaging, pricing and compliance for the first one or two countries.",
    },
    {
      question: "How do you set export prices?",
      answer:
        "We start from landed cost: ex-works cost, freight, insurance, duties, channel margin and payment terms under the chosen Incoterm. We then compare it with competing suppliers so the price is credible and still profitable.",
    },
    {
      question: "What does positioning mean for an industrial product?",
      answer:
        "It means the reasons a technical buyer should shortlist you: certifications, test evidence, delivery reliability, support and total cost. We build these into the messaging and the documents buyers ask for.",
    },
    {
      question: "Can we execute the plan ourselves?",
      answer:
        "Yes. The plan is written so your team can run it. If you prefer, our buyer acquisition and sales execution services carry it out.",
    },
  ],
  proofNote:
    "The strategy stage connects to the buyer research in our industrial belt manufacturer engagement, where 300+ companies were researched and 120+ qualified importers identified.",
  ctaLabel: "Plan My International GTM",
  ctaHref: "/contact",
  ctaEvent: "cta_gtm_strategy",
};

// Page-only sections for /services/international-gtm-strategy (brief Section 5).
export const internationalGtmStrategyExtras = {
  coversHeading: "What you receive",
  steps: [
    {
      title: "Inputs",
      description: "We start from the region priorities set in market selection, or from your own shortlist.",
    },
    {
      title: "Buyer and segment work",
      description: "We define the ICP, the buying committee and the segments to approach first.",
    },
    {
      title: "Positioning and pricing",
      description: "We build messaging and a landed-cost price logic for the region.",
    },
    {
      title: "Route and motion",
      description: "We choose the route to market and design the sales process and reporting.",
    },
    {
      title: "Launch plan",
      description:
        "We turn the strategy into a first-wave account list, campaign plan and 90-day milestones.",
    },
  ],
  proof: {
    heading: "Proof",
    href: "/case-studies/industrial-belt-manufacturer",
    linkLabel: "Read the case study",
  },
  // shortcut: landed cost calculator link is added once the calculator is live.
  related: [
    { label: "Export market selection", href: "/services/export-market-selection" },
    { label: "International sales execution", href: "/services/international-sales-execution" },
    { label: "Export markets by region", href: "/regions" },
    {
      label: "A Founder's Guide to Choosing Between Direct Buyers and Distributors",
      href: "/blog/direct-buyers-vs-distributors-founders-guide",
    },
    {
      label: "International buyer acquisition",
      href: "/services/international-buyer-acquisition",
      description: "Put the plan to work: target accounts, decision-maker research and outreach that creates qualified conversations.",
      featured: true,
    },
  ],
};

export const internationalBuyerAcquisition: ServiceContent = {
  slug: "international-buyer-acquisition",
  name: "International Buyer Acquisition",
  metaTitle: "Find International Buyers for Your Products | ExportGTM",
  metaDescription:
    "Target-account mapping, decision-maker research and structured outbound that turns overseas importers into qualified conversations for Indian exporters.",
  eyebrow: "INTERNATIONAL BUYER ACQUISITION",
  h1: "Find International Buyers for Your Industrial Products",
  intro:
    "A list of importers is not a pipeline. International buyer acquisition means finding the companies that actually buy what you make, reaching the right people inside them, and following up until there is a qualified conversation.\n\nWe build a focused target-account universe around your product, region and ideal customer profile, then run buyer research and multichannel outreach to create qualified commercial conversations.",
  covers: [
    {
      title: "Target-account mapping",
      description: "companies chosen by industry, region, size, application and buying relevance.",
    },
    {
      title: "Buyer and procurement research",
      description:
        "what each account buys, who influences the decision, how procurement works and likely objections.",
    },
    {
      title: "Decision-maker identification",
      description:
        "procurement, sourcing, engineering, operations and commercial leaders, not generic inboxes.",
    },
    {
      title: "Multichannel outreach",
      description: "email, phone, LinkedIn and event-led contact with region-specific messaging.",
    },
    {
      title: "Qualification",
      description: "conversations prioritised for product fit, buying authority and a realistic need.",
    },
    {
      title: "Opportunity development",
      description:
        "follow-up, objection handling, quotation progress and CRM visibility so meetings do not disappear after the first call.",
    },
    {
      title: "Pipeline reporting",
      description: "accounts contacted, replies, meetings, qualified opportunities and pipeline value.",
    },
  ],
  framework: {
    heading: "Who this is for",
    body: "Indian manufacturers and industrial companies that want direct overseas buyers, have a clear product and capacity to serve orders, and have chosen a region to start with.\n\nFor service-heavy or technical products where local support matters, pair this with distributor identification.",
    fit: {
      good: [
        "Indian manufacturers and industrial companies",
        "Want direct overseas buyers",
        "Clear product and capacity to serve orders",
        "A region already chosen to start with",
      ],
      notFitLabel: "Pair it with distributors if",
      notFit:
        "Your product is service-heavy or technical and buyers expect local support. Combine this with distributor identification.",
      alternative: {
        label: "See distributor identification",
        href: "/services/overseas-distributor-identification",
      },
    },
  },
  processNote: "",
  // shortcut: "Can outreach be done in the buyer's language?" is held back until [CONFIRM: languages] is resolved.
  faqs: [
    {
      question: "How do you find importers for a specific product?",
      answer:
        "We start from your HS codes and the applications your product serves. We then combine import and trade data, distributor and trade-association directories, trade-fair exhibitor lists and professional networks, and verify each company before it goes on the list.",
    },
    {
      question: "How do you check that a buyer is genuine?",
      answer:
        "We check company registration and website history, confirm the contact’s role, review trade activity, and ask for references or credit checks where the order size justifies it. Payment terms are discussed early to filter out time-wasters.",
    },
    {
      question: "How many qualified conversations can we expect?",
      answer:
        "It depends on the product, the region and how well your documents support a first order, so we do not promise a number before the target profile is agreed. We report the full funnel so you can judge progress.",
    },
    {
      question: "Is this just a lead list?",
      answer:
        "No. A list is the starting point. We also research buyers, run outreach, qualify replies and support follow-up through quotation, with CRM visibility on every opportunity.",
    },
    {
      question: "How do you stay compliant when contacting buyers?",
      answer:
        "Outreach follows the email and data-protection rules that apply to the contact’s country, for example GDPR for contacts in the EU.",
    },
  ],
  proofNote:
    "In our industrial belt manufacturer engagement we researched 300+ companies and identified 120+ qualified importers for a manufacturer with no international pipeline.",
  ctaLabel: "Build My Buyer Pipeline",
  ctaHref: "/contact",
  ctaEvent: "cta_buyer_acquisition",
};

// Page-only sections for /services/international-buyer-acquisition (brief Section 6).
// shortcut: "Engagement and timeline" is entirely [CONFIRM] (length, team, scope), so it is not rendered yet.
export const internationalBuyerAcquisitionExtras = {
  coversHeading: "What you receive",
  steps: [
    {
      title: "Define the target",
      description: "We confirm your product, HS codes, region and ideal customer profile.",
    },
    {
      title: "Build the account universe",
      description:
        "We combine trade data, distributor and association directories, exhibitor lists and professional networks, then verify each company.",
    },
    { title: "Map the buyers", description: "We identify the right roles and verify contact details." },
    {
      title: "Run outreach",
      description:
        "We run sequenced outreach with region-specific messaging across email, phone and LinkedIn.",
    },
    {
      title: "Qualify and progress",
      description: "We qualify replies, hand over meetings and support follow-up through quotation.",
    },
    // shortcut: "every week or month" dropped until [CONFIRM: reporting cadence] is resolved.
    { title: "Report", description: "You see the funnel, not only activity counts." },
  ],
  proof: {
    heading: "Proof",
    href: "/case-studies/industrial-belt-manufacturer",
    linkLabel: "Read the case study",
  },
  // shortcut: the two buyer-finding guides are linked once they are published.
  related: [
    { label: "Before: Export market selection", href: "/services/export-market-selection" },
    { label: "Overseas distributor identification", href: "/services/overseas-distributor-identification" },
    { label: "Export guidance by industry", href: "/industries" },
    { label: "Export markets by region", href: "/regions" },
    {
      label: "International sales execution",
      href: "/services/international-sales-execution",
      description: "Turn qualified conversations into signed orders, with outreach, follow-up and negotiation run for you.",
      featured: true,
    },
  ],
};

export const overseasDistributorIdentification: ServiceContent = {
  slug: "overseas-distributor-identification",
  name: "Overseas Distributor Identification",
  metaTitle: "Find Overseas Distributors & Channel Partners | ExportGTM",
  metaDescription:
    "Map, qualify and onboard overseas distributors and agents for industrial products, with due diligence, territory analysis and partner outreach.",
  eyebrow: "OVERSEAS DISTRIBUTOR IDENTIFICATION",
  h1: "Find Overseas Distributors Who Can Sell, Support and Grow Your Product",
  intro:
    "The wrong distributor can cost more than no distributor. A partner without technical capability, customer access or commitment can hold a territory for years while creating the illusion of market presence.\n\nWe map and qualify distributors, agents and channel partners against the commercial requirements of your product and target region, then support the first steps of the relationship.",
  covers: [
    {
      title: "Distributor mapping",
      description: "a region-specific universe of partners by product category, industry and territory.",
    },
    {
      title: "Territory analysis",
      description: "where coverage is strong and where complementary partners may be needed.",
    },
    {
      title: "Partner qualification",
      description:
        "product conflicts, customer overlap, sales capability, technical depth and market experience.",
    },
    {
      title: "Capability assessment",
      description:
        "technical sales, service support, warehousing and logistics where relevant, and commercial capacity.",
    },
    {
      title: "Partner outreach",
      description: "we engage candidates and confirm genuine interest before any introduction.",
    },
    {
      title: "Due diligence support",
      description: "reference checks, business verification and red-flag review before commitment.",
    },
    {
      title: "Onboarding support",
      description: "early training, commercial alignment and relationship management after selection.",
    },
  ],
  framework: {
    heading: "Who this is for",
    body: "Indian manufacturers of technical, service-dependent or capital products, where local presence, stock or after-sales support decides the sale.\n\nIf your product is simple and sold on price, direct buyer acquisition may be a better route.",
    fit: {
      good: [
        "Indian manufacturers of technical or capital products",
        "Service-dependent products that need after-sales support",
        "Buyers who expect local presence or stock",
        "Sales that depend on a partner on the ground",
      ],
      notFitLabel: "A better route may be direct if",
      notFit: "Your product is simple and sold mainly on price, so a distributor's margin adds cost without adding value.",
      alternative: { label: "See buyer acquisition", href: "/services/international-buyer-acquisition" },
    },
  },
  processNote: "",
  // shortcut: "How long does it take to find a distributor?" is held back until [CONFIRM: timeline] is resolved.
  faqs: [
    {
      question: "Should we use a distributor or an agent?",
      answer:
        "Use a distributor when stock, local service or credit are needed and you want the partner to own the customer relationship in a territory. Use an agent when you want to keep control of pricing and invoicing and only need local introductions.",
    },
    {
      question: "When should we give a distributor exclusivity?",
      answer:
        "Only after they show commitment. Link exclusivity to minimum purchase or sales targets, a limited territory, a fixed term and clear termination rights, and review it regularly.",
    },
    {
      question: "How many distributors do we need per country?",
      answer:
        "It depends on the size of the market and the product. Smaller markets often work with one strong partner. Larger or fragmented markets may need regional partners with clear territory limits.",
    },
    {
      question: "How do you verify a distributor?",
      answer:
        "We check company records, the product portfolio for conflicts, customer references, technical and service capability and financial standing, and review red flags before any introduction.",
    },
    {
      question: "What should a distributor agreement cover?",
      answer:
        "Territory, exclusivity and its conditions, minimum targets, term and termination, pricing and payment terms, service and warranty duties, intellectual property, and governing law and dispute resolution. Your legal counsel should draft and review the agreement; we support the commercial structure.",
    },
  ],
  proofNote:
    "Our qualification approach is the same discipline behind our industrial belt manufacturer engagement, where 300+ companies were researched before 120+ qualified importers were identified.",
  ctaLabel: "Find My Distributors",
  ctaHref: "/contact",
  ctaEvent: "cta_distributors",
};

// Page-only sections for /services/overseas-distributor-identification (brief Section 7).
// shortcut: "Engagement and timeline" copy is entirely [CONFIRM] (duration, scope), so only the explainer is rendered.
export const overseasDistributorIdentificationExtras = {
  coversHeading: "What you receive",
  steps: [
    {
      title: "Define the partner profile",
      description: "Product category, customers, technical needs and territory.",
    },
    {
      title: "Map candidates",
      description:
        "Distributors and agents in the target region, from directories, trade data and industry sources.",
    },
    { title: "Score and shortlist", description: "Using the criteria below." },
    {
      title: "Outreach and interviews",
      description: "We confirm interest, capacity and commitment.",
    },
    { title: "Due diligence", description: "References, business checks and red flags." },
    {
      title: "Introduce and onboard",
      description: "Introductions, commercial alignment and early support.",
    },
  ],
  qualificationCriteria:
    "product conflict; customer overlap; technical depth; service capability; financial standing; territory reach; commercial commitment.",
  explainer: {
    heading: "Distributor vs agent",
    body: "A distributor buys from you, holds stock and resells, and usually carries the credit risk and local service. An agent sells on commission and does not take title to the goods. The right choice depends on your product and the market.",
    sides: [
      {
        name: "Distributor",
        summary: "Buys, stocks and resells your product",
        rows: [
          { label: "Role", value: "Buys from you and resells to buyers" },
          { label: "Stock", value: "Holds stock locally" },
          { label: "Title", value: "Takes title to the goods" },
          { label: "Earns by", value: "Resale margin" },
          { label: "Credit risk", value: "Usually carried by the distributor" },
          { label: "Local service", value: "Usually provided by the distributor" },
        ],
      },
      {
        name: "Agent",
        summary: "Sells for you on commission",
        rows: [
          { label: "Role", value: "Finds buyers and sells on your behalf" },
          { label: "Stock", value: "Does not hold your stock" },
          { label: "Title", value: "Does not take title to the goods" },
          { label: "Earns by", value: "Commission on sales" },
          { label: "Credit risk", value: "Stays with you" },
          { label: "Local service", value: "Arranged by you" },
        ],
      },
    ],
    note: "The right choice depends on your product and the market. We help you weigh both before any partner is shortlisted.",
  },
  proof: {
    heading: "Proof",
    href: "/case-studies/industrial-belt-manufacturer",
    linkLabel: "Read the case study",
  },
  // shortcut: guides (agent vs distributor, distributor agreement checklist, find distributors overseas) are linked once published.
  related: [
    { label: "Export market selection", href: "/services/export-market-selection" },
    { label: "Export guidance by industry", href: "/industries" },
    { label: "Export markets by region", href: "/regions" },
    {
      label: "International sales execution",
      href: "/services/international-sales-execution",
      description: "Keep new distributors active with account development, partner support and pipeline reporting.",
      featured: true,
    },
  ],
};

export const internationalSalesExecution: ServiceContent = {
  slug: "international-sales-execution",
  name: "International Sales Execution",
  metaTitle: "Outsourced Export Sales for Indian Manufacturers | ExportGTM",
  metaDescription:
    "Launch a new export market without building an overseas team. Outbound, account development, distributor management and pipeline reporting.",
  eyebrow: "INTERNATIONAL SALES EXECUTION",
  h1: "Outsourced Export Sales: Enter New Markets Without Building an Overseas Team",
  intro:
    "A market strategy is only useful when someone executes it. Our international sales execution service gives Indian B2B companies market presence and pipeline without hiring a full local team on day one.\n\nWe run the launch, buyer outreach, account development and channel activity needed to prove a market before you commit to larger fixed investment.",
  covers: [
    {
      title: "Market launch",
      description: "the plan turned into coordinated messaging, campaigns and first-wave outreach.",
    },
    {
      title: "Sales representation",
      description:
        "support in meetings, industry interactions and buyer conversations where local presence builds trust.",
    },
    {
      title: "Outbound execution",
      description: "ongoing prospecting, discovery, qualification and opportunity progress.",
    },
    {
      title: "Pipeline generation",
      description: "defined stages, next actions and visibility across active opportunities.",
    },
    {
      title: "Account development",
      description:
        "direct accounts and distributor relationships kept active after the first interaction or order.",
    },
    {
      title: "Commercial support",
      description:
        "landed-cost pricing, letter of credit and Incoterms guidance, and negotiation support through to a signed order.",
    },
    {
      title: "Reporting and scale decision",
      description:
        "meetings, opportunities and partner activity against agreed targets, and clear evidence for when to hire, set up an entity or hold stock.",
    },
  ],
  framework: {
    heading: "Who this is for",
    body: "Indian B2B manufacturers that have chosen a market, have a product and documents ready for overseas buyers, and want sales activity and pipeline without a local team.\n\nIt is not a substitute for production capacity or export readiness. We will tell you if you are not ready.",
    fit: {
      good: [
        "Indian B2B manufacturers with a market already chosen",
        "Product and documents ready for overseas buyers",
        "Want sales activity and pipeline in that market",
        "Not ready to build a local team yet",
      ],
      notFit:
        "You still need production capacity or export readiness. This service is not a substitute for either, and we will tell you if you are not ready.",
      alternative: { label: "Talk to us about readiness", href: "/contact" },
    },
  },
  processNote: "",
  // shortcut: held back until [CONFIRM] is resolved: "Who owns the buyer relationship?",
  // "How is this different from an export management company?" (wording) and "What is the minimum commitment?".
  faqs: [
    {
      question: "Do you sell on our behalf or only generate leads?",
      answer:
        "We run the sales activity: outreach, qualification, follow-up and support through quotation and negotiation.",
    },
    {
      question: "When should we hire locally?",
      answer:
        "When the market shows evidence: steady qualified opportunities, repeat orders and distributors or buyers asking for local support. We give you the pipeline data to make that decision.",
    },
    {
      question: "How do you report progress?",
      answer:
        "You see the full funnel: accounts contacted, replies, meetings, qualified opportunities, pipeline and next actions. We report on meetings and opportunities, not activity volume alone.",
    },
  ],
  proofNote:
    "Our work for an Indian industrial belt manufacturer began with market and buyer research and developed into a multi-year engagement in which we operated as an extension of the client’s export team.",
  ctaLabel: "Plan My Market Launch",
  ctaHref: "/contact",
  ctaEvent: "cta_sales_execution",
};

// Page-only sections for /services/international-sales-execution (brief Section 8).
// shortcut: "Compared with the alternatives" and "Engagement and timeline" are [CONFIRM] and not rendered yet.
export const internationalSalesExecutionExtras = {
  coversHeading: "What you receive",
  // Launch period and reporting cadence are [CONFIRM]; only the confirmed sentences are kept.
  steps: [
    { title: "Launch", description: "Align on targets, messaging and first accounts." },
    { title: "Run", description: "Weekly outbound, qualification, follow-up and distributor support." },
    { title: "Report", description: "Funnel and pipeline reporting to your leadership." },
    {
      title: "Decide",
      description: "Use the evidence to decide whether to scale, change market or pause.",
    },
  ],
  proof: {
    heading: "Proof",
    href: "/case-studies/industrial-belt-manufacturer",
    linkLabel: "Read the case study",
  },
  // shortcut: export management company vs in-house, LC and Incoterms guides are linked once published.
  related: [
    { label: "Before: International GTM strategy", href: "/services/international-gtm-strategy" },
    { label: "Overseas distributor identification", href: "/services/overseas-distributor-identification" },
    {
      label: "5 Documentation Mistakes That Delay Export Deals (and How to Avoid Them)",
      href: "/blog/documentation-mistakes-that-delay-export-deals",
    },
    { label: "Export case studies", href: "/case-studies" },
  ],
};

export const services: ServiceContent[] = [
  exportMarketSelection,
  internationalGtmStrategy,
  internationalBuyerAcquisition,
  overseasDistributorIdentification,
  internationalSalesExecution,
];
