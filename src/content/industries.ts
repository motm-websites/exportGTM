import type { IndustryCardData, IndustryFullContent } from "./types";

export const industries: IndustryCardData[] = [
  {
    slug: "auto-components",
    name: "Auto Components & Engineering",
    iconName: "Cog",
    snapshot:
      "Growing OEM and aftermarket demand across North America, Europe and the Middle East — quality certifications decide who competes.",
    hasFullPage: true,
  },
  {
    slug: "textiles-apparel",
    name: "Textiles & Apparel",
    iconName: "Shirt",
    snapshot:
      "Deep export infrastructure — moving upmarket to bigger buyers takes the right compliance certifications and a verified pipeline.",
    hasFullPage: true,
  },
  {
    slug: "pharmaceuticals-healthcare",
    name: "Pharmaceuticals & Healthcare",
    iconName: "Pill",
    snapshot:
      "The regulatory approval pathway, not just demand, often decides which markets make sense to enter first.",
    hasFullPage: true,
  },
  {
    slug: "industrial-machinery",
    name: "Industrial Machinery",
    iconName: "Factory",
    snapshot:
      "Steady global demand for reliable, well-documented industrial equipment and spare parts.",
    hasFullPage: false,
  },
  {
    slug: "chemicals-specialty-chemicals",
    name: "Chemicals & Specialty Chemicals",
    iconName: "FlaskConical",
    snapshot:
      "Regulatory frameworks like REACH shape which markets are realistic entry points, and when.",
    hasFullPage: true,
  },
  {
    slug: "food-agri-exports",
    name: "Food & Agri Exports",
    iconName: "Wheat",
    snapshot:
      "Certification and food-safety standards vary sharply by destination — the right sequencing matters.",
    hasFullPage: true,
  },
];

export const industryFullContent: Record<string, IndustryFullContent> = {
  "auto-components": {
    metaTitle: "Export Auto Components from India | Global Buyer Guide — ExportGTM",
    metaDescription:
      "Helping Indian auto component manufacturers find overseas buyers and enter new export markets — certification, compliance, and buyer development.",
    h1: "Export Auto Components & Engineering Goods From India: Global Opportunity & What Buyers Expect",
    intro:
      "India is a major global source for auto components, and demand from OEMs and aftermarket distributors keeps growing across North America, Europe, and the Middle East. But competing internationally isn't just about price — it's about holding the right quality certifications and building a credible buyer pipeline. This guide covers what overseas buyers expect and how we help you meet it.",
    certifications: [
      "IATF 16949 (automotive quality management)",
      "ISO 9001 (general quality management)",
      "Country-specific homologation / type-approval where applicable (e.g. ECE approvals for EU markets)",
    ],
    verifyNote:
      "Certification requirements vary by destination market and change over time — confirm against the relevant official standards bodies for each target country. We screen exactly what applies to your product and target market during Market Selection.",
    howWeHelp:
      "We combine Export Market Selection, Buyer Development, and Export Sales to help you identify the right target markets, connect with vetted overseas buyers (OEM and aftermarket), and close orders — with compliance requirements flagged early, not discovered after a deal falls through.",
    faqs: [
      {
        question: "Which markets have the strongest demand for Indian auto components?",
        answer:
          "The US, Germany, and the UAE are consistently strong; specific sub-category demand varies — we assess this during Market Selection.",
      },
      {
        question: "Do we need IATF 16949 before we can export?",
        answer:
          "It significantly strengthens credibility with OEM buyers; aftermarket distributors are sometimes more flexible. It depends on your target buyer type.",
      },
      {
        question: "Can you connect us with OEM buyers directly, or only aftermarket?",
        answer:
          "Both are possible, depending on your product category, capacity, and existing quality certifications.",
      },
    ],
    ctaLabel: "Request a Proposal for Auto Components & Engineering Goods Export",
  },
  "textiles-apparel": {
    metaTitle: "Export Textiles & Apparel from India | Global Buyer Guide — ExportGTM",
    metaDescription:
      "Export market selection and buyer development for Indian textile and apparel manufacturers — compliance, certifications, and international buyer connections.",
    h1: "Export Textiles & Apparel From India: Global Opportunity & What Buyers Expect",
    intro:
      "India's textile and apparel sector has deep export infrastructure — but breaking into new markets, or moving upmarket to bigger, more demanding buyers, still requires the right compliance certifications and a credible, verified buyer pipeline. Brands and retailers with strict sourcing standards won't engage without them. This guide covers what those buyers expect and how we help you get in front of them.",
    certifications: [
      "OEKO-TEX Standard 100 (chemical safety)",
      "GOTS (for organic / sustainable textiles)",
      "BSCI / SEDEX / WRAP (social-compliance audits, buyer-dependent)",
    ],
    verifyNote:
      "Requirements vary by destination market and buyer, and change over time — confirm against the relevant official bodies for each target market. We identify which apply to your buyers during Market Selection.",
    howWeHelp:
      "We combine Export Market Selection, Buyer Development, and Export Sales to help you find the right markets, connect with vetted overseas buyers, and close orders — with the compliance and audit requirements mapped early.",
    faqs: [
      {
        question: "Do all overseas buyers require social-compliance audits?",
        answer:
          "Requirements vary — larger retail and brand buyers typically require BSCI, SEDEX, or WRAP audits; smaller distributors may not.",
      },
      {
        question: "What markets are strongest for Indian textile exports right now?",
        answer:
          "This shifts with sourcing trends and trade policy, so we run current demand analysis as part of Market Selection rather than relying on static claims.",
      },
      {
        question: "Can you help us reach buyers beyond our current markets?",
        answer:
          "Yes — Buyer Development can target new geographies, or new buyer segments (e.g. moving from wholesale to branded retail) within your existing markets.",
      },
    ],
    ctaLabel: "Request a Proposal for Textiles & Apparel Export",
  },
  "pharmaceuticals-healthcare": {
    metaTitle: "Export Pharmaceuticals from India | Global Market Entry — ExportGTM",
    metaDescription:
      "Market selection and buyer development for Indian pharmaceutical and healthcare product exporters — regulatory pathways and international buyer connections.",
    h1: "Export Pharmaceuticals & Healthcare From India: Global Opportunity & What Buyers Expect",
    intro:
      "India's pharmaceutical exports reach highly regulated markets where the regulatory approval pathway — not just demand — often decides which countries make sense to enter first. A huge market with a two-year approval timeline can be a worse first move than a smaller market you can enter in months. We help exporters sequence market entry around realistic regulatory timelines, not just opportunity size.\n\nPharmaceutical export doesn't follow the same timeline logic as other categories on this site. Regulatory approval — WHO-GMP certification, destination-country drug authority registration, sometimes clinical or bioequivalence data — can take longer than the entire market entry process for most other product categories combined. Market Selection here has to happen with that timeline explicitly in view, not as a footnote.\n\nBecause registration timelines and costs vary so significantly by market, the sequence in which you pursue markets is itself a strategic decision — starting with a market where your existing certifications already carry weight can meaningfully shorten the path to first revenue compared to starting from zero regulatory recognition. Buyers in this category range from distributors serving private pharmacy networks to institutional and government tender buyers — these are fundamentally different sales processes with different qualification requirements, and conflating them is a common early misstep.",
    certifications: [
      "WHO-GMP / country-specific GMP certification — the baseline credibility signal for most international markets",
      "Destination-country drug regulatory authority registration (FDA, MHRA, SFDA, and equivalents) — each with its own dossier requirements and timeline",
      "EU-GMP / national medicines-agency registration (market-dependent)",
      "Product-specific data depending on category — generic vs. branded, prescription vs. OTC each carry different requirements",
    ],
    verifyNote:
      "Requirements and timelines vary sharply by market and change over time, and pharmaceutical regulation is among the most jurisdiction-specific categories that exists — confirm against the relevant official medicines authorities for your specific product category and target market rather than relying on generic guidance. We factor current requirements and realistic timelines into your market scorecard.",
    howWeHelp:
      "We combine Export Market Selection, Buyer Development, and Export Sales — with regulatory complexity weighted explicitly in market selection, so you enter markets in the smartest order and move fast once approval clears the barrier.\n\nMarket Selection for pharmaceuticals is built around realistic regulatory timeline and cost modeling per market, factoring in what your existing certifications already satisfy versus what requires fresh registration. Buyer Development distinguishes clearly between distributor-channel and institutional/tender-channel buyer development, since they require fundamentally different approaches.",
    faqs: [
      {
        question: "How do you factor regulatory approval time into market selection?",
        answer:
          "We weight regulatory complexity and timeline explicitly in the market scorecard — a large market with a two-year approval pathway may rank below a smaller, faster-entry one.",
      },
      {
        question: "Do you handle the regulatory filing itself?",
        answer:
          "No — we flag requirements and connect you to regulatory-affairs specialists; filing and approval stay with certified consultants.",
      },
      {
        question: "Can you help with buyer development for already-approved markets?",
        answer:
          "Yes — Buyer Development is especially valuable once regulatory approval removes the entry barrier and speed-to-buyer becomes the priority.",
      },
      {
        question: "How long does market entry realistically take in this category?",
        answer:
          "Frequently 12 months or more depending on target market and product category — we set this expectation clearly upfront rather than understating it to close an engagement.",
      },
      {
        question: "Does WHO-GMP certification open every market?",
        answer:
          "It's a strong baseline credibility signal in many markets but rarely sufficient alone — most destination markets still require their own registration process on top of it.",
      },
      {
        question: "Is institutional/tender business realistic for a new exporter?",
        answer:
          "It's possible but typically requires more established regulatory presence first — we usually recommend distributor-channel entry before pursuing institutional buyers directly.",
      },
    ],
    ctaLabel: "Request a Proposal for Pharmaceuticals & Healthcare Export",
  },
  "food-agri-exports": {
    metaTitle: "Export Food & Agri-Processing Products from India | Global Buyer Guide — ExportGTM",
    metaDescription:
      "Market selection and buyer development for Indian food and agri-processing exporters — food safety certification, cold chain and shelf-life planning, and buyer landscape by destination.",
    h1: "Export Food & Agri-Processing Products From India: Global Opportunity & What Buyers Expect",
    intro:
      "Food and agri-processing exporters tend to over-index on certification paperwork and under-index on the operational reality that a compliant shipment which arrives spoiled, delayed, or temperature-compromised is still a failed export. Cold chain and shelf-life planning deserve equal weight to documentation in this category — a lesson most exporters learn from one bad shipment rather than from planning ahead of it.\n\nA product with a 3-month shelf life and one with an 18-month shelf life should not be pursuing the same markets or the same buyer types — perishability constraints should shape market selection directly, not be discovered after a market is already chosen. Retail and institutional food buyers typically require sample batches, sometimes multiple rounds, before committing to volume orders — building sample logistics and cost into your export plan from the outset avoids a common mid-process stall point.",
    certifications: [
      "FSSAI export documentation & destination-market food safety registration (FDA for the US, FSA-equivalent for the UK, etc.)",
      "HACCP certification — increasingly expected by retail and institutional buyers globally",
      "Halal, Kosher, or organic certification — required or commercially advantageous depending on target market and buyer type",
    ],
    verifyNote:
      "Confirm current destination-market food safety registration requirements per target country before you act on them — these are among the fastest-changing regulatory categories. We screen exactly what applies to your product and target market during Market Selection.",
    howWeHelp:
      "We factor shelf life and cold chain feasibility directly into Market Selection rather than treating them as a downstream logistics detail — a market that's otherwise perfect on paper isn't viable if your product can't reach it intact. Export Sales specifically manages the sample-to-order transition that's unique to this category, including planning for the cost and timeline of buyer sample requests.",
    faqs: [
      {
        question: "How much does cold chain logistics factor into market choice?",
        answer:
          "Significantly — for perishable categories, we weigh realistic transit feasibility as heavily as demand data during Market Selection.",
      },
      {
        question: "Do we need multiple certifications for different target markets?",
        answer:
          "Often yes — food safety and religious/dietary certification requirements vary by destination and sometimes by specific buyer, not just by country.",
      },
      {
        question: "How do sample requests typically work?",
        answer:
          "Most institutional and retail buyers request paid or complimentary samples before committing — we help clients plan for this cost and timeline rather than being caught off guard by it.",
      },
    ],
    ctaLabel: "Request a Proposal for Food & Agri-Processing Export",
  },
  "chemicals-specialty-chemicals": {
    metaTitle: "Export Chemicals from India | Global Buyer Guide — ExportGTM",
    metaDescription:
      "Market selection and buyer development for Indian chemical exporters — SDS and hazard documentation, REACH registration, and buyer landscape by destination.",
    h1: "Export Chemicals From India: Global Opportunity & What Buyers Expect",
    intro:
      "Chemical exports face a documentation and hazard-classification burden that few other categories match — and unlike most compliance issues, a missing or incorrect Safety Data Sheet doesn't just slow customs clearance, it can trigger outright shipment rejection. This is a category where documentation quality has a direct, immediate commercial consequence.\n\nREACH registration for EU markets is often underestimated in cost and timeline by first-time exporters — it can be a multi-month, meaningfully resourced process depending on substance classification, and should factor into market sequencing decisions rather than being treated as a formality once a market is chosen.",
    certifications: [
      "Safety Data Sheets (SDS) formatted to destination-market standard — formats differ between GHS regions",
      "REACH registration for EU-bound chemical exports — a substantial undertaking, not a checkbox",
      "Hazard classification & UN transport documentation for regulated substances",
    ],
    verifyNote:
      "Confirm current REACH and destination-specific hazard classification requirements for your specific chemical category before you act on them — this varies substantially by substance and cannot be generalized. We confirm current requirements during Market Selection.",
    howWeHelp:
      "Market Selection for this category weighs REACH and equivalent regulatory burden as a real cost factor in market attractiveness, not an afterthought — a market with strong demand but prohibitive registration cost for your specific volume may rank lower than a smaller market with lighter regulatory burden. Export Sales manages the SDS and hazard documentation process specifically, and we flag batch-consistency and environmental-disclosure expectations — particularly in EU and increasingly UK markets — early rather than after buyer conversations have started.",
    faqs: [
      {
        question: "How long does REACH registration actually take?",
        answer:
          "Highly dependent on substance classification and tonnage band — we scope this specifically for your product rather than quoting a generic timeline that likely won't apply.",
      },
      {
        question: "Do SDS formats really differ between markets?",
        answer:
          "Yes — GHS implementation varies by region, and a Safety Data Sheet built for one market's format frequently needs rework for another.",
      },
      {
        question: "Is chemical export riskier than other categories?",
        answer:
          "The documentation stakes are higher — errors have more immediate consequences — but that also means well-prepared exporters face less competition from underprepared ones than in lower-barrier categories.",
      },
    ],
    ctaLabel: "Schedule a Strategy Call for Chemical Export",
  },
};
