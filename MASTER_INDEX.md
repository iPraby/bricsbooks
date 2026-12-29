# Bricsbooks.com — Master Codebase & Operations Index

> **Purpose:** Single low-token "book index" for navigating features, exact symbol/section line ranges, deployment stages, rules, and changelogs without scanning full files.
> Refresh line numbers after edits with: `npm run index`

---

## 1. Hard Project Rules (Non-Negotiable)
1. **100% Local Currencies in UI**: Display `INR`, `CNY`, `RUB`, `BRL`, `ZAR`, `AED` only. **Never display `USD` or `$` in visible UI** (internal `*USD` field names in `types/brics.ts` / `mockData.ts` are calculation baselines only).
2. **Original Nomenclature**: Use `BricsStream`, `BricsMeet`, `BricsChat`, `BricsCreators`, `BricsMart`, `BricsTrade`, `BricsFreight`, `BricsPulse`, `BricsLearn`, `BricsVentures`, `BricsLife`, `BricsCare`, `BricsFlights`, `BricsTrip`, `BricsCelebrations`, `BricsGov`, `BricsID`, `BricsPay`, `BricsAI`. Never use `Zoom` or `Udemy`.
3. **Sovereign Governance Rule**: Governments never auto-takedown posts; they raise trackable order-backed tickets (`raiseTakedownTicket`), reviewed by the BRICS entity (`reviewTakedownTicket`), with citizen appeals (`fileTakedownAppeal`).
4. **Admin / Super-Admin Role**: Explicitly **parked** — do not add an Admin role unless requested.
5. **Static Export Config**: `next.config.ts` uses `output: "export"`, `basePath: "/bricsbooks"`, `images: { unoptimized: true }`. Keep `out/.nojekyll` for GitHub Pages.
6. **Theme & Accessibility**: Light mode default (`color-scheme`), dynamic module palette (`.mod-*` CSS classes; avoid hardcoded `teal-*` in modules), `:focus-visible`, `<dialog closedby="any">` + pointerdown/up fallback.

---

## 2. Feature → File Routing Map

| Feature / Domain | Primary File(s) |
| --- | --- |
| App Shell, Top Bar, Nav, Dialogs, Toasts | `src/components/shell/AppShell.tsx` |
| Lazy Module Loader & Skeleton | `src/app/page.tsx` |
| Global State, Hash Routing, Persistence | `src/context/BricsContext.tsx` |
| TypeScript Interfaces & State Types | `src/types/brics.ts` |
| Mock Seed Data & Currency Formatters | `src/data/mockData.ts` |
| 6-Language UI i18n, RTL & Festivals | `src/data/i18n.ts` |
| Theme Tokens, Module Palettes & Print CSS | `src/app/globals.css` |
| `⌘K` Cross-Module Command Palette | `src/components/shell/CommandPalette.tsx` |
| Guided Stakeholder Demo Tours | `src/components/shell/GuidedTourBar.tsx` |
| BricsAI Copilot Drawer | `src/components/shell/AiCopilotDrawer.tsx` |
| Printable QR Pass / Certificate / Receipt | `src/components/modals/PassVoucherModal.tsx` |
| Reusable SVG Avatars, Banners, Charts, QR | `src/components/visuals/BricsVisuals.tsx` |
| `BricsStream`, `BricsCreators`, `BricsMeet`, `BricsChat` | `src/components/modules/SocialLiveModule.tsx` |
| Editable Member Citizen Space Profile | `src/components/modules/social/CitizenSpaceView.tsx` |
| `BricsMart` B2C, `BricsTrade` B2B, Export AI, `BricsFreight` | `src/components/modules/CommerceModule.tsx` |
| `BricsPulse` News, Bias Radar, Fact-Check, Summits | `src/components/modules/NewsModule.tsx` |
| `BricsLearn` Digital University, Studio, Talent Board | `src/components/modules/CoursesModule.tsx` |
| `BricsVentures` Deal Rooms, Pitch Form, Portfolio | `src/components/modules/InvestorsModule.tsx` |
| `BricsCare`, `BricsFlights`, `BricsTrip`, `BricsCelebrations` | `src/components/modules/LifeModule.tsx` |
| `BricsGov` Tenders, Clearances, Policies, Tickets | `src/components/modules/GovModule.tsx` |
| `BricsID`, `BricsPay` Wallet/FX, Escrow Hub, Quests | `src/components/modules/IdentityWalletModule.tsx` |
| Role Onboarding Checklist & Safe Offboarding | `src/components/modules/identity/RoleLifecycleSection.tsx` |

---

## 3. Code Symbol & Line-Range Index

<!-- BEGIN:AUTO_SYMBOL_INDEX -->

### `src/app/layout.tsx` (44 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `metadata` | `L15-19` | Constant / config |
| `RootLayout` | `L21-43` | React UI component |

### `src/app/page.tsx` (89 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `HomePage` | `L80-88` | React UI component |

### `src/components/modals/PassVoucherModal.tsx` (173 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `PassVoucherModal` | `L10-172` | React UI component |

### `src/components/modules/CommerceModule.tsx` (988 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `CommerceModule` | `L41-987` | React UI component |
| `[UI] TAB 1: AMAZON B2C RETAIL` | `L189` | Module tab section |
| `[UI] TAB 2: ALIBABA B2B WHOLESALE` | `L393` | Module tab section |
| `[UI] TAB 3: CROSS-BORDER LOGISTICS & CUSTOMS ESTIMATOR` | `L683` | Module tab section |
| `[UI] TAB 4: START EXPORT-IMPORT BUSINESS WITH AI RATING` | `L805` | Module tab section |

### `src/components/modules/CoursesModule.tsx` (896 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `CoursesModule` | `L33-895` | React UI component |
| `[UI] TAB 1: UNIVERSITY CATALOG` | `L191` | Module tab section |
| `[UI] TAB 2: OPEN FACULTY STUDIO ("ANYONE CAN TEACH")` | `L453` | Module tab section |
| `[UI] TAB 3: DEGREE PATHWAYS & LIVE CAMPUS` | `L613` | Module tab section |
| `[UI] TAB 4: BRICS+ TALENT & JOBS BOARD` | `L705` | Module tab section |

### `src/components/modules/GovModule.tsx` (833 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `GovModule` | `L49-832` | React UI component |
| `[UI] TAB 1: G2B PUBLIC TENDERS` | `L222` | Module tab section |
| `[UI] TAB 2: VISA, CUSTOMS & COMPLIANCE APPROVALS` | `L322` | Module tab section |
| `[UI] TAB 3: CITIZEN TOWNHALLS & OFFICIAL ADVISORIES` | `L449` | Module tab section |
| `[UI] TAB 4: COUNTRY CONTENT POLICY & FILTERS` | `L519` | Module tab section |

### `src/components/modules/IdentityWalletModule.tsx` (905 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `IdentityWalletModule` | `L43-904` | React UI component |
| `[UI] TAB 1: BRICS ID & KYC` | `L142` | Module tab section |
| `[UI] TAB 2: MULTI-CURRENCY WALLET` | `L419` | Module tab section |
| `[UI] TAB 3: UNIFIED ESCROW & DISPUTE RESOLUTION HUB` | `L682` | Module tab section |
| `[UI] TAB 4: GAMIFICATION & QUESTS` | `L840` | Module tab section |

### `src/components/modules/InvestorsModule.tsx` (355 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `InvestorsModule` | `L15-354` | React UI component |

### `src/components/modules/LifeModule.tsx` (1003 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `LifeModule` | `L153-1002` | React UI component |
| `[UI] TAB 1: BRICSCARE (HOSPITALS, OPERATIONS & MEDICAL)` | `L272` | Module tab section |
| `[UI] TAB 2: BRICSFLIGHTS` | `L367` | Module tab section |
| `[UI] TAB 3: BRICSTRIP (AI TRAVEL PLANNER)` | `L453` | Module tab section |
| `[UI] TAB 4: BRICSCELEBRATIONS (WEDDING & EVENT PLANNER)` | `L749` | Module tab section |
| `[UI] TAB 5: MY BOOKINGS & DIGITAL PASSES` | `L880` | Module tab section |

### `src/components/modules/NewsModule.tsx` (400 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `NewsModule` | `L14-399` | React UI component |

### `src/components/modules/SocialLiveModule.tsx` (1678 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `SocialLiveModule` | `L33-1677` | React UI component |
| `[UI] CITIZEN SPACE (MEMBER PROFILE & MOMENTS HUB)` | `L208` | Module tab section |
| `[UI] TAB 1: SOCIAL FEED` | `L217` | Module tab section |
| `[UI] TAB 2: ZOOM-LIKE LIVE ROOMS` | `L808` | Module tab section |
| `[UI] TAB 3: UNIFIED MESSAGING / TRADE CHAT` | `L1138` | Module tab section |
| `[UI] TAB 4: BRICSCREATORS (INFLUENCERS: REELS, VIDEOS, THREADS)` | `L1450` | Module tab section |

### `src/components/modules/identity/RoleLifecycleSection.tsx` (328 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `RoleLifecycleSection` | `L39-327` | React UI component |

### `src/components/modules/social/CitizenSpaceView.tsx` (581 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `CitizenProfileInfo` | `L19-30` | interface CitizenProfileInfo |
| `CITIZEN_DIRECTORY` | `L32-117` | Constant / config |
| `CitizenSpaceView` | `L119-580` | React UI component |

### `src/components/shell/AiCopilotDrawer.tsx` (298 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `AiCopilotDrawer` | `L83-297` | React UI component |

### `src/components/shell/AppShell.tsx` (1120 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `AppShell` | `L118-1119` | React UI component |

### `src/components/shell/CommandPalette.tsx` (274 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `CommandPalette` | `L18-273` | React UI component |

### `src/components/shell/GuidedTourBar.tsx` (210 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `TourStep` | `L8-14` | interface TourStep |
| `DemoTour` | `L16-21` | interface DemoTour |
| `DEMO_TOURS` | `L23-136` | Constant / config |
| `GuidedTourBar` | `L138-209` | React UI component |

### `src/components/visuals/BricsVisuals.tsx` (445 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `CitizenAvatar` | `L26-72` | React UI component |
| `ProductVisualBanner` | `L74-147` | React UI component |
| `HospitalVisualHeader` | `L149-191` | React UI component |
| `TrustScoreGauge` | `L193-250` | React UI component |
| `FxSparklineChart` | `L252-312` | React UI component |
| `VenturesPortfolioChart` | `L314-397` | React UI component |
| `DeterministicQrSvg` | `L399-444` | React UI component |

### `src/context/BricsContext.tsx` (2438 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `BricsProvider` | `L459-2431` | React UI component |
| `BricsProvider.dismissToast` | `L549-558` | Context action |
| `BricsProvider.showToast` | `L560-569` | Context action |
| `BricsProvider.awardXP` | `L571-588` | Context action |
| `BricsProvider.redeemXpToWallet` | `L590-623` | Context action |
| `BricsProvider.setActiveSection` | `L625-626` | Context action |
| `BricsProvider.navigateTo` | `L628-642` | Context action |
| `BricsProvider.clearDeepLink` | `L644-645` | Context action |
| `BricsProvider.setCurrency` | `L647-648` | Context action |
| `BricsProvider.setRole` | `L650-661` | Context action |
| `BricsProvider.setSearchQuery` | `L663-664` | Context action |
| `BricsProvider.setAiDrawerOpen` | `L666-667` | Context action |
| `BricsProvider.openAiWithPrompt` | `L669-670` | Context action |
| `BricsProvider.clearAiPromptSeed` | `L672-673` | Context action |
| `BricsProvider.setGeminiApiKey` | `L675-676` | Context action |
| `BricsProvider.createPost` | `L678-702` | Context action |
| `BricsProvider.echoPost` | `L704-733` | Context action |
| `BricsProvider.toggleJoinCircle` | `L735-750` | Context action |
| `BricsProvider.waveCitizen` | `L752-763` | Context action |
| `BricsProvider.greetStory` | `L765-777` | Context action |
| `BricsProvider.voteCulturePoll` | `L779-782` | Context action |
| `BricsProvider.openChatWithCitizen` | `L784-823` | Context action |
| `BricsProvider.updateCountryPolicy` | `L825-843` | Context action |
| `BricsProvider.setGovDepartment` | `L845-852` | Context action |
| `BricsProvider.setGovTierAndGrade` | `L854-860` | Context action |
| `BricsProvider.publishGovTender` | `L862-883` | Context action |
| `BricsProvider.updateBricsIdProfile` | `L885-905` | Context action |
| `BricsProvider.deletePost` | `L907-913` | Context action |
| `BricsProvider.submitTenderBid` | `L915-926` | Context action |
| `BricsProvider.updateGovClearance` | `L928-942` | Context action |
| `BricsProvider.addGovClearance` | `L944-960` | Context action |
| `BricsProvider.toggleWeddingTask` | `L962-969` | Context action |
| `BricsProvider.addWeddingTask` | `L971-981` | Context action |
| `BricsProvider.raiseTakedownTicket` | `L983-1028` | Context action |
| `BricsProvider.reviewTakedownTicket` | `L1030-1056` | Context action |
| `BricsProvider.fileTakedownAppeal` | `L1058-1074` | Context action |
| `BricsProvider.resolveTakedownAppeal` | `L1076-1095` | Context action |
| `BricsProvider.toggleLikePost` | `L1097-1110` | Context action |
| `BricsProvider.addComment` | `L1112-1136` | Context action |
| `BricsProvider.markChatRead` | `L1138-1145` | Context action |
| `BricsProvider.sendChatMessage` | `L1147-1213` | Context action |
| `BricsProvider.addToCart` | `L1215-1233` | Context action |
| `BricsProvider.updateCartQty` | `L1235-1244` | Context action |
| `BricsProvider.checkoutCartWithWallet` | `L1246-1311` | Context action |
| `BricsProvider.advanceOrderStatus` | `L1313-1328` | Context action |
| `BricsProvider.submitRFQ` | `L1330-1364` | Context action |
| `BricsProvider.advanceRFQStatus` | `L1366-1397` | Context action |
| `BricsProvider.publishWholesaleListing` | `L1399-1439` | Context action |
| `BricsProvider.enrollCourseWithWallet` | `L1441-1486` | Context action |
| `BricsProvider.toggleLessonComplete` | `L1488-1535` | Context action |
| `BricsProvider.publishCourse` | `L1537-1580` | Context action |
| `BricsProvider.expressInvestorInterest` | `L1582-1600` | Context action |
| `BricsProvider.submitStartupPitch` | `L1602-1637` | Context action |
| `BricsProvider.bookLifeServiceWithWallet` | `L1639-1701` | Context action |
| `BricsProvider.advanceKycStep` | `L1703-1731` | Context action |
| `BricsProvider.addFundsToWallet` | `L1733-1763` | Context action |
| `BricsProvider.swapCurrency` | `L1765-1810` | Context action |
| `BricsProvider.sendP2P` | `L1812-1846` | Context action |
| `BricsProvider.createLiveRoom` | `L1848-1897` | Context action |
| `BricsProvider.refundLifeBooking` | `L1899-1925` | Context action |
| `BricsProvider.confirmLifeEscrowBooking` | `L1927-1947` | Context action |
| `BricsProvider.releaseEscrowTransaction` | `L1949-1970` | Context action |
| `BricsProvider.markNotificationRead` | `L1972-1979` | Context action |
| `BricsProvider.markAllNotificationsRead` | `L1981-1987` | Context action |
| `BricsProvider.applyToJob` | `L1989-2007` | Context action |
| `BricsProvider.postJob` | `L2009-2042` | Context action |
| `BricsProvider.toggleOnboardingStep` | `L2044-2057` | Context action |
| `BricsProvider.offboardRole` | `L2059-2094` | Context action |
| `BricsProvider.reactivateRole` | `L2096-2116` | Context action |
| `BricsProvider.setLanguage` | `L2118-2119` | Context action |
| `BricsProvider.setSocialTab` | `L2121-2122` | Context action |
| `BricsProvider.setActiveRoomId` | `L2124-2125` | Context action |
| `BricsProvider.setActiveChatId` | `L2127-2128` | Context action |
| `BricsProvider.setIdentityTab` | `L2130-2131` | Context action |
| `BricsProvider.setCoursesTab` | `L2133-2134` | Context action |
| `BricsProvider.setSelectedCourseId` | `L2136-2137` | Context action |
| `BricsProvider.setCommerceTab` | `L2139-2140` | Context action |
| `BricsProvider.setLifeTab` | `L2142-2143` | Context action |
| `BricsProvider.setGovTab` | `L2145-2146` | Context action |
| `BricsProvider.toggleRsvpEvent` | `L2148-2157` | Context action |
| `BricsProvider.toggleFollowCreator` | `L2159-2176` | Context action |
| `BricsProvider.publishCreatorItem` | `L2178-2185` | Context action |
| `BricsProvider.addLiveRoomMessage` | `L2187-2206` | Context action |
| `BricsProvider.markCertShared` | `L2208-2213` | Context action |
| `BricsProvider.updateCitizenProfileMeta` | `L2215-2221` | Context action |
| `BricsProvider.sendChatAttachment` | `L2223-2254` | Context action |
| `BricsProvider.payChatEscrowAttachment` | `L2256-2300` | Context action |
| `BricsProvider.startTour` | `L2302-2303` | Context action |
| `BricsProvider.setTourStep` | `L2305-2306` | Context action |
| `BricsProvider.stopTour` | `L2308-2309` | Context action |
| `BricsProvider.openVoucher` | `L2311-2312` | Context action |
| `BricsProvider.closeVoucher` | `L2314-2315` | Context action |
| `BricsProvider.resetDemo` | `L2317-2328` | Context action |
| `useBrics` | `L2433-2437` | Function / helper |

### `src/data/i18n.ts` (413 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `LanguageOption` | `L3-9` | interface LanguageOption |
| `LANGUAGES` | `L11-18` | Constant / config |
| `UiTranslation` | `L20-46` | interface UiTranslation |
| `UI_TRANSLATIONS` | `L48-337` | Constant / config |
| `getTranslations` | `L339-341` | Function / helper |
| `getLanguageDir` | `L343-345` | Function / helper |
| `BricsFestival` | `L347-355` | interface BricsFestival |
| `BRICS_FESTIVALS` | `L357-412` | Constant / config |

### `src/data/mockData.ts` (855 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `FX_RATES` | `L20-27` | Constant / config |
| `CURRENCY_SYMBOLS` | `L29-36` | Constant / config |
| `COUNTRY_FLAGS` | `L38-49` | Constant / config |
| `COUNTRY_CODES` | `L51-62` | Constant / config |
| `GOV_DEPARTMENT_CODES` | `L64-71` | Constant / config |
| `formatGovBricsId` | `L73-82` | Function / helper |
| `formatMoney` | `L84-94` | Function / helper |
| `INITIAL_BRICS_ID` | `L96-109` | Constant / config |
| `INITIAL_WALLET_BALANCES` | `L111-118` | Constant / config |
| `INITIAL_TRANSACTIONS` | `L120-148` | Constant / config |
| `INITIAL_POSTS` | `L150-209` | Constant / config |
| `INITIAL_LIVE_ROOMS` | `L211-263` | Constant / config |
| `INITIAL_CHATS` | `L265-305` | Constant / config |
| `RETAIL_PRODUCTS` | `L307-396` | Constant / config |
| `WHOLESALE_LISTINGS` | `L398-453` | Constant / config |
| `INITIAL_NEWS` | `L455-533` | Constant / config |
| `INITIAL_COURSES` | `L535-691` | Constant / config |
| `INITIAL_DEALS` | `L693-739` | Constant / config |
| `INITIAL_QUESTS` | `L741-774` | Constant / config |
| `INITIAL_NOTIFICATIONS` | `L776-811` | Constant / config |
| `INITIAL_JOBS` | `L813-854` | Constant / config |

### `src/types/brics.ts` (425 lines)
| Symbol / Section | Lines | Role |
| --- | --- | --- |
| `CurrencyCode` | `L1` | type CurrencyCode |
| `UserRole` | `L3` | type UserRole |
| `PrimarySection` | `L5-13` | type PrimarySection |
| `BricsCountry` | `L15-25` | type BricsCountry |
| `GovDepartment` | `L27-33` | type GovDepartment |
| `GovTier` | `L35` | type GovTier |
| `GovGrade` | `L36` | type GovGrade |
| `GovTender` | `L38-49` | interface GovTender |
| `LifeBooking` | `L51-60` | interface LifeBooking |
| `RetailOrder` | `L62-71` | interface RetailOrder |
| `GovClearance` | `L73-81` | interface GovClearance |
| `DeepLinkTarget` | `L83-93` | interface DeepLinkTarget |
| `BricsIDProfile` | `L95-108` | interface BricsIDProfile |
| `SocialComment` | `L110-117` | interface SocialComment |
| `SocialPost` | `L119-136` | interface SocialPost |
| `LiveParticipant` | `L138-147` | interface LiveParticipant |
| `LiveRoom` | `L149-159` | interface LiveRoom |
| `ChatThread` | `L161-176` | interface ChatThread |
| `RetailProduct` | `L178-192` | interface RetailProduct |
| `WholesaleListing` | `L194-207` | interface WholesaleListing |
| `RFQItem` | `L209-219` | interface RFQItem |
| `NewsArticle` | `L221-244` | interface NewsArticle |
| `CourseLesson` | `L246-252` | interface CourseLesson |
| `UniversitySchool` | `L254-259` | type UniversitySchool |
| `Course` | `L261-277` | interface Course |
| `InvestorDeal` | `L279-294` | interface InvestorDeal |
| `WalletTransaction` | `L296-304` | interface WalletTransaction |
| `GamificationQuest` | `L306-313` | interface GamificationQuest |
| `CartItem` | `L315-318` | interface CartItem |
| `CountryPolicy` | `L320-325` | interface CountryPolicy |
| `TakedownTicket` | `L327-344` | interface TakedownTicket |
| `BricsNotification` | `L346-354` | interface BricsNotification |
| `BricsJob` | `L356-366` | interface BricsJob |
| `RoleOffboardRecord` | `L368-373` | interface RoleOffboardRecord |
| `BricsLanguage` | `L375` | type BricsLanguage |
| `CreatorItem` | `L377-390` | interface CreatorItem |
| `CitizenProfileCustomization` | `L392-397` | interface CitizenProfileCustomization |
| `ChatAttachment` | `L399-405` | interface ChatAttachment |
| `ToastItem` | `L407-410` | interface ToastItem |
| `PrintableVoucher` | `L412-424` | interface PrintableVoucher |

<!-- END:AUTO_SYMBOL_INDEX -->

---

## 4. Deployment Stages & Rules

| Stage | Command / Action | Gate / Rule |
| --- | --- | --- |
| **1. Local Dev** | `npm run dev` | Runs on `http://localhost:3000/bricsbooks` (`basePath: "/bricsbooks"`). Keep `AGENTS.md` Next.js blocks intact. |
| **2. Pre-Build & Index** | `npm run index && npm run lint && npx tsc --noEmit && npm run build && touch out/.nojekyll` | Must pass with **0 ESLint errors/warnings**, **0 TypeScript errors**, and `out/.nojekyll` present. |
| **3. Local Static Smoke Test** | Symlink `out` to `/tmp/bricsbooks-serve/bricsbooks`, run `python3 -m http.server 3099 --directory /tmp/bricsbooks-serve` | Verify `http://localhost:3099/bricsbooks/` (Light/Dark, AR RTL, `⌘K`, Tours, QR modal, hash routing, 0 console errors, 0 USD). Clean up `/tmp/bricsbooks-serve` after. |
| **4. GitHub & Pages Deploy** | Push `main`, then copy `out/` to `/tmp/gh-pages`, init `gh-pages`, force-push to `https://github.com/iPraby/bricsbooks.git gh-pages` | **Live URL:** `https://ipraby.github.io/bricsbooks/`. Clean `/tmp/gh-pages` after push. |

---

## 5. Changelog Registry

| Document | Scope |
| --- | --- |
| [CHANGELOG.md](./CHANGELOG.md) | Grouped milestone release history (`v0.6.0` → `v0.1.0`) with commit hashes |

---

## 6. Work & Token Usage Ledger

> **Rule:** After every discussion or implementation task, append one row here. Use exact token counts from the Antigravity usage/billing UI if available; otherwise mark `N/A (runtime not exposed)` or `~est. (~chars/4)` — never fabricate exact counts.

| Date | Commit / Ref | Discussion / Work | Tokens Used (In / Out / Total) | Notes |
| --- | --- | --- | --- | --- |
| 2026-12-28 | `806d8cf`..`318a8af` | Initial Super-App + Passes 5–23 (Roles, Gov, Notifications, Talent, Escrow, Filters) | `N/A (pre-ledger)` | Compacted history; see [CHANGELOG.md](./CHANGELOG.md) |
| 2026-12-28 | `0695874` | 6-Category Upgrade (i18n RTL, `⌘K` Palette, Tours, SVG visuals, QR vouchers, 0-lint refactor) | `N/A (runtime not exposed)` | 21 files, +4029/-1252 lines, deployed to `gh-pages` (`b9d1126`) |
| 2026-12-29 | `334e54c` | Master Index system (`MASTER_INDEX.md`, `CHANGELOG.md`, `scripts/gen-index.mjs`, `AGENTS.md`) | `N/A (runtime not exposed)` | Created book index & AST auto-indexer |
| 2026-12-29 | `HEAD` | Added Token & Work Ledger + always-on Workspace Rule & Skill pointing to `MASTER_INDEX.md` | `N/A (runtime not exposed)` | Auto-surfaced in every new Antigravity session |

