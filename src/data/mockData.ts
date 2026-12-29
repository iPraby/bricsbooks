import {
  BricsCountry,
  BricsIDProfile,
  BricsJob,
  BricsNotification,
  ChatThread,
  Course,
  CurrencyCode,
  GamificationQuest,
  GovDepartment,
  InvestorDeal,
  LiveRoom,
  NewsArticle,
  RetailProduct,
  SocialPost,
  WalletTransaction,
  WholesaleListing,
} from "@/types/brics";

export const FX_RATES: Record<CurrencyCode, number> = {
  INR: 84.5,
  CNY: 7.24,
  RUB: 96.2,
  BRL: 5.82,
  ZAR: 18.15,
  AED: 3.67,
};

export const CURRENCY_SYMBOLS: Record<CurrencyCode, string> = {
  INR: "₹",
  CNY: "¥",
  RUB: "₽",
  BRL: "R$",
  ZAR: "R",
  AED: "د.إ",
};

export const COUNTRY_FLAGS: Record<BricsCountry, string> = {
  India: "🇮🇳",
  China: "🇨🇳",
  Russia: "🇷🇺",
  Brazil: "🇧🇷",
  "South Africa": "🇿🇦",
  UAE: "🇦🇪",
  Egypt: "🇪🇬",
  Ethiopia: "🇪🇹",
  Iran: "🇮🇷",
  "Saudi Arabia": "🇸🇦",
};

export const COUNTRY_CODES: Record<BricsCountry, string> = {
  India: "IN",
  China: "CN",
  Russia: "RU",
  Brazil: "BR",
  "South Africa": "ZA",
  UAE: "AE",
  Egypt: "EG",
  Ethiopia: "ET",
  Iran: "IR",
  "Saudi Arabia": "SA",
};

export const GOV_DEPARTMENT_CODES: Record<GovDepartment, string> = {
  "Commerce & Customs": "COMM",
  "Health & Medical": "HLTH",
  "Education & Skills": "EDUC",
  "Digital & IT": "DGIT",
  "Finance & Central Bank": "FINC",
  "External Affairs & Visas": "EXAF",
};

export function formatGovBricsId(
  country: BricsCountry,
  tier: "FED" | "MH" | "KA" | "DL" = "FED",
  dept: GovDepartment = "Commerce & Customs",
  grade: "L1" | "L2" | "L3" | "L4" = "L2"
): string {
  const cc = COUNTRY_CODES[country] ?? "IN";
  const deptCode = GOV_DEPARTMENT_CODES[dept] ?? "COMM";
  return `GOV-${cc}-${tier}-${deptCode}-${grade}-048291-7`;
}

export function formatMoney(amountBase: number, currency: CurrencyCode): string {
  const converted = amountBase * FX_RATES[currency];
  const sym = CURRENCY_SYMBOLS[currency];
  if (converted >= 1000000) {
    return `${sym}${(converted / 1000000).toFixed(2)}M`;
  }
  if (converted >= 1000) {
    return `${sym}${Math.round(converted).toLocaleString("en-US")}`;
  }
  return `${sym}${converted.toFixed(currency === "INR" || currency === "RUB" ? 0 : 2)}`;
}

export const INITIAL_BRICS_ID: BricsIDProfile = {
  idNumber: "BRICS-IN-8842-9910-42",
  fullName: "Aarav Sharma",
  country: "India",
  kycStatus: "Pending",
  kycStep: 2,
  trustScore: 78,
  biometricLinked: true,
  issuedAt: "2026-04-12",
  qrHash: "did:brics:in:8842991042f9a1c",
  govDepartment: "Commerce & Customs",
  govTier: "FED",
  govGrade: "L2",
};

export const INITIAL_WALLET_BALANCES: Record<CurrencyCode, number> = {
  INR: 145000,
  CNY: 12400,
  RUB: 48000,
  BRL: 4200,
  ZAR: 8500,
  AED: 6800,
};

export const INITIAL_TRANSACTIONS: WalletTransaction[] = [
  {
    id: "tx-1",
    type: "Reward",
    title: "BRICS+ Early Adopter Quest Bonus",
    amount: 2500,
    currency: "INR",
    timestamp: "Today, 09:40",
    status: "Completed",
  },
  {
    id: "tx-2",
    type: "FX Swap",
    title: "Swapped INR → CNY (Zero-Spread BRICS Rail)",
    amount: 3200,
    currency: "CNY",
    timestamp: "Yesterday, 18:15",
    status: "Completed",
  },
  {
    id: "tx-3",
    type: "Escrow",
    title: "B2B Sample Escrow — Shenzhen SolarTech",
    amount: 3040,
    currency: "CNY",
    timestamp: "Dec 24, 14:20",
    status: "Escrow Held",
  },
];

export const INITIAL_POSTS: SocialPost[] = [
  {
    id: "post-1",
    author: "Wei Chen",
    handle: "@weichen_sz",
    country: "China",
    role: "Merchant",
    verified: true,
    timestamp: "18m ago",
    channel: "#CrossBorderTrade",
    content:
      "Just shipped 400kW of modular LiFePO4 battery packs from Shenzhen to Pune via the new BRICS+ fast customs lane. Settled 100% in local currencies with zero SWIFT delay! ⚡🔋",
    translatedContent:
      "刚刚通过新的金砖+快速海关通道从深圳向浦那运送了400kW模块化磷酸铁锂电池组。100%本币结算，零SWIFT延迟！",
    aiSummary: "Shenzhen-to-Pune B2B battery shipment completed with instant local-currency settlement.",
    likes: 142,
    comments: [
      {
        id: "c-1",
        author: "Vikram Patel",
        country: "India",
        verified: true,
        text: "Received the customs pre-clearance alert on Bricsbooks Logistics! Smooth.",
        timestamp: "10m ago",
      },
    ],
    attachedProductId: "b2c-1",
  },
  {
    id: "post-2",
    author: "Mariana Silva",
    handle: "@mariana_agro",
    country: "Brazil",
    role: "Educator",
    verified: true,
    timestamp: "1h ago",
    channel: "#AgriTech",
    content:
      "Hosting a live cohort on Sustainable Coffee & Soybean Export Compliance across Brazil, UAE, and India. Check out the updated curriculum + AI tariff simulator inside!",
    aiSummary: "Live BRICS+ Agri-export compliance cohort open for enrollment with AI tariff simulator.",
    likes: 89,
    comments: [],
    attachedCourseId: "course-1",
  },
  {
    id: "post-3",
    author: "Tariq Al-Mansoor",
    handle: "@tariq_vc",
    country: "UAE",
    role: "Investor",
    verified: true,
    timestamp: "3h ago",
    channel: "#BRICSFounders",
    content:
      "Reviewing 6 climate-tech & fintech startups from South Africa, Egypt, and India in our Dubai-Cape Town Pitch Room at 18:00 GST. Verified BricsID founders get priority slot.",
    aiSummary: "Dubai-Cape Town Investor Pitch Room reviewing 6 climate/fintech startups today.",
    likes: 214,
    comments: [],
  },
];

export const INITIAL_LIVE_ROOMS: LiveRoom[] = [
  {
    id: "room-1",
    title: "Shenzhen ↔ Mumbai Hardware & EV Sourcing Live",
    category: "Trade & B2B",
    host: "Wei Chen",
    hostCountry: "China",
    viewers: 318,
    isLive: true,
    participants: [
      { id: "p1", name: "Wei Chen", country: "China", role: "Host • Manufacturer", speaking: true, muted: false, handRaised: false, verified: true },
      { id: "p2", name: "Aarav Sharma", country: "India", role: "Buyer • BricsID", speaking: false, muted: true, handRaised: false, verified: true },
      { id: "p3", name: "Elena Volkov", country: "Russia", role: "Logistics Partner", speaking: false, muted: false, handRaised: true, verified: true },
      { id: "p4", name: "Thabo Mokoena", country: "South Africa", role: "Distributor", speaking: false, muted: true, handRaised: false, verified: true },
    ],
    captions: [
      {
        speaker: "Wei Chen",
        original: "我们可以为500台以上的订单提供12%的阶梯折扣。",
        translated: "We can offer a 12% tiered discount for orders above 500 units with BricsPay escrow.",
        lang: "ZH → EN",
      },
      {
        speaker: "Elena Volkov",
        original: "Таможенное оформление через порт Новороссийск занимает 48 часов.",
        translated: "Customs pre-clearance via Novorossiysk & Chabahar corridor takes 48 hours.",
        lang: "RU → EN",
      },
    ],
  },
  {
    id: "room-2",
    title: "BRICS+ Seed & Series A Demo Day — Fintech & AgriAI",
    category: "Investor Pitch",
    host: "Tariq Al-Mansoor",
    hostCountry: "UAE",
    viewers: 540,
    isLive: true,
    participants: [
      { id: "p5", name: "Tariq Al-Mansoor", country: "UAE", role: "Lead Angel", speaking: true, muted: false, handRaised: false, verified: true },
      { id: "p6", name: "Nadia Hassan", country: "Egypt", role: "Founder • NilePay", speaking: false, muted: false, handRaised: false, verified: true },
      { id: "p7", name: "Lucas Mendes", country: "Brazil", role: "VC Partner", speaking: false, muted: true, handRaised: true, verified: true },
    ],
    captions: [
      {
        speaker: "Nadia Hassan",
        original: "Our instant invoice factoring reduces SME working capital cost by 38%.",
        translated: "Our instant invoice factoring reduces SME working capital cost by 38%.",
        lang: "EN",
      },
    ],
  },
];

export const INITIAL_CHATS: ChatThread[] = [
  {
    id: "chat-1",
    contactName: "Shenzhen SolarTech Co.",
    contactRole: "Verified B2B Supplier",
    country: "China",
    verified: true,
    unread: 2,
    messages: [
      {
        id: "m1",
        sender: "them",
        text: "您好！您的5kW逆变器询价单已准备好，支持BricsPay托管。",
        translatedText: "Hello! Your 5kW inverter RFQ quote is ready with BricsPay Escrow protection.",
        time: "10:12",
      },
      {
        id: "m2",
        sender: "me",
        text: "Great! Can you confirm CIF Mumbai lead time?",
        time: "10:15",
      },
    ],
  },
  {
    id: "chat-2",
    contactName: "Tariq Al-Mansoor",
    contactRole: "Investor • Gulf-BRICS Fund",
    country: "UAE",
    verified: true,
    unread: 0,
    messages: [
      {
        id: "m3",
        sender: "them",
        text: "Reviewed your AI due-diligence brief. Let's connect in the Deal Room.",
        time: "Yesterday",
      },
    ],
  },
];

export const RETAIL_PRODUCTS: RetailProduct[] = [
  {
    id: "b2c-1",
    title: "SolarPulse 200W Foldable Portable Power Station",
    category: "Clean Energy",
    priceUSD: 189,
    originalPriceUSD: 249,
    rating: 4.8,
    reviews: 1240,
    seller: "Shenzhen SolarTech",
    country: "China",
    verified: true,
    deliveryDays: "4–6 days (BRICS Express)",
    badge: "AI Best Value",
    aiHighlight: "96% positive reviews across India & South Africa; compatible with 220V/230V grids.",
  },
  {
    id: "b2c-2",
    title: "Single-Origin Minas Gerais Specialty Coffee (2kg Pack)",
    category: "Food & Gourmet",
    priceUSD: 34,
    originalPriceUSD: 44,
    rating: 4.9,
    reviews: 860,
    seller: "Cerrado Cooperative",
    country: "Brazil",
    verified: true,
    deliveryDays: "5–8 days",
    badge: "Direct Farm",
    aiHighlight: "Zero middleman markup; carbon-neutral air-freight batch.",
  },
  {
    id: "b2c-3",
    title: "Jaipur Handloom Organic Cotton Smart-Weave Kurta Set",
    category: "Apparel",
    priceUSD: 42,
    originalPriceUSD: 58,
    rating: 4.7,
    reviews: 530,
    seller: "VastraCraft Artisans",
    country: "India",
    verified: true,
    deliveryDays: "2–4 days",
    badge: "Artisan Verified",
    aiHighlight: "GI-tagged fabric with BricsID artisan authenticity QR.",
  },
  {
    id: "b2c-4",
    title: "Cape Rooibos & Botanical Wellness Gift Box",
    category: "Health & Wellness",
    priceUSD: 28,
    originalPriceUSD: 35,
    rating: 4.8,
    reviews: 412,
    seller: "Cederberg Naturals",
    country: "South Africa",
    verified: true,
    deliveryDays: "6–9 days",
    aiHighlight: "Top-rated wellness gift in UAE & Russia; certified organic.",
  },
  {
    id: "b2c-5",
    title: "Kaspersky-Ready Industrial IoT Edge Gateway Mini",
    category: "Electronics",
    priceUSD: 129,
    originalPriceUSD: 159,
    rating: 4.6,
    reviews: 295,
    seller: "NevaEmbedded Labs",
    country: "Russia",
    verified: true,
    deliveryDays: "5–7 days",
    badge: "Enterprise",
    aiHighlight: "Supports MQTT, Modbus & multi-band 5G across BRICS+ telecom bands.",
  },
  {
    id: "b2c-6",
    title: "Dubai Saffron & Oud Luxury Tasting Collection",
    category: "Food & Gourmet",
    priceUSD: 76,
    originalPriceUSD: 95,
    rating: 4.9,
    reviews: 618,
    seller: "Al-Noor Heritage",
    country: "UAE",
    verified: true,
    deliveryDays: "3–5 days",
    aiHighlight: "ISO-3632 Grade-1 lab-verified purity certificate included.",
  },
];

export const WHOLESALE_LISTINGS: WholesaleListing[] = [
  {
    id: "b2b-1",
    title: "LiFePO4 48V 100Ah Commercial Solar Battery Rack",
    category: "Energy Storage",
    supplier: "Shenzhen SolarTech Manufacturing",
    country: "China",
    verified: true,
    yearsActive: 9,
    moq: 10,
    unit: "Units",
    tiers: [
      { minQty: 10, priceUSD: 690 },
      { minQty: 50, priceUSD: 620 },
      { minQty: 200, priceUSD: 555 },
    ],
    leadTimeDays: 14,
    aiReliabilityScore: 97,
  },
  {
    id: "b2b-2",
    title: "Pharmaceutical-Grade API & Botanical Extracts (Bulk Drums)",
    category: "Chemicals & Pharma",
    supplier: "Hyderabad BioChem Exports",
    country: "India",
    verified: true,
    yearsActive: 12,
    moq: 25,
    unit: "Drums (25kg)",
    tiers: [
      { minQty: 25, priceUSD: 410 },
      { minQty: 100, priceUSD: 375 },
      { minQty: 500, priceUSD: 340 },
    ],
    leadTimeDays: 10,
    aiReliabilityScore: 95,
  },
  {
    id: "b2b-3",
    title: "Grade-A Arabica Green Coffee Beans (Container Load)",
    category: "Agriculture",
    supplier: "Minas Exportadora S.A.",
    country: "Brazil",
    verified: true,
    yearsActive: 15,
    moq: 5,
    unit: "Metric Tons",
    tiers: [
      { minQty: 5, priceUSD: 3850 },
      { minQty: 20, priceUSD: 3600 },
      { minQty: 50, priceUSD: 3390 },
    ],
    leadTimeDays: 18,
    aiReliabilityScore: 94,
  },
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: "news-1",
    title: "BRICS+ Central Banks Pilot Instant Local-Currency Trade Settlement Rail",
    category: "Trade & Economy",
    region: "BRICS+",
    publishedAt: "2h ago",
    summary:
      "Pilot corridors linking India, UAE, China, and Brazil processed $1.4B in cross-border B2B invoices in under 8 seconds per transaction during Q4 testing.",
    aiNeutralSynthesis:
      "While BRICS+ outlets highlight reduced dollar dependency and lower FX fees, Western financial press notes that liquidity depth and regulatory harmonization remain gradual works-in-progress.",
    factCheck: {
      verdict: "Verified",
      confidence: 94,
      claimChecked: "$1.4B settled in under 8 seconds across 4 pilot corridors",
      explanation:
        "Cross-referenced against joint central bank communiqué and BIS mBridge technical annex; latency figures match wholesale DLT benchmarks.",
    },
    leaning: { left: 22, center: 46, right: 32, bricsAligned: 64, westernAligned: 36 },
    sourcesCount: 14,
    sources: [
      { name: "Mint / Economic Times", stance: "Center", region: "India" },
      { name: "Caixin Global", stance: "Center", region: "China" },
      { name: "Financial Times", stance: "Center", region: "UK" },
      { name: "RT Business", stance: "Right", region: "Russia" },
      { name: "Valor Econômico", stance: "Left", region: "Brazil" },
    ],
  },
  {
    id: "news-2",
    title: "Global Solar Supply Chain Shifts as New Gigafactories Open in Pune & Jebel Ali",
    category: "Energy & Infra",
    region: "India",
    publishedAt: "5h ago",
    summary:
      "Joint venture facilities backed by Emirati sovereign capital and Indian engineering firms aim to add 18GW of annual module capacity by 2027.",
    aiNeutralSynthesis:
      "Left-leaning outlets emphasize green job creation; right-leaning outlets focus on tariff protection and industrial competitiveness; center outlets track capex timelines.",
    factCheck: {
      verdict: "Mostly Accurate",
      confidence: 88,
      claimChecked: "18GW combined capacity operational by 2027",
      explanation:
        "12GW is already under construction with confirmed equipment orders; the remaining 6GW is contingent on Phase-2 grid permitting.",
    },
    leaning: { left: 34, center: 41, right: 25, bricsAligned: 58, westernAligned: 42 },
    sourcesCount: 11,
    sources: [
      { name: "The Hindu", stance: "Left", region: "India" },
      { name: "The National", stance: "Center", region: "UAE" },
      { name: "Bloomberg Green", stance: "Center", region: "US" },
    ],
  },
  {
    id: "news-3",
    title: "Debate Over Open-Weight AI Governance Standards Ahead of Kazan Summit",
    category: "Tech & AI",
    region: "Russia",
    publishedAt: "9h ago",
    summary:
      "Policy drafts propose mutual recognition of multilingual safety benchmarks and sovereign compute sharing among BRICS+ universities.",
    aiNeutralSynthesis:
      "Independent tech analysts praise open-weight collaboration for Global South researchers, while critics question enforcement mechanisms for data privacy.",
    factCheck: {
      verdict: "Mixed Context",
      confidence: 76,
      claimChecked: "Binding AI treaty to be signed immediately at the summit",
      explanation:
        "The draft is a non-binding framework for academic compute sharing, not a binding regulatory treaty.",
    },
    leaning: { left: 29, center: 35, right: 36, bricsAligned: 52, westernAligned: 48 },
    sourcesCount: 9,
    sources: [
      { name: "South China Morning Post", stance: "Center", region: "China" },
      { name: "Daily Maverick", stance: "Left", region: "South Africa" },
      { name: "Kommersant", stance: "Right", region: "Russia" },
    ],
  },
];

export const INITIAL_COURSES: Course[] = [
  {
    id: "course-1",
    title: "Cross-Border BRICS+ Export, Customs & Local-Currency Settlement",
    instructor: "Mariana Silva",
    country: "Brazil",
    verified: true,
    category: "Global Trade",
    school: "Trade & FinTech",
    credentialType: "Diploma",
    rating: 4.9,
    students: 6420,
    priceUSD: 39,
    level: "Intermediate",
    enrolled: true,
    lessons: [
      {
        id: "l1",
        title: "1. HS Codes, Rules of Origin & BRICS+ Tariff Matrix",
        duration: "14:20",
        completed: true,
        aiTakeaway: "Use 8-digit HS alignment to cut customs inspection delays by 60%.",
      },
      {
        id: "l2",
        title: "2. Setting Up Escrow & Zero-Spread FX Hedging",
        duration: "19:45",
        completed: false,
        aiTakeaway: "Locking CNY/INR forward bands protects 4–7% margin on 30-day terms.",
      },
      {
        id: "l3",
        title: "3. Incoterms 2026: CIF vs FOB in Maritime Corridors",
        duration: "16:10",
        completed: false,
        aiTakeaway: "FOB gives buyers freight control; CIF simplifies first-time sample orders.",
      },
    ],
  },
  {
    id: "course-2",
    title: "Multilingual AI Agents & RAG Systems for Emerging Markets",
    instructor: "Dr. Rajeshwar Rao",
    country: "India",
    verified: true,
    category: "AI & Engineering",
    school: "Sovereign AI",
    credentialType: "Digital Degree",
    rating: 4.8,
    students: 9150,
    priceUSD: 49,
    level: "Advanced",
    enrolled: false,
    lessons: [
      {
        id: "l4",
        title: "1. Tokenization Efficiency for Hindi, Arabic, Mandarin & Portuguese",
        duration: "22:10",
        completed: false,
        aiTakeaway: "Hybrid byte-level BPE reduces inference cost by 35% on non-Latin scripts.",
      },
      {
        id: "l5",
        title: "2. Building Fact-Checked RAG Pipelines with Citation Scoring",
        duration: "25:30",
        completed: false,
        aiTakeaway: "Dual-encoder reranking catches 91% of hallucinated trade statistics.",
      },
    ],
  },
  {
    id: "course-3",
    title: "Sovereign Fintech, Digital Public Infrastructure & BricsID Architecture",
    instructor: "Nadia Hassan",
    country: "Egypt",
    verified: true,
    category: "Fintech & DPI",
    school: "Trade & FinTech",
    credentialType: "Certificate",
    rating: 4.7,
    students: 3890,
    priceUSD: 29,
    level: "Beginner",
    enrolled: false,
    lessons: [
      {
        id: "l6",
        title: "1. Sovereign Verifiable Credentials & Zero-Knowledge KYC",
        duration: "18:00",
        completed: false,
        aiTakeaway: "Selective disclosure proves age/residency without exposing raw national IDs.",
      },
      {
        id: "l7",
        title: "2. Interoperable Instant QR Payments Across Borders",
        duration: "20:15",
        completed: false,
        aiTakeaway: "Instant alias resolution paired with central bank liquidity pools.",
      },
    ],
  },
  {
    id: "course-4",
    title: "Everyday Mandarin, Portuguese & Russian for BRICS+ Citizens",
    instructor: "Elena Volkov",
    country: "Russia",
    verified: true,
    category: "Languages",
    school: "Languages & Culture",
    credentialType: "Certificate",
    rating: 4.9,
    students: 11240,
    priceUSD: 0,
    level: "Beginner",
    enrolled: false,
    lessons: [
      {
        id: "l8",
        title: "1. Warm Greetings, Etiquette & Cultural Phrases Across 6 Nations",
        duration: "12:30",
        completed: false,
        aiTakeaway: "Mastering 20 local greetings boosts trust in community & trade chats.",
      },
      {
        id: "l9",
        title: "2. AI Voice Practice: Ordering Food & Traveling Harmoniously",
        duration: "15:40",
        completed: false,
        aiTakeaway: "Interactive pronunciation drills with real-time BricsAI feedback.",
      },
    ],
  },
  {
    id: "course-5",
    title: "Artisan Textile, Pottery & GI-Tag Global E-Commerce Mastery",
    instructor: "Thabo Mokoena",
    country: "South Africa",
    verified: true,
    category: "Vocational Skills",
    school: "Vocational & Crafts",
    credentialType: "Diploma",
    rating: 4.8,
    students: 4510,
    priceUSD: 15,
    level: "Beginner",
    enrolled: false,
    lessons: [
      {
        id: "l10",
        title: "1. Packaging & Quality Standards for BricsMart & BricsTrade",
        duration: "16:00",
        completed: false,
        aiTakeaway: "Eco-friendly packaging + BricsID authenticity QR increases repeat orders by 40%.",
      },
    ],
  },
];

export const INITIAL_DEALS: InvestorDeal[] = [
  {
    id: "deal-1",
    startupName: "NilePay TradeFactor",
    tagline: "Instant AI-underwritten invoice factoring for Egypt–UAE–India SMEs",
    sector: "Fintech",
    country: "Egypt",
    founder: "Nadia Hassan",
    verified: true,
    stage: "Series A",
    askUSD: 3500000,
    committedUSD: 2450000,
    minTicketUSD: 25000,
    aiDueDiligenceScore: 92,
    aiRiskNote: "Strong 3.1x YoY volume growth; default rate <0.8% due to BricsID-linked B2B escrow.",
  },
  {
    id: "deal-2",
    startupName: "VeldGrid Micro-Solar",
    tagline: "Pay-as-you-go commercial microgrids for Southern African agro-processing",
    sector: "CleanTech",
    country: "South Africa",
    founder: "Thabo Mokoena",
    verified: true,
    stage: "Seed",
    askUSD: 1200000,
    committedUSD: 780000,
    minTicketUSD: 10000,
    aiDueDiligenceScore: 88,
    aiRiskNote: "Hardware sourced via Shenzhen SolarTech at 18% cost advantage; currency mismatch hedged.",
  },
  {
    id: "deal-3",
    startupName: "CerradoBio Carbon",
    tagline: "Satellite + AI soil-carbon MRV platform for Brazilian & Indian farms",
    sector: "AgriTech & Climate",
    country: "Brazil",
    founder: "Lucas Mendes",
    verified: true,
    stage: "Series A",
    askUSD: 5000000,
    committedUSD: 3100000,
    minTicketUSD: 50000,
    aiDueDiligenceScore: 90,
    aiRiskNote: "Verified 420k hectares; high-margin SaaS + carbon credit off-take agreements.",
  },
];

export const INITIAL_QUESTS: GamificationQuest[] = [
  {
    id: "q-1",
    title: "Complete BricsID 3-Step KYC",
    description: "Verify your Sovereign BricsID to unlock Trust Score 95+ & P2P limits",
    xpReward: 250,
    completed: false,
    module: "identity",
  },
  {
    id: "q-2",
    title: "Fact-Check & Compare Perspectives",
    description: "Inspect Left/Center/Right coverage & AI Fact-Check on any news story",
    xpReward: 100,
    completed: false,
    module: "news",
  },
  {
    id: "q-3",
    title: "Execute a Zero-Spread FX Swap",
    description: "Convert between any two BRICS+ currencies in your Wallet",
    xpReward: 150,
    completed: false,
    module: "identity",
  },
  {
    id: "q-4",
    title: "Complete a Course Lesson",
    description: "Finish any lesson in BricsLearn to earn XP toward your certificate",
    xpReward: 120,
    completed: false,
    module: "courses",
  },
];

export const INITIAL_NOTIFICATIONS: BricsNotification[] = [
  {
    id: "notif-1",
    title: "BricsMeet Live Trade Corridor Starting",
    detail: "Shenzhen SolarTech & Mumbai Grid Founders Q&A is live with 6-language AI captions.",
    module: "social",
    deepLink: { socialTab: "live", selectedRoomId: "room-1" },
    timestamp: "10m ago",
    read: false,
  },
  {
    id: "notif-2",
    title: "Escrow Milestone Ready for Review",
    detail: "Escrow Held transaction in BricsPay Wallet awaits delivery confirmation (+25 XP).",
    module: "identity",
    deepLink: { identityTab: "escrow" },
    timestamp: "45m ago",
    read: false,
  },
  {
    id: "notif-3",
    title: "New BRICS+ Talent Roles Posted",
    detail: "NilePay & CerradoBio are hiring BricsLearn Diploma & Degree graduates.",
    module: "courses",
    timestamp: "2h ago",
    read: false,
  },
  {
    id: "notif-4",
    title: "BricsGov Compliance Ticket Logged",
    detail: "BRICS Sovereign Compliance Council updated order review queue.",
    module: "gov",
    timestamp: "4h ago",
    read: true,
  },
];

export const INITIAL_JOBS: BricsJob[] = [
  {
    id: "job-1",
    title: "Cross-Border Trade & Escrow Analyst",
    company: "NilePay TradeFactor",
    country: "Egypt",
    mode: "Remote BRICS+",
    requiredSchool: "Trade & FinTech",
    stipendBaseUSD: 1850,
    verifiedByBricsId: true,
  },
  {
    id: "job-2",
    title: "Multilingual Sovereign AI Engineer",
    company: "BharatGrid AI Labs",
    country: "India",
    mode: "Hybrid",
    requiredSchool: "Sovereign AI",
    stipendBaseUSD: 2400,
    verifiedByBricsId: true,
  },
  {
    id: "job-3",
    title: "Agri-Export Cold-Chain Coordinator",
    company: "CerradoBio Climate",
    country: "Brazil",
    mode: "Remote BRICS+",
    requiredSchool: "AgriTech & Climate",
    stipendBaseUSD: 1600,
    verifiedByBricsId: true,
  },
  {
    id: "job-4",
    title: "GI-Tag Artisan Sourcing Specialist",
    company: "CapeCraft Cooperative",
    country: "South Africa",
    mode: "Remote BRICS+",
    requiredSchool: "Vocational & Crafts",
    stipendBaseUSD: 1350,
    verifiedByBricsId: true,
  },
];
