"use client";

import React, { useEffect, useRef, useState } from "react";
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
import { COUNTRY_FLAGS, CURRENCY_SYMBOLS, FX_RATES, formatGovBricsId, formatMoney } from "@/data/mockData";
import { BricsCountry, GovDepartment, GovGrade, GovTier, UniversitySchool } from "@/types/brics";

const GOV_DEPARTMENTS: {
  id: GovDepartment;
  scope: string;
  code: string;
}[] = [
  { id: "Commerce & Customs", scope: "G2B Tenders, Customs Pre-Clearance & Product Rules", code: "COMM" },
  { id: "Health & Medical", scope: "BricsCare Hospitals, Medical e-Visas & Pharma Rules", code: "HLTH" },
  { id: "Education & Skills", scope: "BricsLearn Credits, Diplomas & Education Policies", code: "EDUC" },
  { id: "Digital & IT", scope: "Sovereign Takedown Tickets, DPI & Townhalls", code: "DGIT" },
  { id: "Finance & Central Bank", scope: "BricsPay Local-Currency Rails & Financial Tickets", code: "FINC" },
  { id: "External Affairs & Visas", scope: "Cross-Border Visas, Treaties & Consular Alerts", code: "EXAF" },
];

const PRODUCT_CATEGORIES = [
  "Clean Energy",
  "Electronics",
  "Food & Gourmet",
  "Apparel",
  "Health & Wellness",
  "Chemicals & Pharma",
];

const UNIVERSITY_SCHOOLS: UniversitySchool[] = [
  "Trade & FinTech",
  "Sovereign AI",
  "AgriTech & Climate",
  "Languages & Culture",
  "Vocational & Crafts",
];

export function GovModule() {
  const {
    currency,
    searchQuery,
    createPost,
    posts,
    bricsId,
    setGovDepartment,
    setGovTierAndGrade,
    govTenders,
    publishGovTender,
    govClearances,
    updateGovClearance,
    addGovClearance,
    countryPolicies,
    updateCountryPolicy,
    takedownTickets,
    raiseTakedownTicket,
    reviewTakedownTicket,
    resolveTakedownAppeal,
    navigateTo,
    openAiWithPrompt,
  } = useBrics();

  const [tab, setTab] = useState<"tenders" | "clearances" | "advisories" | "policies">("tenders");
  const [clrStatusFilter, setClrStatusFilter] = useState<"All" | "Pending" | "Approved" | "Flagged">("All");
  const [ticketStatusFilter, setTicketStatusFilter] = useState<
    "All" | "Pending BRICS Review" | "Executed" | "Rejected"
  >("All");
  const [policyCountry, setPolicyCountry] = useState<BricsCountry>(bricsId.country);
  const [clrType, setClrType] = useState("Medical e-Visa");
  const [clrApplicant, setClrApplicant] = useState("");
  const [clrDetail, setClrDetail] = useState("");
  const [ticketPostId, setTicketPostId] = useState(posts[0]?.id ?? "");
  const [ticketOrderNo, setTicketOrderNo] = useState("GO-IN-IT-2026-412");
  const [ticketPolicy, setTicketPolicy] = useState("Unlicensed Commercial Solicitation (Sec 4.2)");
  const [ticketReason, setTicketReason] = useState("");

  const [newTenderTitle, setNewTenderTitle] = useState("");
  const [newTenderAgency, setNewTenderAgency] = useState("Department of Commerce & DPI");
  const [newTenderBudgetLocal, setNewTenderBudgetLocal] = useState(() =>
    Math.round(2500000 * FX_RATES[currency])
  );

  const prevCurrencyRef = useRef(currency);
  useEffect(() => {
    const prev = prevCurrencyRef.current;
    if (prev !== currency) {
      const ratio = FX_RATES[currency] / FX_RATES[prev];
      setNewTenderBudgetLocal((v) => Math.max(10000, Math.round(v * ratio)));
      prevCurrencyRef.current = currency;
    }
  }, [currency]);

  // Official Advisory / Townhall state
  const [advisoryText, setAdvisoryText] = useState("");

  const govTier = bricsId.govTier ?? "FED";
  const govGrade = bricsId.govGrade ?? "L2";
  const activeDept = bricsId.govDepartment ?? "Commerce & Customs";
  const activeDeptMeta =
    GOV_DEPARTMENTS.find((d) => d.id === activeDept) ?? GOV_DEPARTMENTS[0];
  const fullGovId = formatGovBricsId(bricsId.country, govTier, activeDept, govGrade);

  const filteredTenders = govTenders.filter(
    (t) =>
      !searchQuery.trim() ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.agency.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredClearances = govClearances.filter((c) => {
    const matchStatus = clrStatusFilter === "All" || c.status === clrStatusFilter;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !searchQuery.trim() ||
      c.applicant.toLowerCase().includes(q) ||
      c.type.toLowerCase().includes(q) ||
      c.ref.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });
  const officialAdvisories = posts.filter((p) => p.content.startsWith("[OFFICIAL ADVISORY]"));

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-indigo-500/15 via-blue-500/10 to-amber-500/10 p-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight">
            BricsGov — Sovereign Entity, Customs & Content Governance
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Department-scoped government portal with Gov BricsID credentials & trackable BRICS compliance tickets
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[11px] font-semibold sm:flex sm:w-auto sm:text-xs">
          {[
            { id: "tenders" as const, label: "G2B Tenders", icon: Landmark },
            { id: "clearances" as const, label: "Visa & Customs", icon: Stamp },
            { id: "policies" as const, label: "Policy & Tickets", icon: ShieldCheck },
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

      {/* Active Ministry / Department Credential Bar */}
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 text-xs">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="mod-soft rounded-lg px-2.5 py-0.5 font-mono font-bold">
              {fullGovId}
            </span>
            <span className="font-bold">Ministry / Dept: {activeDept}</span>
          </div>
          <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
            Scope: {activeDeptMeta.scope} • Bound to Citizen BricsID ({bricsId.idNumber})
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select
            aria-label="Jurisdiction Level"
            value={govTier}
            onChange={(e) => setGovTierAndGrade(e.target.value as GovTier, govGrade)}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold outline-none"
          >
            <option value="FED">Level: Federal (FED)</option>
            <option value="MH">State: Maharashtra (MH)</option>
            <option value="KA">State: Karnataka (KA)</option>
            <option value="DL">UT: Delhi (DL)</option>
          </select>
          <select
            aria-label="Authority Grade"
            value={govGrade}
            onChange={(e) => setGovTierAndGrade(govTier, e.target.value as GovGrade)}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold outline-none"
          >
            <option value="L1">L1 • Desk Reviewer</option>
            <option value="L2">L2 • Nodal Approver</option>
            <option value="L3">L3 • Joint Secretary</option>
            <option value="L4">L4 • Minister / Head</option>
          </select>
          <select
            aria-label="Switch Government Department"
            value={activeDept}
            onChange={(e) => setGovDepartment(e.target.value as GovDepartment)}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold outline-none"
          >
            {GOV_DEPARTMENTS.map((d) => (
              <option key={d.id} value={d.id}>
                Dept: {d.id}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* TAB 1: G2B PUBLIC TENDERS */}
      {tab === "tenders" && (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {filteredTenders.length === 0 && (
              <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                No G2B tenders match your search.
              </div>
            )}
            {filteredTenders.map((ten) => (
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
                publishGovTender(newTenderTitle, newTenderAgency, newTenderBudgetLocal);
                setNewTenderTitle("");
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
                <label className="mb-1 block font-semibold">
                  Allocated Budget ({CURRENCY_SYMBOLS[currency]} {currency})
                </label>
                <input
                  type="number"
                  min={10000}
                  value={newTenderBudgetLocal}
                  onChange={(e) => setNewTenderBudgetLocal(Number(e.target.value))}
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
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addGovClearance({ type: clrType, applicant: clrApplicant, detail: clrDetail });
              setClrApplicant("");
              setClrDetail("");
            }}
            className="brics-card flex flex-wrap items-end gap-2.5 rounded-2xl p-4 text-xs"
          >
            <div>
              <label className="mb-1 block font-semibold">Clearance Type</label>
              <select
                value={clrType}
                onChange={(e) => setClrType(e.target.value)}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
              >
                <option>Medical e-Visa</option>
                <option>B2B Customs Pre-Clearance</option>
                <option>University Credit Equivalence</option>
                <option>Business Investor Visa</option>
              </select>
            </div>
            <div className="min-w-[180px] flex-1">
              <label className="mb-1 block font-semibold">Applicant / Corridor</label>
              <input
                type="text"
                required
                value={clrApplicant}
                onChange={(e) => setClrApplicant(e.target.value)}
                placeholder="e.g. Nadia Hassan (Egypt → UAE)"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
              />
            </div>
            <div className="min-w-[180px] flex-1">
              <label className="mb-1 block font-semibold">Compliance Detail</label>
              <input
                type="text"
                value={clrDetail}
                onChange={(e) => setClrDetail(e.target.value)}
                placeholder="e.g. Local-currency escrow verified"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
              />
            </div>
            <button type="submit" className="mod-btn rounded-xl px-4 py-2 font-semibold">
              + Log Clearance
            </button>
          </form>

          <div className="flex flex-wrap gap-1.5">
            {(["All", "Pending", "Approved", "Flagged"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setClrStatusFilter(st)}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  clrStatusFilter === st
                    ? "mod-btn"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {filteredClearances.length === 0 && (
            <div className="brics-card rounded-2xl p-8 text-center text-sm text-[var(--muted)]">
              No export/import clearances match your current global search.
            </div>
          )}
          {filteredClearances.map((clr) => (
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
                      onClick={() => updateGovClearance(clr.id, "Approved")}
                      className="mod-btn inline-flex items-center gap-1 rounded-xl px-3 py-2 font-semibold"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>Approve</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => updateGovClearance(clr.id, "Flagged")}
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
            {officialAdvisories.length > 0 && (
              <div className="mt-4 space-y-2 border-t border-[var(--border)] pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--muted)]">
                  Recent Broadcasted Advisories ({officialAdvisories.length})
                </p>
                {officialAdvisories.slice(0, 3).map((adv) => (
                  <div
                    key={adv.id}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-2.5 text-xs"
                  >
                    <p className="font-semibold text-[var(--text)]">{adv.author}</p>
                    <p className="mt-0.5 line-clamp-2 text-[var(--muted)]">{adv.content}</p>
                  </div>
                ))}
              </div>
            )}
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
                onClick={() => navigateTo("social", { socialTab: "live" })}
                className="mod-btn mt-3 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 font-semibold"
              >
                <Video className="h-4 w-4" />
                <span>Launch Townhall on BricsMeet</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: COUNTRY CONTENT POLICY & FILTERS */}
      {tab === "policies" && (() => {
        const policy = countryPolicies[policyCountry] ?? {
          country: policyCountry,
          filteringLevel: "Moderate" as const,
          blockedProductCategories: [],
          blockedCourseSchools: [],
          autoTakedownKeywords: [],
          takenDownPostIds: [],
        };

        return (
          <div className="grid gap-5 lg:grid-cols-2">
            {/* Country & Filtering Controls */}
            <div className="brics-card space-y-4 rounded-2xl p-5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold">Sovereign Content & Trade Policy</h2>
                  <p className="text-[var(--text-secondary)]">
                    Applies only inside {COUNTRY_FLAGS[policyCountry]} {policyCountry} jurisdiction
                  </p>
                </div>
                <select
                  aria-label="Select Country Jurisdiction"
                  value={policyCountry}
                  onChange={(e) => setPolicyCountry(e.target.value as BricsCountry)}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 font-semibold outline-none"
                >
                  {(
                    [
                      "India",
                      "China",
                      "Russia",
                      "Brazil",
                      "South Africa",
                      "UAE",
                      "Egypt",
                      "Ethiopia",
                      "Iran",
                      "Saudi Arabia",
                    ] as BricsCountry[]
                  ).map((c) => (
                      <option key={c} value={c}>
                        {COUNTRY_FLAGS[c]} {c}
                      </option>
                    )
                  )}
                </select>
              </div>

              <div>
                <div className="mb-1.5 font-semibold">Filtering Strictness Level</div>
                <div className="grid grid-cols-3 gap-2">
                  {(["Light", "Moderate", "Strict"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => updateCountryPolicy(policyCountry, { filteringLevel: lvl })}
                      className={`rounded-xl border py-2 font-semibold ${
                        policy.filteringLevel === lvl
                          ? "mod-border mod-soft"
                          : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 font-semibold">
                  Restrict Product Categories (BricsMart / BricsTrade)
                </div>
                <div className="flex flex-wrap gap-2">
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const blocked = policy.blockedProductCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => {
                          const next = blocked
                            ? policy.blockedProductCategories.filter((c) => c !== cat)
                            : [...policy.blockedProductCategories, cat];
                          updateCountryPolicy(policyCountry, { blockedProductCategories: next });
                        }}
                        className={`rounded-xl border px-2.5 py-1.5 font-medium ${
                          blocked
                            ? "border-rose-500/50 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                        }`}
                      >
                        {blocked ? `Blocked: ${cat}` : cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-1.5 font-semibold">
                  Restrict Education Faculties (BricsLearn)
                </div>
                <div className="flex flex-wrap gap-2">
                  {UNIVERSITY_SCHOOLS.map((sch) => {
                    const blocked = policy.blockedCourseSchools.includes(sch);
                    return (
                      <button
                        key={sch}
                        type="button"
                        onClick={() => {
                          const next = blocked
                            ? policy.blockedCourseSchools.filter((s) => s !== sch)
                            : [...policy.blockedCourseSchools, sch];
                          updateCountryPolicy(policyCountry, { blockedCourseSchools: next });
                        }}
                        className={`rounded-xl border px-2.5 py-1.5 font-medium ${
                          blocked
                            ? "border-rose-500/50 bg-rose-500/15 text-rose-700 dark:text-rose-300"
                            : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                        }`}
                      >
                        {blocked ? `Restricted: ${sch}` : sch}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Raise Sovereign Ticket & BRICS Entity Review Queue */}
            <div className="brics-card space-y-4 rounded-2xl p-5 text-xs">
              <div>
                <h3 className="text-sm font-bold">
                  Raise Sovereign Takedown Ticket (No Auto-Takedown)
                </h3>
                <p className="text-[var(--text-secondary)]">
                  Governments raise a formal order ticket; only the independent BRICS Compliance Entity executes takedowns.
                </p>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    raiseTakedownTicket({
                      postId: ticketPostId || posts[0]?.id || "",
                      requestingCountry: policyCountry,
                      governmentOrderNumber: ticketOrderNo,
                      policyViolated: ticketPolicy,
                      reason: ticketReason,
                    });
                    setTicketReason("");
                  }}
                  className="mt-3 space-y-2.5"
                >
                  <select
                    aria-label="Target BricsStream Post"
                    value={ticketPostId}
                    onChange={(e) => setTicketPostId(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  >
                    {posts.map((p) => {
                      const existing = takedownTickets.find(
                        (t) =>
                          t.postId === p.id &&
                          t.requestingCountry === policyCountry &&
                          t.status !== "Rejected"
                      );
                      return (
                        <option key={p.id} value={p.id}>
                          {existing ? `[${existing.status}] ` : ""}
                          {p.author}: {p.content.slice(0, 44)}...
                        </option>
                      );
                    })}
                  </select>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={ticketOrderNo}
                      onChange={(e) => setTicketOrderNo(e.target.value)}
                      placeholder="Govt Order # (e.g. GO-IN-2026-412)"
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={ticketPolicy}
                      onChange={(e) => setTicketPolicy(e.target.value)}
                      placeholder="Policy Violated"
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={ticketReason}
                    onChange={(e) => setTicketReason(e.target.value)}
                    placeholder="Legal order details & why this post violates local policy..."
                    className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 outline-none"
                  />
                  <button type="submit" className="mod-btn w-full rounded-xl py-2 font-semibold">
                    Raise Ticket to BRICS Compliance Entity
                  </button>
                </form>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold">
                    Trackable Ticket Ledger & BRICS Entity Review ({takedownTickets.length})
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {(["All", "Pending BRICS Review", "Executed", "Rejected"] as const).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setTicketStatusFilter(st)}
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          ticketStatusFilter === st
                            ? "mod-btn"
                            : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                        }`}
                      >
                        {st === "Pending BRICS Review" ? "Pending" : st}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-2 max-h-72 space-y-2.5 overflow-y-auto pr-1">
                  {takedownTickets
                    .filter((t) => ticketStatusFilter === "All" || t.status === ticketStatusFilter)
                    .map((tkt) => (
                    <div
                      key={tkt.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1">
                        <span className="font-mono font-bold mod-text">{tkt.ticketNumber}</span>
                        <span
                          className={`rounded-lg px-2 py-0.5 text-[10px] font-bold ${
                            tkt.status === "Executed"
                              ? "bg-rose-500/15 text-rose-700 dark:text-rose-300"
                              : tkt.status === "Rejected"
                              ? "bg-slate-500/15 text-slate-600 dark:text-slate-300"
                              : "bg-amber-500/15 text-amber-700 dark:text-amber-300"
                          }`}
                        >
                          {tkt.status}
                        </span>
                      </div>
                      <div className="mt-1 font-semibold">
                        {COUNTRY_FLAGS[tkt.requestingCountry]}{" "}
                        {tkt.requestingDepartment ? `${tkt.requestingDepartment} • ` : ""}
                        Order: {tkt.governmentOrderNumber} • {tkt.policyViolated}
                      </div>
                      <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                        {tkt.reason}
                      </p>
                      <div className="mt-1 text-[10px] text-[var(--text-secondary)]">
                        Target: {tkt.postAuthor} (&ldquo;{tkt.postExcerpt}...&rdquo;)
                      </div>
                      {tkt.status === "Pending BRICS Review" && (
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            onClick={() => reviewTakedownTicket(tkt.id, "Executed")}
                            className="rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-700"
                          >
                            Execute Takedown (BRICS Entity)
                          </button>
                          <button
                            type="button"
                            onClick={() => reviewTakedownTicket(tkt.id, "Rejected")}
                            className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-semibold"
                          >
                            Reject Ticket
                          </button>
                        </div>
                      )}
                      {tkt.appealStatus === "Submitted" && (
                        <div className="mt-2 rounded-lg border border-amber-500/35 bg-amber-500/10 p-2">
                          <div className="text-[11px] font-bold text-amber-700 dark:text-amber-300">
                            Citizen Appeal Submitted: &ldquo;{tkt.appealNote}&rdquo;
                          </div>
                          <div className="mt-1.5 flex gap-2">
                            <button
                              type="button"
                              onClick={() => resolveTakedownAppeal(tkt.id, "Reinstated")}
                              className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                            >
                              Uphold Appeal & Reinstate
                            </button>
                            <button
                              type="button"
                              onClick={() => resolveTakedownAppeal(tkt.id, "Rejected")}
                              className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-semibold"
                            >
                              Dismiss Appeal
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
