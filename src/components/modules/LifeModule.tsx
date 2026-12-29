"use client";

import React, { useMemo, useState } from "react";
import {
  HeartPulse,
  Plane,
  Compass,
  Sparkles,
  ShieldCheck,
  Video,
  CheckCircle2,
  Circle,
  CalendarHeart,
  Stethoscope,
  Clock,
  Users,
  Printer,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS, formatMoney } from "@/data/mockData";
import { BricsCountry } from "@/types/brics";
import { HospitalVisualHeader } from "@/components/visuals/BricsVisuals";

const HOSPITALS = [
  {
    id: "hosp-1",
    name: "Indraprastha Heart & Ortho Institute",
    city: "Bengaluru / New Delhi",
    country: "India" as BricsCountry,
    specialty: "Cardiology & Orthopedics",
    procedure: "Robotic Knee Replacement / Cardiac Bypass Package",
    baseCost: 4200,
    recoveryDays: "7–10 days + Recovery Stay",
    accreditation: "JCI & NABH Accredited • Medical e-Visa Fast-Track",
    aiNote: "68% lower cost than Western clinics with 99.1% surgical success rate.",
  },
  {
    id: "hosp-2",
    name: "Dubai Crescent Precision Surgical Center",
    city: "Dubai Healthcare City",
    country: "UAE" as BricsCountry,
    specialty: "Oncology & Eye Care",
    procedure: "LASIK Vision / Precision Diagnostic & Oncology Consult",
    baseCost: 2900,
    recoveryDays: "3–5 days",
    accreditation: "DHA & JCI Accredited • Zero-Wait Tele-Consult",
    aiNote: "Seamless Hindi, Arabic, Russian & English care coordinators.",
  },
  {
    id: "hosp-3",
    name: "Shanghai Integrative TCM & Robotics Hospital",
    city: "Shanghai",
    country: "China" as BricsCountry,
    specialty: "Ayurveda & TCM",
    procedure: "Post-Op Robotic Rehab + Traditional Chinese Medicine",
    baseCost: 2100,
    recoveryDays: "10 days",
    accreditation: "Grade-3A Sovereign Hospital",
    aiNote: "Combines modern robotic physiotherapy with holistic herbal recovery.",
  },
  {
    id: "hosp-4",
    name: "São Paulo VitaCare & Dental Hub",
    city: "São Paulo",
    country: "Brazil" as BricsCountry,
    specialty: "Dental & Cosmetic",
    procedure: "Full-Arch Zirconia Dental Restoration Package",
    baseCost: 1850,
    recoveryDays: "4–6 days",
    accreditation: "ONA Level 3 Accredited",
    aiNote: "Includes 3D digital smile scan & airport-to-clinic transfer.",
  },
];

const FLIGHTS = [
  {
    id: "fl-1",
    airline: "Air BRICS Express • Direct",
    route: "New Delhi (DEL) → Dubai (DXB)",
    country: "UAE" as BricsCountry,
    duration: "3h 35m",
    depart: "09:20",
    arrive: "11:55",
    baseCost: 195,
    visaNote: "BricsID e-Visa Verified",
  },
  {
    id: "fl-2",
    airline: "Sino-India AirBridge • Non-Stop",
    route: "Mumbai (BOM) → Shanghai (PVG)",
    country: "China" as BricsCountry,
    duration: "6h 40m",
    depart: "22:15",
    arrive: "07:55+1",
    baseCost: 340,
    visaNote: "Business / Medical Fast-Track",
  },
  {
    id: "fl-3",
    airline: "Southern Cross Airways",
    route: "Johannesburg (JNB) → São Paulo (GRU)",
    country: "Brazil" as BricsCountry,
    duration: "9h 50m",
    depart: "11:10",
    arrive: "16:00",
    baseCost: 520,
    visaNote: "Visa-Free for BricsID",
  },
  {
    id: "fl-4",
    airline: "Volga-Indus Direct",
    route: "New Delhi (DEL) → Moscow (SVO)",
    country: "Russia" as BricsCountry,
    duration: "6h 25m",
    depart: "05:30",
    arrive: "10:25",
    baseCost: 310,
    visaNote: "e-Visa Ready (48h)",
  },
];

function buildItinerary(dest: BricsCountry, days: number, style: string) {
  return [
    {
      day: "Day 1",
      title: `Arrival in ${dest} & BricsID Express Check-in`,
      morning: "Fast-track e-Visa clearance & local eSIM + BricsPay QR activation at airport.",
      evening: `Welcome dinner & evening cultural walk with a verified BricsStream buddy.`,
      food: dest === "UAE" ? "Al Fahidi Emirati Majlis" : dest === "India" ? "Old City Heritage Chai & Thali" : "Local Night Market Tasting",
    },
    {
      day: `Day 2–${Math.max(2, days - 1)}`,
      title: `${style} Curated Immersion`,
      morning:
        style === "Medical Recovery"
          ? "Follow-up specialist check & gentle physiotherapy / Ayurveda or TCM wellness session."
          : style === "Business & Trade"
          ? "Verified BricsTrade supplier factory tour & BricsVentures networking lunch."
          : `Guided heritage landmarks, local artisan workshops & cultural museum pass.`,
      evening: "Sunset community meetup via BricsStream + zero-spread QR artisan shopping.",
      food: "Chef-curated regional specialty restaurant (100% local currency).",
    },
    {
      day: `Day ${days}`,
      title: `Souvenirs, BricsMart Dispatch & Departure`,
      morning: "Ship bulky handicrafts home via BricsFreight Express & final local café stop.",
      evening: `Airport lounge access & return flight on BricsFlights.`,
      food: "Artisanal coffee / tea & local sweets box for family.",
    },
  ];
}

export function LifeModule() {
  const {
    currency,
    searchQuery,
    bookLifeServiceWithWallet,
    refundLifeBooking,
    lifeBookings,
    weddingTasks,
    toggleWeddingTask,
    addWeddingTask,
    createPost,
    openAiWithPrompt,
    openVoucher,
    setActiveSection,
    navigateTo,
    bricsId,
    lifeTab: tab,
    setLifeTab: setTab,
    showToast,
  } = useBrics();

  const [specialtyFilter, setSpecialtyFilter] = useState("All");
  const [passCategoryFilter, setPassCategoryFilter] = useState<
    "All" | "BricsCare" | "BricsFlights" | "BricsTrip" | "BricsCelebrations"
  >("All");
  const [flightPassengers, setFlightPassengers] = useState<number>(1);
  const [newWeddingTask, setNewWeddingTask] = useState("");

  // AI Travel Planner state
  const [tripDest, setTripDest] = useState<BricsCountry>("UAE");
  const [tripDays, setTripDays] = useState(5);
  const [tripStyle, setTripStyle] = useState("Cultural & Heritage");
  const [tripTravelers, setTripTravelers] = useState(2);
  const [stayTier, setStayTier] = useState<"BricsStay" | "Boutique" | "Medical Suite">("Boutique");
  const [includeBuddy, setIncludeBuddy] = useState(true);
  const [includeFlight, setIncludeFlight] = useState(true);

  const generatedDays = useMemo(
    () => buildItinerary(tripDest, tripDays, tripStyle),
    [tripDest, tripDays, tripStyle]
  );

  // Wedding Planner state
  const [weddingTheme, setWeddingTheme] = useState("Royal Jaipur Heritage Wedding (India)");
  const [weddingGuests, setWeddingGuests] = useState(180);

  const specialties = [
    "All",
    "Cardiology & Orthopedics",
    "Oncology & Eye Care",
    "Ayurveda & TCM",
    "Dental & Cosmetic",
  ];

  const filteredHospitals = HOSPITALS.filter((h) => {
    const matchSpec = specialtyFilter === "All" || h.specialty === specialtyFilter;
    const matchSearch =
      !searchQuery.trim() ||
      h.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.procedure.toLowerCase().includes(searchQuery.toLowerCase()) ||
      h.country.toLowerCase().includes(searchQuery.toLowerCase());
    return matchSpec && matchSearch;
  });

  const filteredFlights = FLIGHTS.filter(
    (fl) =>
      !searchQuery.trim() ||
      fl.route.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fl.airline.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fl.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const completedWedding = weddingTasks.filter((t) => t.done).length;
  const weddingPct =
    weddingTasks.length === 0
      ? 0
      : Math.round((completedWedding / weddingTasks.length) * 100);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-fuchsia-500/15 via-pink-500/10 to-amber-500/15 p-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight">
            BricsLife — Hospitals, Flights, Travel & Wedding Planner
          </h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Book accredited surgeries & tele-consults, BRICS+ flights, AI trips, and destination weddings in local currencies
          </p>
        </div>

        <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[11px] font-semibold sm:flex sm:w-auto sm:text-xs">
          {[
            { id: "care" as const, label: "BricsCare", icon: HeartPulse },
            { id: "flights" as const, label: "BricsFlights", icon: Plane },
            { id: "trip" as const, label: "Travel AI", icon: Compass },
            { id: "wedding" as const, label: "Weddings", icon: CalendarHeart },
            { id: "bookings" as const, label: `My Passes (${lifeBookings.length})`, icon: CheckCircle2 },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2.5 py-1.5 transition sm:px-3 ${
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

      {/* TAB 1: BRICSCARE (HOSPITALS, OPERATIONS & MEDICAL) */}
      {tab === "care" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {specialties.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpecialtyFilter(sp)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  specialtyFilter === sp
                    ? "mod-btn"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                }`}
              >
                {sp}
              </button>
            ))}
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {filteredHospitals.map((h) => (
              <div key={h.id} className="brics-card flex flex-col justify-between overflow-hidden rounded-2xl p-5">
                <div>
                  <HospitalVisualHeader specialty={h.specialty} country={h.country} />
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-lg bg-[var(--bg-elevated)] px-2.5 py-0.5 font-semibold">
                      {h.city}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" /> Verified Clinic
                    </span>
                  </div>

                  <h2 className="mt-3 text-base font-bold">{h.name}</h2>
                  <p className="mt-1 text-xs font-semibold mod-text">{h.procedure}</p>
                  <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    {h.accreditation} • Stay: {h.recoveryDays}
                  </p>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-bold">
                      {formatMoney(h.baseCost, currency)}
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      All-inclusive operation & recovery package
                    </span>
                  </div>

                  <div className="mod-soft mt-3 rounded-xl p-2.5 text-[11px]">
                    <strong>BricsAI Care Insight:</strong> {h.aiNote}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      bookLifeServiceWithWallet(`Medical Deposit: ${h.name}`, Math.round(h.baseCost * 0.2), 70)
                    }
                    className="mod-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold"
                  >
                    <Stethoscope className="h-3.5 w-3.5" />
                    <span>Book 20% Escrow ({formatMoney(Math.round(h.baseCost * 0.2), currency)})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo("social", { socialTab: "live" })}
                    className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold hover:mod-border"
                  >
                    <Video className="h-3.5 w-3.5" />
                    <span>Tele-Consult</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openAiWithPrompt(`Give me a second-opinion & medical visa checklist for ${h.procedure} at ${h.name}`)
                    }
                    className="rounded-xl border border-[var(--border-subtle)] px-2.5 py-2 text-xs hover:mod-border"
                    title="Ask BricsAI Medical"
                  >
                    <Sparkles className="mod-text h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {filteredHospitals.length === 0 && (
            <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
              No BricsCare hospitals match your current specialty or search filter.
            </div>
          )}
        </div>
      )}

      {/* TAB 2: BRICSFLIGHTS */}
      {tab === "flights" && (
        <div className="space-y-4">
          <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4 text-xs">
            <div>
              <div className="font-bold">
                BricsID Passenger Readiness: {COUNTRY_FLAGS[bricsId.country]} {bricsId.fullName}
              </div>
              <div className="text-[var(--text-secondary)]">
                Digital e-Visa & local-currency zero-FX-markup airfare enabled
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <select
                aria-label="Flight Passengers"
                value={flightPassengers}
                onChange={(e) => setFlightPassengers(Number(e.target.value))}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 font-semibold outline-none"
              >
                <option value={1}>1 Passenger</option>
                <option value={2}>2 Passengers</option>
                <option value={4}>4 Passengers</option>
              </select>
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-bold text-emerald-700 dark:text-emerald-300">
                100% Local Currency ({currency})
              </span>
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {filteredFlights.map((fl) => (
              <div key={fl.id} className="brics-card rounded-2xl p-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--text-secondary)]">{fl.airline}</span>
                  <span className="mod-soft rounded-lg px-2 py-0.5 text-[11px] font-bold">
                    {fl.visaNote}
                  </span>
                </div>
                <div className="mt-2 text-base font-bold">
                  {COUNTRY_FLAGS[fl.country]} {fl.route}
                </div>
                <div className="mt-1 flex items-center gap-3 text-xs text-[var(--text-secondary)]">
                  <span>
                    {fl.depart} → {fl.arrive}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {fl.duration}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                  <div>
                    <span className="mod-text text-lg font-bold">
                      {formatMoney(fl.baseCost * flightPassengers, currency)}
                    </span>
                    {flightPassengers > 1 && (
                      <span className="ml-1.5 text-[11px] text-[var(--text-secondary)]">
                        ({flightPassengers} pax)
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      bookLifeServiceWithWallet(
                        `Flight: ${fl.route} (${flightPassengers} pax)`,
                        fl.baseCost * flightPassengers,
                        50,
                        "BricsFlights"
                      )
                    }
                    className="mod-btn rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    Book with BricsPay (+50 XP)
                  </button>
                </div>
              </div>
            ))}
            {filteredFlights.length === 0 && (
              <div className="brics-card col-span-full rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                No BricsFlights routes match your current global search.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: BRICSTRIP (AI TRAVEL PLANNER) */}
      {tab === "trip" && (() => {
        const stayNightBase = stayTier === "BricsStay" ? 45 : stayTier === "Boutique" ? 95 : 165;
        const stayTotal = stayNightBase * tripDays * Math.ceil(tripTravelers / 2);
        const flightTotal = includeFlight ? 240 * tripTravelers : 0;
        const foodActTotal = 35 * tripDays * tripTravelers;
        const grandTotalBase = stayTotal + flightTotal + foodActTotal;

        const examples: {
          label: string;
          dest: BricsCountry;
          days: number;
          style: string;
          travelers: number;
          stay: "BricsStay" | "Boutique" | "Medical Suite";
        }[] = [
          { label: "🇮🇳 Jaipur Heritage & Ayurveda (6d)", dest: "India", days: 6, style: "Spiritual & Wellness", travelers: 2, stay: "Boutique" },
          { label: "🇦🇪 Dubai Trade Expo & Desert (4d)", dest: "UAE", days: 4, style: "Business & Trade", travelers: 1, stay: "Boutique" },
          { label: "🇨🇳 Shanghai Tech & Tea Trail (5d)", dest: "China", days: 5, style: "Business & Trade", travelers: 2, stay: "BricsStay" },
          { label: "🇧🇷 Rio Carnival & Coffee Farms (7d)", dest: "Brazil", days: 7, style: "Food & Festivals", travelers: 4, stay: "Boutique" },
          { label: "🇿🇦 Cape Town Medical & Safari (5d)", dest: "South Africa", days: 5, style: "Medical Recovery", travelers: 2, stay: "Medical Suite" },
          { label: "🇷🇺 Moscow & Kazan Winter Arts (6d)", dest: "Russia", days: 6, style: "Cultural & Heritage", travelers: 2, stay: "Boutique" },
        ];

        return (
          <div className="space-y-4">
            {/* 1-Click Example Templates */}
            <div className="brics-card rounded-2xl p-4">
              <div className="mb-2 flex items-center justify-between text-xs font-bold">
                <span>Quick Example Trips (Tap to Auto-Fill)</span>
                <span className="mod-text text-[11px]">6 BRICS+ Curated Routes</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {examples.map((ex) => (
                  <button
                    key={ex.label}
                    type="button"
                    onClick={() => {
                      setTripDest(ex.dest);
                      setTripDays(ex.days);
                      setTripStyle(ex.style);
                      setTripTravelers(ex.travelers);
                      setStayTier(ex.stay);
                      showToast(`Loaded example: ${ex.label}`);
                    }}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-medium hover:mod-border"
                  >
                    {ex.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {/* Planner Form */}
              <div className="brics-card rounded-2xl p-5">
                <h2 className="text-base font-bold">BricsTrip — AI Travel & Recovery Planner</h2>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Customize destination, stay tier, travelers, flights & local citizen buddies
                </p>
                <div className="mt-4 space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block font-semibold">Destination Country</label>
                      <select
                        value={tripDest}
                        onChange={(e) => setTripDest(e.target.value as BricsCountry)}
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                      >
                        {(
                          [
                            "UAE",
                            "India",
                            "China",
                            "Brazil",
                            "Russia",
                            "South Africa",
                            "Egypt",
                            "Ethiopia",
                            "Iran",
                            "Saudi Arabia",
                          ] as BricsCountry[]
                        ).map((c) => (
                          <option key={c} value={c}>
                            {COUNTRY_FLAGS[c]} {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold">Travelers</label>
                      <select
                        value={tripTravelers}
                        onChange={(e) => setTripTravelers(Number(e.target.value))}
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                      >
                        <option value={1}>1 Solo Traveler</option>
                        <option value={2}>2 Travelers (Couple)</option>
                        <option value={4}>4 Travelers (Family)</option>
                        <option value={8}>8+ Group / Delegation</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block font-semibold">Duration (Days)</label>
                      <input
                        type="number"
                        min={2}
                        max={21}
                        value={tripDays}
                        onChange={(e) => setTripDays(Math.max(2, Number(e.target.value)))}
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block font-semibold">Trip Style</label>
                      <select
                        value={tripStyle}
                        onChange={(e) => setTripStyle(e.target.value)}
                        className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                      >
                        <option>Cultural & Heritage</option>
                        <option>Medical Recovery</option>
                        <option>Business & Trade</option>
                        <option>Food & Festivals</option>
                        <option>Eco & Wildlife</option>
                        <option>Spiritual & Wellness</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block font-semibold">Accommodation Tier</label>
                    <div className="grid grid-cols-3 gap-2">
                      {(["BricsStay", "Boutique", "Medical Suite"] as const).map((tier) => (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setStayTier(tier)}
                          className={`rounded-xl border py-2 text-[11px] font-semibold ${
                            stayTier === tier
                              ? "mod-border mod-soft"
                              : "border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                          }`}
                        >
                          {tier}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <label className="inline-flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={includeFlight}
                        onChange={(e) => setIncludeFlight(e.target.checked)}
                        className="accent-fuchsia-600"
                      />
                      <span>Include BricsFlights + e-Visa</span>
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-2">
                      <input
                        type="checkbox"
                        checked={includeBuddy}
                        onChange={(e) => setIncludeBuddy(e.target.checked)}
                        className="accent-fuchsia-600"
                      />
                      <span>Match BricsStream Local Buddy</span>
                    </label>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      showToast(`Refreshed ${tripDays}-day ${tripDest} (${tripStyle}) itinerary!`);
                    }}
                    className="mod-btn inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 font-semibold"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Generate Detailed BricsAI Itinerary</span>
                  </button>
                </div>
              </div>

              {/* Detailed Itinerary & Budget Breakdown */}
              <div className="brics-card space-y-4 rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-bold">
                    {tripDays}-Day {COUNTRY_FLAGS[tripDest]} {tripDest} • {tripStyle}
                  </h3>
                  <span className="mod-soft rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                    {tripTravelers} {tripTravelers === 1 ? "Traveler" : "Travelers"} • {stayTier}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  {generatedDays.map((d, i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                    >
                      <div className="mod-text font-bold">
                        {d.day}: {d.title}
                      </div>
                      <p className="mt-1">
                        <strong>Day:</strong> {d.morning}
                      </p>
                      <p className="mt-0.5">
                        <strong>Evening:</strong> {d.evening}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                        <strong>Local Food Pick:</strong> {d.food}
                      </p>
                    </div>
                  ))}
                </div>

                {includeBuddy && (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs">
                    <span className="font-bold">Matched Local Citizen Buddy: </span>
                    <span className="text-[var(--text-secondary)]">
                      Verified BricsID host in {tripDest} • Speaks English + Local Language
                    </span>
                  </div>
                )}

                {/* Cost Breakdown */}
                <div className="mod-soft space-y-1.5 rounded-xl p-3.5 text-xs">
                  <div className="flex justify-between">
                    <span>{stayTier} ({tripDays} nights)</span>
                    <span className="font-semibold">{formatMoney(stayTotal, currency)}</span>
                  </div>
                  {includeFlight && (
                    <div className="flex justify-between">
                      <span>BricsFlights + e-Visa Fast-Track</span>
                      <span className="font-semibold">{formatMoney(flightTotal, currency)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Local Food, Transit & Experiences</span>
                    <span className="font-semibold">{formatMoney(foodActTotal, currency)}</span>
                  </div>
                  <div className="flex justify-between border-t border-current/15 pt-1.5 text-sm font-bold">
                    <span>Total Local-Currency Estimate</span>
                    <span>{formatMoney(grandTotalBase, currency)}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      bookLifeServiceWithWallet(
                        `BricsTrip Bundle: ${tripDays}d ${tripDest} (${tripStyle})`,
                        grandTotalBase,
                        80,
                        "BricsTrip"
                      )
                    }
                    className="mod-btn flex-1 rounded-xl py-2.5 text-xs font-semibold"
                  >
                    Book Trip via BricsPay (+80 XP)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      createPost(
                        `Planning a ${tripDays}-day ${tripStyle} trip to ${tripDest} (${tripTravelers} travelers, ${stayTier}) via BricsTrip! Looking for local BRICS+ tips & buddies ✈️`,
                        "#CulturalExchange"
                      )
                    }
                    className="rounded-xl border border-[var(--border-subtle)] px-3 py-2.5 text-xs font-semibold hover:mod-border"
                  >
                    Share Trip (+25 XP)
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      openAiWithPrompt(
                        `Customize my ${tripDays}-day ${tripStyle} trip to ${tripDest} for ${tripTravelers} travelers with halal/veg food and cultural etiquette tips.`
                      )
                    }
                    className="rounded-xl border border-[var(--border-subtle)] px-3 py-2.5 text-xs font-semibold hover:mod-border"
                  >
                    AI Customize
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* TAB 4: BRICSCELEBRATIONS (WEDDING & EVENT PLANNER) */}
      {tab === "wedding" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="brics-card rounded-2xl p-5">
            <h2 className="text-base font-bold">
              BricsCelebrations — Wedding & Cultural Event Planner
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Plan destination or local weddings with BricsMart vendors, BricsFlights & BricsMeet live-streams
            </p>

            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold">Destination / Cultural Theme</label>
                <select
                  value={weddingTheme}
                  onChange={(e) => setWeddingTheme(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                >
                  <option>Royal Jaipur Heritage Wedding (India)</option>
                  <option>Dubai Desert Sunset Ceremony (UAE)</option>
                  <option>Rio Beachfront Celebration (Brazil)</option>
                  <option>Cape Winelands Garden Wedding (South Africa)</option>
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold">Estimated Guests</label>
                <input
                  type="number"
                  min={10}
                  max={1000}
                  value={weddingGuests}
                  onChange={(e) => setWeddingGuests(Math.max(10, Number(e.target.value) || 10))}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
              </div>

              <div className="mod-soft flex items-center justify-between rounded-xl p-3 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4" /> Estimated Event Budget ({weddingGuests} guests)
                </span>
                <span>{formatMoney(weddingGuests * 65, currency)}</span>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    bookLifeServiceWithWallet(
                      `Wedding Venue Escrow: ${weddingTheme}`,
                      Math.round(weddingGuests * 65 * 0.1),
                      90,
                      "BricsCelebrations"
                    )
                  }
                  className="mod-btn flex-1 rounded-xl py-2 font-semibold"
                >
                  Book 10% Escrow ({formatMoney(Math.round(weddingGuests * 65 * 0.1), currency)})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection("commerce")}
                  className="rounded-xl border border-[var(--border-subtle)] px-3 py-2 font-semibold hover:mod-border"
                >
                  Shop BricsMart
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo("social", { socialTab: "live" })}
                  className="rounded-xl border border-[var(--border-subtle)] px-3 py-2 font-semibold hover:mod-border"
                >
                  Setup BricsMeet Live-Stream
                </button>
              </div>
            </div>
          </div>

          <div className="brics-card rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold">{weddingTheme} Checklist</h3>
              <span className="mod-text text-xs font-bold">{weddingPct}% Ready</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
              <div
                className="mod-bar h-full rounded-full transition-all"
                style={{ width: `${weddingPct}%` }}
              />
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              {weddingTasks.map((task) => (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => toggleWeddingTask(task.id)}
                  className="flex w-full items-center gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-left font-medium"
                >
                  {task.done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-[var(--text-secondary)]" />
                  )}
                  <span className={task.done ? "line-through opacity-70" : ""}>{task.label}</span>
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!newWeddingTask.trim()) return;
                addWeddingTask(newWeddingTask);
                setNewWeddingTask("");
              }}
              className="mt-3 flex gap-2 text-xs"
            >
              <input
                type="text"
                value={newWeddingTask}
                onChange={(e) => setNewWeddingTask(e.target.value)}
                placeholder="Add custom wedding task (e.g. Mehendi & Folk Band)..."
                className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
              />
              <button type="submit" className="mod-btn rounded-xl px-3 py-2 font-semibold">
                Add
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TAB 5: MY BOOKINGS & DIGITAL PASSES */}
      {tab === "bookings" && (
        <div className="brics-card rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold">My BricsLife Bookings & Digital Passes</h2>
              <p className="text-xs text-[var(--text-secondary)]">
                Confirmed surgical escrows, BricsFlights e-tickets, AI trip bundles & celebration deposits
              </p>
            </div>
            <span className="mod-soft rounded-full px-3 py-1 text-xs font-bold">
              {(() => {
                const activeCount = lifeBookings.filter((b) => b.status !== "Refunded").length;
                return `${activeCount} Active ${activeCount === 1 ? "Pass" : "Passes"}`;
              })()}
            </span>
          </div>

          {lifeBookings.length === 0 ? (
            <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-center text-xs text-[var(--text-secondary)]">
              No bookings yet. Book a hospital escrow, flight, trip bundle, or wedding deposit to see your digital pass here!
            </div>
          ) : (() => {
            const filteredPasses = lifeBookings.filter(
              (b) => passCategoryFilter === "All" || b.category === passCategoryFilter
            );
            return (
              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {(["All", "BricsCare", "BricsFlights", "BricsTrip", "BricsCelebrations"] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setPassCategoryFilter(cat)}
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        passCategoryFilter === cat
                          ? "mod-btn"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-elevated)]"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                {filteredPasses.length === 0 ? (
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-6 text-center text-xs text-[var(--text-secondary)]">
                    No {passCategoryFilter} passes yet.
                  </div>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {filteredPasses.map((bk) => (
                      <div
                        key={bk.id}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="mod-soft rounded-lg px-2 py-0.5 font-bold">{bk.category}</span>
                          <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 font-bold text-emerald-700 dark:text-emerald-300">
                            {bk.status}
                          </span>
                        </div>
                        <div className="mt-2 text-sm font-bold">{bk.title}</div>
                        <div className="mt-1 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
                          <span className="font-mono font-semibold">Ref: {bk.refCode}</span>
                          <span className="font-bold text-[var(--text-primary)]">
                            {bk.amount.toLocaleString()} {bk.currency}
                          </span>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--text-secondary)]">
                          <span>
                            Booked {bk.bookedAt} • Verified with BricsID
                          </span>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() =>
                                openVoucher({
                                  kind: "pass",
                                  title: bk.title,
                                  subtitle: `${bk.category} • BricsID Verified Digital Pass`,
                                  refCode: bk.refCode,
                                  holderName: bricsId.fullName,
                                  bricsIdNumber: bricsId.idNumber,
                                  country: bricsId.country,
                                  amountText: `${bk.amount.toLocaleString()} ${bk.currency}`,
                                  status: bk.status,
                                  issuedAt: bk.bookedAt,
                                  meta: [
                                    { label: "Booking ID", value: bk.id },
                                    { label: "Service Category", value: bk.category },
                                    { label: "Settlement Currency", value: bk.currency },
                                    { label: "Status", value: bk.status },
                                  ],
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-semibold text-[var(--text-primary)] hover:mod-border"
                            >
                              <Printer className="h-3 w-3" />
                              <span>View QR Pass / Print</span>
                            </button>
                            {bk.status !== "Refunded" && (
                              <button
                                type="button"
                                onClick={() => refundLifeBooking(bk.id)}
                                className="rounded-lg border border-rose-500/35 px-2 py-0.5 font-semibold text-rose-600 hover:bg-rose-500/10 dark:text-rose-400"
                              >
                                Cancel & Refund
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
