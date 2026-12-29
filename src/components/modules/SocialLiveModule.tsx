"use client";

import React, { useEffect, useState } from "react";
import {
  Heart,
  MessageCircle,
  Sparkles,
  Languages,
  ShieldCheck,
  Video,
  Mic,
  MicOff,
  VideoOff,
  MonitorUp,
  Hand,
  Radio,
  Send,
  ShoppingCart,
  GraduationCap,
  Users,
  Repeat2,
  ArrowLeft,
  UserPlus,
  UserCheck,
  MapPin,
  Globe,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS, FX_RATES, INITIAL_COURSES, RETAIL_PRODUCTS, formatMoney } from "@/data/mockData";
import { BricsCountry } from "@/types/brics";

interface CitizenProfileInfo {
  name: string;
  handle: string;
  country: BricsCountry;
  city: string;
  role: string;
  verified: boolean;
  bio: string;
  languages: string[];
  circleCount: number;
  interests: string[];
}

const CITIZEN_DIRECTORY: Record<string, CitizenProfileInfo> = {
  "Aarav Sharma": {
    name: "Aarav Sharma",
    handle: "@aarav_brics",
    country: "India",
    city: "Pune, Maharashtra",
    role: "Citizen • CleanTech Builder",
    verified: true,
    bio: "Building India–UAE–Brazil CleanTech & local-currency trade bridges. Love chai, folk music & open-source AI.",
    languages: ["Hindi", "English", "Marathi"],
    circleCount: 184,
    interests: ["Clean Energy", "Cross-Border Trade", "Cultural Exchange"],
  },
  "Wei Chen": {
    name: "Wei Chen",
    handle: "@weichen_sz",
    country: "China",
    city: "Shenzhen, Guangdong",
    role: "Merchant • Solar Manufacturer",
    verified: true,
    bio: "Modular LiFePO4 battery systems & green hardware exporter. Settling 100% in local currencies across BRICS+.",
    languages: ["Mandarin", "English"],
    circleCount: 312,
    interests: ["Clean Energy", "Hardware", "Tea Ceremony"],
  },
  "Mariana Silva": {
    name: "Mariana Silva",
    handle: "@mariana_agro",
    country: "Brazil",
    city: "São Paulo",
    role: "Educator • Agri-Export Faculty",
    verified: true,
    bio: "Teaching sustainable coffee & soybean export compliance on BricsLearn. Connecting Brazilian farmers with global buyers.",
    languages: ["Portuguese", "English", "Spanish"],
    circleCount: 245,
    interests: ["AgriTech", "Coffee Culture", "Samba"],
  },
  "Tariq Al-Mansoor": {
    name: "Tariq Al-Mansoor",
    handle: "@tariq_vc",
    country: "UAE",
    city: "Dubai",
    role: "Investor • Gulf-BRICS Fund",
    verified: true,
    bio: "Backing Seed & Series A founders across India, Egypt, South Africa & Brazil.",
    languages: ["Arabic", "English"],
    circleCount: 410,
    interests: ["Fintech", "ClimateTech", "Ventures"],
  },
  "Lucas Mendes": {
    name: "Lucas Mendes",
    handle: "@lucas_sp",
    country: "Brazil",
    city: "São Paulo",
    role: "Founder • CerradoBio",
    verified: true,
    bio: "Satellite & AI soil-carbon platform for Brazilian and Indian farms.",
    languages: ["Portuguese", "English"],
    circleCount: 168,
    interests: ["Climate", "AgriTech", "Football"],
  },
  "Thabo Mokoena": {
    name: "Thabo Mokoena",
    handle: "@thabo_za",
    country: "South Africa",
    city: "Cape Town",
    role: "Founder & Artisan Mentor",
    verified: true,
    bio: "Pay-as-you-go microgrids & GI-tagged Southern African crafts on BricsMart.",
    languages: ["Zulu", "English"],
    circleCount: 195,
    interests: ["Micro-Solar", "Artisan Crafts", "Jazz"],
  },
  "Nadia Hassan": {
    name: "Nadia Hassan",
    handle: "@nadia_cairo",
    country: "Egypt",
    city: "Cairo",
    role: "Founder • NilePay",
    verified: true,
    bio: "Instant AI-underwritten invoice factoring for SMEs across Egypt, UAE & India.",
    languages: ["Arabic", "English"],
    circleCount: 229,
    interests: ["Fintech", "DPI", "History"],
  },
};

export function SocialLiveModule() {
  const {
    posts,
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
    circleJoined,
    wavedCitizens,
    cultureVote,
    echoedPosts,
    liveRooms,
    chats,
    sendChatMessage,
    markChatRead,
    sendP2P,
    awardXP,
    currency,
    searchQuery,
    addToCart,
    bookLifeServiceWithWallet,
    openAiWithPrompt,
    navigateTo,
    deepLink,
    clearDeepLink,
    bricsId,
    countryPolicies,
    takedownTickets,
    fileTakedownAppeal,
    showToast,
  } = useBrics();

  const [tab, setTab] = useState<"feed" | "creators" | "live" | "chat">("feed");
  const [selectedCitizenName, setSelectedCitizenName] = useState<string | null>(null);
  const [spaceTab, setSpaceTab] = useState<"moments" | "roots" | "circle">("moments");
  const [expandedTicketId, setExpandedTicketId] = useState<string | null>(null);
  const [appealInputs, setAppealInputs] = useState<Record<string, string>>({});
  const [hostRoomOpen, setHostRoomOpen] = useState(false);
  const [hostRoomTitle, setHostRoomTitle] = useState("");
  const [hostRoomCat, setHostRoomCat] = useState<"Trade & B2B" | "Investor Pitch" | "Tech & AI" | "Live Cohort">("Trade & B2B");
  const [followedCreators, setFollowedCreators] = useState<Record<string, boolean>>({});
  const [rewardedCreatorIds, setRewardedCreatorIds] = useState<Record<string, boolean>>({});
  const [creatorStudioOpen, setCreatorStudioOpen] = useState(false);
  const [creatorTitle, setCreatorTitle] = useState("");
  const [creatorNewFmt, setCreatorNewFmt] = useState<"Short Reel" | "Video" | "Micro-Thread">("Short Reel");
  const [customCreators, setCustomCreators] = useState<
    {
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
    }[]
  >([]);
  const [creatorFormat, setCreatorFormat] = useState<"All" | "Short Reel" | "Video" | "Micro-Thread">("All");
  const [channelFilter, setChannelFilter] = useState<string>("All");
  const [newPostText, setNewPostText] = useState("");
  const [newPostChannel, setNewPostChannel] = useState("#CrossBorderTrade");
  const [translatedPosts, setTranslatedPosts] = useState<Record<string, boolean>>({});
  const [summaryOpen, setSummaryOpen] = useState<Record<string, boolean>>({});
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  // Live room controls
  const [activeRoomId, setActiveRoomId] = useState(liveRooms[0]?.id ?? "room-1");
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [recording, setRecording] = useState(false);
  const [liveChatInput, setLiveChatInput] = useState("");
  const [liveMessagesByRoom, setLiveMessagesByRoom] = useState<
    Record<string, { id: string; sender: string; text: string }[]>
  >({
    "room-1": [
      { id: "lm-1", sender: "Wei Chen", text: "Welcome everyone! Sharing Shenzhen factory Q4 specs." },
      { id: "lm-2", sender: "Elena Volkov", text: "Customs pre-clearance PDF uploaded to Deal Room." },
    ],
  });

  // Unified chat controls
  const [activeChatId, setActiveChatId] = useState(chats[0]?.id ?? "chat-1");
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    if (deepLink.socialTab) {
      setSelectedCitizenName(null);
      setTab(deepLink.socialTab);
      if (deepLink.selectedRoomId) setActiveRoomId(deepLink.selectedRoomId);
      if (deepLink.selectedChatAuthor) setActiveChatId(deepLink.selectedChatAuthor);
      clearDeepLink();
    }
  }, [deepLink, clearDeepLink]);

  const openCitizenSpace = (name: string) => {
    setSelectedCitizenName(name);
    setSpaceTab("moments");
    setTab("feed");
  };

  const activeRoom = liveRooms.find((r) => r.id === activeRoomId) ?? liveRooms[0];
  const activeChat = chats.find((c) => c.id === activeChatId) ?? chats[0];
  const currentRoomMessages = liveMessagesByRoom[activeRoom?.id ?? "room-1"] ?? [];

  const channels = [
    "All",
    "#CulturalExchange",
    "#CrossBorderTrade",
    "#AgriTech",
    "#BRICSFounders",
    "#FactCheck",
  ];
  const filteredPosts = posts.filter((p) => {
    const matchesChannel = channelFilter === "All" || p.channel === channelFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery.trim() ||
      p.content.toLowerCase().includes(q) ||
      p.author.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q) ||
      p.channel.toLowerCase().includes(q);
    return matchesChannel && matchesSearch;
  });

  const handleAiDraft = () => {
    setNewPostText(
      "Sending warm greetings from India to all BRICS+ citizens! Excited to share local recipes, language exchange, and zero-USD local-currency trade on Bricsbooks. #CulturalExchange"
    );
    showToast("BricsAI drafted a harmonious community post!");
  };

  const culturalStories = [
    { id: "s1", flag: "🇮🇳", name: "Aarav • Pune", topic: "Chai & Tech" },
    { id: "s2", flag: "🇨🇳", name: "Wei • Shenzhen", topic: "Tea Ceremony" },
    { id: "s3", flag: "🇧🇷", name: "Mariana • Rio", topic: "Samba & Coffee" },
    { id: "s4", flag: "🇷🇺", name: "Elena • Kazan", topic: "Winter Jazz" },
    { id: "s5", flag: "🇿🇦", name: "Thabo • Cape Town", topic: "Artisan Craft" },
    { id: "s6", flag: "🇦🇪", name: "Tariq • Dubai", topic: "Desert Expo" },
  ];

  return (
    <div className="space-y-5">
      {/* Module Header & Sub-tabs */}
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-sky-500/15 via-indigo-500/10 to-teal-500/15 p-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight">
            BricsStream — BRICS+ Citizens Social & Cultural Network
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Connect across 10+ BRICS+ nations, celebrate diverse cultures, auto-translate chats & settle in local currencies
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => openCitizenSpace(bricsId.fullName)}
            className="mod-border mod-soft inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
          >
            <span>{COUNTRY_FLAGS[bricsId.country]} My Citizen Space</span>
          </button>
          <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[11px] font-semibold sm:flex sm:w-auto sm:text-xs">
            {[
              { id: "feed" as const, label: "BricsStream", icon: Users },
              { id: "creators" as const, label: "Creators", icon: Sparkles },
              { id: "live" as const, label: "BricsMeet", icon: Video },
              { id: "chat" as const, label: "BricsChat", icon: MessageCircle },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setSelectedCitizenName(null);
                    setTab(t.id);
                  }}
                  className={`inline-flex items-center justify-center gap-1 rounded-lg px-2 py-1.5 transition sm:px-3 ${
                    tab === t.id
                      ? "mod-btn"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* CITIZEN SPACE (MEMBER PROFILE & MOMENTS HUB) */}
      {tab === "feed" && selectedCitizenName && (() => {
        const profile: CitizenProfileInfo = CITIZEN_DIRECTORY[selectedCitizenName] ?? {
          name: selectedCitizenName,
          handle: `@${selectedCitizenName.toLowerCase().replace(/\s+/g, "_")}`,
          country: bricsId.country,
          city: "BRICS+ Hub",
          role: "BRICS+ Citizen",
          verified: true,
          bio: "Connecting across BRICS+ nations for culture, learning, and local-currency trade.",
          languages: ["English"],
          circleCount: 95,
          interests: ["Cultural Exchange", "Community"],
        };
        const isMe = profile.name === bricsId.fullName;
        const inCircle = circleJoined[profile.name];
        const citizenPosts = posts.filter((p) => p.author === profile.name);
        const circleConnections = Object.values(CITIZEN_DIRECTORY).filter(
          (c) => c.name !== profile.name
        );

        return (
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => setSelectedCitizenName(null)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold hover:mod-border"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to BricsStream</span>
            </button>

            {/* Citizen Banner */}
            <div className="brics-card overflow-hidden rounded-2xl">
              <div className="h-24 bg-gradient-to-r from-sky-600 via-indigo-600 to-amber-500" />
              <div className="p-5">
                <div className="-mt-12 flex flex-wrap items-end justify-between gap-3">
                  <div className="flex items-end gap-3">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-[var(--bg-surface)] bg-[var(--bg-elevated)] text-4xl shadow-md">
                      {COUNTRY_FLAGS[profile.country]}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-lg font-bold">
                        <span>{profile.name}</span>
                        {profile.verified && <ShieldCheck className="h-4 w-4 text-emerald-500" />}
                      </div>
                      <div className="text-xs text-[var(--text-secondary)]">
                        {profile.handle} • {profile.role}
                      </div>
                    </div>
                  </div>

                  {!isMe && (
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => toggleJoinCircle(profile.name)}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold ${
                          inCircle ? "mod-soft mod-border border" : "mod-btn"
                        }`}
                      >
                        {inCircle ? (
                          <>
                            <UserCheck className="h-3.5 w-3.5" />
                            <span>In Circle ✓</span>
                          </>
                        ) : (
                          <>
                            <UserPlus className="h-3.5 w-3.5" />
                            <span>Join Circle</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openChatWithCitizen(profile.name, profile.country, profile.role)
                        }
                        className="rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold hover:mod-border"
                      >
                        BricsChat
                      </button>
                    </div>
                  )}
                </div>

                <p className="mt-3 text-sm leading-relaxed">{profile.bio}</p>

                <div className="mt-3 flex flex-wrap gap-3 text-xs text-[var(--text-secondary)]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {profile.city}, {profile.country}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Globe className="h-3.5 w-3.5" /> {profile.languages.join(", ")}
                  </span>
                  <span className="font-semibold text-[var(--text-primary)]">
                    {profile.circleCount + (inCircle ? 1 : 0)} in BRICS+ Circle
                  </span>
                </div>

                {/* Citizen Space Tabs */}
                <div className="mt-4 flex gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs font-semibold">
                  {[
                    { id: "moments" as const, label: `Moments & Updates (${citizenPosts.length})` },
                    { id: "roots" as const, label: "Roots & Ventures" },
                    { id: "circle" as const, label: `BRICS+ Circle (${circleConnections.length})` },
                  ].map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setSpaceTab(st.id)}
                      className={`rounded-xl px-3 py-1.5 ${
                        spaceTab === st.id ? "mod-btn" : "bg-[var(--bg-elevated)]"
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Citizen Space Tab Content */}
            {spaceTab === "moments" && (
              <div className="space-y-4">
                {isMe && (
                  <div className="brics-card rounded-2xl p-4">
                    <textarea
                      rows={2}
                      value={newPostText}
                      onChange={(e) => setNewPostText(e.target.value)}
                      placeholder="Share a new moment to your Citizen Space..."
                      className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-sm outline-none"
                    />
                    <div className="mt-2 flex justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          createPost(newPostText, "#CulturalExchange");
                          setNewPostText("");
                        }}
                        disabled={!newPostText.trim()}
                        className="mod-btn rounded-xl px-4 py-1.5 text-xs font-semibold disabled:opacity-40"
                      >
                        Post Moment (+25 XP)
                      </button>
                    </div>
                  </div>
                )}

                {citizenPosts.length === 0 ? (
                  <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                    No moments shared yet by {profile.name}.
                  </div>
                ) : (
                  citizenPosts.map((post) => {
                    const executedTicket = takedownTickets.find(
                      (t) =>
                        t.postId === post.id &&
                        t.requestingCountry === bricsId.country &&
                        t.status === "Executed"
                    );
                    if (executedTicket) {
                      return (
                        <article
                          key={post.id}
                          className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs"
                        >
                          <div className="font-bold text-rose-700 dark:text-rose-300">
                            Taken down by {executedTicket.reviewedByEntity} ({executedTicket.ticketNumber})
                          </div>
                          <p className="mt-1 text-[var(--text-secondary)]">
                            Order: {executedTicket.governmentOrderNumber} • {executedTicket.policyViolated}
                          </p>
                        </article>
                      );
                    }
                    return (
                      <article key={post.id} className="brics-card rounded-2xl p-4">
                        <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                          <span>
                            {post.timestamp} • <span className="mod-text">{post.channel}</span>
                          </span>
                          {post.author === bricsId.fullName && (
                            <button
                              type="button"
                              onClick={() => deletePost(post.id)}
                              className="rounded-lg border border-rose-500/35 px-2 py-0.5 text-[11px] font-medium text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
                            >
                              Delete
                            </button>
                          )}
                        </div>
                        <p className="mt-2 text-sm leading-relaxed">{post.content}</p>
                        <div className="mt-3 flex items-center gap-4 border-t border-[var(--border-subtle)] pt-2.5 text-xs text-[var(--text-secondary)]">
                          <button
                            type="button"
                            onClick={() => toggleLikePost(post.id)}
                            className={`inline-flex items-center gap-1 font-medium ${
                              post.likedByMe ? "text-rose-500" : ""
                            }`}
                          >
                            <Heart className={`h-4 w-4 ${post.likedByMe ? "fill-current" : ""}`} />
                            <span>Appreciate ({post.likes})</span>
                          </button>
                          <span>{post.comments.length} Discussions</span>
                        </div>
                        {post.comments.length > 0 && (
                          <div className="mt-2.5 space-y-1.5 border-t border-[var(--border-subtle)] pt-2.5">
                            {post.comments.map((c) => (
                              <div key={c.id} className="rounded-xl bg-[var(--bg-elevated)] px-3 py-1.5 text-xs">
                                <span className="font-semibold">
                                  {COUNTRY_FLAGS[c.country]} {c.author}
                                </span>{" "}
                                <span className="text-[var(--text-secondary)]">• {c.timestamp}</span>
                                <p className="mt-0.5">{c.text}</p>
                              </div>
                            ))}
                          </div>
                        )}
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            addComment(post.id, commentInputs[post.id] ?? "");
                            setCommentInputs((prev) => ({ ...prev, [post.id]: "" }));
                          }}
                          className="mt-2.5 flex gap-2"
                        >
                          <input
                            type="text"
                            value={commentInputs[post.id] ?? ""}
                            onChange={(e) =>
                              setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                            }
                            placeholder="Write a comment (+10 XP)..."
                            className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs outline-none"
                          />
                          <button
                            type="submit"
                            className="rounded-xl bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold hover:mod-bar hover:text-white"
                          >
                            Reply
                          </button>
                        </form>
                      </article>
                    );
                  })
                )}
              </div>
            )}

            {spaceTab === "roots" && (
              <div className="brics-card grid gap-4 rounded-2xl p-5 sm:grid-cols-2 text-xs">
                <div>
                  <div className="font-bold">Cultural & Regional Roots</div>
                  <p className="mt-1 text-[var(--text-secondary)]">
                    {COUNTRY_FLAGS[profile.country]} {profile.city}, {profile.country}
                  </p>
                  {isMe && (
                    <div className="mt-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-[11px]">
                      <div>
                        <strong>BricsID:</strong> <span className="font-mono">{bricsId.idNumber}</span>
                      </div>
                      <div className="mt-0.5">
                        <strong>Trust Score:</strong> {bricsId.trustScore}/100 ({bricsId.kycStatus})
                      </div>
                    </div>
                  )}
                  <div className="mt-3 font-bold">Spoken Languages</div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {profile.languages.map((l) => (
                      <span key={l} className="mod-soft rounded-lg px-2.5 py-1 font-semibold">
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="font-bold">Interests & Focus Areas</div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {profile.interests.map((int) => (
                      <span
                        key={int}
                        className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-medium"
                      >
                        {int}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {spaceTab === "circle" && (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {circleConnections.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => openCitizenSpace(c.name)}
                    className="brics-card flex items-center gap-3 rounded-2xl p-3.5 text-left hover:mod-border"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full mod-soft text-2xl">
                      {COUNTRY_FLAGS[c.country]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-bold">{c.name}</div>
                      <div className="truncate text-[11px] text-[var(--text-secondary)]">
                        {c.city} • {c.role}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {/* TAB 1: SOCIAL FEED */}
      {tab === "feed" && !selectedCitizenName && (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="min-w-0 space-y-4 lg:col-span-2">
            {/* Cultural Stories Strip */}
            <div className="brics-card rounded-2xl p-3.5">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-1 text-xs font-bold">
                <span>BRICS+ Cultural Moments & Citizen Stories</span>
                <span className="mod-text text-[11px]">Tap to Greet (+10 XP)</span>
              </div>
              <div className="flex gap-3 overflow-x-auto pb-1">
                {culturalStories.map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => greetStory(st.id, st.name, st.topic)}
                    className="flex shrink-0 flex-col items-center gap-1 text-center"
                  >
                    <div className="rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-sky-500 p-0.5">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--bg-surface)] text-2xl">
                        {st.flag}
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold">{st.name.split(" ")[0]}</span>
                    <span className="text-[10px] text-[var(--text-secondary)]">{st.topic}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Composer */}
            <div className="brics-card rounded-2xl p-4">
              <textarea
                rows={3}
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                placeholder="Share a cultural story, festival moment, recipe, or connect with BRICS+ citizens..."
                className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-sm outline-none focus:mod-border"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <select
                    aria-label="Post channel"
                    value={newPostChannel}
                    onChange={(e) => setNewPostChannel(e.target.value)}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium outline-none"
                  >
                    {channels.slice(1).map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={handleAiDraft}
                    className="inline-flex items-center gap-1 rounded-lg border mod-border mod-soft px-2.5 py-1.5 text-xs font-semibold"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>AI Draft</span>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    createPost(newPostText, newPostChannel);
                    setNewPostText("");
                    setChannelFilter("All");
                  }}
                  disabled={!newPostText.trim()}
                  className="mod-btn rounded-xl px-4 py-1.5 text-xs font-semibold disabled:opacity-40"
                >
                  Publish (+25 XP)
                </button>
              </div>
            </div>

            {/* Channel Filter */}
            <div className="flex flex-wrap gap-2">
              {channels.map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannelFilter(ch)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    channelFilter === ch
                      ? "mod-btn"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>

            {/* Posts */}
            {filteredPosts.map((post) => {
              const executedTicket = takedownTickets.find(
                (t) =>
                  t.postId === post.id &&
                  t.requestingCountry === bricsId.country &&
                  t.status === "Executed"
              );
              if (executedTicket) {
                const isExpanded = expandedTicketId === executedTicket.id;
                return (
                  <article
                    key={post.id}
                    className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="font-bold text-rose-700 dark:text-rose-300">
                        Taken down by {executedTicket.reviewedByEntity} pursuant to{" "}
                        {COUNTRY_FLAGS[executedTicket.requestingCountry]}{" "}
                        {executedTicket.requestingCountry} Government Order
                      </div>
                      <span className="rounded-lg bg-rose-500/20 px-2 py-0.5 font-mono text-[11px] font-bold text-rose-800 dark:text-rose-200">
                        {executedTicket.ticketNumber}
                      </span>
                    </div>
                    <p className="mt-1 text-[var(--text-secondary)]">
                      Order Reference: <strong>{executedTicket.governmentOrderNumber}</strong> •
                      Policy Violated: <strong>{executedTicket.policyViolated}</strong>
                    </p>
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedTicketId(isExpanded ? null : executedTicket.id)
                      }
                      className="mt-2 font-semibold text-rose-700 underline dark:text-rose-300"
                    >
                      {isExpanded ? "Hide Ticket Details" : "View Full Ticket & Order Details"}
                    </button>
                    {isExpanded && (
                      <div className="mt-2.5 space-y-2 rounded-xl border border-rose-500/25 bg-[var(--bg-surface)] p-3 text-[11px]">
                        <div>
                          <strong>Ticket Number:</strong> {executedTicket.ticketNumber}
                        </div>
                        <div>
                          <strong>Requesting Government:</strong> {executedTicket.requestingCountry} (Order{" "}
                          {executedTicket.governmentOrderNumber})
                        </div>
                        <div>
                          <strong>Policy Violated:</strong> {executedTicket.policyViolated}
                        </div>
                        <div>
                          <strong>Reason & Legal Basis:</strong> {executedTicket.reason}
                        </div>
                        <div>
                          <strong>Executed By:</strong> {executedTicket.reviewedByEntity} •{" "}
                          {executedTicket.updatedAt}
                        </div>
                        {executedTicket.appealStatus === "Submitted" ? (
                          <div className="rounded-lg bg-amber-500/15 px-2.5 py-1.5 font-semibold text-amber-700 dark:text-amber-300">
                            Appeal Submitted: &ldquo;{executedTicket.appealNote}&rdquo;
                          </div>
                        ) : (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              fileTakedownAppeal(
                                executedTicket.id,
                                appealInputs[executedTicket.id] ?? ""
                              );
                              setAppealInputs((prev) => ({ ...prev, [executedTicket.id]: "" }));
                            }}
                            className="flex gap-2 pt-1"
                          >
                            <input
                              type="text"
                              required
                              value={appealInputs[executedTicket.id] ?? ""}
                              onChange={(e) =>
                                setAppealInputs((prev) => ({
                                  ...prev,
                                  [executedTicket.id]: e.target.value,
                                }))
                              }
                              placeholder="Contest order / submit compliance appeal..."
                              className="flex-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 outline-none"
                            />
                            <button
                              type="submit"
                              className="rounded-lg bg-amber-500 px-2.5 py-1 font-bold text-slate-950 hover:bg-amber-400"
                            >
                              File Appeal
                            </button>
                          </form>
                        )}
                      </div>
                    )}
                  </article>
                );
              }
              const attachedProd = post.attachedProductId
                ? RETAIL_PRODUCTS.find((p) => p.id === post.attachedProductId)
                : null;
              const attachedCourse = post.attachedCourseId
                ? INITIAL_COURSES.find((c) => c.id === post.attachedCourseId)
                : null;
              const showTranslated = translatedPosts[post.id];
              const isStrictUnverified =
                countryPolicies[bricsId.country]?.filteringLevel === "Strict" && !post.verified;

              return (
                <article
                  key={post.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openCitizenSpace(post.author)}
                      className="flex items-center gap-2.5 text-left hover:opacity-90"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full mod-soft text-lg">
                        {COUNTRY_FLAGS[post.country]}
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 text-sm font-bold hover:underline">
                          <span>{post.author}</span>
                          {post.verified && (
                            <ShieldCheck
                              className="h-4 w-4 text-emerald-500"
                              aria-label="BricsID Verified"
                            />
                          )}
                          <span className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                            {post.role}
                          </span>
                          {isStrictUnverified && (
                            <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                              Strict {bricsId.country} Review
                            </span>
                          )}
                        </div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {post.handle} • {post.country} • {post.timestamp} •{" "}
                          <span className="mod-text">{post.channel}</span>
                        </div>
                      </div>
                    </button>
                    <div className="flex flex-wrap items-center gap-1.5">
                      {post.author === bricsId.fullName && (
                        <button
                          type="button"
                          onClick={() => deletePost(post.id)}
                          className="rounded-lg border border-rose-500/35 px-2 py-1 text-[11px] font-medium text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
                        >
                          Delete
                        </button>
                      )}
                      {post.aiSummary && (
                        <button
                          type="button"
                          onClick={() =>
                            setSummaryOpen((prev) => ({ ...prev, [post.id]: !prev[post.id] }))
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2 py-1 text-[11px] font-medium hover:mod-border"
                        >
                          <Sparkles className="h-3.5 w-3.5 mod-text" />
                          <span>{summaryOpen[post.id] ? "Hide Summary" : "AI Summary"}</span>
                        </button>
                      )}
                      {post.translatedContent && (
                        <button
                          type="button"
                          onClick={() =>
                            setTranslatedPosts((prev) => ({ ...prev, [post.id]: !prev[post.id] }))
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2 py-1 text-[11px] font-medium hover:mod-border"
                        >
                          <Languages className="h-3.5 w-3.5 mod-text" />
                          <span>{showTranslated ? "Original" : "AI Translate"}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed">
                    {showTranslated && post.translatedContent
                      ? post.translatedContent
                      : post.content}
                  </p>

                  {post.aiSummary && summaryOpen[post.id] && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl mod-soft px-3 py-2 text-xs mod-text">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <span>
                        <strong>BricsAI Summary:</strong> {post.aiSummary}
                      </span>
                    </div>
                  )}

                  {/* Embedded Shoppable Product */}
                  {attachedProd && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                      <div>
                        <div className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                          SHOPPABLE PRODUCT
                        </div>
                        <div className="text-sm font-semibold">{attachedProd.title}</div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {formatMoney(attachedProd.priceUSD, currency)} • {attachedProd.deliveryDays}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(attachedProd.id)}
                        className="inline-flex items-center gap-1.5 rounded-xl mod-bar px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    </div>
                  )}

                  {/* Embedded Course */}
                  {attachedCourse && (
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                      <div>
                        <div className="text-[11px] font-semibold mod-text">
                          BRICSBOOKS ACADEMY COURSE
                        </div>
                        <div className="text-sm font-semibold">{attachedCourse.title}</div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {formatMoney(attachedCourse.priceUSD, currency)} • ★ {attachedCourse.rating}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          navigateTo("courses", { selectedCourseId: attachedCourse.id })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border mod-border px-3 py-1.5 text-xs font-semibold mod-text hover:mod-soft dark:text-teal-400"
                      >
                        <GraduationCap className="h-3.5 w-3.5" />
                        <span>View Course</span>
                      </button>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
                    <button
                      type="button"
                      onClick={() => toggleLikePost(post.id)}
                      className={`inline-flex items-center gap-1.5 font-medium ${
                        post.likedByMe ? "text-rose-500" : "hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${post.likedByMe ? "fill-current" : ""}`} />
                      <span>Appreciate ({post.likes})</span>
                    </button>
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="h-4 w-4" />
                      <span>{post.comments.length} Discuss</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => echoPost(post.id)}
                      className={`inline-flex items-center gap-1.5 font-medium ${
                        echoedPosts[post.id] ? "mod-text" : "hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <Repeat2 className="h-4 w-4" />
                      <span>{echoedPosts[post.id] ? "Echoed ✓" : "Echo"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        openAiWithPrompt(`Analyze opportunities from ${post.author}'s post: "${post.content}"`)
                      }
                      className="ml-auto inline-flex items-center gap-1 mod-text hover:underline"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>Ask BricsAI</span>
                    </button>
                  </div>

                  {/* Comments */}
                  {post.comments.length > 0 && (
                    <div className="mt-3 space-y-2 border-t border-[var(--border-subtle)] pt-3">
                      {post.comments.map((c) => (
                        <div key={c.id} className="rounded-xl bg-[var(--bg-elevated)] px-3 py-2 text-xs">
                          <span className="font-semibold">
                            {COUNTRY_FLAGS[c.country]} {c.author}
                          </span>{" "}
                          <span className="text-[var(--text-secondary)]">• {c.timestamp}</span>
                          <p className="mt-0.5">{c.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      addComment(post.id, commentInputs[post.id] ?? "");
                      setCommentInputs((prev) => ({ ...prev, [post.id]: "" }));
                    }}
                    className="mt-3 flex gap-2"
                  >
                    <input
                      type="text"
                      value={commentInputs[post.id] ?? ""}
                      onChange={(e) =>
                        setCommentInputs((prev) => ({ ...prev, [post.id]: e.target.value }))
                      }
                      placeholder="Write a comment (+10 XP)..."
                      className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs outline-none focus:mod-border"
                    />
                    <button
                      type="submit"
                      className="rounded-xl bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold hover:mod-bar hover:text-white"
                    >
                      Reply
                    </button>
                  </form>
                </article>
              );
            })}
            {filteredPosts.length === 0 && (
              <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                No BricsStream posts match your current channel or search filter.
              </div>
            )}
          </div>

          {/* Right Rail: Citizens Online, Culture Poll & Live Rooms */}
          <div className="space-y-4">
            {/* Citizens Online */}
            <div className="brics-card rounded-2xl p-4">
              <h2 className="text-sm font-bold">BRICS+ Citizens Online</h2>
              <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                Say hello & build cross-cultural friendships
              </p>
              <div className="mt-3 space-y-2">
                {[
                  { id: "c1", flag: "🇧🇷", name: "Lucas Mendes", city: "São Paulo", greeting: "Olá!" },
                  { id: "c2", flag: "🇿🇦", name: "Thabo Mokoena", city: "Cape Town", greeting: "Sawubona!" },
                  { id: "c3", flag: "🇪🇬", name: "Nadia Hassan", city: "Cairo", greeting: "Ahlan!" },
                ].map((cit) => (
                  <div
                    key={cit.id}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() => openCitizenSpace(cit.name)}
                      className="text-left hover:underline"
                    >
                      <div className="font-semibold">
                        {cit.flag} {cit.name}
                      </div>
                      <div className="text-[11px] text-[var(--text-secondary)]">{cit.city}</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => waveCitizen(cit.id, cit.name, cit.greeting)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                        wavedCitizens[cit.id] ? "mod-soft" : "mod-btn"
                      }`}
                    >
                      {wavedCitizens[cit.id] ? "Connected ✓" : `Wave (${cit.greeting})`}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Harmonious Culture Poll */}
            <div className="brics-card rounded-2xl p-4">
              <h2 className="text-sm font-bold">Harmonious Culture Poll</h2>
              <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                Next BRICS+ Virtual Cultural Festival Theme?
              </p>
              <div className="mt-2.5 space-y-1.5 text-xs">
                {[
                  "Street Food & Tea Traditions",
                  "Folk Music & Live DanceJam",
                  "Language Buddy Speed-Meet",
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => voteCulturePoll(opt)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left font-medium transition ${
                      cultureVote === opt
                        ? "mod-border mod-soft font-semibold"
                        : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                    }`}
                  >
                    <span>{opt}</span>
                    {cultureVote === opt && <span>✓</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="brics-card rounded-2xl p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold">BricsMeet Live Rooms</h2>
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 px-2 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-400">
                  <Radio className="h-3 w-3" /> LIVE
                </span>
              </div>
              <div className="mt-3 space-y-2.5">
                {liveRooms.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                  >
                    <div className="text-[11px] font-semibold mod-text">
                      {r.category}
                    </div>
                    <div className="mt-0.5 text-xs font-bold">{r.title}</div>
                    <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                      {COUNTRY_FLAGS[r.hostCountry]} {r.host} • {r.viewers} watching
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveRoomId(r.id);
                        setTab("live");
                      }}
                      className="mod-btn mt-2.5 w-full rounded-lg py-1.5 text-xs font-semibold"
                    >
                      Join Live Room
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ZOOM-LIKE LIVE ROOMS */}
      {tab === "live" && activeRoom && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              {(() => {
                const q = searchQuery.toLowerCase();
                const filteredRooms = liveRooms.filter(
                  (r) =>
                    !searchQuery.trim() ||
                    r.title.toLowerCase().includes(q) ||
                    r.category.toLowerCase().includes(q) ||
                    r.host.toLowerCase().includes(q) ||
                    r.hostCountry.toLowerCase().includes(q)
                );
                if (filteredRooms.length === 0) {
                  return (
                    <span className="text-xs text-[var(--text-secondary)]">
                      No live rooms match &ldquo;{searchQuery}&rdquo; (showing active room).
                    </span>
                  );
                }
                return filteredRooms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setActiveRoomId(r.id)}
                    className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                      r.id === activeRoom.id
                        ? "mod-btn"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                    }`}
                  >
                    {COUNTRY_FLAGS[r.hostCountry]} {r.title}
                  </button>
                ));
              })()}
            </div>
            <button
              type="button"
              onClick={() => setHostRoomOpen((o) => !o)}
              className="mod-border mod-soft rounded-xl border px-3 py-1.5 text-xs font-semibold"
            >
              {hostRoomOpen ? "Close" : "+ Host Live Room"}
            </button>
          </div>

          {hostRoomOpen && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!hostRoomTitle.trim()) return;
                const newId = createLiveRoom({
                  title: hostRoomTitle,
                  category: hostRoomCat,
                });
                setActiveRoomId(newId);
                setHostRoomTitle("");
                setHostRoomOpen(false);
              }}
              className="brics-card flex flex-wrap items-end gap-3 rounded-2xl p-4 text-xs"
            >
              <div className="min-w-[200px] flex-1">
                <label className="mb-1 block font-semibold">Live Room Title</label>
                <input
                  type="text"
                  required
                  value={hostRoomTitle}
                  onChange={(e) => setHostRoomTitle(e.target.value)}
                  placeholder="e.g. India–UAE Spice & AgriTech Buyer Meet"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Category</label>
                <select
                  value={hostRoomCat}
                  onChange={(e) =>
                    setHostRoomCat(
                      e.target.value as "Trade & B2B" | "Investor Pitch" | "Tech & AI" | "Live Cohort"
                    )
                  }
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                >
                  <option value="Trade & B2B">Trade & B2B</option>
                  <option value="Investor Pitch">Investor Pitch</option>
                  <option value="Tech & AI">Tech & AI</option>
                  <option value="Live Cohort">Live Cohort</option>
                </select>
              </div>
              <button type="submit" className="mod-btn rounded-xl px-4 py-2 font-semibold">
                Go Live (+60 XP)
              </button>
            </form>
          )}

          <div className="grid gap-4 lg:grid-cols-3">
            {/* Video Grid */}
            <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-slate-950 p-4 text-white lg:col-span-2">
              <div className="mb-3 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2 py-0.5 text-[10px] font-bold">
                    LIVE • {activeRoom.viewers}
                  </span>
                  <span className="font-semibold">{activeRoom.title}</span>
                </div>
                {recording && (
                  <span className="rounded bg-rose-500/20 px-2 py-0.5 text-[11px] text-rose-300">
                    ● REC (AI Transcript On)
                  </span>
                )}
              </div>

              {screenSharing ? (
                <div className="flex h-64 flex-col items-center justify-center rounded-xl border border-teal-500/40 bg-slate-900 p-4 text-center">
                  <MonitorUp className="mb-2 h-8 w-8 text-teal-400" />
                  <div className="text-sm font-bold">You are sharing: Q4 BRICS+ Export Tariff Sheet.xlsx</div>
                  <p className="mt-1 text-xs text-slate-400">
                    AI Live Co-Pilot is extracting HS codes for participants
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {activeRoom.participants.map((p) => {
                    const isMe = p.name === bricsId.fullName;
                    const muted = isMe ? !micOn : p.muted;
                    const raised = isMe ? handRaised : p.handRaised;
                    return (
                      <div
                        key={p.id}
                        className={`relative flex h-36 flex-col justify-between rounded-xl border p-3 ${
                          p.speaking
                            ? "border-emerald-400 bg-slate-900"
                            : "border-slate-800 bg-slate-900/70"
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px]">
                            {COUNTRY_FLAGS[p.country]} {p.country}
                          </span>
                          <div className="flex items-center gap-1">
                            {raised && (
                              <span className="rounded bg-amber-500/20 px-1.5 py-0.5 text-[10px] text-amber-300">
                                ✋ Hand
                              </span>
                            )}
                            {muted ? (
                              <MicOff className="h-3.5 w-3.5 text-rose-400" />
                            ) : (
                              <Mic className="h-3.5 w-3.5 text-emerald-400" />
                            )}
                          </div>
                        </div>
                        <div className="flex items-center justify-center">
                          <div className="flex h-12 w-12 items-center justify-center rounded-full mod-bar/30 text-lg font-bold">
                            {isMe && !camOn ? "CAM OFF" : p.name[0]}
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold">
                            {p.name} {isMe && "(You)"}
                          </span>
                          <span className="text-[10px] text-slate-400">{p.role}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Zoom Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 border-t border-slate-800 pt-3">
                <button
                  type="button"
                  onClick={() => setMicOn(!micOn)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold ${
                    micOn ? "bg-slate-800 hover:bg-slate-700" : "bg-rose-600"
                  }`}
                >
                  {micOn ? <Mic className="h-4 w-4" /> : <MicOff className="h-4 w-4" />}
                  <span>{micOn ? "Mute" : "Unmute"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCamOn(!camOn)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold ${
                    camOn ? "bg-slate-800 hover:bg-slate-700" : "bg-rose-600"
                  }`}
                >
                  {camOn ? <Video className="h-4 w-4" /> : <VideoOff className="h-4 w-4" />}
                  <span>{camOn ? "Stop Video" : "Start Video"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = !screenSharing;
                    setScreenSharing(next);
                    showToast(next ? "Screen sharing started" : "Screen sharing stopped");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold ${
                    screenSharing ? "mod-bar" : "bg-slate-800 hover:bg-slate-700"
                  }`}
                >
                  <MonitorUp className="h-4 w-4" />
                  <span>{screenSharing ? "Stop Share" : "Share Screen"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setHandRaised(!handRaised)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold ${
                    handRaised ? "bg-amber-600" : "bg-slate-800 hover:bg-slate-700"
                  }`}
                >
                  <Hand className="h-4 w-4" />
                  <span>{handRaised ? "Lower Hand" : "Raise Hand"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = !recording;
                    setRecording(next);
                    showToast(next ? "AI Transcript & Recording started" : "Recording saved to BricsStream");
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold ${
                    recording ? "bg-rose-600" : "bg-slate-800 hover:bg-slate-700"
                  }`}
                >
                  <Radio className="h-4 w-4" />
                  <span>{recording ? "Stop Rec" : "Record"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    showToast(`Copied BricsMeet invite for "${activeRoom.title}"!`);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-3 py-2 text-xs font-semibold hover:bg-slate-700"
                >
                  <Globe className="h-4 w-4 text-sky-400" />
                  <span>Copy Invite</span>
                </button>
              </div>
            </div>

            {/* AI Live Captions & Room Chat */}
            <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold mod-text">
                  <Languages className="h-4 w-4" />
                  <span>AI Live Captions & Auto-Translator</span>
                </div>
                <div className="mt-2 space-y-2">
                  {activeRoom.captions.map((cap, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between font-semibold">
                        <span>{cap.speaker}</span>
                        <span className="rounded mod-soft px-1.5 py-0.5 text-[10px] mod-text">
                          {cap.lang}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[var(--text-secondary)]">{cap.original}</p>
                      <p className="mt-1 font-medium">{cap.translated}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-1 flex-col border-t border-[var(--border-subtle)] pt-3">
                <div className="mb-2 text-xs font-bold">Live Room Chat</div>
                <div className="flex-1 space-y-2 overflow-y-auto text-xs">
                  {currentRoomMessages.length === 0 ? (
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      No messages yet in this room. Say hello!
                    </div>
                  ) : (
                    currentRoomMessages.map((m) => (
                      <div key={m.id} className="rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1.5">
                        <span className="font-semibold">{m.sender}: </span>
                        <span>{m.text}</span>
                      </div>
                    ))
                  )}
                </div>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!liveChatInput.trim()) return;
                    const roomId = activeRoom.id;
                    const senderName = `${bricsId.fullName.split(" ")[0]} (You)`;
                    setLiveMessagesByRoom((prev) => ({
                      ...prev,
                      [roomId]: [
                        ...(prev[roomId] ?? []),
                        { id: `lm-${Date.now()}`, sender: senderName, text: liveChatInput.trim() },
                      ],
                    }));
                    setLiveChatInput("");
                  }}
                  className="mt-2 flex gap-2"
                >
                  <input
                    type="text"
                    value={liveChatInput}
                    onChange={(e) => setLiveChatInput(e.target.value)}
                    placeholder="Send message to room..."
                    className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl mod-bar px-3 py-1.5 text-xs font-semibold text-white"
                    aria-label="Send live chat"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
                <button
                  type="button"
                  onClick={() => {
                    createPost(
                      `[BricsMeet Summary] "${activeRoom.title}" hosted by ${activeRoom.host} (${activeRoom.viewers} watching) — Key takeaway: ${activeRoom.captions[0]?.translated ?? "Cross-border BRICS+ collaboration active."}`,
                      "#CrossBorderTrade"
                    );
                    awardXP(20);
                  }}
                  className="mod-border mod-soft mt-2.5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border py-1.5 text-[11px] font-semibold"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Publish AI Meeting Notes to BricsStream (+20 XP)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: UNIFIED MESSAGING / TRADE CHAT */}
      {tab === "chat" && activeChat && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
            <h2 className="px-2 text-xs font-bold uppercase text-[var(--text-secondary)]">
              Conversations
            </h2>
            {(() => {
              const q = searchQuery.toLowerCase();
              const filteredChats = chats.filter(
                (c) =>
                  !searchQuery.trim() ||
                  c.contactName.toLowerCase().includes(q) ||
                  c.country.toLowerCase().includes(q) ||
                  c.contactRole.toLowerCase().includes(q)
              );
              if (filteredChats.length === 0) {
                return (
                  <p className="px-2 py-4 text-center text-xs text-[var(--text-secondary)]">
                    No conversations match your search.
                  </p>
                );
              }
              return filteredChats.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setActiveChatId(c.id);
                    markChatRead(c.id);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl p-3 text-left transition ${
                    c.id === activeChat.id
                      ? "mod-btn"
                      : "hover:bg-[var(--bg-elevated)]"
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold">
                      {COUNTRY_FLAGS[c.country]} {c.contactName}
                    </div>
                    <div
                      className={`text-[11px] ${
                        c.id === activeChat.id ? "text-teal-100" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {c.contactRole}
                    </div>
                  </div>
                  {c.unread > 0 && (
                    <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[10px] font-bold text-white">
                      {c.unread}
                    </span>
                  )}
                </button>
              ));
            })()}
          </div>

          <div className="flex h-[460px] flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 lg:col-span-2">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <div>
                <div className="flex items-center gap-1.5 text-sm font-bold">
                  <span>
                    {COUNTRY_FLAGS[activeChat.country]} {activeChat.contactName}
                  </span>
                  {activeChat.verified && <ShieldCheck className="h-4 w-4 text-emerald-500" />}
                </div>
                <div className="text-xs text-[var(--text-secondary)]">{activeChat.contactRole}</div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const quickAmt = Math.max(10, Math.round(12 * FX_RATES[currency]));
                    sendP2P(activeChat.contactName, quickAmt, currency);
                  }}
                  className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  Quick Pay ({Math.max(10, Math.round(12 * FX_RATES[currency])).toLocaleString()} {currency})
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setChatInput(
                      "Confirmed! Please share the BricsPay Escrow invoice with CIF Mumbai terms."
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-xl border mod-border mod-soft px-2.5 py-1.5 text-xs font-semibold mod-text"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AI Smart Reply</span>
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto py-4">
              {activeChat.messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === "me" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-xs ${
                      m.sender === "me"
                        ? "mod-btn"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.translatedText && (
                      <p className="mt-1.5 border-t border-[var(--border-subtle)] pt-1.5 text-[11px] opacity-85">
                        <strong>AI Translation:</strong> {m.translatedText}
                      </p>
                    )}
                  </div>
                  <span className="mt-1 text-[10px] text-[var(--text-secondary)]">{m.time}</span>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage(activeChat.id, chatInput);
                setChatInput("");
              }}
              className="flex gap-2 border-t border-[var(--border-subtle)] pt-3"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type a message (auto-translated for recipient)..."
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs outline-none focus:mod-border"
              />
              <button
                type="submit"
                className="mod-btn rounded-xl px-4 py-2 text-xs font-semibold"
              >
                Send
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 4: BRICSCREATORS (INFLUENCERS: REELS, VIDEOS, THREADS) */}
      {tab === "creators" && (() => {
        const creators = [
          ...customCreators,
          {
            id: "cr-1",
            name: "Ananya Verma",
            handle: "@ananya_tech",
            country: "India" as const,
            format: "Video" as const,
            followers: "420K",
            aiAuthScore: 96,
            title: "Inside Shenzhen's Solar Factory & How Indian SMEs Import Zero-USD",
            duration: "14:20",
            dubs: "AI Dubbed: HI • EN • ZH • PT • RU • AR",
            tipBase: 2,
            affiliateProdId: "b2c-1",
          },
          {
            id: "cr-2",
            name: "Rafael Costa",
            handle: "@rafael_rio",
            country: "Brazil" as const,
            format: "Short Reel" as const,
            followers: "1.1M",
            aiAuthScore: 94,
            title: "60-Sec Street Coffee & Samba Tour in Rio — Paying Everything via BricsPay QR!",
            duration: "0:58",
            dubs: "AI Dubbed: PT • EN • HI • ZH",
            tipBase: 1,
            affiliateProdId: "b2c-2",
          },
          {
            id: "cr-3",
            name: "Lina Zhang",
            handle: "@lina_shenzhen",
            country: "China" as const,
            format: "Micro-Thread" as const,
            followers: "285K",
            aiAuthScore: 95,
            title: "Thread: 5 High-Margin CleanTech Products Trending Across India, UAE & South Africa in 2027 🧵",
            duration: "3 min read",
            dubs: "AI Auto-Translated: 6 Languages",
            tipBase: 2,
            affiliateProdId: "b2c-5",
          },
        ].filter((c) => {
          const matchFmt = creatorFormat === "All" || c.format === creatorFormat;
          const q = searchQuery.toLowerCase();
          const matchSearch =
            !searchQuery.trim() ||
            c.title.toLowerCase().includes(q) ||
            c.name.toLowerCase().includes(q) ||
            c.country.toLowerCase().includes(q) ||
            c.handle.toLowerCase().includes(q);
          return matchFmt && matchSearch;
        });

        return (
          <div className="space-y-4">
            <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
              <div>
                <h2 className="text-sm font-bold">
                  BricsCreators — Reels, Long Videos & Micro-Threads
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Influencer hub with AI 6-language dubbing, shoppable affiliate tags & instant local-currency fan tips
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCreatorStudioOpen((o) => !o)}
                  className="mod-btn rounded-xl px-3 py-1.5 text-xs font-semibold"
                >
                  {creatorStudioOpen ? "Close Studio" : "+ Post Reel / Thread"}
                </button>
                <div className="flex flex-wrap gap-1.5">
                  {(["All", "Short Reel", "Video", "Micro-Thread"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setCreatorFormat(fmt)}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        creatorFormat === fmt
                          ? "mod-btn"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {creatorStudioOpen && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!creatorTitle.trim()) return;
                  setCustomCreators((prev) => [
                    {
                      id: `cr-u-${Date.now()}`,
                      name: bricsId.fullName,
                      handle: `@${bricsId.fullName.toLowerCase().replace(/\s+/g, "_")}`,
                      country: bricsId.country,
                      format: creatorNewFmt,
                      followers: "1.2K",
                      aiAuthScore: bricsId.kycStatus === "Verified" ? 95 : 82,
                      title: creatorTitle.trim(),
                      duration: creatorNewFmt === "Short Reel" ? "0:45" : creatorNewFmt === "Video" ? "8:15" : "2 min read",
                      dubs: "AI Auto-Dubbed: 6 BRICS+ Languages",
                      tipBase: 2,
                      affiliateProdId: "b2c-1",
                    },
                    ...prev,
                  ]);
                  awardXP(40);
                  showToast(`Published ${creatorNewFmt} to BricsCreators (+40 XP)!`);
                  setCreatorTitle("");
                  setCreatorStudioOpen(false);
                }}
                className="brics-card flex flex-wrap items-end gap-3 rounded-2xl p-4 text-xs"
              >
                <div className="min-w-[200px] flex-1">
                  <label className="mb-1 block font-semibold">Reel / Video / Thread Headline</label>
                  <input
                    type="text"
                    required
                    value={creatorTitle}
                    onChange={(e) => setCreatorTitle(e.target.value)}
                    placeholder="e.g. 60-Sec Tour of Pune EV Battery Lab & Local Trade!"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Format</label>
                  <select
                    value={creatorNewFmt}
                    onChange={(e) =>
                      setCreatorNewFmt(e.target.value as "Short Reel" | "Video" | "Micro-Thread")
                    }
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  >
                    <option value="Short Reel">Short Reel</option>
                    <option value="Video">Video</option>
                    <option value="Micro-Thread">Micro-Thread</option>
                  </select>
                </div>
                <button type="submit" className="mod-btn rounded-xl px-4 py-2 font-semibold">
                  Publish (+40 XP)
                </button>
              </form>
            )}

            {creators.length === 0 ? (
              <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                No BricsCreators reels, videos, or threads match your current filter.
              </div>
            ) : (
            <div className="grid gap-4 lg:grid-cols-3">
              {creators.map((cr) => {
                const isFollowing = Boolean(followedCreators[cr.id]);
                const alreadyRewarded = Boolean(rewardedCreatorIds[cr.id]);
                const linkedProd = RETAIL_PRODUCTS.find((p) => p.id === cr.affiliateProdId);
                return (
                <div key={cr.id} className="brics-card flex flex-col justify-between rounded-2xl p-4">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="mod-soft rounded-lg px-2 py-0.5 font-bold">
                        {cr.format} • {cr.duration}
                      </span>
                      <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        AI Auth: {cr.aiAuthScore}%
                      </span>
                    </div>

                    <div className="mt-3 flex h-32 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-slate-900 via-sky-950 to-indigo-950 p-3 text-center text-white">
                      <Video className="mb-1.5 h-7 w-7 text-sky-300" />
                      <div className="line-clamp-2 text-xs font-bold">{cr.title}</div>
                    </div>

                    <div className="mt-3 flex items-center justify-between text-xs">
                      <div>
                        <span className="font-bold">
                          {COUNTRY_FLAGS[cr.country]} {cr.name}
                        </span>{" "}
                        <span className="text-[var(--text-secondary)]">{cr.handle}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setFollowedCreators((prev) => ({ ...prev, [cr.id]: !isFollowing }));
                          if (!isFollowing && !alreadyRewarded) {
                            setRewardedCreatorIds((prev) => ({ ...prev, [cr.id]: true }));
                            awardXP(10);
                            showToast(`Following ${cr.name} (+10 XP)`);
                          } else {
                            showToast(
                              isFollowing ? `Unfollowed ${cr.name}` : `Following ${cr.name}`
                            );
                          }
                        }}
                        className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold ${
                          isFollowing ? "mod-soft" : "border border-[var(--border-subtle)]"
                        }`}
                      >
                        {isFollowing ? "Following ✓" : `+ Follow (${cr.followers})`}
                      </button>
                    </div>

                    <div className="mod-text mt-1.5 text-[11px] font-medium">{cr.dubs}</div>
                  </div>

                  <div className="mt-4 flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        bookLifeServiceWithWallet(`Creator Tip: ${cr.name}`, cr.tipBase, 20)
                      }
                      className="mod-btn flex-1 rounded-xl py-2 text-xs font-semibold"
                    >
                      Tip {formatMoney(cr.tipBase, currency)} (+20 XP)
                    </button>
                    <button
                      type="button"
                      title={linkedProd ? `Add ${linkedProd.title} to Cart` : "Add linked product"}
                      onClick={() => addToCart(cr.affiliateProdId)}
                      className="rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold hover:mod-border"
                    >
                      {linkedProd ? `Shop: ${linkedProd.title.split(" ")[0]}` : "Shop Tag"}
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
            )}
          </div>
        );
      })()}
    </div>
  );
}
