import type { CountryCardData, CountryFullContent } from "./types";

export const countries: CountryCardData[] = [
  {
    slug: "united-states",
    name: "United States",
    iso2: "US",
    snapshot:
      "Deep demand across auto components, textiles, pharma and industrial goods — strict compliance rewards the exporters who prepare.",
    hasFullPage: true,
  },
  {
    slug: "germany",
    name: "Germany",
    iso2: "DE",
    snapshot:
      "Europe's largest industrial economy — high-value and loyal once you're in, demanding on documentation.",
    hasFullPage: true,
  },
  {
    slug: "uae",
    name: "United Arab Emirates",
    iso2: "AE",
    snapshot:
      "A fast, familiar first market and a re-export hub into the wider GCC and Africa.",
    hasFullPage: true,
  },
  {
    slug: "united-kingdom",
    name: "United Kingdom",
    iso2: "GB",
    snapshot:
      "A long-standing India trade relationship and a regulatory framework familiar to most Indian manufacturers.",
    hasFullPage: true,
  },
  {
    slug: "saudi-arabia",
    name: "Saudi Arabia",
    iso2: "SA",
    snapshot:
      "Rapid industrial diversification is opening new demand for manufactured and industrial goods.",
    hasFullPage: true,
  },
  {
    slug: "australia",
    name: "Australia",
    iso2: "AU",
    snapshot:
      "A stable, English-speaking market with rigorous quality and compliance expectations.",
    hasFullPage: true,
  },
  {
    slug: "netherlands",
    name: "Netherlands",
    iso2: "NL",
    snapshot:
      "A major European logistics gateway, often the entry point for wider EU distribution.",
    hasFullPage: false,
  },
  {
    slug: "south-africa",
    name: "South Africa",
    iso2: "ZA",
    snapshot:
      "An established gateway into the wider Southern African market for industrial and consumer goods.",
    hasFullPage: false,
  },
];

export const countryFullContent: Record<string, CountryFullContent> = {
  "united-states": {
    metaTitle: "Export to the USA from India | Market Entry Guide — ExportGTM",
    metaDescription:
      "What Indian exporters need to know about entering the US market — channel selection, FDA/CPSC/FCC compliance, and where India-origin products win by category.",
    h1: "Export to United States from India: Market Guide, Requirements & Opportunity",
    intro:
      "The US import market is large enough that \"entering the US\" is close to meaningless as a strategy — it's fifty regulatory environments loosely stitched into one federal framework, with buyer behavior that differs sharply between regions, retail channels, and industries. Companies that treat it as a single market usually spend a year discovering it isn't one.",
    sections: [
      {
        heading: "The Real First Decision: Channel, Not Region",
        body: "Before geography, the more important question is channel — direct-to-retailer, wholesale distributor, or marketplace (Amazon, Faire, industry-specific B2B platforms). Each has entirely different buyer relationships, margin structures, and compliance expectations, and picking the wrong one costs more time than picking the wrong state.",
      },
    ],
    marketSnapshotHeading: "Where Indian Exporters Tend to Actually Win",
    marketSnapshot:
      "Categories with strong India-origin credibility — textiles, specialty foods, engineering components, and pharmaceuticals — tend to face less \"why India\" skepticism than lesser-known categories, though buyer expectations on consistency and documentation are correspondingly higher.",
    verifyNote:
      "Buyer expectations on consistency and documentation vary by category — we confirm what applies to your specific product during Market Selection.",
    certificationsHeading: "Compliance Is the Actual Barrier, Not Tariffs",
    certifications: [
      "FDA registration — required for food, cosmetics, and select consumer categories",
      "CPSC compliance — consumer product safety, especially anything for children or households",
      "Category-specific labeling — often stricter and more litigation-sensitive than other export markets",
    ],
    certificationsVerifyNote:
      "Confirm current tariff schedules and category-specific FDA/CPSC/FCC requirements before you act on them — US trade policy shifts frequently and generic figures go stale fast.",
    industries: [
      "Auto components & engineering goods",
      "Textiles, apparel & home furnishings",
      "Specialty & ethnic foods",
      "Pharmaceuticals & nutraceuticals (subject to the FDA pathway)",
      "Industrial machinery & spare parts",
    ],
    howWeHelpHeading: "How We Approach the US Market",
    howWeHelp:
      "Market Selection here is less about \"should we enter the US\" and more about narrowing which channel and region actually fits your product and capacity — because the US rewards focus and punishes companies trying to be everywhere at once. Buyer Development and Export Sales then follow the compliance path specific to your category, which in the US carries more weight than in most other markets.",
    faqs: [
      {
        question: "Should we start with a distributor or go direct to retail?",
        answer:
          "Depends heavily on your production capacity and category — distributors reduce complexity but compress margin; direct retail relationships take longer to build but preserve more of it. We assess this against your specific capacity during Discovery.",
      },
      {
        question: "How much does US compliance actually cost to get right?",
        answer:
          "Highly category-dependent — food and consumer products carry meaningfully higher compliance overhead than industrial or B2B categories. We flag realistic cost expectations early, not after commitment.",
      },
      {
        question: "Is the US worth it for a first-time exporter?",
        answer:
          "Sometimes — but it's rarely the easiest first market given its complexity. We're direct with clients about whether US should be market one or market three.",
      },
    ],
    ctaLabel: "Schedule a Strategy Call for the United States",
  },
  germany: {
    metaTitle: "Export to Germany from India | Market Entry Guide — ExportGTM",
    metaDescription:
      "Entering the German market from India — CE marking, EU compliance documentation, and why Germany's high bar builds the most durable buyer relationships in Europe.",
    h1: "Export to Germany from India: Market Guide, Requirements & Opportunity",
    intro:
      "German buyers are famously exacting on documentation, consistency, and technical specification — which frustrates exporters used to more relationship-driven markets. But the trade-off is real: German buyers who commit tend to be long-term, high-volume, and far less prone to walking away over price alone once quality trust is established.",
    sections: [
      {
        heading: "The EU Gateway Question",
        body: "Germany is often pitched as an EU entry point, and functionally it can be — CE marking and EU-wide compliance documentation built for German buyer standards tend to satisfy most other EU markets with minimal rework. The reverse isn't always true, which is why some exporters target Germany first specifically to set the compliance bar for wider EU expansion.",
      },
    ],
    marketSnapshotHeading: "Where Indian Suppliers Have Genuine Traction",
    marketSnapshot:
      "Precision-engineered components, industrial machinery parts, and select chemicals/specialty materials categories where Indian manufacturing has built a credible reputation over the past decade — this is not a market where reputation-building starts from zero, but the bar for proof is still high.",
    verifyNote:
      "Category-specific reputation and buyer expectations vary — we confirm current positioning for your product during Market Selection.",
    certificationsHeading: "What German Industrial and Engineering Buyers Actually Check",
    certifications: [
      "ISO 9001 (and often sector-specific standards beyond it) as a baseline trust signal, not a bonus",
      "Consistent batch-to-batch specification tolerance — documented, not just claimed",
      "CE marking and full technical documentation file, not just the certificate itself",
    ],
    certificationsVerifyNote:
      "Confirm current CE and sector-specific EU standards applicable to your product before you act on them.",
    industries: [
      "Auto components & precision engineering",
      "Industrial machinery & spare parts",
      "Chemicals & specialty chemicals",
      "Technical & industrial textiles",
    ],
    howWeHelpHeading: "How We Work This Market",
    howWeHelp:
      "Given the documentation intensity German buyers expect, our Market Selection process here weighs your existing certification readiness more heavily than in most markets — entering under-documented is a faster way to lose credibility in Germany than in almost any other market we work in. Buyer Development and Export Sales are built around that same documentation-first expectation.",
    faqs: [
      {
        question: "Is Germany harder to enter than other EU markets?",
        answer:
          "The documentation and quality bar is generally higher, yes — but buyer relationships, once established, also tend to be more stable and longer-term than in more price-driven markets.",
      },
      {
        question: "Can German market entry reduce work for other EU countries later?",
        answer:
          "Often, yes — compliance documentation built to German buyer expectations frequently transfers with minimal changes to other EU markets.",
      },
    ],
    ctaLabel: "Schedule a Strategy Call for Germany",
  },
  "united-kingdom": {
    metaTitle: "Export to the UK from India | Market Entry Guide — ExportGTM",
    metaDescription:
      "What Indian exporters need to know about entering the UK post-Brexit — UKCA vs. CE marking, customs requirements, and buyer landscape by sector.",
    h1: "Export to United Kingdom from India: Market Guide, Requirements & Opportunity",
    intro:
      "Since Brexit, the UK runs its own customs and conformity regime separate from the EU — which matters practically because a product that clears EU CE marking doesn't automatically clear UK requirements anymore. Exporters who assume \"Europe is Europe\" lose time discovering the UK diverged.",
    marketSnapshotHeading: "The Buyer Profile Worth Knowing",
    marketSnapshot:
      "UK B2B buyers, particularly in specialty food, textiles, and design-led home goods, tend to be quality and story-conscious rather than purely price-driven — provenance and craft narrative genuinely move deals here in a way they don't as strongly in some larger, more commoditized markets.",
    verifyNote:
      "Buyer expectations vary by category and channel — we confirm what applies to your specific product and target buyers during Market Selection.",
    certificationsHeading: "What Changed, in Practical Terms",
    certifications: [
      "UKCA marking now runs alongside (and in some cases instead of) CE marking for UK-bound goods",
      "Customs declarations and rules-of-origin documentation are separate from EU processes",
      "Some product categories face different tariff treatment than pre-Brexit or than current EU rates",
    ],
    certificationsVerifyNote:
      "Confirm current UKCA/CE transitional rules for your specific product category — these have shifted multiple times since Brexit and generic guidance is often outdated.",
    industriesHeading: "Sectors With Current Traction",
    industries: [
      "Specialty & ethnic food",
      "Sustainable & artisanal home décor",
      "Precision engineering components",
      "Textiles & apparel",
    ],
    howWeHelpHeading: "Our Role in This Market",
    howWeHelp:
      "We confirm whether your product needs UKCA marking, CE marking, or both for UK entry — a detail that trips up more first-time exporters here than any other single issue — then move into buyer identification suited to the UK's quality-and-story-driven purchasing pattern, through to first shipment.",
    faqs: [
      {
        question: "Do we need separate certification for UK vs. EU sales?",
        answer:
          "In many categories, yes, following Brexit. We confirm the exact requirement for your product before you commit to either market.",
      },
      {
        question: "Is the UK still a useful gateway into the wider EU?",
        answer:
          "Less than it used to be, given the separated customs regimes — UK and EU are now better treated as two distinct market entries rather than one combined move.",
      },
    ],
    ctaLabel: "Request a Proposal for the UK",
  },
  "saudi-arabia": {
    metaTitle: "Export to Saudi Arabia from India | Market Entry Guide — ExportGTM",
    metaDescription:
      "What Indian exporters need to know about entering Saudi Arabia — Vision 2030 demand drivers, SASO/SABER certification requirements, and buyer landscape by sector.",
    h1: "Export to Saudi Arabia from India: Market Guide, Requirements & Opportunity",
    intro:
      "Saudi Arabia isn't a static import market — it's a country in the middle of deliberately restructuring its economy away from oil dependency, and that restructuring is creating import demand in categories that barely existed a decade ago. For Indian exporters, this means the opportunity isn't just \"sell into Saudi\" — it's identifying which Vision 2030 priority sector your product actually fits into, because demand there is growing faster and with more government backing than the general market.",
    sections: [
      {
        heading: "What's Actually Driving Demand Right Now",
        body: "Giga-projects (NEOM, Qiddiya, Red Sea Project), rapid urban infrastructure build-out, and a government push toward local manufacturing partnerships are the three biggest demand drivers. Categories tied to construction, industrial equipment, and food security initiatives are seeing the sharpest import growth.",
      },
    ],
    marketSnapshotHeading: "The Localization Factor",
    marketSnapshot:
      "Saudi Arabia increasingly favors imports that come with a local partnership or distribution commitment rather than pure arms-length selling. This isn't a barrier so much as a structural reality of the market — companies that plan for it from the start move faster than companies that discover it mid-negotiation.",
    verifyNote:
      "Confirm current Saudization / local-partner requirements for your specific category before you act on them — these shift by sector and are actively tightening in several industries.",
    certificationsHeading: "Certification Reality Check",
    certifications: [
      "SASO (Saudi Standards, Metrology and Quality Org) conformity certification — required for most regulated product categories",
      "SABER platform registration — mandatory pre-shipment compliance step for many imports",
      "Halal certification — required for food and select consumer categories",
    ],
    certificationsVerifyNote:
      "Certification and registration requirements vary by product category and change over time — we confirm exactly what applies to your product during Market Selection.",
    industriesHeading: "Categories With the Clearest Path In",
    industries: [
      "Construction materials & industrial machinery (giga-project linked)",
      "Food & agri-processing (national food security priority)",
      "Healthcare & medical equipment (hospital expansion programs)",
    ],
    howWeHelpHeading: "Where ExportGTM Fits",
    howWeHelp:
      "We assess whether your product aligns with an active Vision 2030 priority sector — because alignment there often means faster procurement cycles and more government-adjacent buyer interest, not just goodwill. From there, Buyer Development targets distributors already positioned for SABER-compliant import, and Export Sales manages the documentation layer that trips up most first-time Saudi exporters.",
    faqs: [
      {
        question: "Do we need a Saudi-based partner to sell there?",
        answer:
          "Not for every category, but for many regulated goods, a local partner or distributor significantly speeds up market entry and is sometimes a practical necessity even where not strictly mandatory. We confirm this for your specific category.",
      },
      {
        question: "How long does SABER/SASO certification typically take?",
        answer:
          "Timelines vary by product risk category — generic timelines are often misleading, so this is scoped specifically once your product is identified.",
      },
      {
        question: "Is Saudi Arabia's import market price-sensitive or quality-driven?",
        answer:
          "Increasingly quality- and compliance-driven for regulated categories, particularly anything construction, healthcare, or food-adjacent — a reflection of the broader Vision 2030 quality push.",
      },
    ],
    ctaLabel: "Schedule a Strategy Call for Saudi Arabia",
  },
  uae: {
    metaTitle: "Export to UAE from India | Market Entry Guide — ExportGTM",
    metaDescription:
      "Exporting from India to the UAE — a re-export hub with fast market entry, strong Indian trade ties, and demand across industrial and consumer categories.",
    h1: "Export to United Arab Emirates from India: Market Guide, Requirements & Opportunity",
    intro:
      "The UAE combines strong direct demand with its role as a re-export hub into the wider GCC and African markets, making it one of the fastest and lowest-friction entry points for Indian exporters across industrial, consumer, and food categories. For many first-time exporters, it's the natural first market — close trade ties with India, fast buyer response, and a familiar business culture.",
    marketSnapshot:
      "Key considerations: UAE product registration/conformity requirements by category (for example, ESMA conformity for many consumer goods), the choice between free-zone and mainland import routes, and the UAE's function as a re-export hub — meaning a buyer may be sourcing for onward GCC/Africa distribution, not just local sale. Understanding which of these your buyer is doing changes how you price and structure the deal.",
    verifyNote:
      "Current duty rates, certification requirements, and trade terms must be checked against official sources (DGFT and the UAE customs authority) for your specific product before you act on them.",
    industries: [
      "Industrial machinery & engineering goods",
      "Food & agri exports",
      "Textiles & apparel",
      "Building materials & chemicals",
    ],
    howWeHelp:
      "Market Selection, Buyer Development, and Export Sales combine to take you from \"should we enter the UAE?\" to a signed order — including mapping whether your best route is direct sale or a local distributor.",
    faqs: [
      {
        question: "Is the UAE a good first export market for a new exporter?",
        answer:
          "Often yes — comparatively low regulatory friction, strong existing India–UAE trade ties, and fast buyer response times make it a common first stop.",
      },
      {
        question: "Do we need a local UAE partner or agent?",
        answer:
          "Not always, depending on route-to-market, but a local distributor often accelerates in-market credibility and reach.",
      },
      {
        question: "What payment terms are typical with UAE buyers?",
        answer:
          "Letters of credit are common for first orders; established relationships often move to open account or advance-plus-balance terms.",
      },
    ],
    ctaLabel: "Schedule a Strategy Call for the UAE",
  },
  australia: {
    metaTitle: "Export to Australia from India | Market Entry Guide — ExportGTM",
    metaDescription:
      "What Indian exporters need to know about entering Australia — biosecurity import conditions, freight economics, and buyer landscape by sector.",
    h1: "Export to Australia from India: Market Guide, Requirements & Opportunity",
    intro:
      "Australia's population is modest by global standards, but per-capita import spending and consumer willingness to pay for quality run high — the catch is that biosecurity and product safety enforcement here is among the strictest of any market ExportGTM works in, and it applies even to categories that move freely elsewhere.\n\nAustralia's biosecurity regime affects far more than food and agricultural products — packaging materials, wood products, and even textiles can face inspection or treatment requirements that don't exist in comparable markets. Underestimating this is the single most common reason first shipments get delayed at Australian customs.",
    marketSnapshot:
      "Key considerations for Indian exporters entering Australia: Department of Agriculture biosecurity import conditions that extend well beyond food and agricultural products to packaging materials, wood products, and select textiles; and the country's distance from most shipping routes, which makes freight cost and transit time structurally higher than comparable-distance markets elsewhere — a factor that needs to be priced into landed cost from the start rather than discovered after quoting.\n\nSpecialty and health-oriented food products, quality-positioned home goods, and engineering components for the mining and construction sectors currently show the clearest demand signals for Indian suppliers who can meet compliance standards.",
    verifyNote:
      "Confirm current Department of Agriculture biosecurity import conditions for your specific product and packaging materials before you act on them — requirements vary by product and packaging type and are strictly enforced. We confirm these during Market Selection.",
    industries: [
      "Specialty & health-oriented food products",
      "Quality-positioned home goods",
      "Engineering components (mining & construction sectors)",
    ],
    howWeHelp:
      "We front-load biosecurity and packaging compliance review earlier in the process here than in most markets, specifically because it's the step most likely to derail an otherwise well-matched deal. Export Sales documentation support is correspondingly more detailed for Australia-bound shipments — covering biosecurity paperwork, packaging declarations, and freight-inclusive landed cost so nothing surfaces as a surprise after quoting.",
    faqs: [
      {
        question: "Why does biosecurity matter for non-food products?",
        answer:
          "Packaging materials, wood, and certain textiles can all trigger inspection requirements — it's a broader regime than most exporters expect, which is exactly why we flag it early.",
      },
      {
        question: "Is Australia worth the higher freight cost?",
        answer:
          "For quality-positioned products with healthy margins, often yes — we model landed cost realistically before recommending the market so there's no surprise later.",
      },
    ],
    ctaLabel: "Schedule a Strategy Call for Australia",
  },
};
