"use client";

import React from "react";
import { COUNTRY_FLAGS, FX_RATES, formatMoney } from "@/data/mockData";
import { BricsCountry, CurrencyCode, InvestorDeal } from "@/types/brics";

const AVATAR_GRADIENTS = [
  "from-sky-500 to-indigo-600",
  "from-amber-500 to-orange-600",
  "from-emerald-500 to-teal-600",
  "from-rose-500 to-pink-600",
  "from-violet-500 to-purple-600",
  "from-cyan-500 to-blue-600",
  "from-fuchsia-500 to-rose-500",
];

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

export function CitizenAvatar({
  name,
  country,
  verified = false,
  size = "md",
}: {
  name: string;
  country: BricsCountry;
  verified?: boolean;
  size?: "sm" | "md" | "lg";
}) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
  const grad = AVATAR_GRADIENTS[hashString(name) % AVATAR_GRADIENTS.length];
  const dims =
    size === "sm"
      ? "h-8 w-8 text-[11px]"
      : size === "lg"
      ? "h-14 w-14 text-lg"
      : "h-10 w-10 text-xs";

  return (
    <div className={`relative shrink-0 ${dims}`}>
      <div
        className={`flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br ${grad} font-extrabold text-white shadow-sm ring-2 ring-[var(--bg-surface)]`}
      >
        {initials || "B+"}
      </div>
      <span
        aria-hidden="true"
        className="absolute -bottom-0.5 -end-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--bg-surface)] text-[10px] shadow"
      >
        {COUNTRY_FLAGS[country]}
      </span>
      {verified && (
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -end-0.5 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-[var(--bg-surface)]"
        />
      )}
    </div>
  );
}

export function ProductVisualBanner({
  category,
  country,
}: {
  category: string;
  country: BricsCountry;
}) {
  const themeMap: Record<string, { bg: string; accent: string; stroke: string }> = {
    "Clean Energy": {
      bg: "from-amber-500/25 via-yellow-400/15 to-emerald-500/20",
      accent: "#f59e0b",
      stroke: "#059669",
    },
    "Food & Gourmet": {
      bg: "from-orange-500/25 via-amber-400/15 to-rose-500/20",
      accent: "#ea580c",
      stroke: "#be123c",
    },
    Apparel: {
      bg: "from-fuchsia-500/20 via-pink-400/15 to-amber-500/20",
      accent: "#c026d3",
      stroke: "#db2777",
    },
    "Health & Wellness": {
      bg: "from-emerald-500/25 via-teal-400/15 to-cyan-500/20",
      accent: "#10b981",
      stroke: "#0891b2",
    },
    Electronics: {
      bg: "from-sky-500/25 via-indigo-400/15 to-violet-500/20",
      accent: "#0284c7",
      stroke: "#6d28d9",
    },
  };
  const palette = themeMap[category] ?? themeMap["Clean Energy"];

  return (
    <div
      className={`-mx-4 -mt-4 mb-3 relative flex h-24 items-center justify-between overflow-hidden bg-gradient-to-br ${palette.bg} px-4`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 220 90"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <circle cx="185" cy="20" r="46" fill={palette.accent} fillOpacity="0.18" />
        <circle cx="40" cy="80" r="38" fill={palette.stroke} fillOpacity="0.16" />
        <path
          d="M0 70 Q55 30 110 55 T220 25"
          fill="none"
          stroke={palette.stroke}
          strokeWidth="2"
          strokeOpacity="0.35"
        />
        <rect
          x="132"
          y="34"
          width="32"
          height="32"
          rx="8"
          transform="rotate(14 148 50)"
          fill={palette.accent}
          fillOpacity="0.22"
        />
      </svg>
      <span className="relative rounded-lg bg-[var(--bg-surface)]/85 px-2.5 py-1 text-xs font-semibold shadow-sm backdrop-blur">
        {COUNTRY_FLAGS[country]} {country}
      </span>
      <span className="relative rounded-lg bg-[var(--bg-surface)]/85 px-2.5 py-1 text-[11px] font-bold mod-text shadow-sm backdrop-blur">
        {category}
      </span>
    </div>
  );
}

export function HospitalVisualHeader({
  specialty,
  country,
}: {
  specialty: string;
  country: BricsCountry;
}) {
  const accentMap: Record<string, { bg: string; color: string }> = {
    "Cardiology & Orthopedics": { bg: "from-rose-500/20 via-pink-500/12 to-fuchsia-500/18", color: "#e11d48" },
    "Oncology & Eye Care": { bg: "from-sky-500/20 via-cyan-500/12 to-indigo-500/18", color: "#0284c7" },
    "Ayurveda & TCM": { bg: "from-emerald-500/20 via-teal-500/12 to-amber-500/18", color: "#059669" },
    "Dental & Cosmetic": { bg: "from-fuchsia-500/20 via-violet-500/12 to-pink-500/18", color: "#a21caf" },
  };
  const pal = accentMap[specialty] ?? accentMap["Cardiology & Orthopedics"];

  return (
    <div
      className={`-mx-5 -mt-5 mb-3 relative flex h-16 items-center justify-between overflow-hidden rounded-t-2xl bg-gradient-to-r ${pal.bg} px-5`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 260 60"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
      >
        <path
          d="M0 32 H70 L86 12 L102 48 L118 20 L132 32 H260"
          fill="none"
          stroke={pal.color}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeOpacity="0.45"
        />
      </svg>
      <span className="relative rounded-lg bg-[var(--bg-surface)]/85 px-2.5 py-0.5 text-[11px] font-bold shadow-sm backdrop-blur">
        {COUNTRY_FLAGS[country]} {country}
      </span>
      <span className="relative rounded-lg bg-[var(--bg-surface)]/85 px-2.5 py-0.5 text-[11px] font-bold mod-text shadow-sm backdrop-blur">
        {specialty}
      </span>
    </div>
  );
}

export function TrustScoreGauge({ score }: { score: number }) {
  const clamped = Math.max(0, Math.min(100, score));
  const radius = 26;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (clamped / 100) * circ;
  const strokeColor = clamped >= 85 ? "#10b981" : clamped >= 65 ? "#f59e0b" : "#f43f5e";

  return (
    <svg
      role="img"
      viewBox="0 0 68 68"
      className="h-16 w-16 shrink-0"
      aria-label={`Trust Score ${clamped} out of 100`}
    >
      <title>Trust Score {clamped} out of 100</title>
      <circle
        cx="34"
        cy="34"
        r={radius}
        fill="none"
        stroke="rgba(255,255,255,0.16)"
        strokeWidth="6"
      />
      <circle
        cx="34"
        cy="34"
        r={radius}
        fill="none"
        stroke={strokeColor}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        transform="rotate(-90 34 34)"
      />
      <text
        x="34"
        y="37"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="14"
        fontWeight="800"
      >
        {clamped}
      </text>
      <text
        x="34"
        y="48"
        textAnchor="middle"
        fill="rgba(255,255,255,0.7)"
        fontSize="7"
        fontWeight="600"
      >
        /100
      </text>
    </svg>
  );
}

export function FxSparklineChart({
  from,
  to,
}: {
  from: CurrencyCode;
  to: CurrencyCode;
}) {
  const spotRate = FX_RATES[to] / FX_RATES[from];
  const seed = hashString(`${from}-${to}`);
  const points = [0, 1, 2, 3, 4, 5, 6].map((day) => {
    const wave = Math.sin((seed % 11) + day * 1.15) * 0.012 + (day - 3) * 0.0018;
    return spotRate * (1 + wave);
  });
  const min = Math.min(...points);
  const max = Math.max(...points);
  const span = max - min || 1;
  const coords = points.map((p, idx) => {
    const x = 8 + (idx / (points.length - 1)) * 184;
    const y = 38 - ((p - min) / span) * 28;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const first = points[0];
  const last = points[points.length - 1];
  const deltaPct = (((last - first) / first) * 100).toFixed(2);
  const positive = last >= first;
  const polyLine = coords.join(" ");
  const areaPath = `M8,44 L${polyLine} L192,44 Z`;

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5">
      <div className="mb-1 flex items-center justify-between text-[10px] font-semibold">
        <span className="text-[var(--text-secondary)]">
          7d Corridor: 1 {from} = {spotRate.toFixed(spotRate >= 10 ? 2 : 3)} {to}
        </span>
        <span className={positive ? "text-emerald-600 dark:text-emerald-400" : "text-rose-500"}>
          {positive ? "+" : ""}
          {deltaPct}%
        </span>
      </div>
      <svg
        role="img"
        viewBox="0 0 200 48"
        className="h-12 w-full"
        aria-label={`7-day FX trend for ${from} to ${to}`}
      >
        <title>
          7-day FX trend for {from} to {to}, change {deltaPct}%
        </title>
        <path d={areaPath} fill={positive ? "#10b981" : "#f43f5e"} fillOpacity="0.14" />
        <polyline
          points={polyLine}
          fill="none"
          stroke={positive ? "#10b981" : "#f43f5e"}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function VenturesPortfolioChart({
  deals,
  currency,
}: {
  deals: InvestorDeal[];
  currency: CurrencyCode;
}) {
  const sectors = ["Fintech", "CleanTech", "AgriTech & Climate"];
  const colors: Record<string, string> = {
    Fintech: "#0284c7",
    CleanTech: "#10b981",
    "AgriTech & Climate": "#f59e0b",
  };
  const totals = sectors.map((sector) => {
    const matching = deals.filter((d) => d.sector === sector);
    const committed = matching.reduce((s, d) => s + d.committedUSD, 0);
    const ask = matching.reduce((s, d) => s + d.askUSD, 0);
    return { sector, committed, ask, pct: ask > 0 ? Math.min(100, Math.round((committed / ask) * 100)) : 0 };
  });
  const totalCommitted = deals.reduce((s, d) => s + d.committedUSD, 0);
  const totalAsk = deals.reduce((s, d) => s + d.askUSD, 0);
  const overallPct = totalAsk > 0 ? Math.min(100, Math.round((totalCommitted / totalAsk) * 100)) : 0;

  return (
    <div className="brics-card grid gap-4 rounded-2xl p-4 sm:grid-cols-3 sm:items-center">
      <div className="flex items-center gap-3">
        <svg
          role="img"
          viewBox="0 0 80 80"
          className="h-20 w-20 shrink-0"
          aria-label={`Overall BRICS+ deal funding progress ${overallPct}%`}
        >
          <title>Overall BRICS+ deal funding progress {overallPct}%</title>
          <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(148,163,184,0.22)" strokeWidth="10" />
          <circle
            cx="40"
            cy="40"
            r="30"
            fill="none"
            stroke="#059669"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 30}
            strokeDashoffset={2 * Math.PI * 30 * (1 - overallPct / 100)}
            transform="rotate(-90 40 40)"
          />
          <text x="40" y="44" textAnchor="middle" fill="currentColor" fontSize="14" fontWeight="800">
            {overallPct}%
          </text>
        </svg>
        <div className="text-xs">
          <div className="text-[11px] font-bold uppercase text-[var(--text-secondary)]">
            Live Pool ({deals.length} Deals)
          </div>
          <div className="mt-0.5 text-base font-extrabold mod-text">
            {formatMoney(totalCommitted, currency)}
          </div>
          <div className="text-[11px] text-[var(--text-secondary)]">
            of {formatMoney(totalAsk, currency)} target
          </div>
        </div>
      </div>

      <div className="space-y-2 sm:col-span-2">
        {totals.map((t) => (
          <div key={t.sector} className="text-xs">
            <div className="mb-1 flex items-center justify-between">
              <span className="font-semibold">{t.sector}</span>
              <span className="text-[11px] text-[var(--text-secondary)]">
                {formatMoney(t.committed, currency)} / {formatMoney(t.ask, currency)} ({t.pct}%)
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${t.pct}%`, backgroundColor: colors[t.sector] ?? "#059669" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DeterministicQrSvg({
  value,
  size = 84,
}: {
  value: string;
  size?: number;
}) {
  const grid = 15;
  const seed = hashString(value || "BRICS-DID");
  const cells: { x: number; y: number }[] = [];

  const isFinder = (r: number, c: number) =>
    (r < 4 && c < 4) || (r < 4 && c >= grid - 4) || (r >= grid - 4 && c < 4);

  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      if (isFinder(r, c)) {
        const localR = r >= grid - 4 ? r - (grid - 4) : r;
        const localC = c >= grid - 4 ? c - (grid - 4) : c;
        const border = localR === 0 || localR === 3 || localC === 0 || localC === 3;
        const center = localR >= 1 && localR <= 2 && localC >= 1 && localC <= 2;
        if (border || center) cells.push({ x: c, y: r });
      } else {
        const mix = (seed ^ Math.imul(r + 7, 2654435761) ^ Math.imul(c + 13, 2246822519)) >>> 0;
        if (mix % 3 !== 0) cells.push({ x: c, y: r });
      }
    }
  }

  return (
    <svg
      role="img"
      viewBox={`0 0 ${grid} ${grid}`}
      width={size}
      height={size}
      className="rounded-lg bg-white p-1.5"
      aria-label={`Verifiable QR code for ${value}`}
    >
      <title>Verifiable QR code for {value}</title>
      <rect x="0" y="0" width={grid} height={grid} fill="#ffffff" />
      {cells.map((cell, idx) => (
        <rect key={idx} x={cell.x} y={cell.y} width="0.92" height="0.92" fill="#0f172a" rx="0.12" />
      ))}
    </svg>
  );
}
