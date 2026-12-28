"use client";

import React, { useState } from "react";
import {
  Landmark,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  Megaphone,
  Video,
  CheckCircle2,
  AlertTriangle,
  Stamp,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS, formatMoney } from "@/data/mockData";
import { BricsCountry } from "@/types/brics";

export function GovModule() {
  const { currency, createPost, setActiveSection, openAiWithPrompt, awardXP, showToast } =
    useBrics();

  const [tab, setTab] = useState<"tenders" | "clearances" | "advisories">("tenders");

  // Tenders state
  const [tenders, setTenders] = useState([
    {
      id: "ten-1",
      title: "250MW Solar Microgrid & Battery Storage — Municipal Corridor",
      agency: "Ministry of New & Renewable Energy",
      country: "India" as BricsCountry,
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
      country: "South Africa" as BricsCountry,
      budgetBase: 6200000,
      deadline: "Mar 05, 2027",
      bidsCount: 9,
      aiFairnessScore: 94,
      status: "Open for BricsTrade Bids",
    },
  ]);

  const [newTenderTitle, setNewTenderTitle] = useState("");
  const [newTenderAgency, setNewTenderAgency] = useState("Department of Commerce & DPI");
  const [newTenderBudget, setNewTenderBudget] = useState(2500000);

  // Clearances (e-Visa & Customs) state
  const [clearances, setClearances] = useState([
    {
      id: "clr-1",
      type: "Medical e-Visa",
      applicant: "Thabo Mokoena (South Africa → India)",
      ref: "BRICS-MED-8841",
      detail: "Indraprastha Heart & Ortho Institute • Surgery Escrow Verified",
      aiRisk: "Low Risk (98% Match)",
      status: "Pending" as "Pending" | "Approved" | "Flagged",
    },
    {
      id: "clr-2",
      type: "B2B Customs Pre-Clearance",
      applicant: "Shenzhen SolarTech → Pune Hub",
      ref: "HS-8507-60-IN",
      detail: "400kW LiFePO4 Battery Packs • Local-Currency Settlement (INR/CNY)",
      aiRisk: "Low Risk (96% Match)",
      status: "Pending" as "Pending" | "Approved" | "Flagged",
    },
    {
      id: "clr-3",
      type: "University Credit Equivalence",
      applicant: "Mariana Silva • BricsLearn Diploma",
      ref: "EDU-BR-2027-19",
      detail: "Cross-Border Export & FinTech 24-Credit Recognition",
      aiRisk: "Verified Faculty",
      status: "Approved" as "Pending" | "Approved" | "Flagged",
    },
  ]);

  // Official Advisory / Townhall state
  const [advisoryText, setAdvisoryText] = useState("");

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-indigo-500/15 via-blue-500/10 to-amber-500/10 p-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight">
            BricsGov — Sovereign Entity, Customs & Public Services Portal
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Publish G2B tenders, fast-track Medical/Business e-Visas & customs, and host citizen townhalls
          </p>
        </div>
        <div className="grid w-full grid-cols-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[11px] font-semibold sm:flex sm:w-auto sm:text-xs">
          {[
            { id: "tenders" as const, label: "G2B Tenders", icon: Landmark },
            { id: "clearances" as const, label: "Visa & Customs", icon: Stamp },
            { id: "advisories" as const, label: "Townhalls", icon: Megaphone },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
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

      {/* TAB 1: G2B PUBLIC TENDERS */}
      {tab === "tenders" && (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {tenders.map((ten) => (
              <div key={ten.id} className="brics-card rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="rounded-lg bg-[var(--bg-elevated)] px-2.5 py-0.5 font-semibold">
                    {COUNTRY_FLAGS[ten.country]} {ten.agency}
                  </span>
                  <span className="mod-soft rounded-lg px-2.5 py-0.5 font-bold">
                    AI Bid-Fairness: {ten.aiFairnessScore}/100
                  </span>
                </div>
                <h2 className="mt-2.5 text-base font-bold">{ten.title}</h2>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-[var(--text-secondary)]">
                  <span>
                    Budget: <strong className="text-[var(--text-primary)]">{formatMoney(ten.budgetBase, currency)}</strong>
                  </span>
                  <span>Deadline: {ten.deadline}</span>
                  <span>{ten.bidsCount} Verified BricsTrade Bids</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      openAiWithPrompt(`Audit the ${ten.bidsCount} vendor bids for "${ten.title}" for compliance and local-currency escrow readiness.`)
                    }
                    className="mod-border mod-soft inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Run AI Bid Audit</span>
                  </button>
                  <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    <FileCheck2 className="h-3.5 w-3.5" /> {ten.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Publish New Official Tender */}
          <div className="brics-card rounded-2xl p-5">
            <h3 className="text-sm font-bold">Publish Official G2B Tender</h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Open procurement to BricsID-verified suppliers in local currencies
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newTenderTitle.trim()) return;
                setTenders((prev) => [
                  {
                    id: `ten-${Date.now()}`,
                    title: newTenderTitle.trim(),
                    agency: newTenderAgency,
                    country: "India",
                    budgetBase: newTenderBudget,
                    deadline: "Mar 30, 2027",
                    bidsCount: 0,
                    aiFairnessScore: 98,
                    status: "Open for BricsTrade Bids",
                  },
                  ...prev,
                ]);
                setNewTenderTitle("");
                awardXP(100);
                showToast("Published Official Tender to BricsTrade (+100 XP)");
              }}
              className="mt-3 space-y-3 text-xs"
            >
              <div>
                <label className="mb-1 block font-semibold">Tender Title</label>
                <input
                  type="text"
                  required
                  value={newTenderTitle}
                  onChange={(e) => setNewTenderTitle(e.target.value)}
                  placeholder="e.g. Electric Bus Fleet & Charging Depots"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Ministry / Agency</label>
                <input
                  type="text"
                  value={newTenderAgency}
                  onChange={(e) => setNewTenderAgency(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Allocated Budget (Base)</label>
                <input
                  type="number"
                  min={10000}
                  value={newTenderBudget}
                  onChange={(e) => setNewTenderBudget(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
              </div>
              <button type="submit" className="mod-btn w-full rounded-xl py-2.5 font-semibold">
                Publish Sovereign Tender (+100 XP)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 2: VISA, CUSTOMS & COMPLIANCE APPROVALS */}
      {tab === "clearances" && (
        <div className="space-y-3">
          {clearances.map((clr) => (
            <div
              key={clr.id}
              className="brics-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-4"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="mod-soft rounded-lg px-2 py-0.5 font-bold">{clr.type}</span>
                  <span className="font-mono text-[11px] text-[var(--text-secondary)]">{clr.ref}</span>
                  <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {clr.aiRisk}
                  </span>
                </div>
                <div className="mt-1.5 text-sm font-bold">{clr.applicant}</div>
                <div className="text-xs text-[var(--text-secondary)]">{clr.detail}</div>
              </div>

              <div className="flex items-center gap-2 text-xs">
                {clr.status === "Pending" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setClearances((prev) =>
                          prev.map((c) => (c.id === clr.id ? { ...c, status: "Approved" } : c))
                        );
                        awardXP(40);
                        showToast(`Approved ${clr.ref} (+40 XP)`);
                      }}
                      className="mod-btn inline-flex items-center gap-1 rounded-xl px-3 py-2 font-semibold"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Approve</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setClearances((prev) =>
                          prev.map((c) => (c.id === clr.id ? { ...c, status: "Flagged" } : c))
                        );
                        showToast(`Flagged ${clr.ref} for manual audit`);
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2 font-semibold text-amber-700 dark:text-amber-300"
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      <span>Audit</span>
                    </button>
                  </>
                ) : (
                  <span
                    className={`rounded-xl px-3 py-1.5 font-bold ${
                      clr.status === "Approved"
                        ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                        : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                    }`}
                  >
                    {clr.status}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: CITIZEN TOWNHALLS & OFFICIAL ADVISORIES */}
      {tab === "advisories" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="brics-card rounded-2xl p-5">
            <h2 className="text-base font-bold">Broadcast Verified Official Advisory</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Published directly to BricsStream & BricsPulse with BricsID Sovereign Seal
            </p>
            <textarea
              rows={3}
              value={advisoryText}
              onChange={(e) => setAdvisoryText(e.target.value)}
              placeholder="e.g. New 48-hour Medical e-Visa & zero-spread INR/AED settlement corridor now live for BRICS+ citizens..."
              className="mt-3 w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs outline-none"
            />
            <button
              type="button"
              disabled={!advisoryText.trim()}
              onClick={() => {
                createPost(`[OFFICIAL ADVISORY] ${advisoryText}`, "#CulturalExchange");
                setAdvisoryText("");
              }}
              className="mod-btn mt-3 w-full rounded-xl py-2 text-xs font-semibold disabled:opacity-40"
            >
              Publish Verified Advisory to BricsStream
            </button>
          </div>

          <div className="brics-card rounded-2xl p-5">
            <h2 className="text-base font-bold">Host Live Citizen Townhall (BricsMeet)</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Real-time multilingual Q&A with auto-captions across all 10 BRICS+ nations
            </p>
            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-xs">
              <div className="flex items-center gap-1.5 font-bold">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Next Townhall: BRICS+ Digital Public Infrastructure & Local Trade</span>
              </div>
              <p className="mt-1 text-[var(--text-secondary)]">
                AI Live Translation active for Hindi, Mandarin, Russian, Portuguese, Arabic & English.
              </p>
              <button
                type="button"
                onClick={() => setActiveSection("social")}
                className="mod-btn mt-3 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-semibold"
              >
                <Video className="h-4 w-4" />
                <span>Launch Townhall on BricsMeet</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
