"use client";

import React, { useState } from "react";
import {
  Briefcase,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
  CheckCircle2,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS, formatMoney } from "@/data/mockData";

export function InvestorsModule() {
  const {
    deals,
    currency,
    searchQuery,
    expressInvestorInterest,
    navigateTo,
    openAiWithPrompt,
  } = useBrics();

  const [sectorFilter, setSectorFilter] = useState("All");
  const sectors = ["All", "Fintech", "CleanTech", "AgriTech & Climate"];

  const filteredDeals = deals.filter((d) => {
    const matchSector = sectorFilter === "All" || d.sector === sectorFilter;
    const matchSearch =
      !searchQuery.trim() ||
      d.startupName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSector && matchSearch;
  });

  return (
    <div className="space-y-5">
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-cyan-500/15 p-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight">BricsVentures Stakeholders & Investors Hub</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Connect founders, angels, and sovereign funds with AI due-diligence & BricsID-verified Deal Rooms
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {sectors.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSectorFilter(s)}
              className={`rounded-full px-3 py-1 text-xs font-medium ${
                sectorFilter === s
                  ? "mod-btn"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filteredDeals.length === 0 ? (
        <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
          No BricsVentures deals match your current sector or search filter.
        </div>
      ) : (
      <div className="grid gap-4 lg:grid-cols-3">
        {filteredDeals.map((deal) => {
          const pct = Math.min(100, Math.round((deal.committedUSD / deal.askUSD) * 100));
          return (
            <div
              key={deal.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="rounded-lg bg-[var(--bg-elevated)] px-2 py-0.5 font-medium">
                    {COUNTRY_FLAGS[deal.country]} {deal.country} • {deal.stage}
                  </span>
                  <span className="rounded-lg mod-soft px-2 py-0.5 font-bold mod-text">
                    AI Score: {deal.aiDueDiligenceScore}/100
                  </span>
                </div>

                <h2 className="mt-3 text-base font-bold">{deal.startupName}</h2>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{deal.tagline}</p>

                <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                  <span className="font-semibold">{deal.founder}</span>
                  {deal.verified && <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />}
                  <span className="text-[var(--text-secondary)]">• {deal.sector}</span>
                </div>

                {/* Funding Progress */}
                <div className="mt-4">
                  <div className="flex justify-between text-xs font-semibold">
                    <span>{formatMoney(deal.committedUSD, currency)} committed</span>
                    <span className="text-[var(--text-secondary)]">
                      of {formatMoney(deal.askUSD, currency)} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                    <div
                      className="h-full rounded-full mod-bar transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    Min Ticket: {formatMoney(deal.minTicketUSD, currency)}
                  </div>
                </div>

                <div className="mt-3 rounded-xl mod-soft p-2.5 text-[11px] mod-text">
                  <strong>AI Due-Diligence:</strong> {deal.aiRiskNote}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  disabled={deal.interestedByMe}
                  onClick={() => expressInvestorInterest(deal.id, deal.minTicketUSD)}
                  className={`inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold ${
                    deal.interestedByMe
                      ? "bg-emerald-600/15 text-emerald-700 dark:text-emerald-300"
                      : "mod-btn"
                  }`}
                >
                  {deal.interestedByMe ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>Interest Committed (+80 XP)</span>
                    </>
                  ) : (
                    <>
                      <TrendingUp className="h-4 w-4" />
                      <span>
                        Soft-Commit {formatMoney(deal.minTicketUSD, currency)} (+80 XP)
                      </span>
                    </>
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => navigateTo("social", { socialTab: "live" })}
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] py-1.5 text-xs font-semibold hover:mod-border"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>Pitch Room</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openAiWithPrompt(
                        `Run deep-dive AI due diligence on ${deal.startupName} (${deal.country}, ${deal.sector})`
                      )
                    }
                    className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] py-1.5 text-xs font-semibold hover:mod-border"
                  >
                    <Sparkles className="h-3.5 w-3.5 mod-text" />
                    <span>AI Memo</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      )}
    </div>
  );
}
