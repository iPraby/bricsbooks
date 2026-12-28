"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { COUNTRY_FLAGS, formatMoney } from "@/data/mockData";
import { BricsCountry } from "@/types/brics";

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

export function LifeModule() {
  const {
    currency,
    bookLifeServiceWithWallet,
    openAiWithPrompt,
    setActiveSection,
    bricsId,
    showToast,
  } = useBrics();

  const [tab, setTab] = useState<"care" | "flights" | "trip" | "wedding">("care");
  const [specialtyFilter, setSpecialtyFilter] = useState("All");

  // AI Travel Planner state
  const [tripDest, setTripDest] = useState<BricsCountry>("UAE");
  const [tripDays, setTripDays] = useState(5);
  const [tripStyle, setTripStyle] = useState("Cultural & Heritage");
  const [generatedItinerary, setGeneratedItinerary] = useState<string[]>([
    "Day 1: Arrival & BricsID Express Check-in • Evening local street food walk with BricsStream buddy.",
    "Day 2: Heritage & Museum Circuit • Zero-spread QR payments at artisan markets.",
    "Day 3: Cultural Workshop / Trade Hub visit + Sunset community meetup.",
  ]);

  // Wedding Planner state
  const [weddingTheme, setWeddingTheme] = useState("Royal Jaipur Heritage Wedding (India)");
  const [weddingGuests, setWeddingGuests] = useState(180);
  const [weddingTasks, setWeddingTasks] = useState([
    { id: "w1", label: "Book Heritage Venue & BricsMeet Global Family Live-Stream", done: true },
    { id: "w2", label: "Source Handloom Attire & Decor on BricsMart", done: false },
    { id: "w3", label: "Reserve Group BricsFlights for Overseas Guests", done: false },
    { id: "w4", label: "Activate BricsPay Multi-Currency Gift & Shagun Registry", done: false },
  ]);

  const specialties = [
    "All",
    "Cardiology & Orthopedics",
    "Oncology & Eye Care",
    "Ayurveda & TCM",
    "Dental & Cosmetic",
  ];

  const filteredHospitals = HOSPITALS.filter(
    (h) => specialtyFilter === "All" || h.specialty === specialtyFilter
  );

  const completedWedding = weddingTasks.filter((t) => t.done).length;
  const weddingPct = Math.round((completedWedding / weddingTasks.length) * 100);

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
              <div key={h.id} className="brics-card flex flex-col justify-between rounded-2xl p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="rounded-lg bg-[var(--bg-elevated)] px-2.5 py-0.5 font-semibold">
                      {COUNTRY_FLAGS[h.country]} {h.city}, {h.country}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                      <ShieldCheck className="h-3.5 w-3.5" /> {h.specialty}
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
                    onClick={() => setActiveSection("social")}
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
            <span className="rounded-full bg-emerald-500/15 px-3 py-1 font-bold text-emerald-700 dark:text-emerald-300">
              100% Local Currency ({currency})
            </span>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {FLIGHTS.map((fl) => (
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
                  <span className="mod-text text-lg font-bold">
                    {formatMoney(fl.baseCost, currency)}
                  </span>
                  <button
                    type="button"
                    onClick={() => bookLifeServiceWithWallet(`Flight: ${fl.route}`, fl.baseCost, 50)}
                    className="mod-btn rounded-xl px-4 py-2 text-xs font-semibold"
                  >
                    Book with BricsPay (+50 XP)
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: BRICSTRIP (AI TRAVEL PLANNER) */}
      {tab === "trip" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="brics-card rounded-2xl p-5">
            <h2 className="text-base font-bold">BricsTrip — AI Travel & Recovery Planner</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Build a custom BRICS+ itinerary with local-currency budget & citizen buddies
            </p>
            <div className="mt-4 space-y-3 text-xs">
              <div>
                <label className="mb-1 block font-semibold">Destination Country</label>
                <select
                  value={tripDest}
                  onChange={(e) => setTripDest(e.target.value as BricsCountry)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                >
                  {(["UAE", "India", "China", "Brazil", "Russia", "South Africa", "Egypt"] as BricsCountry[]).map(
                    (c) => (
                      <option key={c} value={c}>
                        {COUNTRY_FLAGS[c]} {c}
                      </option>
                    )
                  )}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold">Duration (Days)</label>
                  <input
                    type="number"
                    min={2}
                    max={21}
                    value={tripDays}
                    onChange={(e) => setTripDays(Number(e.target.value))}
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
                  </select>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setGeneratedItinerary([
                    `Day 1 (${tripDest}): BricsID Express Arrival • Check-in to verified BricsStay & local SIM/BricsPay activation.`,
                    `Day 2–${Math.max(2, tripDays - 1)}: ${tripStyle} curated route • Local food & cultural buddy meetup via BricsStream.`,
                    `Day ${tripDays}: Souvenir shopping on BricsMart + Departure via BricsFlights (Est. Budget: ${formatMoney(tripDays * 110, currency)}).`,
                  ]);
                  showToast(`Generated ${tripDays}-day ${tripDest} itinerary!`);
                }}
                className="mod-btn inline-flex w-full items-center justify-center gap-1.5 rounded-xl py-2.5 font-semibold"
              >
                <Sparkles className="h-4 w-4" />
                <span>Generate BricsAI Itinerary</span>
              </button>
            </div>
          </div>

          <div className="brics-card rounded-2xl p-5">
            <h3 className="text-sm font-bold">
              Your {tripDays}-Day {COUNTRY_FLAGS[tripDest]} {tripDest} Plan ({tripStyle})
            </h3>
            <div className="mt-3 space-y-2.5 text-xs">
              {generatedItinerary.map((line, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                >
                  {line}
                </div>
              ))}
            </div>
            <div className="mod-soft mt-4 flex items-center justify-between rounded-xl p-3 text-xs font-semibold">
              <span>Estimated Local-Currency Budget</span>
              <span>{formatMoney(tripDays * 110, currency)}</span>
            </div>
          </div>
        </div>
      )}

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
                  min={20}
                  max={1000}
                  value={weddingGuests}
                  onChange={(e) => setWeddingGuests(Number(e.target.value))}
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
                  onClick={() => setActiveSection("commerce")}
                  className="mod-btn flex-1 rounded-xl py-2 font-semibold"
                >
                  Shop Attire & Decor on BricsMart
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSection("social")}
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
                  onClick={() =>
                    setWeddingTasks((prev) =>
                      prev.map((t) => (t.id === task.id ? { ...t, done: !t.done } : t))
                    )
                  }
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
          </div>
        </div>
      )}
    </div>
  );
}
