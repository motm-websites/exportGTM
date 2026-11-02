import type { IntelligenceCombination } from "./types";

export const intelligenceCombinations: IntelligenceCombination[] = [
  {
    slug: "auto-components-united-states",
    countrySlug: "united-states",
    countryName: "United States",
    industrySlug: "auto-components",
    industryName: "Auto Components",
    metaTitle: "Export Auto Components from India to the USA | ExportGTM",
    metaDescription:
      "Demand, regulatory requirements, and buyer landscape for Indian auto component exporters targeting the United States market.",
    h1: "Exporting Auto Components from India to the United States",
    cardSnapshot:
      "Buyer tier decides everything here — OEM-adjacent vs. aftermarket changes certification, pricing, and route to market.",
    // shortcut: no verified sources or review date yet, so the page is noindexed and the
    // placeholder sources note is removed; add a sources block and drop `noindex` once sourced.
    noindex: true,
    demandOpportunity:
      "Within the broader case for exporting auto components to the US, demand splits sharply by buyer tier. OEM-adjacent sourcing is concentrated among Tier-1 suppliers who typically already hold long-standing supplier relationships and require the highest certification bar. The more accessible entry point for most Indian exporters is the aftermarket and Tier-2/3 supply chain, where US distributors are actively diversifying sourcing and are often willing to qualify a new Indian supplier on a trial-order basis before committing to volume. Competitive intensity is highest in high-volume, low-complexity parts categories, where Indian pricing competes directly against other low-cost sourcing countries; it eases for precision or lower-volume components where quality consistency and documentation matter more than unit price. We verify current import volumes and growth trends for your specific sub-category as part of Market Selection, rather than presenting a single blended figure that may not reflect your product.",
    regulatoryRequirements:
      "Beyond the general IATF 16949 / ISO 9001 expectations, entering the US specifically means working through HTS classification at the sub-category level — duty rates vary meaningfully within \"auto components\" depending on whether a part is classified as, for example, a finished assembly versus a raw casting — and understanding which buyer tier expects IATF 16949 outright versus treating ISO 9001 as sufficient. Type-approval considerations apply mainly to safety-critical or emissions-related parts rather than the category as a whole. We screen your specific HTS classification, applicable duty rate, and certification expectations for your named buyer tier during Market Selection, verified against DGFT and US customs sources.",
    buyerLandscape:
      "US buyers for Indian auto components typically fall into three groups: large aftermarket distributors buying in volume across multiple part categories, smaller regional distributors buying a narrower catalogue but with faster decision cycles, and OEM-adjacent Tier-1/Tier-2 manufacturers sourcing specific components against a formal qualification process. Aftermarket distributors generally prefer direct import relationships once a supplier is qualified; OEM-adjacent buyers more often work through an established Tier-1 intermediary, at least for a first engagement. Purchasing patterns skew toward trial orders before volume commitments, particularly through a supplier's first 12 months in-market.",
    howWeHelp:
      "This ties directly to Export Market Selection (validating this specific combination), Buyer Development (sourcing buyers matched to this exact profile), and Export Sales (closing within this market's norms).",
    faqs: [
      {
        question: "Do US auto buyers require IATF 16949 specifically, or is ISO 9001 enough?",
        answer:
          "It depends on the buyer tier — OEM-adjacent buyers typically expect IATF 16949; aftermarket distributors are often more flexible.",
      },
      {
        question: "What's the typical order cycle for a first US auto components deal?",
        answer:
          "It varies by buyer type and part complexity — we set expectations during scoping based on current buyer conversations, not a fixed industry number.",
      },
    ],
  },
  {
    slug: "pharmaceuticals-uae",
    countrySlug: "uae",
    countryName: "United Arab Emirates",
    industrySlug: "pharmaceuticals-healthcare",
    industryName: "Pharmaceuticals & Healthcare",
    metaTitle: "Export Pharmaceuticals from India to the UAE | ExportGTM",
    metaDescription:
      "Regulatory pathway, demand, and buyer landscape for Indian pharmaceutical exporters targeting the UAE market.",
    h1: "Exporting Pharmaceuticals from India to the UAE",
    cardSnapshot:
      "Registration and route-to-market are decided together here — the distributor of record usually files the registration.",
    dataAsOf: "[month/year]",
    demandOpportunity:
      "UAE demand for Indian pharmaceutical exports is shaped less by category size than by which products can clear local registration fastest. Generic formulations with an established WHO-GMP manufacturing history tend to move through registration more predictably than novel formulations or those requiring additional local trials. Competitive intensity is significant in high-volume generic categories, where established regional distributors already carry multiple Indian and international suppliers; it is comparatively lighter in specialty or under-served therapeutic categories. We verify current demand signals and competitive positioning for your specific product category as part of Market Selection, rather than quoting a single blended pharmaceutical-sector figure.",
    regulatoryRequirements:
      "Beyond the general WHO-GMP / FDA / EU-GMP considerations covered on our Pharmaceuticals & Healthcare industry page, entering the UAE specifically means navigating local product registration through the relevant UAE health authority — a process that is typically distributor-led, meaning your route to market and your regulatory pathway are decided together, not separately. Labelling requirements (Arabic-language labelling in most cases) and the choice between free-zone and mainland import routes both affect timeline and cost. We screen the current registration pathway and realistic timeline for your specific product as part of Market Selection, verified against official UAE medicines/registration authorities and DGFT.",
    buyerLandscape:
      "Pharmaceutical buyers in the UAE are overwhelmingly distributor-led rather than direct-import, because local registration is typically filed by or through the distributor of record. The strongest distributor relationships combine an existing UAE registration track record with distribution reach into the wider GCC. Purchasing patterns favour suppliers who can commit to a multi-year registration and supply relationship over one-off orders, since the registration investment only pays off with sustained volume.",
    howWeHelp:
      "This ties to Market Selection (validating the combination and sequencing it against slower markets), Buyer Development (mapping the relevant distributor landscape), and Export Sales (closing within local norms).",
    faqs: [
      {
        question: "Is UAE pharma registration faster than the US FDA pathway?",
        answer:
          "Generally yes for many product categories, which is part of why the UAE is often sequenced earlier — confirm current timelines with a regulatory specialist for your specific product.",
      },
      {
        question: "Do UAE pharma buyers source directly or through distributors?",
        answer:
          "Distributor-led sourcing is common given local registration and licensing requirements — we map the relevant distributor landscape during Buyer Development.",
      },
    ],
  },
];
