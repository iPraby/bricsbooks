# Bricsbooks.com Changelog

Reverse-chronological grouped milestone history. See [MASTER_INDEX.md](./MASTER_INDEX.md) for file/symbol line ranges and deployment rules.

## v0.6.0 — 6-Category Architecture, i18n RTL & UX Upgrade (`0695874`)
- **6-Language i18n & RTL**: Added `EN`, `HI`, `ZH`, `RU`, `PT`, `AR` (automatic `dir="rtl"`, `lang="ar"`) in `src/data/i18n.ts` and `AppShell.tsx`.
- **Navigation & Shell**: Added URL hash routing (`#social`..`#identity`), `⌘K` `CommandPalette.tsx`, 4 multi-step `GuidedTourBar.tsx` tours, stacked `aria-live="polite"` toast queue, and `PassVoucherModal.tsx` (printable QR passes, certificates, receipts + JSON export).
- **Visuals & Charts**: Added `BricsVisuals.tsx` (`CitizenAvatar`, `ProductVisualBanner`, `HospitalVisualHeader`, `TrustScoreGauge`, `FxSparklineChart`, `VenturesPortfolioChart`, `DeterministicQrSvg`) and fixed `light-dark()` card shadows + undefined Gov CSS variables.
- **Module Upgrades**: Rich `BricsChat` Product/Escrow cards, `BRICS_FESTIVALS` strip, editable `CitizenSpaceView.tsx`, extracted `RoleLifecycleSection.tsx`, `next/dynamic` lazy module loading, and **0 ESLint errors/warnings**.

## v0.5.0 — Role Lifecycle, Filter Parity & UX Passes 11–23 (`6edc2c6`..`318a8af`)
- **Role Onboarding & Offboarding (`6edc2c6`, `fc8a475`, `cd487a5`)**: Per-role 3-step onboarding checklists, auto-sync triggers, safe offboarding blockers (escrow, RFQs, courses, deals, Gov handover), and reactivation.
- **Filter Parity & Empty States (`5322e2e`..`2409828`)**: Live in-cart badges, Fact-Check verdict filters, `My Enrolled` / `My Commits` / `My Passes` / Clearances / Tickets status filters, and 1-click filter resets.
- **Quick Polish (`7655bdc`, `318a8af`)**: 1-click BricsID Copy, FX Swap Flip button, BricsAI Escape-key close & Clear Chat, and safe nested `localStorage` hydration (`ba7fbd6`).

## v0.4.0 — Notifications, Talent Board & Unified Escrow Passes 5–10 (`806d8cf`..`337ba49`)
- **Cross-Module Hubs (`d45f2ce`, `337ba49`)**: Top-bar Notifications Center with deep-links, BRICS+ Talent & Jobs Board in `BricsLearn`, and Unified BricsPay Escrow Hub in `BricsID & Pay`.
- **Workflow Hardening (`806d8cf`..`9a6fb81`)**: `BricsTrip` auto-sync, global search parity across modules, Citizen Space profile parity, 10-country `BricsGov` policy support, and scaled `BricsChat` Quick Pay.

## v0.1.0–v0.3.0 — Core Super-App Foundation (`main` prior to `806d8cf`)
- Established 8 Bricsbooks modules (`BricsStream`, `BricsMart & Trade`, `BricsPulse`, `BricsLearn`, `BricsVentures`, `BricsLife`, `BricsGov`, `BricsID & Pay`), 5 role personas, 100% BRICS+ local currencies, `BricsAI` drawer, trackable `BricsGov` takedown tickets + citizen appeals, and GitHub Pages static export (`basePath: "/bricsbooks"`).
