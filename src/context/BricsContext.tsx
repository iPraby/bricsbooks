"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  BricsCountry,
  BricsIDProfile,
  CartItem,
  ChatThread,
  Course,
  CurrencyCode,
  GamificationQuest,
  InvestorDeal,
  LiveRoom,
  NewsArticle,
  PrimarySection,
  RFQItem,
  SocialPost,
  UniversitySchool,
  UserRole,
  WalletTransaction,
  WholesaleListing,
  CountryPolicy,
  TakedownTicket,
  GovDepartment,
} from "@/types/brics";
import {
  FX_RATES,
  INITIAL_BRICS_ID,
  INITIAL_CHATS,
  INITIAL_COURSES,
  INITIAL_DEALS,
  INITIAL_LIVE_ROOMS,
  INITIAL_NEWS,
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
  wholesaleListings: WholesaleListing[];
  rfqs: RFQItem[];
  news: NewsArticle[];
  courses: Course[];
  deals: InvestorDeal[];
  quests: GamificationQuest[];
  countryPolicies: Record<string, CountryPolicy>;
  takedownTickets: TakedownTicket[];
  toastMessage: string | null;
}

interface BricsContextValue extends BricsState {
  setActiveSection: (section: PrimarySection) => void;
  setCurrency: (currency: CurrencyCode) => void;
  setRole: (role: UserRole) => void;
  setSearchQuery: (q: string) => void;
  setAiDrawerOpen: (open: boolean) => void;
  openAiWithPrompt: (prompt: string) => void;
  setGeminiApiKey: (key: string) => void;
  showToast: (msg: string) => void;
  awardXP: (amount: number, questId?: string) => void;
  redeemXpToWallet: () => void;
  createPost: (content: string, channel: string) => void;
  toggleLikePost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
  sendChatMessage: (threadId: string, text: string) => void;
  addToCart: (productId: string) => void;
  updateCartQty: (productId: string, delta: number) => void;
  checkoutCartWithWallet: () => boolean;
  submitRFQ: (
    listingId: string,
    listingTitle: string,
    quantity: number,
    targetPriceUSD: number,
    destination: BricsCountry,
    notes: string
  ) => void;
  publishWholesaleListing: (input: {
    title: string;
    category: string;
    moq: number;
    unit: string;
    unitPriceBase: number;
    leadTimeDays: number;
    aiReliabilityScore: number;
  }) => void;
  enrollCourseWithWallet: (courseId: string) => boolean;
  toggleLessonComplete: (courseId: string, lessonId: string) => void;
  publishCourse: (input: {
    title: string;
    school: import("@/types/brics").UniversitySchool;
    credentialType: "Certificate" | "Diploma" | "Digital Degree";
    level: "Beginner" | "Intermediate" | "Advanced";
    priceUSD: number;
    lessons: { title: string; duration: string; aiTakeaway: string }[];
  }) => void;
  expressInvestorInterest: (dealId: string, ticketUSD: number) => void;
  bookLifeServiceWithWallet: (title: string, costBase: number, xpReward?: number) => boolean;
  updateCountryPolicy: (country: BricsCountry, patch: Partial<CountryPolicy>) => void;
  setGovDepartment: (dept: GovDepartment) => void;
  raiseTakedownTicket: (input: {
    postId: string;
    requestingCountry: BricsCountry;
    governmentOrderNumber: string;
    policyViolated: string;
    reason: string;
  }) => void;
  reviewTakedownTicket: (ticketId: string, decision: "Executed" | "Rejected") => void;
  advanceKycStep: () => void;
  addFundsToWallet: (amount: number, currency: CurrencyCode) => void;
  swapCurrency: (from: CurrencyCode, to: CurrencyCode, amountFrom: number) => void;
  sendP2P: (recipientId: string, amount: number, currency: CurrencyCode) => void;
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

const defaultState: Omit<BricsState, "toastMessage"> = {
  activeSection: "social",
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
  wholesaleListings: WHOLESALE_LISTINGS,
  rfqs: [],
  news: INITIAL_NEWS,
  courses: INITIAL_COURSES,
  deals: INITIAL_DEALS,
  quests: INITIAL_QUESTS,
  countryPolicies: DEFAULT_COUNTRY_POLICIES,
  takedownTickets: INITIAL_TICKETS,
};

const BricsContext = createContext<BricsContextValue | null>(null);

export function BricsProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<BricsState>({
    ...defaultState,
    toastMessage: null,
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setState((prev) => ({ ...prev, ...parsed, toastMessage: null }));
      }
    } catch {
      // ignore corrupted storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const { toastMessage: _t, ...persistable } = state;
      void _t;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persistable));
    } catch {
      // ignore quota errors
    }
  }, [state, hydrated]);

  const showToast = (msg: string) => {
    setState((prev) => ({ ...prev, toastMessage: msg }));
    setTimeout(() => {
      setState((prev) =>
        prev.toastMessage === msg ? { ...prev, toastMessage: null } : prev
      );
    }, 3400);
  };

  const awardXP = (amount: number, questId?: string) => {
    setState((prev) => {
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
    if (state.xp < 500) {
      showToast("Need at least 500 XP to redeem for ₹1,000 BRICS Credit.");
      return;
    }
    setState((prev) => ({
      ...prev,
      xp: prev.xp - 500,
      walletBalances: {
        ...prev.walletBalances,
        INR: prev.walletBalances.INR + 1000,
      },
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "Reward",
          title: "Redeemed 500 XP → BRICS+ Wallet Credit",
          amount: 1000,
          currency: "INR",
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
    }));
    showToast("Redeemed 500 XP for ₹1,000 in your Wallet!");
  };

  const setActiveSection = (activeSection: PrimarySection) =>
    setState((prev) => ({ ...prev, activeSection }));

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
    setState((prev) => ({ ...prev, role, activeSection: nextSection }));
    showToast(`Switched to ${role} default workspace`);
  };

  const setSearchQuery = (searchQuery: string) =>
    setState((prev) => ({ ...prev, searchQuery }));

  const setAiDrawerOpen = (aiDrawerOpen: boolean) =>
    setState((prev) => ({ ...prev, aiDrawerOpen }));

  const openAiWithPrompt = (prompt: string) =>
    setState((prev) => ({ ...prev, aiDrawerOpen: true, aiPromptSeed: prompt }));

  const setGeminiApiKey = (geminiApiKey: string) =>
    setState((prev) => ({ ...prev, geminiApiKey }));

  const createPost = (content: string, channel: string) => {
    if (!content.trim()) return;
    const newPost: SocialPost = {
      id: `post-${Date.now()}`,
      author: state.bricsId.fullName,
      handle: "@aarav_brics",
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
      xp: prev.xp + 25,
    }));
    showToast("Published to BRICS+ Social Feed (+25 XP)");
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
      };
    });
    showToast(`Updated ${country} Sovereign Trade & Education Policy`);
  };

  const setGovDepartment = (dept: GovDepartment) => {
    setState((prev) => ({
      ...prev,
      bricsId: { ...prev.bricsId, govDepartment: dept },
    }));
    showToast(`Active Government Department: ${dept}`);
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
    };
    setState((prev) => ({
      ...prev,
      takedownTickets: [newTicket, ...prev.takedownTickets],
    }));
    showToast(`Ticket ${ticketNum} raised by ${dept} for BRICS Entity review`);
  };

  const reviewTakedownTicket = (ticketId: string, decision: "Executed" | "Rejected") => {
    setState((prev) => ({
      ...prev,
      takedownTickets: prev.takedownTickets.map((t) =>
        t.id === ticketId
          ? { ...t, status: decision, updatedAt: "Just now" }
          : t
      ),
    }));
    showToast(
      decision === "Executed"
        ? "BRICS Compliance Entity executed takedown order"
        : "BRICS Compliance Entity rejected takedown ticket"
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

  const sendChatMessage = (threadId: string, text: string) => {
    if (!text.trim()) return;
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
                  text: text.trim(),
                  time: "Now",
                },
              ],
            }
          : c
      ),
    }));
  };

  const addToCart = (productId: string) => {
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
    setState((prev) => ({
      ...prev,
      walletBalances: {
        ...prev.walletBalances,
        [prev.currency]: Number((prev.walletBalances[prev.currency] - costInActive).toFixed(2)),
      },
      transactions: [
        {
          id: `tx-${Date.now()}`,
          type: "Debit",
          title: `B2C Marketplace Order (${prev.cart.length} items)`,
          amount: Math.round(costInActive * 100) / 100,
          currency: prev.currency,
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
      cart: [],
      xp: prev.xp + 60,
    }));
    showToast("Order paid via BricsPay Wallet! (+60 XP)");
    return true;
  };

  const submitRFQ = (
    listingId: string,
    listingTitle: string,
    quantity: number,
    targetPriceUSD: number,
    destination: BricsCountry,
    notes: string
  ) => {
    const newRfq: RFQItem = {
      id: `rfq-${Date.now()}`,
      listingId,
      listingTitle,
      quantity,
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

  const publishWholesaleListing = (input: {
    title: string;
    category: string;
    moq: number;
    unit: string;
    unitPriceBase: number;
    leadTimeDays: number;
    aiReliabilityScore: number;
  }) => {
    if (!input.title.trim()) return;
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
        { minQty: input.moq, priceUSD: input.unitPriceBase },
        { minQty: input.moq * 5, priceUSD: Math.round(input.unitPriceBase * 0.9) },
        { minQty: input.moq * 20, priceUSD: Math.round(input.unitPriceBase * 0.82) },
      ],
      leadTimeDays: input.leadTimeDays,
      aiReliabilityScore: input.aiReliabilityScore,
    };
    setState((prev) => ({
      ...prev,
      wholesaleListings: [newListing, ...prev.wholesaleListings],
      xp: prev.xp + 100,
    }));
    showToast(
      `Export-Import listing live on BricsTrade! AI Rating: ${input.aiReliabilityScore}/100 (+100 XP)`
    );
  };

  const enrollCourseWithWallet = (courseId: string) => {
    const course = state.courses.find((c) => c.id === courseId);
    if (!course || course.enrolled) return false;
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
      const quests = prev.quests.map((q) =>
        q.id === "q-4" && !q.completed ? { ...q, completed: true } : q
      );
      return {
        ...prev,
        courses,
        quests,
        xp: prev.xp + 120,
      };
    });
    showToast("Lesson progress saved (+120 XP)");
  };

  const publishCourse = (input: {
    title: string;
    school: import("@/types/brics").UniversitySchool;
    credentialType: "Certificate" | "Diploma" | "Digital Degree";
    level: "Beginner" | "Intermediate" | "Advanced";
    priceUSD: number;
    lessons: { title: string; duration: string; aiTakeaway: string }[];
  }) => {
    if (!input.title.trim() || input.lessons.length === 0) return;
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
      priceUSD: input.priceUSD,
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
      xp: prev.xp + 100,
    }));
    showToast(`Published "${newCourse.title}" to BricsLearn University (+100 XP)`);
  };

  const expressInvestorInterest = (dealId: string, ticketUSD: number) => {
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
      xp: prev.xp + 80,
    }));
    showToast(`Soft-committed local-currency ticket to Deal Room (+80 XP)`);
  };

  const bookLifeServiceWithWallet = (
    title: string,
    costBase: number,
    xpReward = 50
  ) => {
    const cost = costBase * FX_RATES[state.currency];
    if (state.walletBalances[state.currency] < cost) {
      showToast(`Insufficient ${state.currency} balance in BricsPay Wallet.`);
      return false;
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
          type: "Debit",
          title,
          amount: Math.round(cost * 100) / 100,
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
    setState((prev) => {
      const nextStep = Math.min(3, prev.bricsId.kycStep + 1) as 1 | 2 | 3;
      const isVerified = prev.bricsId.kycStep === 3 || nextStep === 3;
      const quests = isVerified
        ? prev.quests.map((q) =>
            q.id === "q-1" && !q.completed ? { ...q, completed: true } : q
          )
        : prev.quests;
      return {
        ...prev,
        bricsId: {
          ...prev.bricsId,
          kycStep: 3,
          kycStatus: "Verified",
          trustScore: 96,
          biometricLinked: true,
        },
        quests,
        xp: prev.xp + (prev.bricsId.kycStatus === "Verified" ? 0 : 250),
      };
    });
    showToast("BricsID Verified! Trust Score boosted to 96 (+250 XP)");
  };

  const addFundsToWallet = (amount: number, currency: CurrencyCode) => {
    if (amount <= 0) return;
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
    }));
    showToast(`Added ${amount.toLocaleString()} ${currency} to Wallet`);
  };

  const swapCurrency = (from: CurrencyCode, to: CurrencyCode, amountFrom: number) => {
    if (from === to || amountFrom <= 0) return;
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
      xp: prev.xp + 150,
    }));
    showToast(`Swapped ${amountFrom} ${from} → ${amountTo} ${to} (+150 XP)`);
  };

  const sendP2P = (recipientId: string, amount: number, currency: CurrencyCode) => {
    if (!recipientId.trim() || amount <= 0) return;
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
          title: `P2P Transfer to ${recipientId}`,
          amount,
          currency,
          timestamp: "Just now",
          status: "Completed",
        },
        ...prev.transactions,
      ],
      xp: prev.xp + 30,
    }));
    showToast(`Sent ${amount} ${currency} to ${recipientId} (+30 XP)`);
  };

  const resetDemo = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setState({ ...defaultState, toastMessage: "Demo data reset to defaults!" });
  };

  return (
    <BricsContext.Provider
      value={{
        ...state,
        setActiveSection,
        setCurrency,
        setRole,
        setSearchQuery,
        setAiDrawerOpen,
        openAiWithPrompt,
        setGeminiApiKey,
        showToast,
        awardXP,
        redeemXpToWallet,
        createPost,
        toggleLikePost,
        addComment,
        sendChatMessage,
        addToCart,
        updateCartQty,
        checkoutCartWithWallet,
        submitRFQ,
        publishWholesaleListing,
        enrollCourseWithWallet,
        toggleLessonComplete,
        publishCourse,
        expressInvestorInterest,
        bookLifeServiceWithWallet,
        updateCountryPolicy,
        setGovDepartment,
        raiseTakedownTicket,
        reviewTakedownTicket,
        advanceKycStep,
        addFundsToWallet,
        swapCurrency,
        sendP2P,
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
