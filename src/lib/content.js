export const CASE_STUDIES = [
  {
    title: "Hinjewadi (2008 → 2024)",
    subtitle: "When monoculture kills alpha",
    arc: "Infosys Phase 1 opened 2002. By 2008 IT phase-2/3 drew ₹3,200/sqft construction. 2014-18 corridor boom: ₹4,500 → ₹7,000. Metro Line 3 announced 2016 but delayed. Credit saturation hit 2019. 2020-24: under-performed Pune average by 4pp/yr as WFH emptied campuses and water crisis worsened. Current ₹8,500 is only 1.4x 2016 levels — Pune average did 2.2x.",
    lesson: "One employer archetype = one credit cycle. When IT concentration is >60% and metro keeps slipping, the infra bet becomes a trap, not alpha.",
    pattern: "IT-monoculture + delayed infra + water stress = credit stretch ripening for correction"
  },
  {
    title: "Gachibowli / Financial District (2013 → 2024)",
    subtitle: "GCC gold — but cycle-matured",
    arc: "₹3,800 in 2013 → ₹9,200 in 2024 (9% CAGR). Microsoft, Google, Amazon, Facebook anchored FD. ORR opening in 2018 was the infra-arrives moment. 2019-22: GCC expansion doubled Grade-A absorption. 2023-24: water stress + commute entropy + IT-loan concentration pushed bubble risk up. The rise was real — but the next leg needs diversification, not more of the same.",
    lesson: "GCC-led alpha is real but finite. Once employment-diversity drops below 50 and commute breaks, the catalyst is used up. Rotate to Kokapet, Shamshabad, or exit Hyderabad IT altogether.",
    pattern: "GCC arrival → 10x in 10 years → diversification plateau → rotate to next micro-market"
  },
  {
    title: "Dwarka Expressway (2016 → 2024)",
    subtitle: "Infra-promise priced before delivery",
    arc: "Launches in 2016 at ₹5,500/sqft on a promised 2019 expressway. Delays pushed to 2024. Inventory bloat 2018-21. Actual opening (Mar 2024) triggered 18% price jump in 8 months. Now ₹11,500. But supply pipeline still heavy — next leg depends on GCC absorption, not infra.",
    lesson: "Infra-promise pricing collapses when delivery slips. The window to buy is *after* the concrete is poured but *before* occupancy certificate — 18-24 month sweet spot.",
    pattern: "Buy after ground-breaking + 50% progress, sell 12 months post-delivery"
  },
  {
    title: "Ayodhya (2020 → 2024)",
    subtitle: "Spiritual catalyst — asymmetric return",
    arc: "Ram Mandir bhoomi pujan Aug 2020 triggered first re-rating: ₹1,200 → ₹2,500 within 18 months. Airport announced 2022. Consecration Jan 2024 + airport opening drove ₹3,500 → ₹6,500 in 14 months. 45%+ CAGR on ring-road land. Hospitality supply is 18 months behind demand — still undersupplied.",
    lesson: "Spiritual-economy catalysts are non-IT, non-credit-cycle-correlated. They're driven by devotee footfall (2x every 2 years) + state infra commitment. Uncorrelated alpha.",
    pattern: "Consecration event → airport → ring road → hospitality supply lag = 3-yr alpha window"
  },
  {
    title: "Navi Mumbai DC Belt (2019 → 2024)",
    subtitle: "The data center dark horse",
    arc: "Airoli/Mahape was ₹9,500 in 2019. Yotta + STT + Nxtra built 800MW+ capacity by 2024. Prices ₹15,500 today — 10% CAGR, quiet alpha. Unlike IT, DC jobs are fewer but revenue-per-sqft is 4x industrial. MTHL opening 2024 + NMIA 2025 compound this.",
    lesson: "Data centers don't employ 10,000 people, so they don't cause traffic or water stress the way IT campuses do. But they drive infra investment and land value. Watch for DC clusters.",
    pattern: "DC announcement → land acquisition (6-12 months) → first hyperscaler → infra follows → stealth alpha"
  },
];

export const CATALYSTS = {
  DC: {
    name: "Data Center Economy",
    thesis: "India DC capacity projected to 4x to 4,500 MW by 2030 (CBRE/JLL). Power-grid, fiber-backbone, and land-bank constraints concentrate supply in 4 clusters — Navi Mumbai, Chennai, Hyderabad, NCR-Noida. Unlike IT, DCs don't drive commuter load or water stress.",
    markets: ["Airoli–Ghansoli (DC belt)", "Panvel / Navi Mumbai Airport belt", "Kokapet", "Shamshabad", "Sriperumbudur"],
  },
  Spiritual: {
    name: "Spiritual Economy",
    thesis: "Religious tourism footfall growing 20%+ CAGR at marquee sites (Ayodhya, Kashi, Ujjain, Tirupati). Unlike IT, uncorrelated to credit cycles. State-led infra (corridors, airports, ring roads) compounds with private hospitality supply always running 18-24 months behind demand.",
    markets: ["Ram Mandir zone", "Kashi corridor / Sigra", "Mahakal corridor", "Tirumala corridor", "Shirdi Temple corridor", "Vrindavan Parikrama belt"],
  },
  Content: {
    name: "Content / Creator Economy",
    thesis: "Post-pandemic migration of creators to lifestyle geographies: Goa, Dehradun, Rishikesh, Mysuru. Upper-middle household formation in these geographies is growing 25%+. Airbnb + tier-1 education drive rental yields to 6-8%.",
    markets: ["Mopa / Pernem (North Goa)", "Porvorim / Bardez", "Sahastradhara Rd (Dehradun)", "Bogadi / West (Mysuru)"],
  },
  Offline: {
    name: "Offline Retail & Manufacturing Revival",
    thesis: "PLI schemes + China+1 + MSME formalisation are reviving old offline hubs. Surat diamonds ($30B bourse), Coimbatore engineering, Nagpur MIHAN, Sriperumbudur (Apple/Foxconn) are the new cashflow generators driving household income in tier-2.",
    markets: ["Vesu (Surat)", "Saravanampatti (Coimbatore)", "MIHAN / Jamtha", "Sriperumbudur", "Super Corridor (Indore)"],
  },
  Manufacturing: {
    name: "Manufacturing Corridor",
    thesis: "Bharatmala + DMIC + CBIC + Defence Corridor are unlocking tier-2 mfg markets. Price discovery still 40-50% below equivalent tier-1 adjacencies. Employment diversity by design.",
    markets: ["Sohna Road / Sohna", "Sriperumbudur", "MIHAN / Jamtha", "Sultanpur Road (Lucknow)", "Dholera"],
  },
};
