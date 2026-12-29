export type CurrencyCode = "INR" | "CNY" | "RUB" | "BRL" | "ZAR" | "AED";

export type UserRole = "Citizen" | "Merchant" | "Educator" | "Investor" | "Government";

export type PrimarySection =
  | "social"
  | "commerce"
  | "news"
  | "courses"
  | "investors"
  | "life"
  | "gov"
  | "identity";

export type BricsCountry =
  | "India"
  | "China"
  | "Russia"
  | "Brazil"
  | "South Africa"
  | "UAE"
  | "Egypt"
  | "Ethiopia"
  | "Iran"
  | "Saudi Arabia";

export type GovDepartment =
  | "Commerce & Customs"
  | "Health & Medical"
  | "Education & Skills"
  | "Digital & IT"
  | "Finance & Central Bank"
  | "External Affairs & Visas";

export type GovTier = "FED" | "MH" | "KA" | "DL";
export type GovGrade = "L1" | "L2" | "L3" | "L4";

export interface GovTender {
  id: string;
  title: string;
  agency: string;
  country: BricsCountry;
  budgetBase: number;
  deadline: string;
  bidsCount: number;
  aiFairnessScore: number;
  status: string;
  biddedByMe?: boolean;
}

export interface LifeBooking {
  id: string;
  category: "BricsCare" | "BricsFlights" | "BricsTrip" | "BricsCelebrations";
  title: string;
  refCode: string;
  amount: number;
  currency: CurrencyCode;
  status: "Confirmed" | "Escrow Held" | "Refunded";
  bookedAt: string;
}

export interface RetailOrder {
  id: string;
  orderNumber: string;
  itemsCount: number;
  summary: string;
  totalAmount: number;
  currency: CurrencyCode;
  status: "Processing" | "Customs Cleared" | "Delivered";
  createdAt: string;
}

export interface GovClearance {
  id: string;
  type: string;
  applicant: string;
  ref: string;
  detail: string;
  aiRisk: string;
  status: "Pending" | "Approved" | "Flagged";
}

export interface DeepLinkTarget {
  socialTab?: "feed" | "creators" | "live" | "chat";
  identityTab?: "id" | "wallet" | "escrow" | "gamification";
  coursesTab?: "catalog" | "studio" | "pathways" | "talent";
  commerceTab?: "b2c" | "b2b" | "logistics" | "export";
  lifeTab?: "care" | "flights" | "trip" | "wedding" | "bookings";
  govTab?: "tenders" | "clearances" | "advisories" | "policies";
  selectedCourseId?: string;
  selectedChatAuthor?: string;
  selectedRoomId?: string;
}

export interface BricsIDProfile {
  idNumber: string;
  fullName: string;
  country: BricsCountry;
  kycStatus: "Unverified" | "Pending" | "Verified";
  kycStep: 1 | 2 | 3;
  trustScore: number;
  biometricLinked: boolean;
  issuedAt: string;
  qrHash: string;
  govDepartment?: GovDepartment;
  govTier?: GovTier;
  govGrade?: GovGrade;
}

export interface SocialComment {
  id: string;
  author: string;
  country: BricsCountry;
  verified: boolean;
  text: string;
  timestamp: string;
}

export interface SocialPost {
  id: string;
  author: string;
  handle: string;
  country: BricsCountry;
  role: UserRole;
  verified: boolean;
  timestamp: string;
  channel: string;
  content: string;
  translatedContent?: string;
  aiSummary?: string;
  likes: number;
  likedByMe?: boolean;
  comments: SocialComment[];
  attachedProductId?: string;
  attachedCourseId?: string;
}

export interface LiveParticipant {
  id: string;
  name: string;
  country: BricsCountry;
  role: string;
  speaking: boolean;
  muted: boolean;
  handRaised: boolean;
  verified: boolean;
}

export interface LiveRoom {
  id: string;
  title: string;
  category: "Trade & B2B" | "Investor Pitch" | "Tech & AI" | "Live Cohort";
  host: string;
  hostCountry: BricsCountry;
  viewers: number;
  isLive: boolean;
  participants: LiveParticipant[];
  captions: { speaker: string; original: string; translated: string; lang: string }[];
}

export interface ChatThread {
  id: string;
  contactName: string;
  contactRole: string;
  country: BricsCountry;
  verified: boolean;
  unread: number;
  messages: {
    id: string;
    sender: "me" | "them";
    text: string;
    translatedText?: string;
    time: string;
    attachment?: ChatAttachment;
  }[];
}

export interface RetailProduct {
  id: string;
  title: string;
  category: string;
  priceUSD: number;
  originalPriceUSD: number;
  rating: number;
  reviews: number;
  seller: string;
  country: BricsCountry;
  verified: boolean;
  deliveryDays: string;
  badge?: string;
  aiHighlight: string;
}

export interface WholesaleListing {
  id: string;
  title: string;
  category: string;
  supplier: string;
  country: BricsCountry;
  verified: boolean;
  yearsActive: number;
  moq: number;
  unit: string;
  tiers: { minQty: number; priceUSD: number }[];
  leadTimeDays: number;
  aiReliabilityScore: number;
}

export interface RFQItem {
  id: string;
  listingId: string;
  listingTitle: string;
  quantity: number;
  targetPriceUSD: number;
  destination: BricsCountry;
  notes: string;
  status: "Submitted" | "Quoted" | "Escrow Ready";
  createdAt: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: "Trade & Economy" | "Tech & AI" | "Energy & Infra" | "Geopolitics";
  region: BricsCountry | "BRICS+";
  publishedAt: string;
  summary: string;
  aiNeutralSynthesis: string;
  factCheck: {
    verdict: "Verified" | "Mostly Accurate" | "Mixed Context" | "Disputed";
    confidence: number;
    claimChecked: string;
    explanation: string;
  };
  leaning: {
    left: number;
    center: number;
    right: number;
    bricsAligned: number;
    westernAligned: number;
  };
  sourcesCount: number;
  sources: { name: string; stance: "Left" | "Center" | "Right"; region: string }[];
}

export interface CourseLesson {
  id: string;
  title: string;
  duration: string;
  completed: boolean;
  aiTakeaway: string;
}

export type UniversitySchool =
  | "Trade & FinTech"
  | "Sovereign AI"
  | "AgriTech & Climate"
  | "Languages & Culture"
  | "Vocational & Crafts";

export interface Course {
  id: string;
  title: string;
  instructor: string;
  country: BricsCountry;
  verified: boolean;
  category: string;
  school: UniversitySchool;
  credentialType: "Certificate" | "Diploma" | "Digital Degree";
  isCommunityCreated?: boolean;
  rating: number;
  students: number;
  priceUSD: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  enrolled: boolean;
  lessons: CourseLesson[];
}

export interface InvestorDeal {
  id: string;
  startupName: string;
  tagline: string;
  sector: string;
  country: BricsCountry;
  founder: string;
  verified: boolean;
  stage: "Seed" | "Series A" | "Series B" | "Infra Bond";
  askUSD: number;
  committedUSD: number;
  minTicketUSD: number;
  aiDueDiligenceScore: number;
  aiRiskNote: string;
  interestedByMe?: boolean;
}

export interface WalletTransaction {
  id: string;
  type: "Credit" | "Debit" | "FX Swap" | "Escrow" | "Reward";
  title: string;
  amount: number;
  currency: CurrencyCode;
  timestamp: string;
  status: "Completed" | "Escrow Held";
}

export interface GamificationQuest {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  completed: boolean;
  module: PrimarySection;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface CountryPolicy {
  country: BricsCountry;
  filteringLevel: "Light" | "Moderate" | "Strict";
  blockedProductCategories: string[];
  blockedCourseSchools: UniversitySchool[];
}

export interface TakedownTicket {
  id: string;
  ticketNumber: string;
  postId: string;
  postAuthor: string;
  postExcerpt: string;
  requestingCountry: BricsCountry;
  requestingDepartment?: GovDepartment;
  governmentOrderNumber: string;
  policyViolated: string;
  reason: string;
  status: "Pending BRICS Review" | "Executed" | "Rejected";
  reviewedByEntity: string;
  createdAt: string;
  updatedAt: string;
  appealNote?: string;
  appealStatus?: "None" | "Submitted" | "Reinstated";
}

export interface BricsNotification {
  id: string;
  title: string;
  detail: string;
  module: PrimarySection;
  deepLink?: DeepLinkTarget;
  timestamp: string;
  read: boolean;
}

export interface BricsJob {
  id: string;
  title: string;
  company: string;
  country: BricsCountry;
  mode: "Remote BRICS+" | "Hybrid" | "On-Site";
  requiredSchool: UniversitySchool;
  stipendBaseUSD: number;
  verifiedByBricsId: boolean;
  appliedByMe?: boolean;
}

export interface RoleOffboardRecord {
  role: UserRole;
  reason: string;
  handoverTo?: string;
  offboardedAt: string;
}

export type BricsLanguage = "en" | "hi" | "zh" | "ru" | "pt" | "ar";

export interface CreatorItem {
  id: string;
  name: string;
  handle: string;
  country: BricsCountry;
  format: "Short Reel" | "Video" | "Micro-Thread";
  followers: string;
  aiAuthScore: number;
  title: string;
  duration: string;
  dubs: string;
  tipBase: number;
  affiliateProdId: string;
}

export interface CitizenProfileCustomization {
  city: string;
  bio: string;
  languages: string[];
  interests: string[];
}

export interface ChatAttachment {
  kind: "product" | "escrow";
  productId?: string;
  title?: string;
  amountBaseUSD?: number;
  paid?: boolean;
}

export interface ToastItem {
  id: string;
  message: string;
}

export interface PrintableVoucher {
  kind: "pass" | "certificate" | "receipt";
  title: string;
  subtitle: string;
  refCode: string;
  holderName: string;
  bricsIdNumber: string;
  country: BricsCountry;
  amountText?: string;
  status: string;
  issuedAt: string;
  meta: { label: string; value: string }[];
}
