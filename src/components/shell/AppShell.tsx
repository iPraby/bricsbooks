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
  Compass,
  Languages,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { BricsLanguage, CurrencyCode, PrimarySection, UserRole } from "@/types/brics";
import { CURRENCY_SYMBOLS, FX_RATES, RETAIL_PRODUCTS, formatMoney } from "@/data/mockData";
import { LANGUAGES, getLanguageDir, getTranslations } from "@/data/i18n";
import { AiCopilotDrawer } from "./AiCopilotDrawer";
import { CommandPalette } from "./CommandPalette";
import { DEMO_TOURS, GuidedTourBar } from "./GuidedTourBar";
import { PassVoucherModal } from "@/components/modals/PassVoucherModal";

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
    language,
    setLanguage,
    toasts,
    dismissToast,
    startTour,
  } = useBrics();

  const t = getTranslations(language);
  const settingsDialogRef = useRef<HTMLDialogElement>(null);
  const cartDialogRef = useRef<HTMLDialogElement>(null);
  const notifDialogRef = useRef<HTMLDialogElement>(null);
  const toursDialogRef = useRef<HTMLDialogElement>(null);
  const commandPaletteOpenRef = useRef<(() => void) | null>(null);
  const [themePref, setThemePref] = useState<"light dark" | "light" | "dark">("light");

  // Hydrate theme preference asynchronously to avoid cascading renders in effect
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = localStorage.getItem("color-scheme");
        if (saved === "light" || saved === "dark") {
          setThemePref(saved);
        } else if (saved === "system") {
          setThemePref("light dark");
        }
      } catch {
        // ignore storage errors
      }
    });
  }, []);

  // Apply color-scheme, data-theme, lang, and dir to <html> cleanly inside effect
  useEffect(() => {
    const syncHtmlAttributes = () => {
      const meta = document.querySelector('meta[name="color-scheme"]');
      if (meta) meta.setAttribute("content", themePref);
      const resolved =
        themePref === "light dark"
          ? window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
          : themePref;
      document.documentElement.setAttribute("data-theme", resolved);
      document.documentElement.style.setProperty("color-scheme", themePref);
      document.documentElement.setAttribute("lang", language);
      document.documentElement.setAttribute("dir", getLanguageDir(language));
    };

    syncHtmlAttributes();
    if (themePref !== "light dark") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    mq.addEventListener("change", syncHtmlAttributes);
    return () => mq.removeEventListener("change", syncHtmlAttributes);
  }, [themePref, language]);

  // Safari fallback for <dialog closedby="any"> using pointerdown + pointerup outside rect
  useEffect(() => {
    const attachFallback = (dialog: HTMLDialogElement | null) => {
      if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    };
    const c1 = attachFallback(settingsDialogRef.current);
    const c2 = attachFallback(cartDialogRef.current);
    const c3 = attachFallback(notifDialogRef.current);
    const c4 = attachFallback(toursDialogRef.current);
    return () => {
      c1?.();
      c2?.();
      c3?.();
      c4?.();
    };
  }, []);

  const applyTheme = (next: "light dark" | "light" | "dark") => {
    setThemePref(next);
    try {
      localStorage.setItem("color-scheme", next === "light dark" ? "system" : next);
    } catch {
      // ignore storage errors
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
      <a href="#main-content" className="visually-hidden">
        {t.skipToContent}
      </a>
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
                    {t.superApp}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {t.tagline}
                </p>
              </div>
            </button>
          </div>

          {/* Global AI Search (Desktop) */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute start-3 top-2.5 h-4 w-4 text-[var(--text-secondary)]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2 ps-9 pe-20 text-xs outline-none focus:border-teal-600"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label={t.clear}
                className="absolute end-12 top-2 rounded p-0.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => commandPaletteOpenRef.current?.()}
              aria-label="Open Command Palette"
              title="Open Command Palette (Ctrl/Cmd + K)"
              className="absolute end-2 top-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--text-secondary)] hover:border-teal-600 hover:text-[var(--text-primary)]"
            >
              {t.commandKHint}
            </button>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Gamification XP Pill */}
            <button
              type="button"
              onClick={() => navigateTo("identity", { identityTab: "gamification" })}
              title="Gamification Level & Quests"
              className="hidden items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium hover:border-amber-500 xl:inline-flex"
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
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold hover:border-teal-600"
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
              className="min-h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5 text-xs font-medium outline-none"
            >
              {CURRENCIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            {/* Language Switcher */}
            <label className="hidden min-h-10 items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 text-xs font-medium sm:inline-flex">
              <Languages className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
              <select
                aria-label={t.languageLabel}
                value={language}
                onChange={(e) => setLanguage(e.target.value as BricsLanguage)}
                className="bg-transparent py-1.5 text-xs font-medium outline-none"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.label}
                  </option>
                ))}
              </select>
            </label>

            {/* Role Switcher */}
            <select
              aria-label="Demo Persona Role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="hidden min-h-10 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5 text-xs font-medium outline-none lg:block"
            >
              {ROLES.map((r) => (
                <option key={r} value={r}>
                  {t.roles[r]}{offboardedRoles[r] ? " (Offboarded)" : ""}
                </option>
              ))}
            </select>

            {/* BricsID Status */}
            <button
              type="button"
              onClick={() => navigateTo("identity", { identityTab: "id" })}
              className={`hidden items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold 2xl:inline-flex ${
                bricsId.kycStatus === "Verified"
                  ? "bg-emerald-600/15 text-emerald-700 dark:text-emerald-400"
                  : "bg-amber-500/15 text-amber-700 dark:text-amber-400"
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>BricsID: {bricsId.kycStatus}</span>
            </button>

            {/* Demo Tours Button */}
            <button
              type="button"
              onClick={() => toursDialogRef.current?.showModal()}
              className="hidden min-h-10 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-semibold hover:border-teal-600 md:inline-flex"
              aria-label={t.demoTours}
              title={t.demoTours}
            >
              <Compass className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
              <span className="hidden xl:inline">{t.demoTours}</span>
            </button>

            {/* Notifications Button */}
            <button
              type="button"
              onClick={() => notifDialogRef.current?.showModal()}
              className="relative flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 hover:border-teal-600"
              aria-label={t.notifications}
            >
              <Bell className="h-4 w-4" />
              {notifications.filter((n) => !n.read).length > 0 && (
                <span className="absolute -end-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white">
                  {notifications.filter((n) => !n.read).length}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              type="button"
              onClick={() => cartDialogRef.current?.showModal()}
              className="relative flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 hover:border-teal-600"
              aria-label={t.cart}
            >
              <ShoppingCart className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -end-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* AI Copilot Toggle */}
            <button
              type="button"
              onClick={() => setAiDrawerOpen(true)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-500 via-emerald-500 to-sky-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md shadow-teal-600/20 hover:opacity-95"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.aiLabel}</span>
            </button>

            {/* Settings Modal Trigger */}
            <button
              type="button"
              onClick={() => settingsDialogRef.current?.showModal()}
              className="flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2 hover:border-teal-600"
              aria-label={t.settings}
            >
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
        {/* Mobile AI Search */}
        <div className="border-t border-[var(--border-subtle)] px-4 py-2 md:hidden">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute start-3 top-2.5 h-3.5 w-3.5 text-[var(--text-secondary)]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchMobilePlaceholder}
                className="min-h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-1.5 ps-8 pe-8 text-xs outline-none focus:border-teal-600"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label={t.clear}
                  className="absolute end-2 top-2 rounded p-1 text-[var(--text-secondary)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={() => commandPaletteOpenRef.current?.()}
              aria-label="Open Command Palette"
              className="min-h-10 shrink-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-xs font-semibold text-[var(--text-secondary)]"
            >
              {t.commandKHint}
            </button>
            <button
              type="button"
              onClick={() => toursDialogRef.current?.showModal()}
              aria-label={t.demoTours}
              className="flex min-h-10 min-w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-sky-600 dark:text-sky-400"
            >
              <Compass className="h-4 w-4" />
            </button>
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
                        className={`flex w-full items-center gap-3 rounded-2xl px-3.5 py-2.5 text-start transition ${
                          active ? item.activeBg : "hover:bg-[var(--bg-surface)]"
                        }`}
                      >
                        <Icon className={`h-5 w-5 shrink-0 ${active ? "text-white" : item.iconColor}`} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1 text-sm font-semibold">
                            <span className="truncate">{t.nav[item.id].label}</span>
                            {isPrimary && (
                              <span
                                className={`rounded px-1.5 py-0.5 text-[9px] font-bold uppercase ${
                                  active ? "bg-white/20 text-white" : "mod-soft"
                                }`}
                              >
                                {t.roles[role]}
                              </span>
                            )}
                          </div>
                          <div
                            className={`truncate text-[11px] ${
                              active ? "text-white/85" : "text-[var(--text-secondary)]"
                            }`}
                          >
                            {t.nav[item.id].sublabel}
                          </div>
                        </div>
                      </button>
                    );
                  })}

                  {/* Sidebar Role & BricsID Quick Card */}
                  <div className="brics-card mt-4 space-y-2.5 rounded-2xl p-3.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{t.roles[role]} Focus</span>
                      <span className="mod-text">Lvl {level} • {xp} XP</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)]">
                      {t.roleFocus[role]}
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
              <main
                id="main-content"
                tabIndex={-1}
                className="mod-workspace min-w-0 flex-1 overflow-x-hidden rounded-3xl p-3 outline-none sm:p-5"
              >
                <div className="brics-card mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3.5 py-2.5 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="mod-soft rounded-lg px-2 py-0.5 font-bold">
                      {role === "Government"
                        ? `Gov: ${bricsId.govDepartment ?? "Commerce & Customs"}`
                        : `${t.roles[role]} Mode`}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      {t.roleFocus[role]}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Switch Role"
                      value={role}
                      onChange={(e) => setRole(e.target.value as UserRole)}
                      className="min-h-10 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1 text-[11px] font-semibold outline-none lg:hidden"
                    >
                      {ROLES.map((r) => (
                        <option key={r} value={r}>
                          {t.roles[r]}{offboardedRoles[r] ? " (Offboarded)" : ""}
                        </option>
                      ))}
                    </select>
                    <span className="hidden text-[11px] text-[var(--text-secondary)] lg:inline">
                      {visibleNavItems.length} {t.roles[role]} sections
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
                          {t.roles[role]} Role Offboarded ({offRecord.offboardedAt}) • {offRecord.reason}
                        </span>
                        <button
                          type="button"
                          onClick={() => reactivateRole(role)}
                          className="mod-btn rounded-lg px-2.5 py-1 text-[11px] font-bold"
                        >
                          Reactivate {t.roles[role]}
                        </button>
                      </div>
                    );
                  }
                  if (doneCount < 3) {
                    return (
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]/80 px-3.5 py-2 text-xs">
                        <span className="text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-primary)]">{t.roles[role]} Onboarding:</strong>{" "}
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
                <GuidedTourBar />
                {children}
              </main>

              {/* Mobile Bottom Nav */}
              <nav
                aria-label="Mobile Navigation"
                style={{
                  gridTemplateColumns: `repeat(${visibleNavItems.length}, minmax(0, 1fr))`,
                }}
                className="fixed bottom-0 left-0 right-0 z-30 grid border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-0.5 py-1 lg:hidden"
              >
                {visibleNavItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveSection(item.id)}
                      className={`flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[9px] ${
                        active ? `${item.iconColor} font-bold` : "font-medium text-[var(--text-secondary)]"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="max-w-full truncate px-0.5">
                        {t.nav[item.id].label.replace("Brics", "").replace("ब्रिक्स ", "").replace("金砖", "")}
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

      {/* Cross-Module Command Palette (Cmd/Ctrl+K) */}
      <CommandPalette openRef={commandPaletteOpenRef} />

      {/* Printable QR Pass / Certificate / Receipt Modal */}
      <PassVoucherModal />

      {/* Stacked Live Toast Notifications */}
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="pointer-events-none fixed bottom-20 end-4 z-50 flex flex-col gap-2 lg:bottom-5"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex max-w-xs items-center justify-between gap-2 rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs font-medium text-white shadow-lg dark:bg-sky-700"
          >
            <span>{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label={t.close}
              className="shrink-0 rounded p-0.5 text-white/75 hover:bg-white/15 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      {/* Demo Tours Dialog */}
      <dialog
        ref={toursDialogRef}
        {...({ closedby: "any" } as React.HTMLAttributes<HTMLDialogElement>)}
        aria-labelledby="tours-dialog-title"
        className="m-auto w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-sky-600 dark:text-sky-400" />
            <h2 id="tours-dialog-title" className="text-base font-bold">
              {t.demoTours}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => toursDialogRef.current?.close()}
            className="rounded-lg p-1 hover:bg-[var(--bg-elevated)]"
            aria-label={t.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-2.5 p-4">
          {DEMO_TOURS.map((tour) => (
            <button
              key={tour.id}
              type="button"
              onClick={() => {
                const first = tour.steps[0];
                startTour(tour.id);
                if (first) {
                  setRole(first.role);
                  navigateTo(first.section, first.target);
                }
                toursDialogRef.current?.close();
              }}
              className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-start transition hover:border-sky-500"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="truncate">{tour.name}</span>
                  <span className="rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-semibold text-sky-700 dark:text-sky-300">
                    {tour.badge}
                  </span>
                </div>
                <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                  {tour.steps.length} guided steps • {tour.steps[0]?.title} → {tour.steps[tour.steps.length - 1]?.title}
                </p>
              </div>
              <span className="shrink-0 rounded-lg bg-sky-600 px-2.5 py-1 text-[11px] font-bold text-white">
                Start
              </span>
            </button>
          ))}
        </div>
      </dialog>

      {/* Notifications Dialog */}
      <dialog
        ref={notifDialogRef}
        {...({ closedby: "any" } as React.HTMLAttributes<HTMLDialogElement>)}
        aria-labelledby="notif-dialog-title"
        className="m-auto w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0 text-[var(--text-primary)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-3.5">
          <h2 id="notif-dialog-title" className="text-base font-bold">
            {t.activityAlerts} ({notifications.filter((n) => !n.read).length} unread)
          </h2>
          <div className="flex items-center gap-2">
            {notifications.some((n) => !n.read) && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="rounded-lg px-2 py-1 text-xs font-semibold text-sky-600 hover:bg-[var(--bg-elevated)] dark:text-sky-400"
              >
                {t.markAllRead}
              </button>
            )}
            <button
              type="button"
              onClick={() => notifDialogRef.current?.close()}
              className="rounded-lg p-1 hover:bg-[var(--bg-elevated)]"
              aria-label={t.close}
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
                className={`w-full rounded-xl border p-3 text-start transition ${
                  n.read
                    ? "border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 opacity-80"
                    : "border-sky-500/40 bg-sky-500/10"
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
            aria-label={t.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="max-h-80 space-y-3 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <p className="py-6 text-center text-sm text-[var(--text-secondary)]">
              {t.emptyCart}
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
                      className="min-h-8 min-w-8 rounded-lg border border-[var(--border-subtle)] p-1.5"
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
                      className="min-h-8 min-w-8 rounded-lg border border-[var(--border-subtle)] p-1.5"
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
                  className="w-full rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 py-2.5 text-sm font-semibold text-white hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-45"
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
            {t.settings}
          </h2>
          <button
            type="button"
            onClick={() => settingsDialogRef.current?.close()}
            className="rounded-lg p-1 hover:bg-[var(--bg-elevated)]"
            aria-label={t.close}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-5 p-5 text-sm">
          <div>
            <div className="mb-2 font-semibold">{t.appearanceLabel}</div>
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
                        ? "border-sky-600 bg-sky-600/10 text-sky-700 dark:text-sky-300"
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
            <label htmlFor="settings-lang-select" className="mb-1.5 block font-semibold">
              {t.languageLabel}
            </label>
            <select
              id="settings-lang-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as BricsLanguage)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs outline-none focus:border-sky-600"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.flag} {l.nativeName} ({l.label}){l.dir === "rtl" ? " • RTL" : ""}
                </option>
              ))}
            </select>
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
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs outline-none focus:border-sky-600"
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
              <span>{t.resetDemo}</span>
            </button>
          </div>
        </div>
      </dialog>
    </div>
  );
}
