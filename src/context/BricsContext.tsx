"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  BricsCountry,
  BricsIDProfile,
  BricsJob,
  BricsNotification,
  CartItem,
  ChatThread,
  Course,
  CurrencyCode,
  DeepLinkTarget,
  GamificationQuest,
  GovClearance,
  GovGrade,
  GovTender,
  GovTier,
  InvestorDeal,
  LifeBooking,
  LiveRoom,
  NewsArticle,
  PrimarySection,
  RetailOrder,
  RFQItem,
  SocialPost,
  UniversitySchool,
  UserRole,
  WalletTransaction,
  WholesaleListing,
  CountryPolicy,
  TakedownTicket,
  GovDepartment,
  RoleOffboardRecord,
  BricsLanguage,
  ChatAttachment,
  CitizenProfileCustomization,
  CreatorItem,
  PrintableVoucher,
  ToastItem,
} from "@/types/brics";
import { getTranslations } from "@/data/i18n";
import {
  COUNTRY_CODES,
  CURRENCY_SYMBOLS,
  FX_RATES,
  INITIAL_BRICS_ID,
  INITIAL_CHATS,
  INITIAL_COURSES,
  INITIAL_DEALS,
  INITIAL_JOBS,
  INITIAL_LIVE_ROOMS,
  INITIAL_NEWS,
  INITIAL_NOTIFICATIONS,
  INITIAL_POSTS,
  INITIAL_QUESTS,
  INITIAL_TRANSACTIONS,
  INITIAL_WALLET_BALANCES,
  RETAIL_PRODUCTS,
  WHOLESALE_LISTINGS,
} from "@/data/mockData";

const STORAGE_KEY = "bricsbooks_demo_state_v2";

interface BricsState {
  activeSection: PrimarySection;
  deepLink: DeepLinkTarget;
  currency: CurrencyCode;
  role: UserRole;
  searchQuery: string;
  aiDrawerOpen: boolean;
  aiPromptSeed: string;
  geminiApiKey: string;
  xp: number;
  streakDays: number;
  bricsId: BricsIDProfile;
  walletBalances: Record<CurrencyCode, number>;
  transactions: WalletTransaction[];
  posts: SocialPost[];
  liveRooms: LiveRoom[];
  chats: ChatThread[];
  cart: CartItem[];
  retailOrders: RetailOrder[];
  wholesaleListings: WholesaleListing[];
  rfqs: RFQItem[];
  news: NewsArticle[];
  courses: Course[];
  deals: InvestorDeal[];
  quests: GamificationQuest[];
  countryPolicies: Record<string, CountryPolicy>;
  takedownTickets: TakedownTicket[];
  govTenders: GovTender[];
  govClearances: GovClearance[];
  lifeBookings: LifeBooking[];
  weddingTasks: { id: string; label: string; done: boolean }[];
  circleJoined: Record<string, boolean>;
  wavedCitizens: Record<string, boolean>;
  greetedStories: Record<string, boolean>;
  cultureVote: string | null;
  echoedPosts: Record<string, boolean>;
  rewardedLessonIds: Record<string, boolean>;
  notifications: BricsNotification[];
  jobs: BricsJob[];
  roleOnboardingCompleted: Record<string, boolean>;
  offboardedRoles: Partial<Record<UserRole, RoleOffboardRecord>>;
  language: BricsLanguage;
  toasts: ToastItem[];
  rsvpEvents: Record<string, boolean>;
  followedCreators: Record<string, boolean>;
  rewardedCreatorIds: Record<string, boolean>;
  customCreators: CreatorItem[];
  liveMessagesByRoom: Record<string, { id: string; sender: string; text: string }[]>;
  sharedCertIds: Record<string, boolean>;
  citizenProfileMeta: CitizenProfileCustomization;
  activeTourId: string | null;
  tourStepIndex: number;
  activeVoucher: PrintableVoucher | null;
  socialTab: "feed" | "creators" | "live" | "chat";
  activeRoomId: string;
  activeChatId: string;
  identityTab: "id" | "wallet" | "escrow" | "gamification";
  coursesTab: "catalog" | "studio" | "pathways" | "talent";
  selectedCourseId: string;
  commerceTab: "b2c" | "b2b" | "logistics" | "export";
  lifeTab: "care" | "flights" | "trip" | "wedding" | "bookings";
  govTab: "tenders" | "clearances" | "advisories" | "policies";
  toastMessage: string | null;
}

interface BricsContextValue extends BricsState {
  setActiveSection: (section: PrimarySection) => void;
  navigateTo: (section: PrimarySection, target?: DeepLinkTarget) => void;
  clearDeepLink: () => void;
  setCurrency: (currency: CurrencyCode) => void;
  setRole: (role: UserRole) => void;
  setSearchQuery: (q: string) => void;
  setAiDrawerOpen: (open: boolean) => void;
  openAiWithPrompt: (prompt: string) => void;
  clearAiPromptSeed: () => void;
  setGeminiApiKey: (key: string) => void;
  showToast: (msg: string) => void;
  awardXP: (amount: number, questId?: string) => void;
  redeemXpToWallet: () => void;
  updateBricsIdProfile: (patch: { fullName?: string; country?: BricsCountry }) => void;
  createPost: (content: string, channel: string) => void;
  deletePost: (postId: string) => void;
  echoPost: (postId: string) => void;
  toggleLikePost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  createLiveRoom: (input: { title: string; category: LiveRoom["category"] }) => string;
  toggleJoinCircle: (name: string) => void;
  waveCitizen: (id: string, name: string, greeting: string) => void;
  greetStory: (id: string, name: string, topic: string) => void;
  voteCulturePoll: (option: string) => void;
  openChatWithCitizen: (name: string, country: BricsCountry, role: string) => void;
  markChatRead: (threadId: string) => void;
  sendChatMessage: (threadId: string, text: string) => void;
  addToCart: (productId: string) => void;
  updateCartQty: (productId: string, delta: number) => void;
  checkoutCartWithWallet: () => boolean;
  advanceOrderStatus: (orderId: string) => void;
  submitRFQ: (
    listingId: string,
    listingTitle: string,
    quantity: number,
    targetPriceLocal: number,
    destination: BricsCountry,
    notes: string
  ) => void;
  advanceRFQStatus: (rfqId: string, nextStatus: "Quoted" | "Escrow Ready") => void;
  publishWholesaleListing: (input: {
    title: string;
    category: string;
    moq: number;
    unit: string;
    unitPriceLocal: number;
    leadTimeDays: number;
    aiReliabilityScore: number;
  }) => void;
  enrollCourseWithWallet: (courseId: string) => boolean;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  publishCourse: (input: {
    title: string;
    school: UniversitySchool;
    credentialType: "Certificate" | "Diploma" | "Digital Degree";
    level: "Beginner" | "Intermediate" | "Advanced";
    priceLocal: number;
    lessons: { title: string; duration: string; aiTakeaway: string }[];
  }) => void;
  expressInvestorInterest: (dealId: string, ticketUSD: number) => void;
  submitStartupPitch: (input: {
    startupName: string;
    tagline: string;
    sector: string;
    stage: "Seed" | "Series A" | "Series B" | "Infra Bond";
    askLocal: number;
    minTicketLocal: number;
  }) => void;
  bookLifeServiceWithWallet: (
    title: string,
    costBase: number,
    xpReward?: number,
    category?: LifeBooking["category"]
  ) => boolean;
  refundLifeBooking: (bookingId: string) => void;
  confirmLifeEscrowBooking: (bookingId: string) => void;
  toggleWeddingTask: (taskId: string) => void;
  addWeddingTask: (label: string) => void;
  updateCountryPolicy: (country: BricsCountry, patch: Partial<CountryPolicy>) => void;
  setGovDepartment: (dept: GovDepartment) => void;
  setGovTierAndGrade: (tier: GovTier, grade: GovGrade) => void;
  publishGovTender: (title: string, agency: string, budgetLocal: number) => void;
  submitTenderBid: (tenderId: string) => void;
  updateGovClearance: (id: string, status: "Approved" | "Flagged") => void;
  addGovClearance: (input: { type: string; applicant: string; detail: string }) => void;
  raiseTakedownTicket: (input: {
    postId: string;
    requestingCountry: BricsCountry;
    governmentOrderNumber: string;
    policyViolated: string;
    reason: string;
  }) => void;
  reviewTakedownTicket: (ticketId: string, decision: "Executed" | "Rejected") => void;
  fileTakedownAppeal: (ticketId: string, appealNote: string) => void;
  resolveTakedownAppeal: (ticketId: string, decision: "Reinstated" | "Rejected") => void;
  advanceKycStep: () => void;
  addFundsToWallet: (amount: number, currency: CurrencyCode) => void;
  swapCurrency: (from: CurrencyCode, to: CurrencyCode, amountFrom: number) => void;
  sendP2P: (recipientId: string, amount: number, currency: CurrencyCode) => void;
  releaseEscrowTransaction: (txId: string) => void;
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  applyToJob: (jobId: string) => void;
  postJob: (input: {
    title: string;
    company: string;
    mode: "Remote BRICS+" | "Hybrid" | "On-Site";
    requiredSchool: UniversitySchool;
    stipendBaseUSD: number;
  }) => void;
  toggleOnboardingStep: (stepKey: string) => void;
  offboardRole: (role: UserRole, reason: string, handoverTo?: string) => void;
  reactivateRole: (role: UserRole) => void;
  setLanguage: (lang: BricsLanguage) => void;
  dismissToast: (id: string) => void;
  setSocialTab: (tab: BricsState["socialTab"]) => void;
  setActiveRoomId: (roomId: string) => void;
  setActiveChatId: (chatId: string) => void;
  setIdentityTab: (tab: BricsState["identityTab"]) => void;
  setCoursesTab: (tab: BricsState["coursesTab"]) => void;
  setSelectedCourseId: (courseId: string) => void;
  setCommerceTab: (tab: BricsState["commerceTab"]) => void;
  setLifeTab: (tab: BricsState["lifeTab"]) => void;
  setGovTab: (tab: BricsState["govTab"]) => void;
  toggleRsvpEvent: (title: string) => void;
  toggleFollowCreator: (id: string, name: string) => void;
  publishCreatorItem: (item: CreatorItem) => void;
  addLiveRoomMessage: (roomId: string, text: string) => void;
  markCertShared: (courseId: string) => void;
  updateCitizenProfileMeta: (patch: Partial<CitizenProfileCustomization>) => void;
  sendChatAttachment: (threadId: string, attachment: ChatAttachment, caption: string) => void;
  payChatEscrowAttachment: (threadId: string, messageId: string) => void;
  startTour: (tourId: string) => void;
  setTourStep: (index: number) => void;
  stopTour: () => void;
  openVoucher: (voucher: PrintableVoucher) => void;
  closeVoucher: () => void;
  resetDemo: () => void;
}

const DEFAULT_COUNTRY_POLICIES: Record<string, CountryPolicy> = {
  India: {
    country: "India",
    filteringLevel: "Moderate",
    blockedProductCategories: [],
    blockedCourseSchools: [],
  },
  China: {
    country: "China",
    filteringLevel: "Strict",
    blockedProductCategories: ["Chemicals & Pharma"],
    blockedCourseSchools: [],
  },
  UAE: {
    country: "UAE",
    filteringLevel: "Moderate",
    blockedProductCategories: [],
    blockedCourseSchools: [],
  },
};

const INITIAL_TICKETS: TakedownTicket[] = [
  {
    id: "tkt-init-1",
    ticketNumber: "TKT-BRICS-2026-1001",
    postId: "post-sample-archived",
    postAuthor: "Demo Merchant",
    postExcerpt: "Unregistered cross-border forex scheme...",
    requestingCountry: "India",
    governmentOrderNumber: "GO-IN-FIN-2026-89",
    policyViolated: "Unregistered Financial Solicitation (Sec 4.2)",
    reason: "Order passed by National Financial Regulator; entity lacked BricsPay & Central Bank license.",
    status: "Executed",
    reviewedByEntity: "BRICS Sovereign Compliance Council",
    createdAt: "Dec 27, 2026",
    updatedAt: "Dec 27, 2026",
  },
];

const INITIAL_GOV_TENDERS: GovTender[] = [
  {
    id: "ten-1",
    title: "250MW Solar Microgrid & Battery Storage — Municipal Corridor",
    agency: "Ministry of New & Renewable Energy",
    country: "India",
    budgetBase: 14500000,
    deadline: "Feb 20, 2027",
    bidsCount: 14,
    aiFairnessScore: 96,
    status: "Open for BricsTrade Bids",
  },
  {
    id: "ten-2",
    title: "Smart Customs & Cold-Chain Port Digitization",
    agency: "Maritime Trade Authority",
    country: "South Africa",
    budgetBase: 6200000,
    deadline: "Mar 05, 2027",
    bidsCount: 9,
    aiFairnessScore: 94,
    status: "Open for BricsTrade Bids",
  },
];

const INITIAL_GOV_CLEARANCES: GovClearance[] = [
  {
    id: "clr-1",
    type: "Medical e-Visa",
    applicant: "Thabo Mokoena (South Africa → India)",
    ref: "BRICS-MED-8841",
    detail: "Indraprastha Heart & Ortho Institute • Surgery Escrow Verified",
    aiRisk: "Low Risk (98% Match)",
    status: "Pending",
  },
  {
    id: "clr-2",
    type: "B2B Customs Pre-Clearance",
    applicant: "Shenzhen SolarTech → Pune Hub",
    ref: "HS-8507-60-IN",
    detail: "400kW LiFePO4 Battery Packs • Local-Currency Settlement (INR/CNY)",
    aiRisk: "Low Risk (96% Match)",
    status: "Pending",
  },
  {
    id: "clr-3",
    type: "University Credit Equivalence",
    applicant: "Mariana Silva • BricsLearn Diploma",
    ref: "EDU-BR-2027-19",
    detail: "Cross-Border Export & FinTech 24-Credit Recognition",
    aiRisk: "Verified Faculty",
    status: "Approved",
  },
];

const INITIAL_WEDDING_TASKS = [
  { id: "w1", label: "Book Heritage Venue & BricsMeet Global Family Live-Stream", done: true },
  { id: "w2", label: "Source Handloom Attire & Decor on BricsMart", done: false },
  { id: "w3", label: "Reserve Group BricsFlights for Overseas Guests", done: false },
  { id: "w4", label: "Activate BricsPay Multi-Currency Gift & Shagun Registry", done: false },
];

const defaultState: Omit<BricsState, "toastMessage"> = {
  activeSection: "social",
  deepLink: {},
  currency: "INR",
  role: "Citizen",
  searchQuery: "",
  aiDrawerOpen: false,
  aiPromptSeed: "",
  geminiApiKey: "",
  xp: 680,
  streakDays: 7,
  bricsId: INITIAL_BRICS_ID,
  walletBalances: INITIAL_WALLET_BALANCES,
  transactions: INITIAL_TRANSACTIONS,
  posts: INITIAL_POSTS,
  liveRooms: INITIAL_LIVE_ROOMS,
  chats: INITIAL_CHATS,
  cart: [{ productId: "b2c-1", quantity: 1 }],
  retailOrders: [],
  wholesaleListings: WHOLESALE_LISTINGS,
  rfqs: [],
  news: INITIAL_NEWS,
  courses: INITIAL_COURSES,
  deals: INITIAL_DEALS,
  quests: INITIAL_QUESTS,
  countryPolicies: DEFAULT_COUNTRY_POLICIES,
  takedownTickets: INITIAL_TICKETS,
  govTenders: INITIAL_GOV_TENDERS,
  govClearances: INITIAL_GOV_CLEARANCES,
  lifeBookings: [],
  weddingTasks: INITIAL_WEDDING_TASKS,
  circleJoined: {},
  wavedCitizens: {},
  greetedStories: {},
  cultureVote: null,
  echoedPosts: {},
  rewardedLessonIds: {},
  notifications: INITIAL_NOTIFICATIONS,
  jobs: INITIAL_JOBS,
  roleOnboardingCompleted: {},
  offboardedRoles: {},
  language: "en",
  toasts: [],
  rsvpEvents: {},
  followedCreators: {},
  rewardedCreatorIds: {},
  customCreators: [],
  liveMessagesByRoom: {
    "room-1": [
      { id: "lm-1", sender: "Wei Chen", text: "Welcome everyone! Sharing Shenzhen factory Q4 specs." },
      { id: "lm-2", sender: "Elena Volkov", text: "Customs pre-clearance PDF uploaded to Deal Room." },
    ],
  },
  sharedCertIds: {},
  citizenProfileMeta: {
    city: "Pune, Maharashtra",
    bio: "Building India–UAE–Brazil CleanTech & local-currency trade bridges. Love chai, folk music & open-source AI.",
    languages: ["Hindi", "English", "Marathi"],
    interests: ["Clean Energy", "Cross-Border Trade", "Cultural Exchange"],
  },
  activeTourId: null,
  tourStepIndex: 0,
  activeVoucher: null,
  socialTab: "feed",
  activeRoomId: "room-1",
  activeChatId: "chat-1",
  identityTab: "id",
  coursesTab: "catalog",
  selectedCourseId: "course-1",
  commerceTab: "b2c",
  lifeTab: "care",
  govTab: "tenders",
};

const VALID_SECTIONS: PrimarySection[] = [
  "social",
  "commerce",
  "news",
  "courses",
  "investors",
  "life",
  "gov",
  "identity",
];

const BricsContext = createContext<BricsContextValue | null>(null);

export function BricsProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<BricsState>({
    ...defaultState,
    toastMessage: null,
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      let nextPatch: Partial<BricsState> = {};
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          nextPatch = {
            ...parsed,
            bricsId: { ...defaultState.bricsId, ...(parsed.bricsId ?? {}) },
            walletBalances: { ...defaultState.walletBalances, ...(parsed.walletBalances ?? {}) },
            citizenProfileMeta: {
              ...defaultState.citizenProfileMeta,
              ...(parsed.citizenProfileMeta ?? {}),
            },
            liveMessagesByRoom: {
              ...defaultState.liveMessagesByRoom,
              ...(parsed.liveMessagesByRoom ?? {}),
            },
          };
        }
      } catch {
        // ignore corrupted storage
      }
      const rawHash = window.location.hash.replace(/^#/, "") as PrimarySection;
      if (VALID_SECTIONS.includes(rawHash)) {
        nextPatch.activeSection = rawHash;
      }
      setState((prev) => ({
        ...prev,
        ...nextPatch,
        toasts: [],
        activeVoucher: null,
        toastMessage: null,
      }));
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const h = window.location.hash.replace(/^#/, "") as PrimarySection;
      if (VALID_SECTIONS.includes(h)) {
        setState((prev) => (prev.activeSection === h ? prev : { ...prev, activeSection: h }));
      }
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    if (window.location.hash !== `#${state.activeSection}`) {
      window.history.replaceState(null, "", `#${state.activeSection}`);
    }
    const t = getTranslations(state.language);
    const sectionTitle = t.nav[state.activeSection]?.label ?? "Bricsbooks";
    document.title = `${sectionTitle} | Bricsbooks.com`;
  }, [state.activeSection, state.language, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const {
        toastMessage: _t,
        toasts: _ts,
        activeVoucher: _v,
        ...persistable
      } = state;
      void _t;
      void _ts;
      void _v;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated]);

  const dismissToast = (id: string) => {
    setState((prev) => {
      const next = prev.toasts.filter((t) => t.id !== id);
      return {
        ...prev,
        toasts: next,
        toastMessage: next[next.length - 1]?.message ?? null,
      };
    });
  };

  const showToast = (msg: string) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setState((prev) => {
      const next = [...prev.toasts.slice(-2), { id, message: msg }];
      return { ...prev, toasts: next, toastMessage: msg };
    });
    setTimeout(() => {
      dismissToast(id);
    }, 3400);
  };

  const awardXP = (amount: number, questId?: string) => {
    setState((prev) => {
      if (questId) {
        const alreadyDone = prev.quests.find((q) => q.id === questId)?.completed;
        if (alreadyDone) return prev;
      }
      const quests = questId
        ? prev.quests.map((q) =>
            q.id === questId && !q.completed ? { ...q, completed: true } : q
          )
        : prev.quests;
      return {
        ...prev,
        xp: prev.xp + amount,
        quests,
      };
    });
  };

  const redeemXpToWallet = () => {
    const activeCurr = state.currency;
    const creditAmount = Number(
      ((1000 / FX_RATES.INR) * FX_RATES[activeCurr]).toFixed(
        activeCurr === "INR" || activeCurr === "RUB" ? 0 : 2
      )
    );
    const sym = CURRENCY_SYMBOLS[activeCurr];
    if (state.xp < 500) {
      showToast(`Need at least 500 XP to redeem for ${sym}${creditAmount.toLocaleString()} BRICS Credit.`);
      return;
    }
    setState((prev) => ({
      ...prev,
      xp: prev.xp - 500,
      walletBalances: {
        ...prev.walletBalances,
        [activeCurr]: Number((prev.walletBalances[activeCurr] + creditAmount).toFixed(2)),
      },
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "Reward",
          title: `Redeemed 500 XP → BRICS+ Wallet Credit (${activeCurr})`,
          amount: creditAmount,
          currency: activeCurr,
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
    }));
    showToast(`Redeemed 500 XP for ${sym}${creditAmount.toLocaleString()} in your Wallet!`);
  };

  const setActiveSection = (activeSection: PrimarySection) =>
    setState((prev) => ({ ...prev, activeSection, deepLink: {} }));

  const navigateTo = (activeSection: PrimarySection, target: DeepLinkTarget = {}) =>
    setState((prev) => ({
      ...prev,
      activeSection,
      deepLink: target,
      socialTab: target.socialTab ?? prev.socialTab,
      activeRoomId: target.selectedRoomId ?? prev.activeRoomId,
      activeChatId: target.selectedChatAuthor ?? prev.activeChatId,
      identityTab: target.identityTab ?? prev.identityTab,
      coursesTab: target.coursesTab ?? prev.coursesTab,
      selectedCourseId: target.selectedCourseId ?? prev.selectedCourseId,
      commerceTab: target.commerceTab ?? prev.commerceTab,
      lifeTab: target.lifeTab ?? prev.lifeTab,
      govTab: target.govTab ?? prev.govTab,
    }));

  const clearDeepLink = () =>
    setState((prev) => ({ ...prev, deepLink: {} }));

  const setCurrency = (currency: CurrencyCode) =>
    setState((prev) => ({ ...prev, currency }));

  const setRole = (role: UserRole) => {
    const roleDefaultSection: Record<UserRole, PrimarySection> = {
      Citizen: "social",
      Merchant: "commerce",
      Educator: "courses",
      Investor: "investors",
      Government: "gov",
    };
    const nextSection = roleDefaultSection[role];
    setState((prev) => ({ ...prev, role, activeSection: nextSection, deepLink: {} }));
    showToast(`Switched to ${role} default workspace`);
  };

  const setSearchQuery = (searchQuery: string) =>
    setState((prev) => ({ ...prev, searchQuery }));

  const setAiDrawerOpen = (aiDrawerOpen: boolean) =>
    setState((prev) => ({ ...prev, aiDrawerOpen }));

  const openAiWithPrompt = (prompt: string) =>
    setState((prev) => ({ ...prev, aiDrawerOpen: true, aiPromptSeed: prompt }));

  const clearAiPromptSeed = () =>
    setState((prev) => ({ ...prev, aiPromptSeed: "" }));

  const setGeminiApiKey = (geminiApiKey: string) =>
    setState((prev) => ({ ...prev, geminiApiKey }));

  const createPost = (content: string, channel: string) => {
    if (!content.trim()) return;
    const newPost: SocialPost = {
      id: `post-${Date.now()}`,
      author: state.bricsId.fullName,
      handle: `@${state.bricsId.fullName.toLowerCase().replace(/\s+/g, "_")}`,
      country: state.bricsId.country,
      role: state.role,
      verified: state.bricsId.kycStatus === "Verified",
      timestamp: "Just now",
      channel,
      content: content.trim(),
      aiSummary: "AI Verified Post • Ready for multilingual BRICS+ translation",
      likes: 1,
      likedByMe: true,
      comments: [],
    };
    setState((prev) => ({
      ...prev,
      posts: [newPost, ...prev.posts],
      roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "cit-3": true },
      xp: prev.xp + 25,
    }));
    showToast("Published to BRICS+ Social Feed (+25 XP)");
  };

  const echoPost = (postId: string) => {
    const post = state.posts.find((p) => p.id === postId);
    if (!post) return;
    if (state.echoedPosts[postId]) {
      showToast("You already echoed this moment.");
      return;
    }
    const echoed: SocialPost = {
      id: `post-echo-${Date.now()}`,
      author: state.bricsId.fullName,
      handle: `@${state.bricsId.fullName.toLowerCase().replace(/\s+/g, "_")}`,
      country: state.bricsId.country,
      role: state.role,
      verified: state.bricsId.kycStatus === "Verified",
      timestamp: "Just now",
      channel: post.channel,
      content: `Echoed from ${post.author}: "${post.content.slice(0, 140)}${post.content.length > 140 ? "..." : ""}"`,
      aiSummary: "Echoed BRICS+ Community Moment",
      likes: 1,
      likedByMe: true,
      comments: [],
    };
    setState((prev) => ({
      ...prev,
      echoedPosts: { ...prev.echoedPosts, [postId]: true },
      posts: [echoed, ...prev.posts],
      xp: prev.xp + 15,
    }));
    showToast(`Echoed ${post.author}'s moment to BricsStream (+15 XP)!`);
  };

  const toggleJoinCircle = (name: string) => {
    const currentlyIn = Boolean(state.circleJoined[name]);
    setState((prev) => ({
      ...prev,
      circleJoined: { ...prev.circleJoined, [name]: !currentlyIn },
      roleOnboardingCompleted: !currentlyIn
        ? { ...prev.roleOnboardingCompleted, "cit-3": true }
        : prev.roleOnboardingCompleted,
      xp: prev.xp + (currentlyIn ? 0 : 15),
    }));
    showToast(
      currentlyIn
        ? `Left ${name}'s BRICS+ Circle`
        : `Joined ${name}'s BRICS+ Circle (+15 XP)`
    );
  };

  const waveCitizen = (id: string, name: string, greeting: string) => {
    if (state.wavedCitizens[id]) {
      showToast(`Already connected with ${name}!`);
      return;
    }
    setState((prev) => ({
      ...prev,
      wavedCitizens: { ...prev.wavedCitizens, [id]: true },
      xp: prev.xp + 15,
    }));
    showToast(`Sent "${greeting}" to ${name} (+15 XP)`);
  };

  const greetStory = (id: string, name: string, topic: string) => {
    const already = Boolean(state.greetedStories[id]);
    setState((prev) => ({
      ...prev,
      greetedStories: { ...prev.greetedStories, [id]: true },
      xp: prev.xp + (already ? 0 : 10),
    }));
    showToast(
      already
        ? `Sent warm greeting to ${name} (${topic})!`
        : `Sent warm greeting to ${name} (${topic}) (+10 XP)!`
    );
  };

  const voteCulturePoll = (option: string) => {
    setState((prev) => ({ ...prev, cultureVote: option }));
    showToast(`Voted for "${option}"!`);
  };

  const openChatWithCitizen = (name: string, country: BricsCountry, contactRole: string) => {
    const existing = state.chats.find(
      (c) => c.contactName.toLowerCase() === name.toLowerCase()
    );
    if (existing) {
      setState((prev) => ({
        ...prev,
        activeSection: "social",
        socialTab: "chat",
        activeChatId: existing.id,
        deepLink: { socialTab: "chat", selectedChatAuthor: existing.id },
      }));
      return;
    }
    const newId = `chat-${Date.now()}`;
    const newThread: ChatThread = {
      id: newId,
      contactName: name,
      contactRole,
      country,
      verified: true,
      unread: 0,
      messages: [
        {
          id: `m-init-${Date.now()}`,
          sender: "them",
          text: `Namaste / Hello ${state.bricsId.fullName}! Happy to connect on BricsChat.`,
          time: "Now",
        },
      ],
    };
    setState((prev) => ({
      ...prev,
      chats: [newThread, ...prev.chats],
      activeSection: "social",
      socialTab: "chat",
      activeChatId: newId,
      deepLink: { socialTab: "chat", selectedChatAuthor: newId },
    }));
  };

  const updateCountryPolicy = (country: BricsCountry, patch: Partial<CountryPolicy>) => {
    setState((prev) => {
      const current: CountryPolicy = prev.countryPolicies[country] ?? {
        country,
        filteringLevel: "Moderate",
        blockedProductCategories: [],
        blockedCourseSchools: [],
      };
      return {
        ...prev,
        countryPolicies: {
          ...prev.countryPolicies,
          [country]: { ...current, ...patch },
        },
        roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "gov-2": true },
      };
    });
    showToast(`Updated ${country} Sovereign Trade & Education Policy`);
  };

  const setGovDepartment = (dept: GovDepartment) => {
    setState((prev) => ({
      ...prev,
      bricsId: { ...prev.bricsId, govDepartment: dept },
      roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "gov-1": true },
    }));
    showToast(`Active Government Department: ${dept}`);
  };

  const setGovTierAndGrade = (tier: GovTier, grade: GovGrade) => {
    setState((prev) => ({
      ...prev,
      bricsId: { ...prev.bricsId, govTier: tier, govGrade: grade },
      roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "gov-1": true },
    }));
  };

  const publishGovTender = (title: string, agency: string, budgetLocal: number) => {
    if (!title.trim()) return;
    const budgetBase = Math.max(1000, Math.round(budgetLocal / FX_RATES[state.currency]));
    const newTender: GovTender = {
      id: `ten-${Date.now()}`,
      title: title.trim(),
      agency: agency.trim() || "Department of Commerce & DPI",
      country: state.bricsId.country,
      budgetBase,
      deadline: "Mar 30, 2027",
      bidsCount: 0,
      aiFairnessScore: 98,
      status: "Open for BricsTrade Bids",
    };
    setState((prev) => ({
      ...prev,
      govTenders: [newTender, ...prev.govTenders],
      roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "gov-3": true },
      xp: prev.xp + 100,
    }));
    showToast("Published Official Tender to BricsTrade (+100 XP)");
  };

  const updateBricsIdProfile = (patch: { fullName?: string; country?: BricsCountry }) => {
    setState((prev) => {
      const nextCountry = patch.country ?? prev.bricsId.country;
      const cc = COUNTRY_CODES[nextCountry] ?? "IN";
      const nextName =
        patch.fullName !== undefined && patch.fullName.trim()
          ? patch.fullName.trim()
          : prev.bricsId.fullName;
      return {
        ...prev,
        bricsId: {
          ...prev.bricsId,
          fullName: nextName,
          country: nextCountry,
          idNumber: `BRICS-${cc}-8842-9910-42`,
          qrHash: `did:brics:${cc.toLowerCase()}:8842991042f9a1c`,
        },
      };
    });
    showToast("Updated BricsID Sovereign Profile");
  };

  const deletePost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== postId),
    }));
    showToast("Post removed from BricsStream");
  };

  const submitTenderBid = (tenderId: string) => {
    const tender = state.govTenders.find((t) => t.id === tenderId);
    if (!tender || tender.biddedByMe) return;
    setState((prev) => ({
      ...prev,
      govTenders: prev.govTenders.map((t) =>
        t.id === tenderId ? { ...t, biddedByMe: true, bidsCount: t.bidsCount + 1 } : t
      ),
      xp: prev.xp + 75,
    }));
    showToast(`Submitted BricsID-verified bid for "${tender.title.slice(0, 36)}..." (+75 XP)`);
  };

  const updateGovClearance = (id: string, status: "Approved" | "Flagged") => {
    setState((prev) => ({
      ...prev,
      govClearances: prev.govClearances.map((c) =>
        c.id === id ? { ...c, status } : c
      ),
      roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "gov-3": true },
      xp: prev.xp + (status === "Approved" ? 40 : 0),
    }));
    showToast(
      status === "Approved"
        ? "Clearance approved (+40 XP)"
        : "Clearance flagged for manual audit"
    );
  };

  const addGovClearance = (input: { type: string; applicant: string; detail: string }) => {
    if (!input.applicant.trim()) return;
    const newClr: GovClearance = {
      id: `clr-${Date.now()}`,
      type: input.type,
      applicant: input.applicant.trim(),
      ref: `BRICS-CLR-${Math.floor(1000 + Math.random() * 9000)}`,
      detail: input.detail.trim() || "Submitted via BricsGov Sovereign Desk",
      aiRisk: "Low Risk (95% Match)",
      status: "Pending",
    };
    setState((prev) => ({
      ...prev,
      govClearances: [newClr, ...prev.govClearances],
    }));
    showToast(`Logged new ${input.type} (${newClr.ref})`);
  };

  const toggleWeddingTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      weddingTasks: prev.weddingTasks.map((t) =>
        t.id === taskId ? { ...t, done: !t.done } : t
      ),
    }));
  };

  const addWeddingTask = (label: string) => {
    if (!label.trim()) return;
    setState((prev) => ({
      ...prev,
      weddingTasks: [
        ...prev.weddingTasks,
        { id: `w-${Date.now()}`, label: label.trim(), done: false },
      ],
    }));
    showToast("Added custom task to Wedding Checklist");
  };

  const raiseTakedownTicket = (input: {
    postId: string;
    requestingCountry: BricsCountry;
    governmentOrderNumber: string;
    policyViolated: string;
    reason: string;
  }) => {
    const post = state.posts.find((p) => p.id === input.postId);
    if (!post || !input.governmentOrderNumber.trim() || !input.reason.trim()) return;
    const duplicate = state.takedownTickets.find(
      (t) =>
        t.postId === post.id &&
        t.requestingCountry === input.requestingCountry &&
        t.status !== "Rejected"
    );
    if (duplicate) {
      showToast(
        `Ticket ${duplicate.ticketNumber} (${duplicate.status}) already exists for this post in ${input.requestingCountry}.`
      );
      return;
    }
    const ticketNum = `TKT-BRICS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const dept = state.bricsId.govDepartment ?? "Digital & IT";
    const newTicket: TakedownTicket = {
      id: `tkt-${Date.now()}`,
      ticketNumber: ticketNum,
      postId: post.id,
      postAuthor: post.author,
      postExcerpt: post.content.slice(0, 90),
      requestingCountry: input.requestingCountry,
      requestingDepartment: dept,
      governmentOrderNumber: input.governmentOrderNumber.trim(),
      policyViolated: input.policyViolated,
      reason: input.reason.trim(),
      status: "Pending BRICS Review",
      reviewedByEntity: "BRICS Sovereign Compliance Council",
      createdAt: "Just now",
      updatedAt: "Just now",
      appealStatus: "None",
    };
    setState((prev) => ({
      ...prev,
      takedownTickets: [newTicket, ...prev.takedownTickets],
    }));
    showToast(`Ticket ${ticketNum} raised by ${dept} for BRICS Entity review`);
  };

  const reviewTakedownTicket = (ticketId: string, decision: "Executed" | "Rejected") => {
    const ticket = state.takedownTickets.find((t) => t.id === ticketId);
    const notif: BricsNotification | null = ticket
      ? {
          id: `notif-${Date.now()}`,
          title: `Compliance Order ${decision}: ${ticket.ticketNumber}`,
          detail: `${ticket.requestingCountry} (${ticket.policyViolated}) reviewed by BRICS Sovereign Compliance Council.`,
          module: "gov",
          timestamp: "Just now",
          read: false,
        }
      : null;
    setState((prev) => ({
      ...prev,
      takedownTickets: prev.takedownTickets.map((t) =>
        t.id === ticketId
          ? { ...t, status: decision, updatedAt: "Just now" }
          : t
      ),
      notifications: notif ? [notif, ...prev.notifications] : prev.notifications,
    }));
    showToast(
      decision === "Executed"
        ? "BRICS Compliance Entity executed takedown order"
        : "BRICS Compliance Entity rejected takedown ticket"
    );
  };

  const fileTakedownAppeal = (ticketId: string, appealNote: string) => {
    if (!appealNote.trim()) return;
    setState((prev) => ({
      ...prev,
      takedownTickets: prev.takedownTickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              appealNote: appealNote.trim(),
              appealStatus: "Submitted",
              updatedAt: "Just now",
            }
          : t
      ),
    }));
    showToast("Compliance appeal filed with BRICS Sovereign Compliance Council");
  };

  const resolveTakedownAppeal = (ticketId: string, decision: "Reinstated" | "Rejected") => {
    setState((prev) => ({
      ...prev,
      takedownTickets: prev.takedownTickets.map((t) =>
        t.id === ticketId
          ? {
              ...t,
              status: decision === "Reinstated" ? "Rejected" : t.status,
              appealStatus: decision === "Reinstated" ? "Reinstated" : "None",
              updatedAt: "Just now",
            }
          : t
      ),
    }));
    showToast(
      decision === "Reinstated"
        ? "Appeal upheld — post reinstated on BricsStream"
        : "Appeal dismissed by BRICS Compliance Council"
    );
  };

  const toggleLikePost = (postId: string) => {
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likes: p.likedByMe ? p.likes - 1 : p.likes + 1,
            }
          : p
      ),
    }));
  };

  const addComment = (postId: string, text: string) => {
    if (!text.trim()) return;
    setState((prev) => ({
      ...prev,
      posts: prev.posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  author: prev.bricsId.fullName,
                  country: prev.bricsId.country,
                  verified: prev.bricsId.kycStatus === "Verified",
                  text: text.trim(),
                  timestamp: "Just now",
                },
              ],
            }
          : p
      ),
      xp: prev.xp + 10,
    }));
  };

  const markChatRead = (threadId: string) => {
    setState((prev) => ({
      ...prev,
      chats: prev.chats.map((c) =>
        c.id === threadId && c.unread > 0 ? { ...c, unread: 0 } : c
      ),
    }));
  };

  const sendChatMessage = (threadId: string, text: string) => {
    if (!text.trim()) return;
    const cleanText = text.trim();
    const thread = state.chats.find((c) => c.id === threadId);
    setState((prev) => ({
      ...prev,
      chats: prev.chats.map((c) =>
        c.id === threadId
          ? {
              ...c,
              unread: 0,
              messages: [
                ...c.messages,
                {
                  id: `m-${Date.now()}`,
                  sender: "me",
                  text: cleanText,
                  time: "Now",
                },
              ],
            }
          : c
      ),
    }));
    if (thread) {
      setTimeout(() => {
        const replyMap: Record<string, { text: string; translated: string }> = {
          China: {
            text: "收到！我们可以直接用本币通过BricsPay托管结算。",
            translated: "Received! We can settle directly in local currency via BricsPay Escrow.",
          },
          Brazil: {
            text: "Perfeito! Vamos avançar com os termos locais no BricsTrade.",
            translated: "Perfect! Let's proceed with local-currency terms on BricsTrade.",
          },
          UAE: {
            text: "تم الاستلام! جاهزون للتسوية الفورية بالعملة المحلية.",
            translated: "Received! Ready for instant local-currency settlement.",
          },
        };
        const reply = replyMap[thread.country] ?? {
          text: `Thanks ${state.bricsId.fullName}! Confirmed on BricsChat — ready to collaborate across BRICS+.`,
          translated: `AI Synced (${thread.country} ↔ ${state.bricsId.country})`,
        };
        setState((prev) => ({
          ...prev,
          chats: prev.chats.map((c) =>
            c.id === threadId
              ? {
                  ...c,
                  messages: [
                    ...c.messages,
                    {
                      id: `m-rep-${Date.now()}`,
                      sender: "them",
                      text: reply.text,
                      translatedText: reply.translated,
                      time: "Just now",
                    },
                  ],
                }
              : c
          ),
        }));
      }, 650);
    }
  };

  const addToCart = (productId: string) => {
    const prod = RETAIL_PRODUCTS.find((p) => p.id === productId);
    const blockedCats =
      state.countryPolicies[state.bricsId.country]?.blockedProductCategories ?? [];
    if (prod && blockedCats.includes(prod.category)) {
      showToast(`"${prod.category}" is restricted in ${state.bricsId.country}.`);
      return;
    }
    setState((prev) => {
      const existing = prev.cart.find((i) => i.productId === productId);
      const cart = existing
        ? prev.cart.map((i) =>
            i.productId === productId ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...prev.cart, { productId, quantity: 1 }];
      return { ...prev, cart };
    });
    showToast("Added to Bricsbooks Cart");
  };

  const updateCartQty = (productId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((i) =>
          i.productId === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0),
    }));
  };

  const checkoutCartWithWallet = () => {
    const blockedCats =
      state.countryPolicies[state.bricsId.country]?.blockedProductCategories ?? [];
    const restrictedItem = state.cart.find((item) => {
      const prod = RETAIL_PRODUCTS.find((p) => p.id === item.productId);
      return prod ? blockedCats.includes(prod.category) : false;
    });
    if (restrictedItem) {
      showToast(`Remove restricted product(s) for ${state.bricsId.country} before checkout.`);
      return false;
    }
    const totalUSD = state.cart.reduce((sum, item) => {
      const prod = RETAIL_PRODUCTS.find((p) => p.id === item.productId);
      return sum + (prod ? prod.priceUSD * item.quantity : 0);
    }, 0);
    if (totalUSD <= 0) return false;
    const costInActive = totalUSD * FX_RATES[state.currency];
    if (state.walletBalances[state.currency] < costInActive) {
      showToast(`Insufficient ${state.currency} balance. Add funds or swap in Wallet.`);
      return false;
    }
    const orderSummary = state.cart
      .map((item) => {
        const prod = RETAIL_PRODUCTS.find((p) => p.id === item.productId);
        return prod ? `${prod.title.slice(0, 26)} ×${item.quantity}` : "";
      })
      .filter(Boolean)
      .join(", ");
    const totalItems = state.cart.reduce((s, i) => s + i.quantity, 0);
    const totalRounded = Math.round(costInActive * 100) / 100;
    const newOrder: RetailOrder = {
      id: `ord-${Date.now()}`,
      orderNumber: `BRM-${Math.floor(100000 + Math.random() * 900000)}`,
      itemsCount: totalItems,
      summary: orderSummary,
      totalAmount: totalRounded,
      currency: state.currency,
      status: "Processing",
      createdAt: "Just now",
    };

    setState((prev) => ({
      ...prev,
      walletBalances: {
        ...prev.walletBalances,
        [prev.currency]: Number((prev.walletBalances[prev.currency] - costInActive).toFixed(2)),
      },
      retailOrders: [newOrder, ...prev.retailOrders],
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "Debit",
          title: `B2C Marketplace Order (${prev.cart.length} items)`,
          amount: totalRounded,
          currency: prev.currency,
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
      cart: [],
      xp: prev.xp + 60,
    }));
    showToast(`Order ${newOrder.orderNumber} paid via BricsPay Wallet! (+60 XP)`);
    return true;
  };

  const advanceOrderStatus = (orderId: string) => {
    setState((prev) => ({
      ...prev,
      retailOrders: prev.retailOrders.map((o) => {
        if (o.id !== orderId) return o;
        const nextStatus: RetailOrder["status"] =
          o.status === "Processing"
            ? "Customs Cleared"
            : o.status === "Customs Cleared"
            ? "Delivered"
            : "Delivered";
        return { ...o, status: nextStatus };
      }),
    }));
    showToast("Updated BricsMart delivery status");
  };

  const submitRFQ = (
    listingId: string,
    listingTitle: string,
    quantity: number,
    targetPriceLocal: number,
    destination: BricsCountry,
    notes: string
  ) => {
    const listing = state.wholesaleListings.find((w) => w.id === listingId);
    const blockedCats =
      state.countryPolicies[state.bricsId.country]?.blockedProductCategories ?? [];
    if (listing && blockedCats.includes(listing.category)) {
      showToast(`Category "${listing.category}" is restricted in ${state.bricsId.country}.`);
      return;
    }
    const safeQty = listing ? Math.max(listing.moq, quantity) : Math.max(1, quantity);
    const targetPriceUSD = Number((Math.max(1, targetPriceLocal) / FX_RATES[state.currency]).toFixed(2));
    const newRfq: RFQItem = {
      id: `rfq-${Date.now()}`,
      listingId,
      listingTitle,
      quantity: safeQty,
      targetPriceUSD,
      destination,
      notes,
      status: "Submitted",
      createdAt: "Just now",
    };
    setState((prev) => ({
      ...prev,
      rfqs: [newRfq, ...prev.rfqs],
      xp: prev.xp + 40,
    }));
    showToast("B2B RFQ sent to verified supplier! (+40 XP)");
  };

  const advanceRFQStatus = (rfqId: string, nextStatus: "Quoted" | "Escrow Ready") => {
    const rfq = state.rfqs.find((r) => r.id === rfqId);
    const notif: BricsNotification | null = rfq
      ? {
          id: `notif-${Date.now()}`,
          title:
            nextStatus === "Quoted"
              ? `Supplier Quote Received: ${rfq.listingTitle}`
              : `BricsPay Escrow Locked: ${rfq.listingTitle}`,
          detail: `${rfq.quantity} units to ${rfq.destination} — status updated to ${nextStatus}.`,
          module: nextStatus === "Escrow Ready" ? "identity" : "commerce",
          deepLink: nextStatus === "Escrow Ready" ? { identityTab: "escrow" } : undefined,
          timestamp: "Just now",
          read: false,
        }
      : null;
    setState((prev) => ({
      ...prev,
      rfqs: prev.rfqs.map((r) => (r.id === rfqId ? { ...r, status: nextStatus } : r)),
      notifications: notif ? [notif, ...prev.notifications] : prev.notifications,
      roleOnboardingCompleted:
        nextStatus === "Escrow Ready"
          ? { ...prev.roleOnboardingCompleted, "mer-3": true }
          : prev.roleOnboardingCompleted,
      xp: prev.xp + (nextStatus === "Escrow Ready" ? 50 : 15),
    }));
    showToast(
      nextStatus === "Quoted"
        ? "Supplier quote received on BricsTrade (+15 XP)"
        : "BricsPay B2B Escrow locked (+50 XP)"
    );
  };

  const publishWholesaleListing = (input: {
    title: string;
    category: string;
    moq: number;
    unit: string;
    unitPriceLocal: number;
    leadTimeDays: number;
    aiReliabilityScore: number;
  }) => {
    if (!input.title.trim()) return;
    const unitPriceBase = Number(
      (Math.max(1, input.unitPriceLocal) / FX_RATES[state.currency]).toFixed(2)
    );
    const newListing: WholesaleListing = {
      id: `b2b-${Date.now()}`,
      title: input.title.trim(),
      category: input.category,
      supplier: `${state.bricsId.fullName} Global Exports`,
      country: state.bricsId.country,
      verified: state.bricsId.kycStatus === "Verified",
      yearsActive: 1,
      moq: input.moq,
      unit: input.unit,
      tiers: [
        { minQty: input.moq, priceUSD: unitPriceBase },
        { minQty: input.moq * 5, priceUSD: Number((unitPriceBase * 0.9).toFixed(2)) },
        { minQty: input.moq * 20, priceUSD: Number((unitPriceBase * 0.82).toFixed(2)) },
      ],
      leadTimeDays: input.leadTimeDays,
      aiReliabilityScore: input.aiReliabilityScore,
    };
    setState((prev) => ({
      ...prev,
      wholesaleListings: [newListing, ...prev.wholesaleListings],
      roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "mer-2": true },
      xp: prev.xp + 100,
    }));
    showToast(
      `Export-Import listing live on BricsTrade! AI Rating: ${input.aiReliabilityScore}/100 (+100 XP)`
    );
  };

  const enrollCourseWithWallet = (courseId: string) => {
    const course = state.courses.find((c) => c.id === courseId);
    if (!course || course.enrolled) return false;
    const blockedSchools =
      state.countryPolicies[state.bricsId.country]?.blockedCourseSchools ?? [];
    if (blockedSchools.includes(course.school)) {
      showToast(`"${course.school}" courses are restricted in ${state.bricsId.country}.`);
      return false;
    }
    const cost = course.priceUSD * FX_RATES[state.currency];
    if (cost > 0 && state.walletBalances[state.currency] < cost) {
      showToast(`Insufficient ${state.currency} balance in Wallet.`);
      return false;
    }
    setState((prev) => ({
      ...prev,
      walletBalances:
        cost > 0
          ? {
              ...prev.walletBalances,
              [prev.currency]: Number((prev.walletBalances[prev.currency] - cost).toFixed(2)),
            }
          : prev.walletBalances,
      courses: prev.courses.map((c) =>
        c.id === courseId ? { ...c, enrolled: true, students: c.students + 1 } : c
      ),
      transactions:
        cost > 0
          ? [
              {
                id: `tx-${Date.now()}`,
                type: "Debit",
                title: `Course Enrollment: ${course.title.slice(0, 32)}...`,
                amount: Math.round(cost * 100) / 100,
                currency: prev.currency,
                timestamp: "Just now",
                status: "Completed",
              },
              ...prev.transactions,
            ]
          : prev.transactions,
      xp: prev.xp + 50,
    }));
    showToast(`Enrolled in "${course.title}" (+50 XP)`);
    return true;
  };

  const toggleLessonComplete = (courseId: string, lessonId: string) => {
    const targetCourse = state.courses.find((c) => c.id === courseId);
    const targetLesson = targetCourse?.lessons.find((l) => l.id === lessonId);
    if (!targetCourse || !targetLesson) return;

    const blockedSchools =
      state.countryPolicies[state.bricsId.country]?.blockedCourseSchools ?? [];
    if (blockedSchools.includes(targetCourse.school)) {
      showToast(`"${targetCourse.school}" is restricted in ${state.bricsId.country}.`);
      return;
    }

    const willComplete = !targetLesson.completed;
    const shouldAwardXp = willComplete && !state.rewardedLessonIds[lessonId];

    setState((prev) => {
      const courses = prev.courses.map((c) => {
        if (c.id !== courseId) return c;
        return {
          ...c,
          lessons: c.lessons.map((l) =>
            l.id === lessonId ? { ...l, completed: !l.completed } : l
          ),
        };
      });
      const quests = shouldAwardXp
        ? prev.quests.map((q) =>
            q.id === "q-4" && !q.completed ? { ...q, completed: true } : q
          )
        : prev.quests;
      return {
        ...prev,
        courses,
        quests,
        rewardedLessonIds: shouldAwardXp
          ? { ...prev.rewardedLessonIds, [lessonId]: true }
          : prev.rewardedLessonIds,
        xp: prev.xp + (shouldAwardXp ? 120 : 0),
      };
    });
    showToast(
      shouldAwardXp
        ? "Lesson completed! (+120 XP)"
        : willComplete
        ? "Lesson marked complete."
        : "Lesson marked incomplete."
    );
  };

  const publishCourse = (input: {
    title: string;
    school: UniversitySchool;
    credentialType: "Certificate" | "Diploma" | "Digital Degree";
    level: "Beginner" | "Intermediate" | "Advanced";
    priceLocal: number;
    lessons: { title: string; duration: string; aiTakeaway: string }[];
  }) => {
    if (!input.title.trim() || input.lessons.length === 0) return;
    const priceUSD =
      input.priceLocal <= 0
        ? 0
        : Number((input.priceLocal / FX_RATES[state.currency]).toFixed(2));
    const newCourse: Course = {
      id: `course-${Date.now()}`,
      title: input.title.trim(),
      instructor: state.bricsId.fullName,
      country: state.bricsId.country,
      verified: state.bricsId.kycStatus === "Verified",
      category: input.school,
      school: input.school,
      credentialType: input.credentialType,
      isCommunityCreated: true,
      rating: 5.0,
      students: 1,
      priceUSD,
      level: input.level,
      enrolled: true,
      lessons: input.lessons.map((l, idx) => ({
        id: `l-${Date.now()}-${idx}`,
        title: l.title,
        duration: l.duration,
        completed: false,
        aiTakeaway: l.aiTakeaway,
      })),
    };
    setState((prev) => ({
      ...prev,
      courses: [newCourse, ...prev.courses],
      roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "edu-2": true },
      xp: prev.xp + 100,
    }));
    showToast(`Published "${newCourse.title}" to BricsLearn University (+100 XP)`);
  };

  const expressInvestorInterest = (dealId: string, ticketUSD: number) => {
    const deal = state.deals.find((d) => d.id === dealId);
    if (!deal || deal.interestedByMe) return;
    setState((prev) => ({
      ...prev,
      deals: prev.deals.map((d) =>
        d.id === dealId
          ? {
              ...d,
              interestedByMe: true,
              committedUSD: d.committedUSD + ticketUSD,
            }
          : d
      ),
      roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "inv-2": true },
      xp: prev.xp + 80,
    }));
    showToast(`Soft-committed local-currency ticket to Deal Room (+80 XP)`);
  };

  const submitStartupPitch = (input: {
    startupName: string;
    tagline: string;
    sector: string;
    stage: "Seed" | "Series A" | "Series B" | "Infra Bond";
    askLocal: number;
    minTicketLocal: number;
  }) => {
    if (!input.startupName.trim() || !input.tagline.trim()) return;
    const askUSD = Math.max(10000, Math.round(input.askLocal / FX_RATES[state.currency]));
    const minTicketUSD = Math.max(
      1000,
      Math.round(input.minTicketLocal / FX_RATES[state.currency])
    );
    const newDeal: InvestorDeal = {
      id: `deal-${Date.now()}`,
      startupName: input.startupName.trim(),
      tagline: input.tagline.trim(),
      sector: input.sector,
      country: state.bricsId.country,
      founder: state.bricsId.fullName,
      verified: state.bricsId.kycStatus === "Verified",
      stage: input.stage,
      askUSD,
      committedUSD: 0,
      minTicketUSD,
      aiDueDiligenceScore: state.bricsId.kycStatus === "Verified" ? 89 : 79,
      aiRiskNote: `Founder pitch submitted via BricsID (${state.bricsId.country}) • 100% local-currency deal room.`,
    };
    setState((prev) => ({
      ...prev,
      deals: [newDeal, ...prev.deals],
      xp: prev.xp + 120,
    }));
    showToast(`Pitch "${newDeal.startupName}" live on BricsVentures! (+120 XP)`);
  };

  const bookLifeServiceWithWallet = (
    title: string,
    costBase: number,
    xpReward = 50,
    category?: LifeBooking["category"]
  ) => {
    const cost = costBase * FX_RATES[state.currency];
    if (state.walletBalances[state.currency] < cost) {
      showToast(`Insufficient ${state.currency} balance in BricsPay Wallet.`);
      return false;
    }
    const amtRounded = Math.round(cost * 100) / 100;
    const bookingCategory: LifeBooking["category"] | null =
      category ??
      (title.startsWith("Medical")
        ? "BricsCare"
        : title.startsWith("Flight")
        ? "BricsFlights"
        : title.startsWith("BricsTrip")
        ? "BricsTrip"
        : title.startsWith("Wedding")
        ? "BricsCelebrations"
        : null);
    const newBooking: LifeBooking | null = bookingCategory
      ? {
          id: `bk-${Date.now()}`,
          category: bookingCategory,
          title,
          refCode: `BRX-${Math.floor(100000 + Math.random() * 900000)}`,
          amount: amtRounded,
          currency: state.currency,
          status:
            bookingCategory === "BricsCare" || bookingCategory === "BricsCelebrations"
              ? "Escrow Held"
              : "Confirmed",
          bookedAt: "Just now",
        }
      : null;

    setState((prev) => ({
      ...prev,
      walletBalances: {
        ...prev.walletBalances,
        [prev.currency]: Number((prev.walletBalances[prev.currency] - cost).toFixed(2)),
      },
      lifeBookings: newBooking ? [newBooking, ...prev.lifeBookings] : prev.lifeBookings,
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "Debit",
          title,
          amount: amtRounded,
          currency: prev.currency,
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
      xp: prev.xp + xpReward,
    }));
    showToast(`Confirmed: ${title} (+${xpReward} XP)`);
    return true;
  };

  const advanceKycStep = () => {
    if (state.bricsId.kycStatus === "Verified") return;
    setState((prev) => {
      if (prev.bricsId.kycStatus === "Verified") return prev;
      const quests = prev.quests.map((q) =>
        q.id === "q-1" && !q.completed ? { ...q, completed: true } : q
      );
      return {
        ...prev,
        bricsId: {
          ...prev.bricsId,
          kycStep: 3,
          kycStatus: "Verified",
          trustScore: 96,
          biometricLinked: true,
        },
        roleOnboardingCompleted: {
          ...prev.roleOnboardingCompleted,
          "cit-1": true,
          "mer-1": true,
          "edu-1": true,
          "inv-1": true,
        },
        quests,
        xp: prev.xp + 250,
      };
    });
    showToast("BricsID Verified! Trust Score boosted to 96 (+250 XP)");
  };

  const addFundsToWallet = (amount: number, currency: CurrencyCode) => {
    if (!Number.isFinite(amount) || amount <= 0) {
      showToast("Enter a valid positive top-up amount.");
      return;
    }
    setState((prev) => ({
      ...prev,
      walletBalances: {
        ...prev.walletBalances,
        [currency]: Number((prev.walletBalances[currency] + amount).toFixed(2)),
      },
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "Credit",
          title: `Instant Bank / UPI Top-up (${currency})`,
          amount,
          currency,
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
      roleOnboardingCompleted: {
        ...prev.roleOnboardingCompleted,
        "cit-2": true,
        "inv-3": true,
      },
    }));
    showToast(`Added ${amount.toLocaleString()} ${currency} to Wallet`);
  };

  const swapCurrency = (from: CurrencyCode, to: CurrencyCode, amountFrom: number) => {
    if (from === to) {
      showToast("Select two different currencies to swap.");
      return;
    }
    if (!Number.isFinite(amountFrom) || amountFrom <= 0) {
      showToast("Enter a valid positive swap amount.");
      return;
    }
    if (state.walletBalances[from] < amountFrom) {
      showToast(`Insufficient ${from} balance to swap.`);
      return;
    }
    const usdVal = amountFrom / FX_RATES[from];
    const amountTo = Number((usdVal * FX_RATES[to]).toFixed(2));
    setState((prev) => ({
      ...prev,
      walletBalances: {
        ...prev.walletBalances,
        [from]: Number((prev.walletBalances[from] - amountFrom).toFixed(2)),
        [to]: Number((prev.walletBalances[to] + amountTo).toFixed(2)),
      },
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "FX Swap",
          title: `Zero-Spread Swap ${from} → ${to}`,
          amount: amountTo,
          currency: to,
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
      quests: prev.quests.map((q) =>
        q.id === "q-3" && !q.completed ? { ...q, completed: true } : q
      ),
      roleOnboardingCompleted: {
        ...prev.roleOnboardingCompleted,
        "cit-2": true,
        "inv-3": true,
      },
      xp: prev.xp + 150,
    }));
    showToast(`Swapped ${amountFrom} ${from} → ${amountTo} ${to} (+150 XP)`);
  };

  const sendP2P = (recipientId: string, amount: number, currency: CurrencyCode) => {
    if (!recipientId.trim()) {
      showToast("Enter a valid recipient BricsID or handle.");
      return;
    }
    if (!Number.isFinite(amount) || amount <= 0) {
      showToast("Enter a valid positive transfer amount.");
      return;
    }
    if (state.walletBalances[currency] < amount) {
      showToast(`Insufficient ${currency} balance.`);
      return;
    }
    setState((prev) => ({
      ...prev,
      walletBalances: {
        ...prev.walletBalances,
        [currency]: Number((prev.walletBalances[currency] - amount).toFixed(2)),
      },
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "Debit",
          title: `P2P Transfer to ${recipientId.trim()}`,
          amount,
          currency,
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
      xp: prev.xp + 30,
    }));
    showToast(`Sent ${amount} ${currency} to ${recipientId.trim()} (+30 XP)`);
  };

  const createLiveRoom = (input: { title: string; category: LiveRoom["category"] }) => {
    const newId = `room-${Date.now()}`;
    const newRoom: LiveRoom = {
      id: newId,
      title: input.title.trim() || `${state.bricsId.fullName}'s BRICS+ Live Room`,
      category: input.category,
      host: state.bricsId.fullName,
      hostCountry: state.bricsId.country,
      viewers: 1,
      isLive: true,
      participants: [
        {
          id: `p-host-${Date.now()}`,
          name: state.bricsId.fullName,
          country: state.bricsId.country,
          role: `Host • ${state.role}`,
          speaking: true,
          muted: false,
          handRaised: false,
          verified: state.bricsId.kycStatus === "Verified",
        },
        {
          id: "p-ai-1",
          name: "BricsAI Interpreter",
          country: "UAE",
          role: "Live 6-Lang Translator",
          speaking: false,
          muted: false,
          handRaised: false,
          verified: true,
        },
      ],
      captions: [
        {
          speaker: state.bricsId.fullName,
          original: `Welcome to ${input.title.trim()}! Live AI translation is active.`,
          translated: `欢迎加入直播间！6语种AI同传已开启。`,
          lang: "EN → ZH",
        },
      ],
    };
    setState((prev) => ({
      ...prev,
      liveRooms: [newRoom, ...prev.liveRooms],
      roleOnboardingCompleted: { ...prev.roleOnboardingCompleted, "edu-3": true },
      xp: prev.xp + 60,
    }));
    showToast(`Live Room "${newRoom.title}" is now LIVE (+60 XP)`);
    return newId;
  };

  const refundLifeBooking = (bookingId: string) => {
    const bk = state.lifeBookings.find((b) => b.id === bookingId);
    if (!bk || bk.status === "Refunded") return;
    setState((prev) => ({
      ...prev,
      walletBalances: {
        ...prev.walletBalances,
        [bk.currency]: Number((prev.walletBalances[bk.currency] + bk.amount).toFixed(2)),
      },
      lifeBookings: prev.lifeBookings.map((b) =>
        b.id === bookingId ? { ...b, status: "Refunded" } : b
      ),
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "Credit",
          title: `Refund: ${bk.title} (${bk.refCode})`,
          amount: bk.amount,
          currency: bk.currency,
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
    }));
    showToast(`Refunded ${bk.amount.toLocaleString()} ${bk.currency} to BricsPay Wallet`);
  };

  const confirmLifeEscrowBooking = (bookingId: string) => {
    const bk = state.lifeBookings.find((b) => b.id === bookingId);
    if (!bk || bk.status !== "Escrow Held") return;
    const notif: BricsNotification = {
      id: `notif-${Date.now()}`,
      title: `${bk.category} Escrow Confirmed`,
      detail: `Released escrow for "${bk.title}" (Ref: ${bk.refCode}).`,
      module: "life",
      timestamp: "Just now",
      read: false,
    };
    setState((prev) => ({
      ...prev,
      lifeBookings: prev.lifeBookings.map((b) =>
        b.id === bookingId ? { ...b, status: "Confirmed" } : b
      ),
      notifications: [notif, ...prev.notifications],
      xp: prev.xp + 25,
    }));
    showToast(`Confirmed & released ${bk.category} escrow (+25 XP)`);
  };

  const releaseEscrowTransaction = (txId: string) => {
    const tx = state.transactions.find((t) => t.id === txId);
    if (!tx || tx.status !== "Escrow Held") return;
    const notif: BricsNotification = {
      id: `notif-${Date.now()}`,
      title: "BricsPay Escrow Released",
      detail: `Released escrow for "${tx.title}" (${tx.amount.toLocaleString()} ${tx.currency}).`,
      module: "identity",
      deepLink: { identityTab: "escrow" },
      timestamp: "Just now",
      read: false,
    };
    setState((prev) => ({
      ...prev,
      transactions: prev.transactions.map((t) =>
        t.id === txId ? { ...t, status: "Completed" } : t
      ),
      notifications: [notif, ...prev.notifications],
      xp: prev.xp + 25,
    }));
    showToast(`Escrow released for "${tx.title}" (+25 XP)`);
  };

  const markNotificationRead = (id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  };

  const markAllNotificationsRead = () => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    showToast("All notifications marked as read");
  };

  const applyToJob = (jobId: string) => {
    const job = state.jobs.find((j) => j.id === jobId);
    if (!job || job.appliedByMe) return;
    const notif: BricsNotification = {
      id: `notif-${Date.now()}`,
      title: `Application Sent: ${job.title}`,
      detail: `Verified BricsID & BricsLearn credentials shared with ${job.company}.`,
      module: "courses",
      timestamp: "Just now",
      read: false,
    };
    setState((prev) => ({
      ...prev,
      jobs: prev.jobs.map((j) => (j.id === jobId ? { ...j, appliedByMe: true } : j)),
      notifications: [notif, ...prev.notifications],
      xp: prev.xp + 50,
    }));
    showToast(`Applied to ${job.company} with BricsID! (+50 XP)`);
  };

  const postJob = (input: {
    title: string;
    company: string;
    mode: "Remote BRICS+" | "Hybrid" | "On-Site";
    requiredSchool: UniversitySchool;
    stipendBaseUSD: number;
  }) => {
    if (!input.title.trim() || !input.company.trim()) return;
    const newJob: BricsJob = {
      id: `job-${Date.now()}`,
      title: input.title.trim(),
      company: input.company.trim(),
      country: state.bricsId.country,
      mode: input.mode,
      requiredSchool: input.requiredSchool,
      stipendBaseUSD: Math.max(200, input.stipendBaseUSD),
      verifiedByBricsId: state.bricsId.kycStatus === "Verified",
    };
    const notif: BricsNotification = {
      id: `notif-${Date.now()}`,
      title: `New Role Live: ${newJob.title}`,
      detail: `${newJob.company} (${newJob.country}) posted a BRICS+ Talent role.`,
      module: "courses",
      timestamp: "Just now",
      read: false,
    };
    setState((prev) => ({
      ...prev,
      jobs: [newJob, ...prev.jobs],
      notifications: [notif, ...prev.notifications],
      xp: prev.xp + 60,
    }));
    showToast(`Posted "${newJob.title}" to BRICS+ Talent Board (+60 XP)`);
  };

  const toggleOnboardingStep = (stepKey: string) => {
    const alreadyDone = Boolean(state.roleOnboardingCompleted[stepKey]);
    setState((prev) => ({
      ...prev,
      roleOnboardingCompleted: {
        ...prev.roleOnboardingCompleted,
        [stepKey]: !alreadyDone,
      },
      xp: prev.xp + (alreadyDone ? 0 : 30),
    }));
    if (!alreadyDone) {
      showToast("Onboarding step completed (+30 XP)");
    }
  };

  const offboardRole = (targetRole: UserRole, reason: string, handoverTo?: string) => {
    const record: RoleOffboardRecord = {
      role: targetRole,
      reason: reason.trim() || "Voluntary role deactivation",
      handoverTo: handoverTo?.trim() || undefined,
      offboardedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };
    const notif: BricsNotification = {
      id: `notif-${Date.now()}`,
      title: `Role Offboarded: ${targetRole}`,
      detail: handoverTo?.trim()
        ? `Authority handed over to ${handoverTo.trim()}. Reason: ${record.reason}.`
        : `Clean exit completed for ${targetRole} role. Reason: ${record.reason}.`,
      module: "identity",
      deepLink: { identityTab: "id" },
      timestamp: "Just now",
      read: false,
    };
    setState((prev) => ({
      ...prev,
      offboardedRoles: { ...prev.offboardedRoles, [targetRole]: record },
      role: prev.role === targetRole && targetRole !== "Citizen" ? "Citizen" : prev.role,
      activeSection:
        prev.role === targetRole && targetRole !== "Citizen" ? "social" : prev.activeSection,
      notifications: [notif, ...prev.notifications],
    }));
    showToast(
      targetRole !== "Citizen"
        ? `Offboarded ${targetRole} role cleanly — switched to Citizen workspace`
        : "Citizen account offboarding record saved & data snapshot ready"
    );
  };

  const reactivateRole = (targetRole: UserRole) => {
    const notif: BricsNotification = {
      id: `notif-${Date.now()}`,
      title: `Role Reactivated: ${targetRole}`,
      detail: `Your ${targetRole} workspace & BricsID permissions are active again.`,
      module: "identity",
      deepLink: { identityTab: "id" },
      timestamp: "Just now",
      read: false,
    };
    setState((prev) => {
      const next = { ...prev.offboardedRoles };
      delete next[targetRole];
      return {
        ...prev,
        offboardedRoles: next,
        notifications: [notif, ...prev.notifications],
      };
    });
    showToast(`Reactivated ${targetRole} role!`);
  };

  const setLanguage = (language: BricsLanguage) =>
    setState((prev) => ({ ...prev, language }));

  const setSocialTab = (socialTab: BricsState["socialTab"]) =>
    setState((prev) => ({ ...prev, socialTab }));

  const setActiveRoomId = (activeRoomId: string) =>
    setState((prev) => ({ ...prev, activeRoomId }));

  const setActiveChatId = (activeChatId: string) =>
    setState((prev) => ({ ...prev, activeChatId }));

  const setIdentityTab = (identityTab: BricsState["identityTab"]) =>
    setState((prev) => ({ ...prev, identityTab }));

  const setCoursesTab = (coursesTab: BricsState["coursesTab"]) =>
    setState((prev) => ({ ...prev, coursesTab }));

  const setSelectedCourseId = (selectedCourseId: string) =>
    setState((prev) => ({ ...prev, selectedCourseId }));

  const setCommerceTab = (commerceTab: BricsState["commerceTab"]) =>
    setState((prev) => ({ ...prev, commerceTab }));

  const setLifeTab = (lifeTab: BricsState["lifeTab"]) =>
    setState((prev) => ({ ...prev, lifeTab }));

  const setGovTab = (govTab: BricsState["govTab"]) =>
    setState((prev) => ({ ...prev, govTab }));

  const toggleRsvpEvent = (title: string) => {
    const already = Boolean(state.rsvpEvents[title]);
    if (already) return;
    setState((prev) => ({
      ...prev,
      rsvpEvents: { ...prev.rsvpEvents, [title]: true },
      xp: prev.xp + 30,
    }));
    showToast(`RSVP confirmed for "${title}" (+30 XP)`);
  };

  const toggleFollowCreator = (id: string, name: string) => {
    const isFollowing = Boolean(state.followedCreators[id]);
    const alreadyRewarded = Boolean(state.rewardedCreatorIds[id]);
    setState((prev) => ({
      ...prev,
      followedCreators: { ...prev.followedCreators, [id]: !isFollowing },
      rewardedCreatorIds:
        !isFollowing && !alreadyRewarded
          ? { ...prev.rewardedCreatorIds, [id]: true }
          : prev.rewardedCreatorIds,
      xp: prev.xp + (!isFollowing && !alreadyRewarded ? 10 : 0),
    }));
    if (!isFollowing && !alreadyRewarded) {
      showToast(`Following ${name} (+10 XP)`);
    } else {
      showToast(isFollowing ? `Unfollowed ${name}` : `Following ${name}`);
    }
  };

  const publishCreatorItem = (item: CreatorItem) => {
    setState((prev) => ({
      ...prev,
      customCreators: [item, ...prev.customCreators],
      xp: prev.xp + 40,
    }));
    showToast(`Published ${item.format} to BricsCreators (+40 XP)!`);
  };

  const addLiveRoomMessage = (roomId: string, text: string) => {
    if (!text.trim()) return;
    setState((prev) => {
      const existing = prev.liveMessagesByRoom[roomId] ?? [];
      return {
        ...prev,
        liveMessagesByRoom: {
          ...prev.liveMessagesByRoom,
          [roomId]: [
            ...existing,
            {
              id: `lm-${Date.now()}`,
              sender: prev.bricsId.fullName,
              text: text.trim(),
            },
          ],
        },
      };
    });
  };

  const markCertShared = (courseId: string) => {
    setState((prev) => ({
      ...prev,
      sharedCertIds: { ...prev.sharedCertIds, [courseId]: true },
    }));
  };

  const updateCitizenProfileMeta = (patch: Partial<CitizenProfileCustomization>) => {
    setState((prev) => ({
      ...prev,
      citizenProfileMeta: { ...prev.citizenProfileMeta, ...patch },
    }));
    showToast("Updated Citizen Space profile!");
  };

  const sendChatAttachment = (
    threadId: string,
    attachment: ChatAttachment,
    caption: string
  ) => {
    setState((prev) => ({
      ...prev,
      chats: prev.chats.map((c) =>
        c.id === threadId
          ? {
              ...c,
              unread: 0,
              messages: [
                ...c.messages,
                {
                  id: `m-att-${Date.now()}`,
                  sender: "me",
                  text: caption,
                  time: "Now",
                  attachment,
                },
              ],
            }
          : c
      ),
    }));
    showToast(
      attachment.kind === "product"
        ? "Shared BricsMart product card in BricsChat"
        : "Sent BricsPay Escrow payment request in BricsChat"
    );
  };

  const payChatEscrowAttachment = (threadId: string, messageId: string) => {
    const thread = state.chats.find((c) => c.id === threadId);
    const msg = thread?.messages.find((m) => m.id === messageId);
    const att = msg?.attachment;
    if (!thread || !att || att.kind !== "escrow" || att.paid) return;
    const baseUSD = att.amountBaseUSD ?? 25;
    const cost = Number((baseUSD * FX_RATES[state.currency]).toFixed(2));
    if (state.walletBalances[state.currency] < cost) {
      showToast(`Insufficient ${state.currency} balance to pay escrow request.`);
      return;
    }
    setState((prev) => ({
      ...prev,
      walletBalances: {
        ...prev.walletBalances,
        [prev.currency]: Number((prev.walletBalances[prev.currency] - cost).toFixed(2)),
      },
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "Escrow",
          title: `BricsChat Escrow: ${att.title ?? thread.contactName}`,
          amount: cost,
          currency: prev.currency,
          timestamp: "Just now",
          status: "Escrow Held",
        },
        ...prev.transactions,
      ],
      chats: prev.chats.map((c) =>
        c.id === threadId
          ? {
              ...c,
              messages: c.messages.map((m) =>
                m.id === messageId && m.attachment
                  ? { ...m, attachment: { ...m.attachment, paid: true } }
                  : m
              ),
            }
          : c
      ),
      xp: prev.xp + 30,
    }));
    showToast(`Locked ${CURRENCY_SYMBOLS[state.currency]}${cost.toLocaleString()} in BricsPay Escrow (+30 XP)!`);
  };

  const startTour = (activeTourId: string) =>
    setState((prev) => ({ ...prev, activeTourId, tourStepIndex: 0 }));

  const setTourStep = (tourStepIndex: number) =>
    setState((prev) => ({ ...prev, tourStepIndex }));

  const stopTour = () =>
    setState((prev) => ({ ...prev, activeTourId: null, tourStepIndex: 0 }));

  const openVoucher = (activeVoucher: PrintableVoucher) =>
    setState((prev) => ({ ...prev, activeVoucher }));

  const closeVoucher = () =>
    setState((prev) => ({ ...prev, activeVoucher: null }));

  const resetDemo = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState({
      ...defaultState,
      toasts: [{ id: `reset-${Date.now()}`, message: "Demo data reset to defaults!" }],
      toastMessage: "Demo data reset to defaults!",
    });
  };

  return (
    <BricsContext.Provider
      value={{
        ...state,
        setActiveSection,
        navigateTo,
        clearDeepLink,
        setCurrency,
        setRole,
        setSearchQuery,
        setAiDrawerOpen,
        openAiWithPrompt,
        setGeminiApiKey,
        showToast,
        awardXP,
        redeemXpToWallet,
        updateBricsIdProfile,
        createPost,
        deletePost,
        echoPost,
        toggleLikePost,
        addComment,
        createLiveRoom,
        toggleJoinCircle,
        waveCitizen,
        greetStory,
        voteCulturePoll,
        openChatWithCitizen,
        markChatRead,
        sendChatMessage,
        addToCart,
        updateCartQty,
        checkoutCartWithWallet,
        advanceOrderStatus,
        submitRFQ,
        advanceRFQStatus,
        publishWholesaleListing,
        enrollCourseWithWallet,
        toggleLessonComplete,
        publishCourse,
        expressInvestorInterest,
        submitStartupPitch,
        bookLifeServiceWithWallet,
        refundLifeBooking,
        confirmLifeEscrowBooking,
        toggleWeddingTask,
        addWeddingTask,
        updateCountryPolicy,
        setGovDepartment,
        setGovTierAndGrade,
        publishGovTender,
        submitTenderBid,
        updateGovClearance,
        addGovClearance,
        raiseTakedownTicket,
        reviewTakedownTicket,
        fileTakedownAppeal,
        resolveTakedownAppeal,
        advanceKycStep,
        addFundsToWallet,
        swapCurrency,
        sendP2P,
        releaseEscrowTransaction,
        markNotificationRead,
        markAllNotificationsRead,
        applyToJob,
        postJob,
        toggleOnboardingStep,
        offboardRole,
        reactivateRole,
        setLanguage,
        dismissToast,
        setSocialTab,
        setActiveRoomId,
        setActiveChatId,
        setIdentityTab,
        setCoursesTab,
        setSelectedCourseId,
        setCommerceTab,
        setLifeTab,
        setGovTab,
        toggleRsvpEvent,
        toggleFollowCreator,
        publishCreatorItem,
        addLiveRoomMessage,
        markCertShared,
        updateCitizenProfileMeta,
        sendChatAttachment,
        payChatEscrowAttachment,
        startTour,
        setTourStep,
        stopTour,
        openVoucher,
        closeVoucher,
        clearAiPromptSeed,
        resetDemo,
      }}
    >
      {children}
    </BricsContext.Provider>
  );
}

export function useBrics() {
  const ctx = useContext(BricsContext);
  if (!ctx) throw new Error("useBrics must be used inside BricsProvider");
  return ctx;
}
