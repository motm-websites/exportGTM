import type { CaseStudyContent } from "./types";

// shortcut: every figure below is an illustrative draft, not yet sourced from a client. Replace each one
// with real, permissioned numbers (see the trust principle in about.ts) and add client quotes once approved.
export const caseStudies: CaseStudyContent[] = [
  {
    slug: "centrifugal-pump-manufacturer-gcc-east-africa",
    clientLabel: "Centrifugal Pump Manufacturer",
    industry: "Pumps & Fluid Handling",
    targetCountry: "UAE, Saudi Arabia & Kenya",
    servicesUsed: ["Export Market Selection", "Overseas Distributor Identification"],
    duration: "9 months",
    image: "/images/industries/pumps-valves-fluid-handling.jpg",
    headline: { value: "2", caption: "Distributor agreements signed across the GCC and East Africa" },
    metaTitle: "Centrifugal Pump Manufacturer — GCC & East Africa Distributor Case Study | ExportGTM",
    metaDescription:
      "How a Rajkot pump manufacturer screened 14 markets, qualified 42 distributors and signed 2 stocking partners in the UAE and Kenya within 9 months.",
    h1: "Centrifugal pump manufacturer: two signed distributors in the GCC and East Africa",
    context:
      "A Rajkot-based centrifugal pump manufacturer with steady domestic demand and spare export capacity, looking for consistent export revenue instead of one-off enquiries. The client's name and logo are published only with written permission — until then, this case is kept descriptive rather than named.",
    challenge:
      "Three years of answering one-off enquiries from 20+ countries had produced no consistent export revenue.\nDistributors were chosen by whoever replied first — two earlier 'exclusive' Gulf partners never placed a repeat order.\nPumps need local stock and after-sales service, so the choice of distributor decides the sale.",
    approach: [
      {
        title: "Assess",
        description:
          "Reviewed the product range, ISO/CE status, spare export capacity and landed-cost competitiveness against Chinese and Italian brands.",
      },
      {
        title: "Select",
        description:
          "Scored 14 markets on demand, competitive intensity, buyer accessibility and channel structure. Prioritised the UAE (regional re-export hub), Saudi Arabia (water and infrastructure projects) and Kenya (agriculture and irrigation); advised skipping Egypt (payment and FX risk) and Turkey (strong local manufacturers).",
      },
      {
        title: "Activate",
        description:
          "Mapped 180 distributors and dealers, vetted them on service workshops, conflicting brands, customer base and financial standing, engaged 11 and arranged in-person meetings with a final shortlist of 4.",
      },
    ],
    outcome:
      "Choosing partners on service capability rather than response speed gave the client two committed stocking distributors and its first repeatable export channel, with around USD 140,000 in initial stocking orders within nine months.",
    outcomeStats: [
      { value: "14", label: "markets screened, 3 prioritised" },
      { value: "42", label: "distributors qualified from 180 mapped" },
      { value: "2", label: "distributor agreements signed (UAE, Kenya)" },
      { value: "~$140K", label: "in first stocking orders" },
    ],
    links: [
      { label: "Export market selection", href: "/services/export-market-selection" },
      { label: "Overseas distributor identification", href: "/services/overseas-distributor-identification" },
    ],
  },
  {
    slug: "precision-components-supplier-germany-netherlands",
    clientLabel: "Precision Machined Components Supplier",
    industry: "Precision & OEM Components",
    targetCountry: "Germany & Netherlands",
    servicesUsed: ["International GTM Strategy", "International Buyer Acquisition"],
    duration: "10 months",
    image: "/images/industries/engineering-precision-components.jpg",
    headline: { value: "€380K", caption: "Annual supply contract won with a European Tier-2 OEM" },
    metaTitle: "Precision Components Supplier — Germany & Netherlands OEM Case Study | ExportGTM",
    metaDescription:
      "How a Pune precision components maker turned 260 targeted European accounts into 23 qualified meetings, 9 RFQs and a EUR 380K annual supply contract.",
    h1: "Precision machined components: a European OEM contract through targeted outreach",
    context:
      "An IATF 16949-certified precision machined components manufacturer from Pune, with 90% of revenue concentrated in three Indian OEMs and a goal of building a second revenue base in Europe. The client's name and logo are published only with written permission — until then, this case is kept descriptive rather than named.",
    challenge:
      "Revenue depended heavily on three domestic OEM customers.\nTrade fairs in Europe produced business cards, not RFQs.\nPositioning as a low-cost 'contract manufacturer' did not match what European buyers look for: proof of process control and lower supply risk.",
    approach: [
      {
        title: "Design",
        description:
          "Narrowed the ICP to mid-size German and Dutch Tier-2 suppliers in hydraulics, agricultural machinery and commercial vehicles actively diversifying away from China. Repositioned from 'low cost' to 'PPAP-ready second-source supplier' and built DDP landed-cost pricing.",
      },
      {
        title: "Activate",
        description:
          "Built a list of 260 target accounts and 610 decision-makers across purchasing, supplier quality and engineering.",
      },
      {
        title: "Outreach",
        description:
          "Ran three outreach rounds over email and LinkedIn, each opening with a buying signal such as a new plant, supplier change or reshoring announcement.",
      },
    ],
    outcome:
      "A narrower ICP and risk-led positioning moved the client from trade-fair small talk to formal supplier evaluation — 9 RFQs, 3 sample/PPAP approvals and an annual supply contract of about EUR 380,000.",
    outcomeStats: [
      { value: "260", label: "accounts targeted, ~9% reply rate" },
      { value: "23", label: "qualified meetings, leading to 9 RFQs" },
      { value: "3", label: "sample / PPAP approvals" },
      { value: "€380K", label: "annual supply contract" },
    ],
    links: [
      { label: "International GTM strategy", href: "/services/international-gtm-strategy" },
      { label: "International buyer acquisition", href: "/services/international-buyer-acquisition" },
    ],
  },
  {
    slug: "industrial-valve-maker-united-states",
    clientLabel: "Industrial Valve Manufacturer",
    industry: "Industrial Valves (API 600 / API 6D)",
    targetCountry: "United States",
    servicesUsed: ["Export Market Selection", "International Sales Execution"],
    duration: "12 months",
    image: "/images/industries/manufacturing.jpg",
    headline: { value: "$2.1M", caption: "Qualified US pipeline built without a US sales hire" },
    metaTitle: "Industrial Valve Manufacturer — US Outsourced Export Sales Case Study | ExportGTM",
    metaDescription:
      "How an Ahmedabad valve manufacturer built a USD 2.1M US pipeline and closed 4 purchase orders in 12 months without hiring a US sales team.",
    h1: "Industrial valve maker: a US pipeline without hiring a US team",
    context:
      "An Ahmedabad-based manufacturer of gate, globe and ball valves certified to API 600 and API 6D, aiming to win US business as distributors looked for alternatives to Chinese supply. The client's name and logo are published only with written permission — until then, this case is kept descriptive rather than named.",
    challenge:
      "Tariffs on Chinese valves were pushing US distributors to find new suppliers, but the client had no US sales presence.\nA US sales hire at USD 150K+ a year could not be justified before traction was proven.\nQuotes were lost on unclear lead times and Incoterms, not on price.",
    approach: [
      {
        title: "Select",
        description:
          "Focused on the Gulf Coast (Texas and Louisiana) and two buyer segments — MRO and industrial distributors, and mid-size EPC contractors.",
      },
      {
        title: "Design",
        description:
          "Set FOB and DDP price logic, a standard quote format with committed lead times, and a stock-holding option through a Houston 3PL.",
      },
      {
        title: "Execute",
        description:
          "Ran outreach, qualified opportunities, managed follow-up and negotiation support, and sent leadership a weekly pipeline report.",
      },
    ],
    outcome:
      "Clear pricing, committed lead times and an outsourced sales function gave the client a USD 2.1M qualified US pipeline and four purchase orders worth about USD 520,000 in its first year — without building a US team.",
    outcomeStats: [
      { value: "140", label: "accounts engaged" },
      { value: "$2.1M", label: "qualified pipeline from 31 opportunities" },
      { value: "4", label: "purchase orders worth ~USD 520,000" },
      { value: "1", label: "distributor stocking programme in discussion" },
    ],
    links: [
      { label: "International sales execution", href: "/services/international-sales-execution" },
      { label: "Export market selection", href: "/services/export-market-selection" },
    ],
  },
  {
    slug: "control-panel-manufacturer-southeast-asia",
    clientLabel: "Electrical Control Panel Manufacturer",
    industry: "Industrial Automation & Electrical",
    targetCountry: "Vietnam & Thailand",
    servicesUsed: [
      "Export Market Selection",
      "International GTM Strategy",
      "Overseas Distributor Identification",
    ],
    duration: "7 months",
    image: "/images/industries/industrial-automation-electrical.jpg",
    headline: { value: "12+ mo", caption: "Of certification effort avoided by choosing which markets to skip" },
    metaTitle: "Control Panel Manufacturer — Southeast Asia Market Selection Case Study | ExportGTM",
    metaDescription:
      "How a Hyderabad LV and PLC panel manufacturer assessed 12 ASEAN markets, deferred 3, and won 2 integrator partnerships in Vietnam and Thailand.",
    h1: "Electrical control panels: choosing what not to enter in Southeast Asia",
    context:
      "A Hyderabad-based manufacturer of LV and PLC/automation control panels whose leadership wanted to enter five ASEAN markets at once, starting with Indonesia. The client's name and logo are published only with written permission — until then, this case is kept descriptive rather than named.",
    challenge:
      "Leadership planned a five-market launch, led by Indonesia because of its size.\nPanels are sold through system integrators and project contractors, not directly to end users.\nEach market has its own certification and local-content rules that change the cost of entry.",
    approach: [
      {
        title: "Select",
        description:
          "Assessed 12 markets. Recommended deferring Indonesia (SNI certification and local-content rules, 12–18 months to enter) and the Philippines (thin project pipeline for this product). Prioritised Vietnam and Thailand, where foreign-funded factory construction is strong and IEC standards are accepted.",
      },
      {
        title: "Design",
        description:
          "Set system integrators as the route to market, with a white-label / co-build partnership model and messaging built on delivery speed and cost against European panel makers.",
      },
      {
        title: "Activate",
        description:
          "Mapped 85 integrators and EPC contractors, held 14 qualified meetings and supported 2 trial projects.",
      },
    ],
    outcome:
      "Saying no to the biggest market first saved the client more than a year of certification work and let it focus on two markets where it could win now — producing two integrator partnerships and a first project order of about USD 95,000.",
    outcomeStats: [
      { value: "12", label: "markets assessed, 2 prioritised, 3 deferred" },
      { value: "12+ mo", label: "and ₹40–50 lakh in certification costs avoided" },
      { value: "2", label: "integrator partnerships signed" },
      { value: "~$95K", label: "first project order" },
    ],
    links: [
      { label: "Export market selection", href: "/services/export-market-selection" },
      { label: "International GTM strategy", href: "/services/international-gtm-strategy" },
    ],
  },
];
