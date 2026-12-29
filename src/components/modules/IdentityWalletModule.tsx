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
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import {
  COUNTRY_FLAGS,
  CURRENCY_SYMBOLS,
  FX_RATES,
  formatGovBricsId,
  formatMoney,
} from "@/data/mockData";
import { CurrencyCode, GovDepartment } from "@/types/brics";

const CURRENCIES: CurrencyCode[] = ["INR", "CNY", "RUB", "BRL", "ZAR", "AED"];
const GOV_DEPARTMENTS: GovDepartment[] = [
  "Commerce & Customs",
  "Health & Medical",
  "Education & Skills",
  "Digital & IT",
  "Finance & Central Bank",
  "External Affairs & Visas",
];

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
    addFundsToWallet,
    swapCurrency,
    sendP2P,
    releaseEscrowTransaction,
    xp,
    streakDays,
    quests,
    redeemXpToWallet,
    setActiveSection,
    deepLink,
    clearDeepLink,
    openAiWithPrompt,
  } = useBrics();

  const [tab, setTab] = useState<"id" | "wallet" | "gamification">("id");
  const [txFilter, setTxFilter] = useState<string>("All");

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
        <div className="grid w-full grid-cols-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[11px] font-semibold sm:flex sm:w-auto sm:text-xs">
          {[
            { id: "id" as const, label: "BricsID", icon: ShieldCheck },
            { id: "wallet" as const, label: "BricsPay", icon: Wallet },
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
                <div className="mt-0.5 font-mono text-sm font-bold">
                  {role === "Government"
                    ? formatGovBricsId(
                        bricsId.country,
                        bricsId.govTier ?? "FED",
                        bricsId.govDepartment ?? "Commerce & Customs",
                        bricsId.govGrade ?? "L2"
                      )
                    : bricsId.idNumber}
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
              <div className="flex items-center gap-2 text-sm font-bold">
                <ArrowLeftRight className="h-4 w-4 mod-text" />
                <span>Zero-Spread BRICS+ FX Swap</span>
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

      {/* TAB 3: GAMIFICATION & QUESTS */}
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
