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
    "Most export plans start with the wrong question: which country is growing fastest?\n\nWe help Indian B2B manufacturers find where their product, at their price, can win buyers they can actually reach. Every candidate market is ranked on demand, competition, buyer access, channels and entry difficulty, so your sales time, certifications and travel go to the markets most likely to pay back first.",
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
    "A Rajkot pump manufacturer used our market scoring to narrow 14 candidate markets to 3, then signed stocking distributors in the UAE and Kenya within nine months.",
  ctaLabel: "Get My Market Ranking",
  ctaHref: "/contact",
  ctaEvent: "cta_market_selection",
};

// Page-only sections for /services/export-market-selection (brief Section 4).
export const exportMarketSelectionExtras = {
  hero: {
    secondaryCta: { label: "Try the Market Selector", href: "/market-selector" },
    // Figures from the centrifugal pump manufacturer case study.
    stats: [
      { value: "14", label: "markets screened" },
      { value: "42", label: "distributors qualified" },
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
    href: "/case-studies/centrifugal-pump-manufacturer-gcc-east-africa",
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
    { label: "Export to the USA & North America", href: "/regions/north-america" },
    { label: "Export to Southeast Asia", href: "/regions/southeast-asia" },
    { label: "Export to Africa", href: "/regions/africa" },
    { label: "Manufacturing", href: "/industries/manufacturing" },
    { label: "Engineering & Precision Components", href: "/industries/engineering-precision-components" },
    { label: "Machinery & Capital Equipment", href: "/industries/machinery-capital-equipment" },
    { label: "Pumps, Valves & Fluid Handling", href: "/industries/pumps-valves-fluid-handling" },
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
  metaTitle: "International GTM Strategy for Indian Manufacturers: Win Buyers Faster",
  metaDescription:
    "A practical international GTM strategy for Indian manufacturers: choose the right market, define your ICP, set landed-cost pricing and launch with a 90-day plan.",
  eyebrow: "INTERNATIONAL GTM STRATEGY",
  h1: "International GTM Strategy for Indian Manufacturers",
  intro:
    "Selling abroad is not selling at home with a longer shipping time. Overseas buyers vet suppliers harder, approve them slower and expect prices that already cover freight, duties and channel margin. We help Indian B2B manufacturers build a go-to-market plan around how those buyers buy, then turn it into target accounts, outreach and qualified meetings.",
  covers: [
    {
      title: "International ICP",
      description:
        "The companies, applications, buyer roles and commercial traits that make an overseas account a genuinely good fit.",
    },
    {
      title: "Segment ranking",
      description:
        "Target segments scored on how reachable they are, deal size, competition and sales-cycle length.",
    },
    {
      title: "Regional positioning",
      description:
        "A value proposition built on quality proof, certifications, delivery, total cost and support, compared honestly with the alternatives buyers already consider.",
    },
    {
      title: "Pricing and commercial model",
      description:
        "Landed cost, channel margins, Incoterms and buyer expectations, in place of a domestic price list.",
    },
    {
      title: "Route to market",
      description:
        "Direct, distributor or hybrid, picked for your product complexity and how easily you can reach buyers.",
    },
    {
      title: "Launch plan",
      description: "First accounts, campaigns, channel actions, milestones and reporting.",
    },
    {
      title: "Sales motion",
      description:
        "Every stage from first contact to technical evaluation, quotation and close, with matching CRM stages.",
    },
  ],
  framework: {
    heading: "Is this right for you?",
    body: "Indian manufacturers with a technical product who are clear on their target region and want a solid plan before committing sales resources.\n\nIf you have not yet decided which region or country to enter, begin with export market selection.",
    fit: {
      good: [
        "An Indian manufacturer with a technical product",
        "Clear on your target region already",
        "Looking for a solid plan before committing sales resources",
        "Keen to settle positioning, pricing and route to market first",
      ],
      notFitLabel: "Start one step earlier if",
      notFit: "You have not yet decided which region or country to enter.",
      alternative: { label: "Begin with export market selection", href: "/services/export-market-selection" },
    },
  },
  processNote: "",
  faqs: [
    {
      question: "What is an international go-to-market strategy for a manufacturer?",
      answer:
        "It is your plan for winning customers in one specific overseas region. It spells out who you sell to, what you promise them, how you price, how you reach them, and how a first conversation becomes a purchase order. For manufacturers it also covers the proof buyers ask for (certifications, quality documents, sample approvals) and the choice between selling direct or through partners.",
    },
    {
      question: "How is it different from our domestic sales plan?",
      answer:
        "At home you already know the buyers, the language of procurement and the price people expect. Abroad, all of that changes. Buying committees are different, technical approvals take longer, prices have to absorb freight, duties and channel margins, and trust is built differently. A domestic plan copied overseas usually stalls at the first RFQ.",
    },
    {
      question: "Do we need a separate strategy for each country?",
      answer:
        "Not always. Countries with similar buyer behaviour, standards and channels can share one core strategy, such as Germany and the Netherlands. We build one framework per region and then adjust pricing, messaging and certifications country by country where they truly differ.",
    },
    {
      question: "How do you set export prices?",
      answer:
        "We work backwards from the buyer's landed cost: your ex-works price, freight, insurance, duties, partner or distributor margin, payment terms and the Incoterm you will quote. The result is a price band you can defend in a negotiation and still make money on, instead of a domestic price list with a markup.",
    },
    {
      question: "What does positioning mean for an industrial product?",
      answer:
        "It means giving a buyer a clear, provable reason to put you on their approved-supplier list. For industrial products that rarely means a slogan. It means quality evidence, relevant certifications, delivery reliability, total cost of ownership and support, set against the suppliers the buyer already trusts.",
    },
    {
      question: "Can we execute the plan ourselves?",
      answer:
        "Yes. The plan is written so your team can run it: a named target-account list, messaging, a channel plan, CRM stages and 90-day milestones. If you would rather not build the outreach engine in-house, our buyer acquisition and sales execution services can pick it up from there.",
    },
  ],
  proofNote:
    "A Pune precision components supplier narrowed its European ICP and positioned around PPAP-ready quality. 260 target accounts produced a reply rate of about 9%, 23 qualified meetings and 9 RFQs, and led to an annual OEM supply contract.",
  ctaLabel: "Book a Free GTM Consultation",
  ctaHref: "/contact?intent=strategy-call",
  ctaEvent: "cta_gtm_strategy",
};

// Page-only sections for /services/international-gtm-strategy.
export const internationalGtmStrategyExtras = {
  ctaNote: "A 30-minute call to pressure-test your target market and agree the first moves. No obligation.",
  coversHeading: "What you get",
  coversIntro: "One complete plan covering who to target, what to promise, what to charge and how to launch.",
  framework: {
    heading: "The GTM framework we use",
    intro:
      "Every engagement runs on the same five building blocks. Each one answers a question your sales team will otherwise be guessing at.",
    pillars: [
      {
        pillar: "Market",
        question: "Where should we sell first?",
        answer:
          "We start from your shortlist or from our market-selection work, then test each region on demand, competition, regulation and how easy it is to reach buyers. The output is one priority region and a clear reason for choosing it.",
      },
      {
        pillar: "ICP",
        question: "Who exactly is the right buyer?",
        answer:
          "We define the target company (size, industry, application), the buying committee (engineer, purchaser, quality head) and the signals that show an account is ready to buy. Tight beats broad: a narrow ICP is what turns outreach into replies.",
      },
      {
        pillar: "Channel",
        question: "Direct, distributor or both?",
        answer:
          "We weigh product complexity, service needs, deal size and buyer access to choose the route, then design the sales process and CRM stages around it.",
      },
      {
        pillar: "Pricing",
        question: "What can we charge and still win?",
        answer:
          "We build the price from the buyer's landed cost: freight, duties, insurance, partner margin, payment terms and Incoterm. You get a price band you can defend in negotiation.",
      },
      {
        pillar: "90-day plan",
        question: "What happens first, and how do we know it is working?",
        answer:
          "We convert the strategy into a first-wave account list, messaging, campaign calendar, owners and weekly metrics, so the first quarter has clear targets.",
      },
    ],
  },
  ninetyDays: {
    heading: "What the 90 days look like",
    phases: [
      {
        phase: "Days 1–30: Foundation",
        focus:
          "Confirm the target region, finalise the ICP and buying committee, build the first-wave account list, and complete positioning and landed-cost pricing.",
      },
      {
        phase: "Days 31–60: Launch",
        focus:
          "Go live with outreach, set up the CRM stages, brief any channel partners, and start booking first conversations and sample or quotation requests.",
      },
      {
        phase: "Days 61–90: Learn and scale",
        focus:
          "Review reply rates, meetings and RFQs, tighten the ICP and messaging based on what buyers say, and decide where to put more effort in the next quarter.",
      },
    ],
  },
  steps: [
    {
      title: "Inputs",
      description: "We begin with your region priorities from market selection, or your own shortlist.",
    },
    {
      title: "Buyer and segment work",
      description: "We define the ICP, the buying committee and which segments to approach first.",
    },
    {
      title: "Positioning and pricing",
      description: "We write the messaging and the landed-cost price logic for the region.",
    },
    {
      title: "Route and motion",
      description: "We choose the route to market and design the sales process and reporting.",
    },
    {
      title: "Launch plan",
      description: "We hand over a first-wave account list, campaign plan and 90-day milestones.",
    },
  ],
  proof: {
    heading: "Proof: results from real engagements",
    title: "Precision machined components supplier, Germany and the Netherlands",
    href: "/case-studies/precision-components-supplier-germany-netherlands",
    linkLabel: "Read the full case study",
    allLabel: "Browse all case studies",
  },
  related: [
    {
      label: "Export market selection",
      href: "/services/export-market-selection",
      description: "Choose the right country before you plan.",
    },
    {
      label: "International sales execution",
      href: "/services/international-sales-execution",
      description: "Run the sales process once the plan is set.",
    },
    {
      label: "Export markets by region",
      href: "/regions",
      description: "Compare regions side by side.",
    },
    {
      label: "A Founder's Guide to Choosing Between Direct Buyers and Distributors",
      href: "/blog/direct-buyers-vs-distributors-founders-guide",
      description: "The channel decision explained.",
    },
    {
      label: "International buyer acquisition",
      href: "/services/international-buyer-acquisition",
      description: "Target accounts, decision-maker research and outreach that creates qualified conversations.",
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
    "A list of importers is not a pipeline.\n\nWe help Indian B2B manufacturers find the overseas companies that actually buy what they make, reach the decision-makers inside them and follow up until there is a qualified sales conversation.",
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
    "Signal-led outreach to 610 decision-makers at German and Dutch Tier-2 suppliers produced 23 qualified meetings and 9 RFQs for a Pune precision components supplier.",
  ctaLabel: "Build My Buyer Pipeline",
  ctaHref: "/contact",
  ctaEvent: "cta_buyer_acquisition",
};

// Page-only sections for /services/international-buyer-acquisition (brief Section 6).
// shortcut: "Engagement and timeline" is entirely [CONFIRM] (length, team, scope), so it is not rendered yet.
export const internationalBuyerAcquisitionExtras = {
  hero: {
    secondaryCta: {
      label: "See the Europe OEM Case Study",
      href: "/case-studies/precision-components-supplier-germany-netherlands",
    },
    // Figures from the precision components supplier Germany & Netherlands case study.
    stats: [
      { value: "260", label: "target accounts mapped" },
      { value: "23", label: "qualified buyer meetings" },
      { value: "€380K", label: "annual OEM contract won" },
    ],
    badge: {
      title: "From list to pipeline",
      items: ["Target accounts defined", "Decision-makers mapped", "Multichannel outreach", "Qualified and reported"],
    },
  },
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
    href: "/case-studies/precision-components-supplier-germany-netherlands",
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
  metaTitle: "Distributor Identification Services for Indian Manufacturers",
  metaDescription:
    "Distributor identification services for Indian manufacturers: map, vet and shortlist overseas distributors with due diligence and onboarding support.",
  eyebrow: "OVERSEAS DISTRIBUTOR IDENTIFICATION",
  h1: "Distributor Identification Services for Indian Manufacturers",
  intro:
    "We find, vet and shortlist overseas distributors who can sell, service and grow your product, then manage the first conversations until a signed partner is in place.\n\nThe wrong distributor can cost more than no distributor. We confirm genuine interest before any introduction, so you only meet partners who want to talk.",
  covers: [
    {
      title: "Distributor map",
      description: "a region-specific universe of partners by product category, industry and territory.",
    },
    {
      title: "Territory analysis",
      description: "where coverage is strong and where complementary partners may be needed.",
    },
    {
      title: "Scored shortlist",
      description: "ranked candidates with scoring rationale and contact details.",
    },
    {
      title: "Capability assessments",
      description: "technical sales, service, warehousing and commercial capacity.",
    },
    {
      title: "Outreach and confirmed-interest report",
      description: "who responded, what they asked and where they stand.",
    },
    {
      title: "Due diligence pack",
      description: "verification, references and red flags for each finalist.",
    },
    {
      title: "Onboarding plan",
      description: "training, commercial alignment and a first-90-days roadmap.",
    },
  ],
  framework: {
    heading: "Why distributor identification services for Indian manufacturers matter",
    body: "A distributor who lacks technical capability, customer access or commitment can hold your territory for years and create the illusion of market presence. For Indian manufacturers of technical, service-dependent or capital products, local stock, installation and after-sales support often decide the sale. Our distributor identification services for Indian manufacturers replace guesswork, trade-fair business cards and cold referrals with a structured, evidence-based search.\n\nThis service suits you if you make industrial, engineering, medical, automotive, energy or other capital or consumable products where a local partner must stock, demonstrate or service the product. If your product is simple and sold mainly on price, direct buyer acquisition may be the better route, and we will tell you that honestly.",
  },
  processNote: "",
  // shortcut: "How much does it cost?" and "Which industries and countries do you cover?" are held back until pricing and coverage are filled in.
  faqs: [
    {
      question: "Should we use a distributor or an agent?",
      answer:
        "Use a distributor when stock, local service or credit are needed and you want the partner to own the customer relationship. Use an agent when you want to control pricing and invoicing and need only local introductions.",
    },
    {
      question: "When should we give a distributor exclusivity?",
      answer:
        "Only after a trial period with clear targets. Tie exclusivity to minimum annual purchases, marketing commitments and a right to terminate if targets are missed. Start non-exclusive or with a limited territory if the market is unproven.",
    },
    {
      question: "How many distributors do we need per country?",
      answer:
        "Small and mid-sized markets usually need one primary distributor. Large or fragmented countries may need regional distributors by geography or by industry vertical. We recommend a structure during territory analysis.",
    },
    {
      question: "How do you verify a distributor?",
      answer:
        "We check business registration and trading history, review financial standing where available, speak with referees including suppliers and customers, confirm physical premises and staff capability, and screen for red flags such as litigation, payment disputes or conflicting exclusive agreements.",
    },
    {
      question: "What should a distributor agreement cover?",
      answer:
        "Territory, exclusivity and its conditions, minimum purchase targets, pricing and payment terms, branding and IP use, service and warranty duties, reporting, term and renewal, termination rights and governing law. Have it reviewed by a qualified international trade lawyer.",
    },
    {
      question: "How long does distributor identification take?",
      answer:
        "Typically 6 to 10 weeks from kickoff to a vetted shortlist and first introductions, depending on the number of countries.",
    },
    {
      question: "Do you guarantee a signed distributor?",
      answer:
        "No. We guarantee a rigorous, documented process and qualified, interested candidates. The final commercial decision is yours.",
    },
  ],
  proofNote:
    "An Indian industrial belt manufacturer needed qualified overseas partners and buyers beyond its existing network.",
  ctaLabel: "Get a Distributor Shortlist Proposal",
  ctaHref: "/contact?intent=proposal",
  ctaEvent: "cta_distributors",
};

// Page-only sections for /services/overseas-distributor-identification.
// shortcut: pricing, countries covered and case-study specifics are [Fill in] in the brief, so they are not rendered yet.
export const overseasDistributorIdentificationExtras = {
  hero: {
    secondaryCta: { label: "Book a 30-minute Strategy Call", href: "/contact?intent=strategy-call" },
    stats: [
      { value: "300+", label: "companies researched in one engagement" },
      { value: "120+", label: "qualified importers identified" },
      { value: "6-10", label: "weeks to a vetted shortlist" },
    ],
    badge: {
      title: "Before any introduction",
      items: ["Partner fit scored", "Genuine interest confirmed", "Due diligence completed"],
    },
    link: { label: "Explore Our Case Studies", href: "/case-studies" },
  },
  coversHeading: "What you receive, from shortlist to channel partner onboarding",
  processHeading: "Our overseas distributor search process",
  steps: [
    {
      title: "Define the partner profile",
      week: "Week 1",
      description:
        "We agree product categories, target customers, technical needs, price positioning, target countries and what a good partner looks like.",
      output: "a one-page partner profile and scoring sheet.",
    },
    {
      title: "Map the candidate universe",
      week: "Weeks 1 to 3",
      description:
        "We build a country-wise long list from industry directories, importer data, trade association members, exhibitor lists and customer-side research.",
      output: "80 to 300 mapped companies per market, depending on market size.",
    },
    {
      title: "Score and shortlist",
      week: "Weeks 3 to 4",
      description:
        "Each candidate is scored against the vetting criteria below.",
      output: "a ranked shortlist of 8 to 15 partners per country with scoring rationale.",
    },
    {
      title: "Outreach and interviews",
      week: "Weeks 4 to 7",
      description:
        "We contact candidates on your behalf, present your offer, confirm interest and run structured discovery calls.",
      output: "interview notes and a confirmed-interest list.",
    },
    {
      title: "Due diligence",
      week: "Weeks 6 to 8",
      description:
        "Business verification, reference checks, financial standing review and red-flag screening before any commitment.",
      output: "a diligence summary per finalist.",
    },
    {
      title: "Introduce and onboard",
      week: "Weeks 8 onward",
      description:
        "Warm introductions, term-sheet alignment, early training and relationship management.",
      output: "introduction meetings, a first-90-days plan and, where needed, support with agreement terms alongside your counsel.",
    },
  ],
  processNote: "Timelines are indicative and vary by country count and product complexity.",
  vetting: {
    heading: "Distributor vetting criteria",
    intro: "Every candidate is scored on the same sheet, so decisions are comparable and defensible.",
    rows: [
      { criterion: "Product conflict", check: "Competing or overlapping lines that could dilute focus" },
      { criterion: "Customer overlap", check: "Existing access to your target buyers and decision makers" },
      {
        criterion: "Technical depth",
        check: "Engineers or technical sales staff able to explain and support the product",
      },
      { criterion: "Service capability", check: "Installation, spares, warranty handling and response times" },
      {
        criterion: "Financial standing",
        check: "Business registration, trading history, credit signals, payment behaviour",
      },
      { criterion: "Territory reach", check: "Geographic coverage, branches, sub-dealer network" },
      { criterion: "Logistics and stock", check: "Warehousing, import handling, ability to hold inventory" },
      {
        criterion: "Commercial commitment",
        check: "Willingness to meet targets, invest in marketing and accept a defined agreement",
      },
      { criterion: "Reputation", check: "References from suppliers and customers, red-flag review" },
    ],
  },
  // shortcut: illustrative rows; swap for a redacted extract from a real engagement once one is approved.
  sample: {
    heading: "Sample export distributor shortlist (illustrative)",
    note: "This is an anonymised, illustrative format, not a real client result.",
    columns: [
      "Rank",
      "Distributor",
      "Country",
      "Fit score",
      "Technical depth",
      "Service capability",
      "Conflict risk",
      "Status",
    ],
    rows: [
      ["1", "Distributor A", "Germany", "88 / 100", "High", "In-house service team", "Low", "Interested, call held"],
      ["2", "Distributor B", "UAE", "84 / 100", "Medium", "Third-party service", "Medium", "Interested, awaiting samples"],
      ["3", "Distributor C", "Brazil", "79 / 100", "High", "Regional branches", "Low", "Diligence in progress"],
      ["4", "Distributor D", "Poland", "72 / 100", "Medium", "Limited", "Low", "Contacted, no reply"],
    ],
    cta: { label: "Request a full sample shortlist for your industry", href: "/contact?intent=sample" },
  },
  engagement: {
    heading: "Engagement model",
    items: [
      {
        title: "Typical scope",
        body: "1 to 3 countries per engagement, 6 to 10 weeks to a vetted shortlist and introductions.",
      },
      {
        title: "What we need from you",
        body: "Product catalogue and price positioning, target countries, current export history, decision maker availability for interviews, and approval of the outreach pitch.",
      },
      {
        title: "What we do not do",
        body: "We do not guarantee a signed distributor, and we do not sign agreements on your behalf. You make the final selection.",
      },
      {
        title: "Who you work with",
        body: "A dedicated lead and a researcher, with weekly updates and a single shared tracker.",
      },
    ],
  },
  explainer: {
    heading: "Distributor vs agent",
    intro:
      "A distributor buys from you, holds stock, resells and usually carries credit risk and local service. An agent sells on commission and does not take title to the goods.",
    sides: [
      {
        name: "Distributor",
        summary: "Use when stock, local service or credit are needed",
        rows: [
          { label: "Role", value: "Buys from you and resells to buyers" },
          { label: "Stock", value: "Holds stock locally" },
          { label: "Title", value: "Takes title to the goods" },
          { label: "Credit risk", value: "Usually carried by the distributor" },
          { label: "Local service", value: "Usually provided by the distributor" },
          { label: "Customer relationship", value: "Owned by the partner in the territory" },
        ],
      },
      {
        name: "Agent",
        summary: "Use when you only need local introductions",
        rows: [
          { label: "Role", value: "Finds buyers and sells on commission" },
          { label: "Stock", value: "Does not hold your stock" },
          { label: "Title", value: "Does not take title to the goods" },
          { label: "Credit risk", value: "Stays with you" },
          { label: "Local service", value: "Arranged by you" },
          { label: "Pricing and invoicing", value: "Controlled by you" },
        ],
      },
    ],
    note: "Many Indian exporters start with an agent or non-exclusive distributor in a new country and move to exclusivity once results are proven.",
  },
  proof: {
    heading: "Case study and proof",
    title: "Industrial belt manufacturer: export expansion",
    points: [
      {
        label: "Challenge",
        text: "An Indian industrial belt manufacturer needed qualified overseas partners and buyers beyond its existing network.",
      },
      {
        label: "Approach",
        text: "Researched 300+ companies, scored them against defined criteria and verified the best-fit candidates.",
      },
      { label: "Result", text: "120+ qualified importers identified." },
    ],
    href: "/case-studies/industrial-belt-manufacturer",
    linkLabel: "Read the full case study",
  },
  finalCta: {
    heading: "Ready to find the right distributors for your product?",
    secondary: { label: "Book a Strategy Call", href: "/contact?intent=strategy-call" },
  },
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
    "A market strategy is only useful when someone executes it.\n\nWe act as the overseas sales team for Indian B2B manufacturers, running buyer outreach, account development and channel activity so you build pipeline and prove a market before hiring locally.",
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
    "Acting as the outsourced US sales team for an Ahmedabad valve manufacturer, we built a USD 2.1M qualified pipeline and closed 4 purchase orders in 12 months — without a US hire.",
  ctaLabel: "Plan My Market Launch",
  ctaHref: "/contact",
  ctaEvent: "cta_sales_execution",
};

// Page-only sections for /services/international-sales-execution (brief Section 8).
// shortcut: "Compared with the alternatives" and "Engagement and timeline" are [CONFIRM] and not rendered yet.
export const internationalSalesExecutionExtras = {
  hero: {
    secondaryCta: {
      label: "See the US Valve Case Study",
      href: "/case-studies/industrial-valve-maker-united-states",
    },
    // Figures from the industrial valve maker US case study.
    stats: [
      { value: "$2.1M", label: "qualified US pipeline" },
      { value: "4", label: "purchase orders closed" },
      { value: "0", label: "US sales hires needed" },
    ],
    badge: {
      title: "Every week we run",
      items: ["Buyer outreach", "Qualification and follow-up", "Distributor support", "Pipeline reporting"],
    },
  },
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
    href: "/case-studies/industrial-valve-maker-united-states",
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
