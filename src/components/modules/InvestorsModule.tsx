"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
  CheckCircle2,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS, FX_RATES, formatMoney } from "@/data/mockData";
import { VenturesPortfolioChart } from "@/components/visuals/BricsVisuals";

export function InvestorsModule() {
  const {
    deals,
    currency,
    searchQuery,
    expressInvestorInterest,
    submitStartupPitch,
    navigateTo,
    openAiWithPrompt,
  } = useBrics();

  const [sectorFilter, setSectorFilter] = useState("All");
  const [committedOnly, setCommittedOnly] = useState(false);
  const [ticketMultipliers, setTicketMultipliers] = useState<Record<string, number>>({});
  const [pitchOpen, setPitchOpen] = useState(false);
  const [pitchName, setPitchName] = useState("");
  const [pitchTagline, setPitchTagline] = useState("");
  const [pitchSector, setPitchSector] = useState("Fintech");
  const [pitchStage, setPitchStage] = useState<"Seed" | "Series A" | "Series B" | "Infra Bond">("Seed");
  const [pitchAskLocal, setPitchAskLocal] = useState(() => Math.round(60000 * FX_RATES[currency]));
  const [pitchMinLocal, setPitchMinLocal] = useState(() => Math.round(3000 * FX_RATES[currency]));

  const prevCurrencyRef = useRef(currency);
  useEffect(() => {
    const prev = prevCurrencyRef.current;
    if (prev !== currency) {
      const ratio = FX_RATES[currency] / FX_RATES[prev];
      setPitchAskLocal((v) => Math.max(10000, Math.round(v * ratio)));
      setPitchMinLocal((v) => Math.max(1000, Math.round(v * ratio)));
      prevCurrencyRef.current = currency;
    }
  }, [currency]);

  const sectors = ["All", "Fintech", "CleanTech", "AgriTech & Climate"];

  const filteredDeals = deals.filter((d) => {
    const matchSector = sectorFilter === "All" || d.sector === sectorFilter;
    const matchCommitted = !committedOnly || Boolean(d.interestedByMe);
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !searchQuery.trim() ||
      d.startupName.toLowerCase().includes(q) ||
      d.tagline.toLowerCase().includes(q) ||
      d.founder.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q) ||
      d.sector.toLowerCase().includes(q);
    return matchSector && matchCommitted && matchSearch;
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
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setPitchOpen((o) => !o)}
            className="mod-btn rounded-xl px-3 py-1.5 text-xs font-semibold"
          >
            {pitchOpen ? "Close Pitch Form" : "+ Pitch Your Startup"}
          </button>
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
            <button
              type="button"
              onClick={() => setCommittedOnly((v) => !v)}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                committedOnly
                  ? "bg-emerald-600 text-white"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
              }`}
            >
              {committedOnly ? "My Commits ✓" : "My Commits"}
            </button>
          </div>
        </div>
      </div>

      {pitchOpen && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submitStartupPitch({
              startupName: pitchName,
              tagline: pitchTagline,
              sector: pitchSector,
              stage: pitchStage,
              askLocal: pitchAskLocal,
              minTicketLocal: Math.min(pitchMinLocal, pitchAskLocal),
            });
            setPitchName("");
            setPitchTagline("");
            setPitchOpen(false);
          }}
          className="brics-card grid gap-3 rounded-2xl p-5 text-xs sm:grid-cols-2 lg:grid-cols-3"
        >
          <div>
            <label className="mb-1 block font-semibold">Startup Name</label>
            <input
              type="text"
              required
              value={pitchName}
              onChange={(e) => setPitchName(e.target.value)}
              placeholder="e.g. BharatGrid EV"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
            />
          </div>
          <div className="lg:col-span-2">
            <label className="mb-1 block font-semibold">One-Line Pitch</label>
            <input
              type="text"
              required
              value={pitchTagline}
              onChange={(e) => setPitchTagline(e.target.value)}
              placeholder="e.g. Battery swapping & local-currency fleet settlement for BRICS+ cities"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block font-semibold">Sector & Stage</label>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={pitchSector}
                onChange={(e) => setPitchSector(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 outline-none"
              >
                <option>Fintech</option>
                <option>CleanTech</option>
                <option>AgriTech & Climate</option>
              </select>
              <select
                value={pitchStage}
                onChange={(e) =>
                  setPitchStage(e.target.value as "Seed" | "Series A" | "Series B" | "Infra Bond")
                }
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 outline-none"
              >
                <option>Seed</option>
                <option>Series A</option>
                <option>Series B</option>
                <option>Infra Bond</option>
              </select>
            </div>
          </div>
          <div>
            <label className="mb-1 block font-semibold">Target Raise ({currency})</label>
            <input
              type="number"
              min={10000}
              value={pitchAskLocal}
              onChange={(e) => setPitchAskLocal(Number(e.target.value))}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
            />
          </div>
          <div className="flex items-end gap-2">
            <div className="flex-1">
              <label className="mb-1 block font-semibold">Min Ticket ({currency})</label>
              <input
                type="number"
                min={1000}
                value={pitchMinLocal}
                onChange={(e) => setPitchMinLocal(Number(e.target.value))}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
              />
            </div>
            <button type="submit" className="mod-btn rounded-xl px-4 py-2 font-semibold">
              Publish (+120 XP)
            </button>
          </div>
        </form>
      )}

      <VenturesPortfolioChart deals={deals} currency={currency} />

      {filteredDeals.length === 0 ? (
        <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
          <p>No BricsVentures deals match your current sector, commit, or search filter.</p>
          {(sectorFilter !== "All" || committedOnly) && (
            <button
              type="button"
              onClick={() => {
                setSectorFilter("All");
                setCommittedOnly(false);
              }}
              className="mod-btn mt-3 rounded-xl px-3 py-1.5 text-xs font-semibold"
            >
              Reset Deal Filters
            </button>
          )}
        </div>
      ) : (
      <div className="grid gap-4 lg:grid-cols-3">
        {filteredDeals.map((deal) => {
          const pct = Math.min(100, Math.round((deal.committedUSD / deal.askUSD) * 100));
          const mult = ticketMultipliers[deal.id] ?? 1;
          const commitTicketUSD = deal.minTicketUSD * mult;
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
                {!deal.interestedByMe && (
                  <div className="grid grid-cols-3 gap-1.5 text-[11px] font-semibold">
                    {[1, 2, 5].map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() =>
                          setTicketMultipliers((prev) => ({ ...prev, [deal.id]: m }))
                        }
                        className={`rounded-lg border py-1 ${
                          mult === m
                            ? "mod-border mod-soft"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                        }`}
                      >
                        {m}x ({formatMoney(deal.minTicketUSD * m, currency)})
                      </button>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  disabled={deal.interestedByMe}
                  onClick={() => expressInvestorInterest(deal.id, commitTicketUSD)}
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
                        Soft-Commit {formatMoney(commitTicketUSD, currency)} (+80 XP)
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
