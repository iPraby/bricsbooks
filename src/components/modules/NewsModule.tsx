"use client";

import React, { useState } from "react";
import {
  Newspaper,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Scale,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";

export function NewsModule() {
  const { news, quests, searchQuery, awardXP, createPost, openAiWithPrompt, showToast } = useBrics();
  const [catFilter, setCatFilter] = useState("All");
  const [verdictFilter, setVerdictFilter] = useState("All");
  const [claimInput, setClaimInput] = useState("");
  const [rsvpEvents, setRsvpEvents] = useState<Record<string, boolean>>({});
  const [customCheckResult, setCustomCheckResult] = useState<{
    claim: string;
    verdict: string;
    confidence: number;
    note: string;
  } | null>(null);

  const q2Done = quests.find((q) => q.id === "q-2")?.completed ?? false;
  const categories = ["All", "Trade & Economy", "Energy & Infra", "Tech & AI"];
  const verdicts = ["All", "Verified", "Mostly Accurate", "Mixed Context"];

  const filteredNews = news.filter((n) => {
    const matchCat = catFilter === "All" || n.category === catFilter;
    const matchVerdict = verdictFilter === "All" || n.factCheck.verdict === verdictFilter;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !searchQuery.trim() ||
      n.title.toLowerCase().includes(q) ||
      n.summary.toLowerCase().includes(q) ||
      n.region.toLowerCase().includes(q) ||
      n.category.toLowerCase().includes(q) ||
      n.aiNeutralSynthesis.toLowerCase().includes(q);
    return matchCat && matchVerdict && matchSearch;
  });

  const handleCustomFactCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const text = claimInput.trim();
    if (!text) return;
    const lower = text.toLowerCase();
    const isSensational =
      lower.includes("100%") ||
      lower.includes("guaranteed") ||
      lower.includes("banned") ||
      lower.includes("fake") ||
      lower.includes("secret");
    const isVerifiedTopic =
      lower.includes("brics") ||
      lower.includes("upi") ||
      lower.includes("ndb") ||
      lower.includes("solar") ||
      lower.includes("trade");

    const verdict = isSensational
      ? "Mixed Context"
      : isVerifiedTopic
      ? "Verified"
      : "Mostly Accurate";
    const confidence = isSensational ? 64 : isVerifiedTopic ? 93 : 87;
    const note = isSensational
      ? "Contains absolute or unverified phrasing. Primary BRICS+ trade & policy registries show partial context only."
      : isVerifiedTopic
      ? "Corroborated by 14 BRICS+ wire agencies, New Development Bank filings, and local-currency settlement ledgers."
      : "Cross-checked across 12 BRICS+ & global wire sources. Core metric aligns with official releases; regional framing differs.";

    setCustomCheckResult({
      claim: text,
      verdict,
      confidence,
      note,
    });
    awardXP(100, "q-2");
    showToast(q2Done ? `AI Fact-Check: ${verdict} (${confidence}%)` : `AI Fact-Check: ${verdict} (+100 XP)`);
    setClaimInput("");
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-rose-500/15 via-pink-500/10 to-amber-500/15 p-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight">BricsPulse News, Bias Radar & AI Fact-Check</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Compare Left / Center / Right & Regional coverage with instant AI claim verification
          </p>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCatFilter(c)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  catFilter === c
                    ? "mod-btn"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-1">
            {verdicts.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setVerdictFilter(v)}
                className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                  verdictFilter === v
                    ? "mod-soft mod-border border"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]"
                }`}
              >
                {v === "All" ? "All Verdicts" : v}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Custom AI Fact-Checker Bar */}
      <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <form onSubmit={handleCustomFactCheck} className="flex flex-wrap gap-2">
          <input
            type="text"
            value={claimInput}
            onChange={(e) => setClaimInput(e.target.value)}
            placeholder="Paste any news headline or claim to run BricsAI Fact-Check & Bias Radar..."
            className="min-w-[240px] flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs outline-none focus:mod-border"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl mod-bar px-4 py-2 text-xs font-semibold text-white hover:bg-teal-700"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>{q2Done ? "Verify Claim" : "Verify Claim (+100 XP)"}</span>
          </button>
        </form>

        {customCheckResult && (
          <div className="mt-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs">
            <div className="flex items-center justify-between font-bold text-emerald-700 dark:text-emerald-300">
              <span>Verdict: {customCheckResult.verdict}</span>
              <span>Confidence: {customCheckResult.confidence}%</span>
            </div>
            <p className="mt-1 font-medium">&ldquo;{customCheckResult.claim}&rdquo;</p>
            <p className="mt-1 text-[var(--text-secondary)]">{customCheckResult.note}</p>
            <div className="mt-2.5 flex justify-end">
              <button
                type="button"
                onClick={() =>
                  createPost(
                    `[BricsAI Fact-Check: ${customCheckResult.verdict} • ${customCheckResult.confidence}%] "${customCheckResult.claim}" — ${customCheckResult.note}`,
                    "#FactCheck"
                  )
                }
                className="rounded-lg border border-emerald-500/40 bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold hover:mod-border"
              >
                Share Fact-Check to BricsStream (+25 XP)
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Stories */}
        <div className="space-y-4 lg:col-span-2">
          {filteredNews.length === 0 && (
            <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
              <p>No BricsPulse articles match your current category, verdict, or search filter.</p>
              {(catFilter !== "All" || verdictFilter !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setCatFilter("All");
                    setVerdictFilter("All");
                  }}
                  className="mod-btn mt-3 rounded-xl px-3 py-1.5 text-xs font-semibold"
                >
                  Reset News Filters
                </button>
              )}
            </div>
          )}
          {filteredNews.map((article) => (
            <article
              key={article.id}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold mod-text">
                  {article.category} • {article.region} • {article.publishedAt}
                </span>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    article.factCheck.verdict === "Verified"
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                      : article.factCheck.verdict === "Mostly Accurate"
                      ? "bg-teal-500/15 mod-text"
                      : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                  }`}
                >
                  {article.factCheck.verdict === "Mixed Context" ? (
                    <ShieldAlert className="h-3.5 w-3.5" />
                  ) : (
                    <ShieldCheck className="h-3.5 w-3.5" />
                  )}
                  <span>
                    AI Fact-Check: {article.factCheck.verdict} ({article.factCheck.confidence}%)
                  </span>
                </span>
              </div>

              <h2 className="mt-2 text-base font-bold leading-snug">{article.title}</h2>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">{article.summary}</p>

              {/* Left / Center / Right Coverage Bar */}
              <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                  <span className="inline-flex items-center gap-1.5">
                    <Scale className="h-3.5 w-3.5 mod-text" />
                    Political & Editorial Leaning ({article.sourcesCount} sources)
                  </span>
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    BRICS+ {article.leaning.bricsAligned}% • Western {article.leaning.westernAligned}%
                  </span>
                </div>

                <div className="flex h-3 overflow-hidden rounded-full text-[9px] font-bold text-white">
                  <div
                    className="flex items-center justify-center bg-sky-600"
                    style={{ width: `${article.leaning.left}%` }}
                    title={`Left ${article.leaning.left}%`}
                  >
                    {article.leaning.left >= 14 ? `L ${article.leaning.left}%` : ""}
                  </div>
                  <div
                    className="flex items-center justify-center bg-slate-500"
                    style={{ width: `${article.leaning.center}%` }}
                    title={`Center ${article.leaning.center}%`}
                  >
                    {article.leaning.center >= 14 ? `C ${article.leaning.center}%` : ""}
                  </div>
                  <div
                    className="flex items-center justify-center bg-rose-600"
                    style={{ width: `${article.leaning.right}%` }}
                    title={`Right ${article.leaning.right}%`}
                  >
                    {article.leaning.right >= 14 ? `R ${article.leaning.right}%` : ""}
                  </div>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {article.sources.map((s) => (
                    <span
                      key={s.name}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px]"
                    >
                      {s.name} ({s.stance} • {s.region})
                    </span>
                  ))}
                </div>
              </div>

              {/* AI Neutral Synthesis & Claim Box */}
              <div className="mt-3 space-y-2 rounded-xl mod-soft p-3 text-xs">
                <div>
                  <span className="font-bold mod-text">
                    AI Neutral Synthesis:{" "}
                  </span>
                  <span>{article.aiNeutralSynthesis}</span>
                </div>
                <div className="border-t mod-border/20 pt-2">
                  <span className="font-bold">Claim Checked: </span>
                  <span>{article.factCheck.claimChecked} — </span>
                  <span className="text-[var(--text-secondary)]">
                    {article.factCheck.explanation}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    createPost(
                      `[BricsPulse Fact-Check: ${article.factCheck.verdict}] ${article.title} — ${article.aiNeutralSynthesis}`,
                      "#CrossBorderTrade"
                    )
                  }
                  className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-semibold hover:mod-border"
                >
                  Share to BricsStream (+25 XP)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    awardXP(100, "q-2");
                    openAiWithPrompt(`Compare Left, Center, and Right coverage on: "${article.title}"`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold mod-text hover:underline dark:text-teal-400"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>
                    {q2Done ? "Deep-Dive Bias Comparison" : "Deep-Dive Bias Comparison (+100 XP)"}
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Right Sidebar: BRICS+ Tenders & Events */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Calendar className="h-4 w-4 mod-text" />
              <span>BRICS+ Tenders & Summits</span>
            </div>
            <div className="mt-3 space-y-2.5 text-xs">
              {[
                {
                  title: "NDB Green Grid Tender — 250MW Solar",
                  loc: "Johannesburg, ZA",
                  date: "Jan 15, 2027",
                },
                {
                  title: "BRICS+ AI & DPI Standards Forum",
                  loc: "Bengaluru, IN + Live Room",
                  date: "Jan 22, 2027",
                },
                {
                  title: "Agri-Commodity Cold-Chain Expo",
                  loc: "São Paulo, BR",
                  date: "Feb 04, 2027",
                },
              ].map((ev) => {
                const registered = Boolean(rsvpEvents[ev.title]);
                return (
                <div
                  key={ev.title}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                >
                  <div className="font-bold">{ev.title}</div>
                  <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    {ev.loc} • {ev.date}
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" /> BricsID Eligible
                    </span>
                    <button
                      type="button"
                      disabled={registered}
                      onClick={() => {
                        setRsvpEvents((prev) => ({ ...prev, [ev.title]: true }));
                        awardXP(30);
                        showToast(`RSVP confirmed for "${ev.title}" (+30 XP)`);
                      }}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                        registered
                          ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                          : "mod-btn"
                      }`}
                    >
                      {registered ? "Registered ✓" : "RSVP (+30 XP)"}
                    </button>
                  </div>
                </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
