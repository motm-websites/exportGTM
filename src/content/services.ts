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
    title: "Discovery Call",
    description: "We learn your product, capacity, current markets, and export readiness.",
  },
  {
    title: "Scoping & Data Gathering",
    description:
      "We define the exact question to answer and gather the trade data and requirements that matter.",
  },
  {
    title: "Analysis / Sourcing",
    description:
      "We rank markets, or source and vet buyers, or build the pricing and deal strategy — depending on the engagement.",
  },
  {
    title: "Delivery & Review",
    description: "We hand over a clear, decision-ready deliverable and walk you through it.",
  },
  {
    title: "Ongoing Support",
    description:
      "We stay with you as introductions turn into conversations and conversations turn into orders.",
  },
];

export const exportMarketSelection: ServiceContent = {
  slug: "export-market-selection",
  name: "Export Market Selection",
  metaTitle: "Export Market Selection Services for Indian Exporters | ExportGTM",
  metaDescription:
    "Identify the best overseas markets for your product with data-backed demand, competition, and regulatory analysis. Built for Indian manufacturers ready to export.",
  eyebrow: "EXPORT MARKET SELECTION",
  h1: "Export Market Selection: Find the Right Countries to Export To — Before You Spend a Rupee on Entry",
  intro:
    "Choosing the wrong export market is the single most expensive mistake an Indian exporter can make. You pour months into a country with thin demand, brutal local competition, or a certification wall your product can't clear — and by the time you find out, the budget's gone. Our Export Market Selection service replaces guesswork with a structured, data-backed process, so you enter markets with real demand, manageable competition, and a regulatory environment your product can actually meet.",
  covers: [
    {
      title: "Demand & Opportunity Sizing",
      description:
        "Import volumes, growth trends, and demand signals for your product category across candidate countries, so you're chasing markets that are actually buying and growing, not just large on paper.",
    },
    {
      title: "Competitive Landscape Mapping",
      description:
        "Who's already selling there: local producers, other Indian exporters, and established international suppliers — and where the realistic gap is for you.",
    },
    {
      title: "Regulatory & Compliance Screening",
      description:
        "The certification, labelling, duty, and documentation requirements that shape how hard, slow, and expensive entry will be for your specific product.",
    },
    {
      title: "Market Prioritization Scorecard",
      description:
        "A ranked shortlist of markets weighted by opportunity size, entry difficulty, and speed to first sale — with the reasoning behind every score, not just a list of country names.",
    },
  ],
  framework: {
    heading: "Our Framework",
    body: "We score each candidate market across four weighted dimensions — demand, competitive intensity, regulatory complexity, and route-to-market feasibility — and hand you a ranked shortlist with the reasoning behind every score. You don't get a vague \"you should try Europe.\" You get \"here are your top three markets, in order, and exactly why each one beat the others.\"",
  },
  processNote:
    "A typical initial engagement runs 4–8 weeks to the first deliverable, varying by product-category complexity and the number of markets screened.",
  faqs: [
    {
      question: "How many markets do you evaluate per engagement?",
      answer:
        "Typically 6–10 candidate markets are screened, then narrowed to a ranked shortlist of 3–5 for deeper analysis.",
    },
    {
      question: "Do you work with any product category?",
      answer:
        "We work primarily with manufactured goods, industrial products, and specialty categories where export documentation and compliance genuinely matter. Talk to us about your specific product.",
    },
    {
      question: "How long does market selection take?",
      answer:
        "A standard engagement runs 3–5 weeks from kickoff to final shortlist, depending on category complexity.",
    },
    {
      question: "What if we already have a target market in mind?",
      answer:
        "We can run a focused validation study on your chosen market instead of a broad multi-country screen — confirming (or challenging) your instinct with real data before you commit.",
    },
    {
      question: "Do you help with the regulatory approvals themselves?",
      answer:
        "We flag the requirements and connect you to certification/compliance specialists; we don't file approvals directly.",
    },
  ],
  proofNote:
    "The Industrial Belt Manufacturer engagement — buyer and market research at scale — is a strong fit for what this service delivers.",
  ctaLabel: "Schedule a Strategy Call",
  ctaHref: "/contact?intent=strategy-call",
};

export const buyerDevelopment: ServiceContent = {
  slug: "buyer-development",
  name: "Buyer Development",
  metaTitle: "Overseas Buyer & Distributor Development for Indian Exporters | ExportGTM",
  metaDescription:
    "We identify and connect you with verified international buyers, distributors, and importers actively sourcing your product. Real introductions, not lead lists.",
  eyebrow: "BUYER DEVELOPMENT",
  h1: "Buyer Development: Get in Front of Real Overseas Buyers, Distributors & Importers",
  intro:
    "Market research tells you where to sell. Buyer Development gets you in front of the people who will actually buy. Anyone can hand you a spreadsheet of company names scraped off a directory. We do the opposite: we identify, vet, and introduce you to distributors, importers, and B2B buyers in your target markets who are actively sourcing products like yours — so every introduction is a real conversation with a real buyer, not a cold email into the void.",
  covers: [
    {
      title: "Buyer & Distributor Identification",
      description:
        "Targeted sourcing of importers, distributors, and B2B buyers matched to your product category and target country, using trade data and industry channels rather than generic lists.",
    },
    {
      title: "Vetting & Qualification",
      description:
        "We verify buyer legitimacy, purchasing capacity, and category fit before any introduction is made, so your time only goes to buyers worth talking to.",
    },
    {
      title: "Outreach & Introduction",
      description:
        "Structured outreach on your behalf, culminating in warm introductions and first conversations you can actually build on.",
    },
    {
      title: "Pipeline Tracking",
      description:
        "A live view of every buyer contacted, what stage they're at, and the next step — so no opportunity quietly slips through the cracks.",
    },
  ],
  framework: {
    heading: "Our Framework",
    body: "We combine trade-data sourcing (import records, distributor directories, industry associations, trade-show exhibitor lists) with direct outreach and qualification calls. By the time an introduction reaches you, that buyer has already confirmed interest and fit. You spend your energy on live opportunities, not on chasing.",
  },
  processNote: "Typical initial engagement 4–8 weeks, varying by category and market size.",
  faqs: [
    {
      question: "How many buyer introductions can we expect?",
      answer:
        "This depends on category and market size; we set a specific target range during scoping before the engagement starts, so expectations are clear on both sides.",
    },
    {
      question: "How do you verify a buyer is legitimate?",
      answer:
        "Business registration checks, purchase-history/import-record review where available, and a qualification call before any introduction is made.",
    },
    {
      question: "Do you only work with distributors, or direct buyers too?",
      answer:
        "Both — the right mix depends on your product, the target country's route-to-market norms, and your own export readiness.",
    },
    {
      question: "What happens after an introduction is made?",
      answer:
        "You take the commercial conversation forward, with our support. See Export Sales for hands-on negotiation and closing help.",
    },
    {
      question: "Can you focus on one specific country?",
      answer:
        "Yes — Buyer Development can run as a single-country deep effort or across multiple markets in parallel.",
    },
  ],
  proofNote:
    "The Industrial Belt Manufacturer engagement — 120+ qualified importers identified — is an excellent, truthful fit for this service.",
  ctaLabel: "Request a Proposal",
  ctaHref: "/contact?intent=proposal",
};

export const exportSales: ServiceContent = {
  slug: "export-sales",
  name: "Export Sales",
  metaTitle: "Export Sales Support for Indian Manufacturers | Close International Deals — ExportGTM",
  metaDescription:
    "Hands-on support from first buyer conversation to signed export order — pricing, negotiation, documentation, and deal closure.",
  eyebrow: "EXPORT SALES",
  h1: "Export Sales: From First Conversation to Signed Order",
  intro:
    "Getting a buyer's attention is only half the job. The other half — the half that actually generates revenue — is pricing the deal right, negotiating terms, getting the documentation clean, and closing. That's where most exporters stall: a promising buyer goes quiet, a deal sits \"almost done\" for months, and no one knows why. Export Sales is hands-on support through exactly that stretch, so qualified buyer conversations turn into signed export orders.",
  covers: [
    {
      title: "Export Pricing Strategy",
      description:
        "Landed-cost modelling, Incoterms selection, and competitive pricing tailored to each target market, so your quote wins on value without quietly killing your margin.",
    },
    {
      title: "Negotiation Support",
      description:
        "Deal-structuring and negotiation guidance through payment terms, order volumes, and contract terms — with someone in your corner who has done it before.",
    },
    {
      title: "Documentation & Compliance",
      description:
        "Guidance on export documentation, letters of credit, and shipment paperwork, so deals don't stall at the finish line over a missing form.",
    },
    {
      title: "Deal Closure",
      description:
        "Structured follow-up and objection-handling to move signed-but-stalled deals across the line.",
    },
  ],
  framework: {
    heading: "Our Framework",
    body: "We work the deal the way an experienced export sales head would: get the pricing and terms right up front, keep the buyer engaged with structured follow-up, surface the real blocker early (is it price, terms, or trust?), and handle it directly — instead of letting a good opportunity die of silence.",
  },
  differentiator: {
    heading: "How This Differs From Buyer Development",
    body: "Buyer Development answers \"who do we sell to?\" — Export Sales answers \"how do we actually close them?\" Many clients run both in sequence: introductions first, then hands-on sales support once real conversations are underway.",
  },
  processNote: "Typical initial engagement 4–8 weeks, varying by scope.",
  faqs: [
    {
      question: "How is Export Sales different from Buyer Development?",
      answer:
        "Buyer Development gets you the introduction and first conversation; Export Sales takes that conversation through pricing, negotiation, and documentation to a signed order.",
    },
    {
      question: "Do you handle the actual export documentation and shipping?",
      answer:
        "We guide you through requirements and flag what's needed; execution (freight forwarding, customs filing) stays with your logistics partners.",
    },
    {
      question: "Can you support negotiations directly, or only advise?",
      answer:
        "Both models are available depending on the engagement — advisory support, or direct involvement in calls, scoped upfront.",
    },
    {
      question: "What if a deal stalls after several months?",
      answer:
        "We run structured re-engagement outreach and pinpoint the specific blocker — pricing, terms, or trust — before deciding the next move.",
    },
  ],
  proofNote:
    "Our honest proof pattern applies here: the Industrial Belt Manufacturer engagement shows the same disciplined, hands-on approach we bring to closing.",
  ctaLabel: "Schedule a Strategy Call",
  ctaHref: "/contact?intent=strategy-call",
};

export const services: ServiceContent[] = [exportMarketSelection, buyerDevelopment, exportSales];
