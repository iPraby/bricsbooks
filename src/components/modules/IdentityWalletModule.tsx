"use client";

import React, { useEffect, useState } from "react";
import {
  ShieldCheck,
  QrCode,
  Wallet,
  ArrowLeftRight,
  Send,
  PlusCircle,
  Trophy,
  CheckCircle2,
  Sparkles,
  Fingerprint,
  Scale,
  Download,
  LogOut,
  RotateCcw,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import {
  COUNTRY_FLAGS,
  CURRENCY_SYMBOLS,
  FX_RATES,
  formatGovBricsId,
  formatMoney,
} from "@/data/mockData";
import { CurrencyCode, GovDepartment, PrimarySection, UserRole } from "@/types/brics";

const CURRENCIES: CurrencyCode[] = ["INR", "CNY", "RUB", "BRL", "ZAR", "AED"];
const GOV_DEPARTMENTS: GovDepartment[] = [
  "Commerce & Customs",
  "Health & Medical",
  "Education & Skills",
  "Digital & IT",
  "Finance & Central Bank",
  "External Affairs & Visas",
];

const ROLE_ONBOARDING_STEPS: Record<
  UserRole,
  { key: string; label: string; module: PrimarySection }[]
> = {
  Citizen: [
    { key: "cit-1", label: "Verify 3-Step BricsID Biometric KYC", module: "identity" },
    { key: "cit-2", label: "Activate Local-Currency BricsPay Wallet", module: "identity" },
    { key: "cit-3", label: "Post or Join a Cultural Circle on BricsStream", module: "social" },
  ],
  Merchant: [
    { key: "mer-1", label: "Verify BricsID Exporter / Merchant Identity", module: "identity" },
    { key: "mer-2", label: "Launch Export-Import Listing with AI Rating", module: "commerce" },
    { key: "mer-3", label: "Enable 100% Local-Currency BricsPay Escrow", module: "commerce" },
  ],
  Educator: [
    { key: "edu-1", label: "Verify BricsID Faculty Credential", module: "identity" },
    { key: "edu-2", label: "Publish First Course in Open Faculty Studio", module: "courses" },
    { key: "edu-3", label: "Schedule Live Campus Office Hours on BricsMeet", module: "social" },
  ],
  Investor: [
    { key: "inv-1", label: "Verify BricsID Accredited / Sovereign KYC", module: "identity" },
    { key: "inv-2", label: "Review AI Due-Diligence in a Deal Room", module: "investors" },
    { key: "inv-3", label: "Fund Local-Currency Deal Wallet in BricsPay", module: "identity" },
  ],
  Government: [
    { key: "gov-1", label: "Assign Sovereign Ministry, Tier & Grade", module: "gov" },
    { key: "gov-2", label: "Configure Country Content & Trade Policy", module: "gov" },
    { key: "gov-3", label: "Audit G2B Tenders & Customs Clearances Desk", module: "gov" },
  ],
};

export function IdentityWalletModule() {
  const {
    role,
    currency,
    bricsId,
    updateBricsIdProfile,
    setGovDepartment,
    advanceKycStep,
    walletBalances,
    transactions,
    lifeBookings,
    refundLifeBooking,
    confirmLifeEscrowBooking,
    rfqs,
    retailOrders,
    courses,
    deals,
    takedownTickets,
    addFundsToWallet,
    swapCurrency,
    sendP2P,
    releaseEscrowTransaction,
    xp,
    streakDays,
    quests,
    redeemXpToWallet,
    roleOnboardingCompleted,
    toggleOnboardingStep,
    offboardedRoles,
    offboardRole,
    reactivateRole,
    setActiveSection,
    navigateTo,
    deepLink,
    clearDeepLink,
    openAiWithPrompt,
    showToast,
  } = useBrics();

  const [tab, setTab] = useState<"id" | "wallet" | "escrow" | "gamification">("id");
  const [txFilter, setTxFilter] = useState<string>("All");
  const [offboardReason, setOffboardReason] = useState("");
  const [handoverTo, setHandoverTo] = useState("Deputy Secretary • Sovereign Desk");
  const [ackEducatorArchive, setAckEducatorArchive] = useState(false);
  const [ackMerchantExit, setAckMerchantExit] = useState(false);
  const [ackInvestorExit, setAckInvestorExit] = useState(false);
  const activeEscrowCount =
    transactions.filter((t) => t.status === "Escrow Held").length +
    lifeBookings.filter((b) => b.status === "Escrow Held").length +
    rfqs.filter((r) => r.status === "Escrow Ready").length;

  useEffect(() => {
    if (deepLink.identityTab) {
      setTab(deepLink.identityTab);
      clearDeepLink();
    }
  }, [deepLink, clearDeepLink]);

  // Wallet states
  const [swapFrom, setSwapFrom] = useState<CurrencyCode>("INR");
  const [swapTo, setSwapTo] = useState<CurrencyCode>("CNY");
  const [swapAmt, setSwapAmt] = useState(10000);
  const [p2pRecipient, setP2pRecipient] = useState("BRICS-CN-4410-8821");
  const [p2pAmount, setP2pAmount] = useState(2500);
  const [p2pCurrency, setP2pCurrency] = useState<CurrencyCode>(currency);
  const [topupAmt, setTopupAmt] = useState(5000);
  const [topupCurr, setTopupCurr] = useState<CurrencyCode>(currency);

  useEffect(() => {
    setP2pCurrency(currency);
    setTopupCurr(currency);
  }, [currency]);

  const level = Math.floor(xp / 250) + 1;
  const estSwapOut = Number(
    ((swapAmt / FX_RATES[swapFrom]) * FX_RATES[swapTo]).toFixed(2)
  );

  return (
    <div className="space-y-5">
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-indigo-500/15 p-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight">BricsID Digital Identity, BricsPay Wallet & Rewards</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Sovereign digital identity, instant zero-spread BRICS+ FX wallet, and gamified XP quests
          </p>
        </div>
        <div className="grid w-full grid-cols-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[11px] font-semibold sm:flex sm:w-auto sm:text-xs">
          {[
            { id: "id" as const, label: "BricsID", icon: ShieldCheck },
            { id: "wallet" as const, label: "BricsPay", icon: Wallet },
            {
              id: "escrow" as const,
              label: activeEscrowCount > 0 ? `Escrows (${activeEscrowCount})` : "Escrows",
              icon: Scale,
            },
            { id: "gamification" as const, label: "Quests", icon: Trophy },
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

      {/* TAB 1: BRICS ID & KYC */}
      {tab === "id" && (
        <div className="grid gap-5 lg:grid-cols-2">
          {/* Digital ID Card */}
          <div className="rounded-2xl border mod-border bg-gradient-to-br from-slate-900 to-teal-950 p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-teal-300">
                  {role === "Government"
                    ? `Sovereign Government Credential • ${bricsId.govDepartment ?? "Commerce & Customs"}`
                    : "BRICS+ Digital Identity Card"}
                </div>
                <div className="mt-1 text-lg font-bold">
                  {COUNTRY_FLAGS[bricsId.country]} {bricsId.fullName}
                </div>
              </div>
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  bricsId.kycStatus === "Verified"
                    ? "bg-emerald-500 text-white"
                    : "bg-amber-500 text-slate-950"
                }`}
              >
                {role === "Government" ? "Official Signatory" : bricsId.kycStatus}
              </span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 text-xs">
              <div>
                <div className="text-slate-400">
                  {role === "Government" ? "Gov BricsID Number" : "BricsID Number"}
                </div>
                <div className="mt-0.5 flex items-center gap-2 font-mono text-sm font-bold">
                  <span>
                    {role === "Government"
                      ? formatGovBricsId(
                          bricsId.country,
                          bricsId.govTier ?? "FED",
                          bricsId.govDepartment ?? "Commerce & Customs",
                          bricsId.govGrade ?? "L2"
                        )
                      : bricsId.idNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      const val =
                        role === "Government"
                          ? formatGovBricsId(
                              bricsId.country,
                              bricsId.govTier ?? "FED",
                              bricsId.govDepartment ?? "Commerce & Customs",
                              bricsId.govGrade ?? "L2"
                            )
                          : bricsId.idNumber;
                      navigator.clipboard?.writeText(val);
                      showToast(`Copied ${val}`);
                    }}
                    className="rounded-md border border-white/20 bg-white/10 px-1.5 py-0.5 font-sans text-[10px] font-semibold text-teal-200 hover:bg-white/20"
                  >
                    Copy
                  </button>
                </div>
              </div>
              <div>
                <div className="text-slate-400">Trust Score</div>
                <div className="mt-0.5 text-sm font-bold text-emerald-400">
                  {bricsId.trustScore} / 100
                </div>
              </div>
              <div>
                <div className="text-slate-400">
                  {role === "Government" ? "Departmental Scope" : "DID Hash"}
                </div>
                <div className="mt-0.5 truncate font-mono text-[11px]">
                  {role === "Government"
                    ? `${bricsId.govDepartment ?? "Commerce & Customs"} (${bricsId.govTier ?? "FED"} • ${bricsId.govGrade ?? "L2"})`
                    : bricsId.qrHash}
                </div>
              </div>
              <div className="flex items-center justify-end">
                <div className="rounded-xl bg-white p-2 text-slate-900">
                  <QrCode className="h-10 w-10" />
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-2.5 border-t border-white/15 pt-3 text-xs sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-slate-300">Sovereign Country</label>
                <select
                  aria-label="BricsID Country"
                  value={bricsId.country}
                  onChange={(e) =>
                    updateBricsIdProfile({
                      country: e.target.value as import("@/types/brics").BricsCountry,
                    })
                  }
                  className="w-full rounded-xl border border-white/20 bg-slate-900/80 px-3 py-1.5 text-xs text-white outline-none"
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
                    ] as const
                  ).map((c) => (
                    <option key={c} value={c}>
                      {COUNTRY_FLAGS[c]} {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-slate-300">Citizen / Official Name</label>
                <input
                  type="text"
                  aria-label="BricsID Full Name"
                  value={bricsId.fullName}
                  onChange={(e) => updateBricsIdProfile({ fullName: e.target.value })}
                  className="w-full rounded-xl border border-white/20 bg-slate-900/80 px-3 py-1.5 text-xs text-white outline-none"
                />
              </div>
            </div>

            {role === "Government" && (
              <div className="mt-3 text-xs">
                <label className="mb-1 block text-slate-300">
                  Active Ministry / Department Credential
                </label>
                <select
                  value={bricsId.govDepartment ?? "Commerce & Customs"}
                  onChange={(e) => setGovDepartment(e.target.value as GovDepartment)}
                  className="w-full rounded-xl border border-white/20 bg-slate-900/80 px-3 py-2 text-xs text-white outline-none"
                >
                  {GOV_DEPARTMENTS.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* 3-Step KYC Wizard */}
          <div className="brics-card rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Sovereign 3-Step KYC Verification</h2>
              <button
                type="button"
                onClick={() =>
                  openAiWithPrompt("Explain how BricsID zero-knowledge KYC protects my national ID")
                }
                className="inline-flex items-center gap-1 text-xs font-semibold mod-text"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI Privacy Check</span>
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              {[
                { step: 1, title: "Phone & Email OTP Verified", done: true },
                { step: 2, title: "National ID / Passport Document AI Scan", done: true },
                {
                  step: 3,
                  title: "Biometric Liveness & Sovereign Registry Sync",
                  done: bricsId.kycStatus === "Verified",
                },
              ].map((s) => (
                <div
                  key={s.step}
                  className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2
                      className={`h-4 w-4 ${
                        s.done ? "text-emerald-500" : "text-[var(--text-secondary)]"
                      }`}
                    />
                    <span className="font-semibold">
                      Step {s.step}: {s.title}
                    </span>
                  </div>
                  <span
                    className={`text-[11px] font-bold ${
                      s.done ? "text-emerald-600 dark:text-emerald-400" : "text-amber-500"
                    }`}
                  >
                    {s.done ? "Done" : "Pending"}
                  </span>
                </div>
              ))}
            </div>

            {bricsId.kycStatus !== "Verified" ? (
              <button
                type="button"
                onClick={advanceKycStep}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl mod-bar py-2.5 text-xs font-semibold text-white hover:bg-teal-700"
              >
                <Fingerprint className="h-4 w-4" />
                <span>Complete Step 3 Biometric Sync (+250 XP)</span>
              </button>
            ) : (
              <div className="mt-4 rounded-xl bg-emerald-500/15 p-3 text-center text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                Full BricsID Verified! Unlocks {formatMoney(50000, currency)}/day B2B Escrow & Investor Deal Rooms.
              </div>
            )}
          </div>

          {/* Role-Specific Onboarding Checklist */}
          {(() => {
            const steps = ROLE_ONBOARDING_STEPS[role];
            const completedSteps = steps.filter((s) => roleOnboardingCompleted[s.key]).length;
            return (
              <div className="brics-card rounded-2xl p-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold">{role} Role Onboarding Checklist</h2>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      Tailored activation steps for your active {role} workspace
                    </p>
                  </div>
                  <span className="mod-soft rounded-full px-2.5 py-0.5 text-xs font-bold">
                    {completedSteps}/{steps.length} Done
                  </span>
                </div>
                <div className="mt-3 space-y-2.5 text-xs">
                  {steps.map((st) => {
                    const done = Boolean(roleOnboardingCompleted[st.key]);
                    return (
                      <div
                        key={st.key}
                        className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                      >
                        <button
                          type="button"
                          onClick={() => toggleOnboardingStep(st.key)}
                          className="flex flex-1 items-center gap-2 text-left font-medium"
                        >
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 ${
                              done ? "text-emerald-500" : "text-[var(--text-secondary)] opacity-45"
                            }`}
                          />
                          <span className={done ? "line-through opacity-75" : ""}>{st.label}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveSection(st.module)}
                          className="mod-border mod-soft shrink-0 rounded-lg border px-2 py-1 text-[11px] font-semibold"
                        >
                          Go →
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* Safe Role Offboarding & Exit Hub */}
          {(() => {
            const offRecord = offboardedRoles[role];
            const openRfqs = rfqs.filter((r) => r.status !== "Escrow Ready").length;
            const pendingOrders = retailOrders.filter((o) => o.status !== "Delivered").length;
            const myCourses = courses.filter((c) => c.isCommunityCreated).length;
            const committedDeals = deals.filter((d) => d.interestedByMe).length;
            const pendingTickets = takedownTickets.filter(
              (t) => t.status === "Pending BRICS Review"
            ).length;

            const hasEscrowBlocker = activeEscrowCount > 0;
            const needsHandover = role === "Government" && pendingTickets > 0 && !handoverTo.trim();
            const needsCourseAck = role === "Educator" && myCourses > 0 && !ackEducatorArchive;
            const needsMerchantAck =
              role === "Merchant" && (openRfqs > 0 || pendingOrders > 0) && !ackMerchantExit;
            const needsInvestorAck =
              role === "Investor" && committedDeals > 0 && !ackInvestorExit;
            const blocked =
              hasEscrowBlocker ||
              needsHandover ||
              needsCourseAck ||
              needsMerchantAck ||
              needsInvestorAck;

            const handleExportSnapshot = () => {
              const snapshot = {
                exportedAt: new Date().toISOString(),
                bricsId,
                activeRole: role,
                walletBalances,
                transactionsCount: transactions.length,
                lifeBookingsCount: lifeBookings.length,
                offboardedRoles,
              };
              const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
                type: "application/json",
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = `bricsbooks-${bricsId.idNumber}-${role.toLowerCase()}.json`;
              a.click();
              URL.revokeObjectURL(url);
              showToast(`Exported ${role} BricsID & Ledger snapshot (.json)`);
            };

            return (
              <div className="brics-card rounded-2xl p-5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-sm font-bold">Safe Role Offboarding & Exit Checks</h2>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      Escrow, compliance & handover verification before deactivating {role}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleExportSnapshot}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-2.5 py-1.5 text-[11px] font-semibold hover:mod-border"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Export Snapshot</span>
                  </button>
                </div>

                {offRecord ? (
                  <div className="mt-4 space-y-3 rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
                    <div className="font-bold text-amber-800 dark:text-amber-300">
                      {role} Role Offboarded on {offRecord.offboardedAt}
                    </div>
                    <p className="text-[var(--text-secondary)]">
                      <strong>Reason:</strong> {offRecord.reason}
                      {offRecord.handoverTo ? ` • Handover: ${offRecord.handoverTo}` : ""}
                    </p>
                    <button
                      type="button"
                      onClick={() => reactivateRole(role)}
                      className="mod-btn inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-semibold"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reactivate {role} Role</span>
                    </button>
                  </div>
                ) : (
                  <div className="mt-3 space-y-3">
                    {/* Pre-Exit Checks */}
                    <div className="space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                      <div className="flex items-center justify-between">
                        <span>Active Escrows (Wallet / Life / Trade)</span>
                        {hasEscrowBlocker ? (
                          <button
                            type="button"
                            onClick={() => setTab("escrow")}
                            className="font-bold text-rose-600 underline dark:text-rose-400"
                          >
                            {activeEscrowCount} Held — Resolve →
                          </button>
                        ) : (
                          <span className="font-bold text-emerald-600 dark:text-emerald-400">
                            Clear (0)
                          </span>
                        )}
                      </div>

                      {role === "Merchant" && (
                        <>
                          <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                            <span>Open RFQs / Pending Retail Orders</span>
                            <span>{openRfqs} RFQs • {pendingOrders} Orders</span>
                          </div>
                          {(openRfqs > 0 || pendingOrders > 0) && (
                            <label className="mt-1 flex cursor-pointer items-center gap-2 pt-1">
                              <input
                                type="checkbox"
                                checked={ackMerchantExit}
                                onChange={(e) => setAckMerchantExit(e.target.checked)}
                                className="accent-orange-600"
                              />
                              <span>
                                Acknowledge settlement / handover of {openRfqs} RFQ(s) & {pendingOrders} order(s)
                              </span>
                            </label>
                          )}
                        </>
                      )}
                      {role === "Investor" && (
                        <>
                          <div className="flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                            <span>Active Deal Room Soft-Commits</span>
                            <span>{committedDeals} Deal(s)</span>
                          </div>
                          {committedDeals > 0 && (
                            <label className="mt-1 flex cursor-pointer items-center gap-2 pt-1">
                              <input
                                type="checkbox"
                                checked={ackInvestorExit}
                                onChange={(e) => setAckInvestorExit(e.target.checked)}
                                className="accent-emerald-600"
                              />
                              <span>
                                Acknowledge Deal Room exit notice for {committedDeals} soft-commit(s)
                              </span>
                            </label>
                          )}
                        </>
                      )}
                      {role === "Educator" && myCourses > 0 && (
                        <label className="mt-1 flex cursor-pointer items-center gap-2 pt-1">
                          <input
                            type="checkbox"
                            checked={ackEducatorArchive}
                            onChange={(e) => setAckEducatorArchive(e.target.checked)}
                            className="accent-violet-600"
                          />
                          <span>
                            Archive / transfer {myCourses} community course(s) to Co-Instructor
                          </span>
                        </label>
                      )}
                      {role === "Government" && (
                        <div className="pt-1">
                          <label className="mb-1 block font-semibold">
                            Signatory Handover ({pendingTickets} pending review tickets)
                          </label>
                          <input
                            type="text"
                            value={handoverTo}
                            onChange={(e) => setHandoverTo(e.target.value)}
                            placeholder="e.g. Deputy Secretary • Commerce & Customs"
                            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 outline-none"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={offboardReason}
                        onChange={(e) => setOffboardReason(e.target.value)}
                        placeholder={`Reason for offboarding ${role} role...`}
                        className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                      />
                      <button
                        type="button"
                        disabled={blocked}
                        onClick={() => {
                          offboardRole(
                            role,
                            offboardReason,
                            role === "Government" ? handoverTo : undefined
                          );
                          setOffboardReason("");
                        }}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2 font-semibold text-rose-700 hover:bg-rose-500/20 disabled:cursor-not-allowed disabled:opacity-45 dark:text-rose-300"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>Offboard {role}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}

      {/* TAB 2: MULTI-CURRENCY WALLET */}
      {tab === "wallet" && (
        <div className="space-y-5">
          {/* Balances Strip */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
            {CURRENCIES.map((c) => (
              <div
                key={c}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
              >
                <div className="text-xs font-semibold text-[var(--text-secondary)]">{c}</div>
                <div className="mt-1 text-base font-bold">
                  {CURRENCY_SYMBOLS[c]}
                  {Math.round(walletBalances[c]).toLocaleString("en-US")}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* FX Swap */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center justify-between gap-2 text-sm font-bold">
                <span className="flex items-center gap-2">
                  <ArrowLeftRight className="h-4 w-4 mod-text" />
                  <span>Zero-Spread BRICS+ FX Swap</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const prevFrom = swapFrom;
                    setSwapFrom(swapTo);
                    setSwapTo(prevFrom);
                  }}
                  className="rounded-lg border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-semibold hover:mod-border"
                  title="Flip currencies"
                >
                  Flip ⇄
                </button>
              </div>
              <div className="mt-3 space-y-2.5 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={swapFrom}
                    onChange={(e) => {
                      const nextFrom = e.target.value as CurrencyCode;
                      setSwapFrom(nextFrom);
                      if (nextFrom === swapTo) {
                        setSwapTo(CURRENCIES.find((c) => c !== nextFrom) ?? "CNY");
                      }
                    }}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c} value={c}>
                        From: {c}
                      </option>
                    ))}
                  </select>
                  <select
                    value={swapTo}
                    onChange={(e) => {
                      const nextTo = e.target.value as CurrencyCode;
                      setSwapTo(nextTo);
                      if (nextTo === swapFrom) {
                        setSwapFrom(CURRENCIES.find((c) => c !== nextTo) ?? "INR");
                      }
                    }}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c} value={c}>
                        To: {c}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="number"
                  min={1}
                  value={swapAmt}
                  onChange={(e) => setSwapAmt(Math.max(0, Number(e.target.value)))}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
                />
                <div className="flex items-center justify-between rounded-xl bg-[var(--bg-elevated)] p-2.5 text-[11px]">
                  <span>
                    You receive: <strong>{estSwapOut.toLocaleString()} {swapTo}</strong> (0% spread)
                  </span>
                  <span className="text-[var(--text-secondary)]">
                    Bal: {CURRENCY_SYMBOLS[swapFrom]}{Math.round(walletBalances[swapFrom]).toLocaleString()}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => swapCurrency(swapFrom, swapTo, swapAmt)}
                  className="w-full rounded-xl mod-bar py-2 font-semibold text-white hover:bg-teal-700"
                >
                  Swap Instantly (+150 XP)
                </button>
              </div>
            </div>

            {/* P2P Send */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2 text-sm font-bold">
                <Send className="h-4 w-4 mod-text" />
                <span>P2P Instant Transfer</span>
              </div>
              <div className="mt-3 space-y-2.5 text-xs">
                <input
                  type="text"
                  value={p2pRecipient}
                  onChange={(e) => setP2pRecipient(e.target.value)}
                  placeholder="Recipient BricsID or Handle"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={1}
                    value={p2pAmount}
                    onChange={(e) => setP2pAmount(Math.max(0, Number(e.target.value)))}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
                  />
                  <select
                    value={p2pCurrency}
                    onChange={(e) => setP2pCurrency(e.target.value as CurrencyCode)}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => sendP2P(p2pRecipient, p2pAmount, p2pCurrency)}
                  className="w-full rounded-xl mod-bar py-2 font-semibold text-white hover:bg-teal-700"
                >
                  Send Now (+30 XP)
                </button>
              </div>
            </div>

            {/* Add Funds */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <div className="flex items-center gap-2 text-sm font-bold">
                <PlusCircle className="h-4 w-4 mod-text" />
                <span>Add Funds (UPI / Pix / UnionPay)</span>
              </div>
              <div className="mt-3 space-y-2.5 text-xs">
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    min={1}
                    value={topupAmt}
                    onChange={(e) => setTopupAmt(Math.max(0, Number(e.target.value)))}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2"
                  />
                  <select
                    value={topupCurr}
                    onChange={(e) => setTopupCurr(e.target.value as CurrencyCode)}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2"
                  >
                    {CURRENCIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => addFundsToWallet(topupAmt, topupCurr)}
                  className="w-full rounded-xl border mod-border py-2 font-semibold mod-text hover:mod-soft dark:text-teal-400"
                >
                  Add Funds to Wallet
                </button>
              </div>
            </div>
          </div>

          {/* Ledger */}
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold">Recent Transactions</h2>
              <div className="flex flex-wrap gap-1.5">
                {["All", "Credit", "Debit", "FX Swap", "Escrow", "Reward"].map((tp) => (
                  <button
                    key={tp}
                    type="button"
                    onClick={() => setTxFilter(tp)}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                      txFilter === tp
                        ? "mod-btn"
                        : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                    }`}
                  >
                    {tp}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 divide-y divide-[var(--border-subtle)] text-xs">
              {(() => {
                const filteredTx = transactions.filter(
                  (tx) => txFilter === "All" || tx.type === txFilter
                );
                if (filteredTx.length === 0) {
                  return (
                    <div className="py-6 text-center text-[var(--text-secondary)]">
                      No {txFilter} transactions yet.
                    </div>
                  );
                }
                return filteredTx.map((tx) => (
                  <div key={tx.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                    <div>
                      <div className="font-semibold">{tx.title}</div>
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {tx.type} • {tx.timestamp} •{" "}
                        <span
                          className={
                            tx.status === "Escrow Held"
                              ? "font-semibold text-amber-600 dark:text-amber-400"
                              : ""
                          }
                        >
                          {tx.status}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      {tx.status === "Escrow Held" && (
                        <button
                          type="button"
                          onClick={() => releaseEscrowTransaction(tx.id)}
                          className="rounded-lg bg-emerald-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-emerald-700"
                        >
                          Release Escrow (+25 XP)
                        </button>
                      )}
                      <div
                        className={`font-bold ${
                          tx.type === "Debit" ? "text-rose-500" : "text-emerald-600 dark:text-emerald-400"
                        }`}
                      >
                        {tx.type === "Debit" ? "-" : "+"}
                        {CURRENCY_SYMBOLS[tx.currency]}
                        {tx.amount.toLocaleString()}
                      </div>
                    </div>
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: UNIFIED ESCROW & DISPUTE RESOLUTION HUB */}
      {tab === "escrow" && (() => {
        const heldTx = transactions.filter((t) => t.status === "Escrow Held");
        const heldBookings = lifeBookings.filter((b) => b.status === "Escrow Held");
        const escrowRfqs = rfqs.filter((r) => r.status === "Escrow Ready");
        const totalEscrows = heldTx.length + heldBookings.length + escrowRfqs.length;

        return (
          <div className="space-y-4">
            <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-5">
              <div>
                <h2 className="text-base font-bold">
                  Unified BricsPay Escrow & AI Dispute Resolution Hub
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Track all cross-border B2B trade, surgical, wedding & P2P escrows in one sovereign ledger
                </p>
              </div>
              <span className="mod-soft rounded-full px-3 py-1 text-xs font-bold">
                {totalEscrows} Active {totalEscrows === 1 ? "Escrow" : "Escrows"}
              </span>
            </div>

            {totalEscrows === 0 ? (
              <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                No active escrows right now. Lock a B2B RFQ in BricsTrade or book a BricsCare / BricsCelebrations escrow to track it here.
              </div>
            ) : (
              <div className="grid gap-4 lg:grid-cols-2">
                {heldTx.map((tx) => (
                  <div key={tx.id} className="brics-card rounded-2xl p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="mod-soft rounded-lg px-2 py-0.5 font-bold">
                        BricsPay Wallet Escrow
                      </span>
                      <span className="rounded-lg bg-amber-500/15 px-2 py-0.5 font-bold text-amber-700 dark:text-amber-300">
                        {tx.status}
                      </span>
                    </div>
                    <div className="mt-2 text-sm font-bold">{tx.title}</div>
                    <div className="mt-1 text-[var(--text-secondary)]">
                      Locked: {CURRENCY_SYMBOLS[tx.currency]}
                      {tx.amount.toLocaleString()} {tx.currency} • {tx.timestamp}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => releaseEscrowTransaction(tx.id)}
                        className="mod-btn flex-1 rounded-xl py-2 font-semibold"
                      >
                        Release Milestone (+25 XP)
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openAiWithPrompt(
                            `Run AI Escrow & Dispute Mediation check on "${tx.title}" (${tx.amount} ${tx.currency}).`
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-3 py-2 font-semibold hover:mod-border"
                      >
                        <Sparkles className="h-3.5 w-3.5 mod-text" />
                        <span>AI Mediation</span>
                      </button>
                    </div>
                  </div>
                ))}

                {heldBookings.map((bk) => (
                  <div key={bk.id} className="brics-card rounded-2xl p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="mod-soft rounded-lg px-2 py-0.5 font-bold">
                        {bk.category} Escrow
                      </span>
                      <span className="rounded-lg bg-amber-500/15 px-2 py-0.5 font-bold text-amber-700 dark:text-amber-300">
                        {bk.status}
                      </span>
                    </div>
                    <div className="mt-2 text-sm font-bold">{bk.title}</div>
                    <div className="mt-1 text-[var(--text-secondary)]">
                      Ref: <span className="font-mono font-semibold">{bk.refCode}</span> •{" "}
                      {bk.amount.toLocaleString()} {bk.currency}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => confirmLifeEscrowBooking(bk.id)}
                        className="mod-btn flex-1 rounded-xl py-2 font-semibold"
                      >
                        Confirm Service (+25 XP)
                      </button>
                      <button
                        type="button"
                        onClick={() => refundLifeBooking(bk.id)}
                        className="rounded-xl border border-rose-500/40 px-3 py-2 font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
                      >
                        Cancel & Refund
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openAiWithPrompt(
                            `Review ${bk.category} escrow terms & cancellation protection for "${bk.title}" (Ref: ${bk.refCode}).`
                          )
                        }
                        className="inline-flex items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] px-3 py-2 font-semibold hover:mod-border"
                      >
                        <Sparkles className="h-3.5 w-3.5 mod-text" />
                        <span>AI Mediation</span>
                      </button>
                    </div>
                  </div>
                ))}

                {escrowRfqs.map((r) => (
                  <div key={r.id} className="brics-card rounded-2xl p-4 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="mod-soft rounded-lg px-2 py-0.5 font-bold">
                        BricsTrade B2B Escrow
                      </span>
                      <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
                        {r.status}
                      </span>
                    </div>
                    <div className="mt-2 text-sm font-bold">{r.listingTitle}</div>
                    <div className="mt-1 text-[var(--text-secondary)]">
                      Qty: {r.quantity} • Total: {formatMoney(r.targetPriceUSD * r.quantity, currency)} •{" "}
                      {COUNTRY_FLAGS[r.destination]} {r.destination}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => navigateTo("commerce")}
                        className="mod-btn flex-1 rounded-xl py-2 font-semibold"
                      >
                        Open in BricsTrade
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          openAiWithPrompt(
                            `Audit B2B Bill of Lading & Escrow release checklist for "${r.listingTitle}" (${r.quantity} units to ${r.destination}).`
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-3 py-2 font-semibold hover:mod-border"
                      >
                        <Sparkles className="h-3.5 w-3.5 mod-text" />
                        <span>AI Audit</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {/* TAB 4: GAMIFICATION & QUESTS */}
      {tab === "gamification" && (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="flex items-center gap-2 text-base font-bold">
              <Trophy className="h-5 w-5 text-amber-500" />
              <span>Level {level} BRICS+ Explorer</span>
            </div>
            <div className="mt-2 text-3xl font-extrabold mod-text">
              {xp} XP
            </div>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {streakDays}-day active streak • Redeem XP directly into Wallet credits
            </p>
            <button
              type="button"
              disabled={xp < 500}
              onClick={redeemXpToWallet}
              className="mt-4 w-full rounded-xl bg-amber-500 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {xp < 500
                ? `Need ${500 - xp} more XP to Redeem (${formatMoney(1000 / FX_RATES.INR, currency)})`
                : `Redeem 500 XP → ${formatMoney(1000 / FX_RATES.INR, currency)} Wallet Credit`}
            </button>
          </div>

          <div className="space-y-3 lg:col-span-2">
            {quests.map((q) => (
              <div
                key={q.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <span>{q.title}</span>
                    {q.completed && (
                      <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                        COMPLETED
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--text-secondary)]">{q.description}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-600 dark:text-amber-400">
                    +{q.xpReward} XP
                  </span>
                  {!q.completed && (
                    <button
                      type="button"
                      onClick={() => setActiveSection(q.module)}
                      className="rounded-xl mod-bar px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-700"
                    >
                      Go
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
