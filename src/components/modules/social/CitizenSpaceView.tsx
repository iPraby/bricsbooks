"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  Globe,
  Heart,
  MapPin,
  Pencil,
  ShieldCheck,
  UserCheck,
  UserPlus,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS } from "@/data/mockData";
import { BricsCountry } from "@/types/brics";
import { CitizenAvatar } from "@/components/visuals/BricsVisuals";

export interface CitizenProfileInfo {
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

export const CITIZEN_DIRECTORY: Record<string, CitizenProfileInfo> = {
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

export function CitizenSpaceView({
  citizenName,
  onBack,
  onOpenCitizen,
}: {
  citizenName: string;
  onBack: () => void;
  onOpenCitizen: (name: string) => void;
}) {
  const {
    posts,
    createPost,
    deletePost,
    toggleLikePost,
    addComment,
    toggleJoinCircle,
    openChatWithCitizen,
    circleJoined,
    bricsId,
    takedownTickets,
    citizenProfileMeta,
    updateCitizenProfileMeta,
  } = useBrics();

  const [spaceTab, setSpaceTab] = useState<"moments" | "roots" | "circle">("moments");
  const [newPostText, setNewPostText] = useState("");
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState(false);

  const baseProfile: CitizenProfileInfo = CITIZEN_DIRECTORY[citizenName] ?? {
    name: citizenName,
    handle: `@${citizenName.toLowerCase().replace(/\s+/g, "_")}`,
    country: bricsId.country,
    city: "BRICS+ Hub",
    role: "BRICS+ Citizen",
    verified: true,
    bio: "Connecting across BRICS+ nations for culture, learning, and local-currency trade.",
    languages: ["English"],
    circleCount: 95,
    interests: ["Cultural Exchange", "Community"],
  };

  const isMe = baseProfile.name === bricsId.fullName;
  const profile: CitizenProfileInfo = isMe
    ? {
        ...baseProfile,
        city: citizenProfileMeta.city || baseProfile.city,
        bio: citizenProfileMeta.bio || baseProfile.bio,
        languages:
          citizenProfileMeta.languages.length > 0
            ? citizenProfileMeta.languages
            : baseProfile.languages,
        interests:
          citizenProfileMeta.interests.length > 0
            ? citizenProfileMeta.interests
            : baseProfile.interests,
      }
    : baseProfile;

  const [editCity, setEditCity] = useState(profile.city);
  const [editBio, setEditBio] = useState(profile.bio);
  const [editLanguages, setEditLanguages] = useState(profile.languages.join(", "));
  const [editInterests, setEditInterests] = useState(profile.interests.join(", "));

  const inCircle = circleJoined[profile.name];
  const citizenPosts = posts.filter((p) => p.author === profile.name);
  const circleConnections = Object.values(CITIZEN_DIRECTORY).filter(
    (c) => c.name !== profile.name
  );

  const startEdit = () => {
    setEditCity(profile.city);
    setEditBio(profile.bio);
    setEditLanguages(profile.languages.join(", "));
    setEditInterests(profile.interests.join(", "));
    setEditing(true);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    updateCitizenProfileMeta({
      city: editCity.trim() || baseProfile.city,
      bio: editBio.trim() || baseProfile.bio,
      languages: editLanguages
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      interests: editInterests
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    });
    setEditing(false);
  };

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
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
              <div className="rounded-full bg-[var(--bg-surface)] p-1 shadow-md">
                <CitizenAvatar
                  name={profile.name}
                  country={profile.country}
                  verified={profile.verified}
                  size="lg"
                />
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

            {isMe ? (
              <button
                type="button"
                onClick={() => (editing ? setEditing(false) : startEdit())}
                className="mod-border mod-soft inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold"
              >
                <Pencil className="h-3.5 w-3.5" />
                <span>{editing ? "Cancel Edit" : "Edit Profile"}</span>
              </button>
            ) : (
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

          {editing && isMe ? (
            <form
              onSubmit={saveEdit}
              className="mt-4 grid gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-xs sm:grid-cols-2"
            >
              <div>
                <label className="mb-1 block font-semibold">City / Hub</label>
                <input
                  type="text"
                  value={editCity}
                  onChange={(e) => setEditCity(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Languages (comma-separated)</label>
                <input
                  type="text"
                  value={editLanguages}
                  onChange={(e) => setEditLanguages(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-semibold">Bio</label>
                <textarea
                  rows={2}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 outline-none"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1 block font-semibold">Interests (comma-separated)</label>
                <input
                  type="text"
                  value={editInterests}
                  onChange={(e) => setEditInterests(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 outline-none"
                />
              </div>
              <div className="flex justify-end gap-2 sm:col-span-2">
                <button
                  type="button"
                  onClick={() => setEditing(false)}
                  className="rounded-xl border border-[var(--border-subtle)] px-3 py-1.5 font-semibold"
                >
                  Cancel
                </button>
                <button type="submit" className="mod-btn rounded-xl px-4 py-1.5 font-semibold">
                  Save Profile
                </button>
              </div>
            </form>
          ) : (
            <>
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
            </>
          )}

          {/* Citizen Space Tabs */}
          <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs font-semibold">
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
        <div className="brics-card grid gap-4 rounded-2xl p-5 text-xs sm:grid-cols-2">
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
              onClick={() => onOpenCitizen(c.name)}
              className="brics-card flex items-center gap-3 rounded-2xl p-3.5 text-start hover:mod-border"
            >
              <CitizenAvatar name={c.name} country={c.country} verified={c.verified} size="md" />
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
}
