"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Users,
  ShoppingBag,
  Newspaper,
  GraduationCap,
  Briefcase,
  HeartPulse,
  Landmark,
  ShieldCheck,
  Search,
  Sparkles,
  ShoppingCart,
  Settings,
  Wallet,
  Trophy,
  Flame,
  X,
  RotateCcw,
  Sun,
  Moon,
  Monitor,
  Trash2,
  Plus,
  Minus,
  Bell,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { CurrencyCode, PrimarySection, UserRole } from "@/types/brics";
import { CURRENCY_SYMBOLS, FX_RATES, RETAIL_PRODUCTS, formatMoney } from "@/data/mockData";
import { AiCopilotDrawer } from "./AiCopilotDrawer";

const NAV_ITEMS: {
  id: PrimarySection;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  activeBg: string;
  iconColor: string;
}[] = [
  {
    id: "social",
    label: "BricsStream",
    sublabel: "Social • BricsMeet • Chat",
    icon: Users,
    activeBg: "bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-md shadow-sky-600/20",
    iconColor: "text-sky-500",
  },
  {
    id: "commerce",
    label: "BricsMart & Trade",
    sublabel: "Retail B2C • Wholesale B2B",
    icon: ShoppingBag,
    activeBg: "bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-md shadow-orange-500/20",
    iconColor: "text-amber-500",
  },
  {
    id: "news",
    label: "BricsPulse",
    sublabel: "Bias Radar • AI Fact-Check",
    icon: Newspaper,
    activeBg: "bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-md shadow-rose-600/20",
    iconColor: "text-rose-500",
  },
  {
    id: "courses",
    label: "BricsLearn",
    sublabel: "Academy • AI Tutor",
    icon: GraduationCap,
    activeBg: "bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-md shadow-violet-600/20",
    iconColor: "text-violet-500",
  },
  {
    id: "investors",
    label: "BricsVentures",
    sublabel: "Investors • Deal Rooms",
    icon: Briefcase,
    activeBg: "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20",
    iconColor: "text-emerald-500",
  },
  {
    id: "life",
    label: "BricsLife",
    sublabel: "Care • Flights • Weddings",
    icon: HeartPulse,
    activeBg: "bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white shadow-md shadow-fuchsia-600/20",
    iconColor: "text-fuchsia-500",
  },
  {
    id: "gov",
    label: "BricsGov",
    sublabel: "Tenders • Customs • Visas",
    icon: Landmark,
    activeBg: "bg-gradient-to-r from-indigo-700 to-blue-700 text-white shadow-md shadow-indigo-700/20",
    iconColor: "text-indigo-500",
  },
  {
    id: "identity",
    label: "BricsID & Pay",
    sublabel: "Digital ID • BricsPay",
    icon: ShieldCheck,
    activeBg: "bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-md shadow-cyan-600/20",
    iconColor: "text-cyan-500",
  },
];

const CURRENCIES: CurrencyCode[] = ["INR", "CNY", "RUB", "BRL", "ZAR", "AED"];
const ROLES: UserRole[] = ["Citizen", "Merchant", "Educator", "Investor", "Government"];

export function AppShell({ children }: { children: React.ReactNode }) {
  const {
    activeSection,
    setActiveSection,
    navigateTo,
    currency,
    setCurrency,
    role,
    setRole,
    searchQuery,
    setSearchQuery,
    setAiDrawerOpen,
    xp,
    streakDays,
    bricsId,
    countryPolicies,
    walletBalances,
    cart,
    updateCartQty,
    checkoutCartWithWallet,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
    roleOnboardingCompleted,
    offboardedRoles,
    reactivateRole,
    geminiApiKey,
    setGeminiApiKey,
    resetDemo,
    toastMessage,
  } = useBrics();

  const settingsDialogRef = useRef<HTMLDialogElement>(null);
  const cartDialogRef = useRef<HTMLDialogElement>(null);
  const notifDialogRef = useRef<HTMLDialogElement>(null);
  const [themePref, setThemePref] = useState<"light dark" | "light" | "dark">("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("color-scheme");
      if (saved === "light" || saved === "dark") {
        setThemePref(saved);
      } else if (saved === "system") {
        setThemePref("light dark");
      } else {
        setThemePref("light");
      }
    } catch {
      // ignore
    }
  }, []);

  // Safari fallback for <dialog closedby="any">
  useEffect(() => {
    const attachFallback = (dialog: HTMLDialogElement | null) => {
      if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
      const handler = (event: MouseEvent) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        const inside =
          rect.top <= event.clientY &&
          event.clientY <= rect.top + rect.height &&
          rect.left <= event.clientX &&
          event.clientX <= rect.left + rect.width;
        if (!inside) dialog.close();
      };
      dialog.addEventListener("click", handler);
      return () => dialog.removeEventListener("click", handler);
    };
    const c1 = attachFallback(settingsDialogRef.current);
    const c2 = attachFallback(cartDialogRef.current);
    const c3 = attachFallback(notifDialogRef.current);
    return () => {
      c1?.();
      c2?.();
      c3?.();
    };
  }, []);

  const applyTheme = (next: "light dark" | "light" | "dark") => {
    setThemePref(next);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.setAttribute("content", next);
    const resolved =
      next === "light dark"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : next;
    document.documentElement.dataset.theme = resolved;
    document.documentElement.style.colorScheme = next;
    try {
      if (next === "light dark") {
        localStorage.setItem("color-scheme", "system");
      } else {
        localStorage.setItem("color-scheme", next);
      }
    } catch {
      // ignore
    }
  };

  const level = Math.floor(xp / 250) + 1;
  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotalUSD = cart.reduce((sum, item) => {
    const prod = RETAIL_PRODUCTS.find((p) => p.id === item.productId);
    return sum + (prod ? prod.priceUSD * item.quantity : 0);
  }, 0);

  return (
    <div className="flex min-h-screen flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur">
        <div className="brics-ribbon h-1 w-full" />
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 py-2.5">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveSection("social")}
              className="flex items-center gap-2.5 text-left"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 via-emerald-500 to-sky-600 font-extrabold text-white shadow-md">
                B+
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center gap-1.5 text-sm font-bold tracking-tight">
                  <span>Bricsbooks.com</span>
                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
                    SUPER-APP
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  Social • Trade • AI News • Academy • ID • Pay
                </p>
              </div>
            </button>
          </div>

          {/* Global AI Search (Desktop) */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[var(--text-secondary)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="AI Search across posts, B2B/B2C, news, courses, deals..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2 pl-9 pr-8 text-xs outline-none focus:border-teal-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-2.5 top-2 rounded p-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2">
            {/* Gamification XP Pill */}
            <button
              type="button"
              onClick={() => navigateTo("identity", { identityTab: "gamification" })}
              title="Gamification Level & Quests"
              className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium hover:border-amber-500 lg:inline-flex"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-500" />
              <span>Lvl {level}</span>
              <span className="text-[var(--text-secondary)]">• {xp} XP</span>
              <Flame className="h-3.5 w-3.5 text-orange-500" />
              <span>{streakDays}d</span>
            </button>

            {/* Wallet Pill */}
            <button
              type="button"
              onClick={() => navigateTo("identity", { identityTab: "wallet" })}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold hover:border-teal-600"
            >
              <Wallet className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
              <span>
                {CURRENCY_SYMBOLS[currency]}
                {Math.round(walletBalances[currency]).toLocaleString("en-US")}
              </span>
            </button>

            {/* Currency Switcher */}
            <select
              aria-label="Active Currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5 text-xs font-medium outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Role Switcher */}
            <select
              aria-label="Demo Persona Role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5 text-xs font-medium outline-none sm:block"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  Role: {r}{offboardedRoles[r] ? " (Offboarded)" : ""}
                </option>
              ))}
            </select>

            {/* BricsID Status */}
            <button
              type="button"
              onClick={() => navigateTo("identity", { identityTab: "id" })}
              className={`hidden items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold xl:inline-flex ${
                bricsId.kycStatus === "Verified"
                  ? "bg-emerald-600/15 text-emerald-700 dark:text-emerald-400"
                  : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>BricsID: {bricsId.kycStatus}</span>
            </button>

            {/* Notifications Button */}
            <button
              type="button"
              onClick={() => notifDialogRef.current?.showModal()}
              className="relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 hover:border-teal-600"
              aria-label="Open Notifications"
            >
              <Bell className="h-4 w-4" />
              {notifications.filter((n) => !n.read).length > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white">
                  {notifications.filter((n) => !n.read).length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => cartDialogRef.current?.showModal()}
              className="relative rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 hover:border-teal-600"
              aria-label="Open Cart"
            >
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* AI Copilot Toggle */}
            <button
              type="button"
              onClick={() => setAiDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-500 via-emerald-500 to-sky-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-teal-600/20 hover:opacity-95"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">BricsAI</span>
            </button>

            {/* Settings Modal Trigger */}
            <button
              type="button"
              onClick={() => settingsDialogRef.current?.showModal()}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 hover:border-teal-600"
              aria-label="Settings and Theme"
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
        {/* Mobile AI Search */}
        <div className="border-t border-[var(--border-subtle)] px-4 py-2 md:hidden">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[var(--text-secondary)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts, products, news, courses..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-1.5 pl-8 pr-8 text-xs outline-none focus:border-teal-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear mobile search"
                className="absolute right-2.5 top-1.5 rounded p-0.5 text-[var(--text-secondary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Body */}
      <div
        data-module={activeSection}
        className="mx-auto flex w-full max-w-[1440px] flex-1 gap-6 px-4 py-5 pb-24 lg:pb-8"
      >
        {/* Desktop Sidebar */}
        {(() => {
          const ROLE_SECTIONS: Record<UserRole, PrimarySection[]> = {
            Citizen: ["social", "life", "news", "commerce", "courses", "identity"],
            Merchant: ["commerce", "social", "news", "investors", "identity"],
            Educator: ["courses", "social", "news", "identity"],
            Investor: ["investors", "news", "social", "identity"],
            Government: ["gov", "news", "commerce", "social", "identity"],
          };
          const baseAllowed = ROLE_SECTIONS[role];
          const allowed = baseAllowed.includes(activeSection)
            ? baseAllowed
            : [...baseAllowed, activeSection];
          const visibleNavItems = allowed
            .map((id) => NAV_ITEMS.find((n) => n.id === id)!)
            .filter(Boolean);

          return (
            <>
              <aside className="hidden w-60 shrink-0 lg:block">
                <nav aria-label="Primary Modules" className="sticky top-20 space-y-1.5">
                  {visibleNavItems.map((item, idx) => {
                    const Icon = item.icon;
                    const active = activeSection === item.id;
                    const isPrimary = idx === 0;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveSection(item.id)}
                        className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition ${
                          active ? item.activeBg : "hover:bg-[var(--bg-surface)]"
                        }`}
                      >
                        <Icon className={`h-5 w-5 shrink-0 ${active ? "text-white" : item.iconColor}`} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1 text-sm font-semibold">
                            <span className="truncate">{item.label}</span>
                            {isPrimary && (
                              <span
                                className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                                  active ? "bg-white/20 text-white" : "mod-soft"
                                }`}
                              >
                                {role}
                              </span>
                            )}
                          </div>
                          <div
                            className={`truncate text-[11px] ${
                              active ? "text-white/85" : "text-[var(--text-secondary)]"
                            }`}
                          >
                            {item.sublabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}

                  {/* Sidebar Role & BricsID Quick Card */}
                  <div className="brics-card mt-4 space-y-2.5 rounded-2xl p-3.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{role} Focus</span>
                      <span className="mod-text">Lvl {level} • {xp} XP</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      {role === "Citizen" && "Social networking, cultural exchange, BricsCare & BricsTrip."}
                      {role === "Merchant" && "Export-Import AI Rating, BricsTrade RFQs & BricsFreight."}
                      {role === "Educator" && "Open Faculty Studio, AI 6-lang dubs & Live Campus."}
                      {role === "Investor" && "AI Due-Diligence, Deal Rooms & BricsMeet Pitch Rooms."}
                      {role === "Government" && "G2B Tenders, e-Visa & Customs approvals, & Townhalls."}
                    </p>
                    <div className="border-t border-[var(--border-subtle)] pt-2">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span>Trust Score</span>
                        <span className="mod-text font-bold">{bricsId.trustScore}/100</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
                        <div
                          className="mod-bar h-full rounded-full transition-all"
                          style={{ width: `${bricsId.trustScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </nav>
              </aside>

              {/* Active Module Content (Middle + Right Side) */}
              <main className="mod-workspace min-w-0 flex-1 overflow-x-hidden rounded-3xl p-3 sm:p-5">
                <div className="brics-card mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="mod-soft rounded-lg px-2 py-0.5 font-bold">
                      {role === "Government"
                        ? `Gov: ${bricsId.govDepartment ?? "Commerce & Customs"}`
                        : `${role} Mode`}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {role === "Citizen" && "Social, Cultural Stories, BricsLife, News & Learning"}
                      {role === "Merchant" && "BricsMart, BricsTrade B2B, Export-Import AI & Trade Finance"}
                      {role === "Educator" && "BricsLearn Digital University, Live Classes & Faculty Payouts"}
                      {role === "Investor" && "BricsVentures Deal Rooms, Macro Radar & Founder Network"}
                      {role === "Government" && "BricsGov Tenders, e-Visa & Customs Clearances, & Townhalls"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Switch Role"
                      value={role}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 text-[11px] font-semibold outline-none sm:hidden"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          Role: {r}{offboardedRoles[r] ? " (Offboarded)" : ""}
                        </option>
                      ))}
                    </select>
                    <span className="hidden text-[11px] text-[var(--text-secondary)] sm:inline">
                      {visibleNavItems.length} {role} sections
                    </span>
                  </div>
                </div>
                {(() => {
                  const offRecord = offboardedRoles[role];
                  const prefixMap: Record<UserRole, string> = {
                    Citizen: "cit-",
                    Merchant: "mer-",
                    Educator: "edu-",
                    Investor: "inv-",
                    Government: "gov-",
                  };
                  const prefix = prefixMap[role];
                  const doneCount = [1, 2, 3].filter(
                    (n) => roleOnboardingCompleted[`${prefix}${n}`]
                  ).length;
                  if (offRecord) {
                    return (
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-xs">
                        <span className="font-semibold text-amber-800 dark:text-amber-300">
                          {role} Role Offboarded ({offRecord.offboardedAt}) • {offRecord.reason}
                        </span>
                        <button
                          type="button"
                          onClick={() => reactivateRole(role)}
                          className="mod-btn rounded-lg px-2.5 py-1 text-[11px] font-bold"
                        >
                          Reactivate {role}
                        </button>
                      </div>
                    );
                  }
                  if (doneCount < 3) {
                    return (
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3.5 py-2 text-xs">
                        <span className="text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-primary)]">{role} Onboarding:</strong>{" "}
                          {doneCount}/3 steps complete (+30 XP per step)
                        </span>
                        <button
                          type="button"
                          onClick={() => navigateTo("identity", { identityTab: "id" })}
                          className="mod-border mod-soft rounded-lg border px-2.5 py-1 text-[11px] font-semibold"
                        >
                          Open Checklist & Offboarding →
                        </button>
                      </div>
                    );
                  }
                  return null;
                })()}
                {children}
              </main>

              {/* Mobile Bottom Nav */}
              <nav
                aria-label="Mobile Navigation"
                style={{
                  gridTemplateColumns: `repeat(${visibleNavItems.length}, minmax(0, 1fr))`,
                }}
                className="fixed bottom-0 left-0 right-0 z-30 grid border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-0.5 py-1.5 lg:hidden"
              >
                {visibleNavItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSection(item.id)}
                      className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[9px] ${
                        active ? `${item.iconColor} font-bold` : "font-medium text-[var(--text-secondary)]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="max-w-full truncate px-0.5">
                        {item.label.replace("Brics", "")}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </>
          );
        })()}
      </div>

      {/* AI Copilot Drawer */}
      <AiCopilotDrawer />

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-20 right-4 z-50 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-medium text-white shadow-lg lg:bottom-5 dark:bg-teal-600"
        >
          {toastMessage}
        </div>
      )}

      {/* Notifications Dialog */}
      <dialog
        ref={notifDialogRef}
        {...({ closedby: "any" } as React.HTMLAttributes<HTMLDialogElement>)}
        aria-labelledby="notif-dialog-title"
        className="m-auto w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 id="notif-dialog-title" className="text-base font-bold">
            Activity & Alerts ({notifications.filter((n) => !n.read).length} unread)
          </h2>
          <div className="flex items-center gap-2">
            {notifications.some((n) => !n.read) && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-teal-600 hover:bg-[var(--bg-elevated)] dark:text-teal-400"
              >
                Mark all read
              </button>
            )}
            <button
              type="button"
              onClick={() => notifDialogRef.current?.close()}
              className="rounded-lg p-1 hover:bg-[var(--bg-elevated)]"
              aria-label="Close Notifications"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>
        <div className="max-h-96 space-y-2 overflow-y-auto p-4">
          {notifications.length === 0 ? (
            <p className="py-6 text-center text-sm text-[var(--text-secondary)]">
              No notifications yet.
            </p>
          ) : (
            notifications.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  markNotificationRead(n.id);
                  notifDialogRef.current?.close();
                  navigateTo(n.module, n.deepLink);
                }}
                className={`w-full rounded-xl border p-3 text-left transition ${
                  n.read
                    ? "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 opacity-80"
                    : "border-teal-500/40 bg-teal-500/10"
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-bold">
                  <span>{n.title}</span>
                  <span className="shrink-0 text-[10px] font-medium text-[var(--text-secondary)]">
                    {n.timestamp}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">{n.detail}</p>
              </button>
            ))
          )}
        </div>
      </dialog>

      {/* Cart Dialog */}
      <dialog
        ref={cartDialogRef}
        {...({ closedby: "any" } as React.HTMLAttributes<HTMLDialogElement>)}
        aria-labelledby="cart-dialog-title"
        className="m-auto w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 id="cart-dialog-title" className="text-base font-bold">
            Bricsbooks Cart ({cartCount})
          </h2>
          <button
            type="button"
            onClick={() => cartDialogRef.current?.close()}
            className="rounded-lg p-1 hover:bg-[var(--bg-elevated)]"
            aria-label="Close Cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-80 space-y-3 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <p className="py-6 text-center text-sm text-[var(--text-secondary)]">
              Your cart is empty. Browse B2C Retail in Commerce!
            </p>
          ) : (
            cart.map((item) => {
              const prod = RETAIL_PRODUCTS.find((p) => p.id === item.productId);
              if (!prod) return null;
              const isRestricted = countryPolicies[
                bricsId.country
              ]?.blockedProductCategories.includes(prod.category);
              return (
                <div
                  key={item.productId}
                  className={`flex items-center justify-between gap-3 rounded-xl border p-3 ${
                    isRestricted
                      ? "border-rose-500/40 bg-rose-500/10"
                      : "border-[var(--border-subtle)]"
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{prod.title}</div>
                    <div className="text-xs text-[var(--text-secondary)]">
                      {formatMoney(prod.priceUSD, currency)} each
                    </div>
                    {isRestricted && (
                      <div className="mt-0.5 text-[11px] font-bold text-rose-600 dark:text-rose-400">
                        Restricted in {bricsId.country} — remove to checkout
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.productId, -1)}
                      className="rounded-lg border border-[var(--border-subtle)] p-1"
                      aria-label="Decrease quantity"
                    >
                      {item.quantity === 1 ? (
                        <Trash2 className="h-3.5 w-3.5 text-rose-500" />
                      ) : (
                        <Minus className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <span className="w-6 text-center text-xs font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateCartQty(item.productId, 1)}
                      className="rounded-lg border border-[var(--border-subtle)] p-1"
                      aria-label="Increase quantity"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
        {cart.length > 0 && (() => {
          const hasRestricted = cart.some((item) => {
            const prod = RETAIL_PRODUCTS.find((p) => p.id === item.productId);
            return prod
              ? countryPolicies[bricsId.country]?.blockedProductCategories.includes(
                  prod.category
                )
              : false;
          });
          const cartTotalLocal = cartTotalUSD * FX_RATES[currency];
          const currentBalance = walletBalances[currency];
          const insufficientFunds = currentBalance < cartTotalLocal;
          return (
            <div className="border-t border-[var(--border-subtle)] p-5">
              <div className="mb-1.5 flex items-center justify-between text-xs text-[var(--text-secondary)]">
                <span>BricsPay Wallet ({currency})</span>
                <span className={insufficientFunds ? "font-bold text-rose-500" : "font-semibold text-emerald-600 dark:text-emerald-400"}>
                  {CURRENCY_SYMBOLS[currency]}
                  {Math.round(currentBalance).toLocaleString("en-US")} available
                </span>
              </div>
              <div className="mb-3 flex items-center justify-between text-sm font-bold">
                <span>Total (Wallet Pay)</span>
                <span>{formatMoney(cartTotalUSD, currency)}</span>
              </div>
              {insufficientFunds && !hasRestricted ? (
                <button
                  type="button"
                  onClick={() => {
                    cartDialogRef.current?.close();
                    navigateTo("identity", { identityTab: "wallet" });
                  }}
                  className="w-full rounded-xl bg-amber-600 py-2.5 text-sm font-semibold text-white hover:bg-amber-700"
                >
                  Insufficient {currency} — Top Up in BricsPay Wallet
                </button>
              ) : (
                <button
                  type="button"
                  disabled={hasRestricted}
                  onClick={() => {
                    if (checkoutCartWithWallet()) {
                      cartDialogRef.current?.close();
                    }
                  }}
                  className="w-full rounded-xl bg-teal-600 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {hasRestricted
                    ? `Remove Restricted Item(s) for ${bricsId.country}`
                    : "Pay Instantly with BricsPay Wallet"}
                </button>
              )}
            </div>
          );
        })()}
      </dialog>

      {/* Settings Dialog */}
      <dialog
        ref={settingsDialogRef}
        {...({ closedby: "any" } as React.HTMLAttributes<HTMLDialogElement>)}
        aria-labelledby="settings-dialog-title"
        className="m-auto w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 id="settings-dialog-title" className="text-base font-bold">
            Prototype Settings
          </h2>
          <button
            type="button"
            onClick={() => settingsDialogRef.current?.close()}
            className="rounded-lg p-1 hover:bg-[var(--bg-elevated)]"
            aria-label="Close Settings"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-5 p-5 text-sm">
          <div>
            <div className="mb-2 font-semibold">Appearance (System / Light / Dark)</div>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "light dark" as const, label: "System", icon: Monitor },
                { id: "light" as const, label: "Light", icon: Sun },
                { id: "dark" as const, label: "Dark", icon: Moon },
              ].map((opt) => {
                const Icon = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => applyTheme(opt.id)}
                    className={`flex items-center justify-center gap-1.5 rounded-xl border py-2 text-xs font-medium ${
                      themePref === opt.id
                        ? "border-teal-600 bg-teal-600/10 text-teal-600 dark:text-teal-400"
                        : "border-[var(--border-subtle)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="gemini-key-input" className="mb-1.5 block font-semibold">
              Optional Gemini API Key (for Live BricsAI)
            </label>
            <input
              id="gemini-key-input"
              type="password"
              value={geminiApiKey}
              onChange={(e) => setGeminiApiKey(e.target.value)}
              placeholder="Leave blank to use built-in Smart Mock AI"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs outline-none focus:border-teal-600"
            />
          </div>

          <div className="border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              onClick={() => {
                resetDemo();
                settingsDialogRef.current?.close();
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/10 py-2.5 text-xs font-semibold text-rose-600 hover:bg-rose-500/20 dark:text-rose-400"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset All Demo Data to Defaults</span>
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
