"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ShoppingBag,
  Factory,
  Truck,
  Star,
  ShieldCheck,
  Sparkles,
  ShoppingCart,
  FileText,
  CheckCircle2,
  Landmark,
  Printer,
} from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import {
  COUNTRY_FLAGS,
  CURRENCY_SYMBOLS,
  FX_RATES,
  RETAIL_PRODUCTS,
  formatMoney,
} from "@/data/mockData";
import { BricsCountry, WholesaleListing } from "@/types/brics";
import { ProductVisualBanner } from "@/components/visuals/BricsVisuals";

const COUNTRIES: BricsCountry[] = [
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
];

export function CommerceModule() {
  const {
    currency,
    searchQuery,
    cart,
    addToCart,
    retailOrders,
    advanceOrderStatus,
    wholesaleListings,
    publishWholesaleListing,
    rfqs,
    submitRFQ,
    advanceRFQStatus,
    govTenders,
    submitTenderBid,
    openAiWithPrompt,
    openVoucher,
    bricsId,
    countryPolicies,
    awardXP,
    showToast,
    commerceTab: tab,
    setCommerceTab: setTab,
  } = useBrics();

  const [catFilter, setCatFilter] = useState("All");
  const [countryFilter, setCountryFilter] = useState("All");

  // Export/Import Business Studio state (stored in active currency input, converted on publish)
  const [expTitle, setExpTitle] = useState("");
  const [expCategory, setExpCategory] = useState("Agriculture & Spices");
  const [expMoq, setExpMoq] = useState(20);
  const [expUnit, setExpUnit] = useState("Metric Tons");
  const [expPriceLocal, setExpPriceLocal] = useState(() => Math.round(1450 * FX_RATES[currency]));
  const [expLeadDays, setExpLeadDays] = useState(12);
  const [expHsReady, setExpHsReady] = useState(true);
  const [expCertReady, setExpCertReady] = useState(true);
  const [expEscrow, setExpEscrow] = useState(true);

  const computedAiRating = Math.min(
    99,
    (bricsId.kycStatus === "Verified" ? 30 : 22) +
      (expHsReady ? 24 : 10) +
      (expCertReady ? 24 : 10) +
      (expEscrow ? 20 : 8)
  );

  // B2B RFQ Modal-like inline state
  const [selectedListing, setSelectedListing] = useState<WholesaleListing | null>(null);
  const [rfqQty, setRfqQty] = useState(50);
  const [rfqTargetPriceLocal, setRfqTargetPriceLocal] = useState(() =>
    Math.round(600 * FX_RATES[currency])
  );
  const [rfqDest, setRfqDest] = useState<BricsCountry>("India");
  const [rfqNotes, setRfqNotes] = useState("Need CE/BIS compliance & BricsPay Escrow.");

  // Logistics Estimator state
  const [origin, setOrigin] = useState<BricsCountry>("China");
  const [destination, setDestination] = useState<BricsCountry>("India");
  const [cargoValueLocal, setCargoValueLocal] = useState(() =>
    Math.round(12000 * FX_RATES[currency])
  );
  const [weightKg, setWeightKg] = useState(450);

  const prevCurrencyRef = useRef(currency);
  useEffect(() => {
    const prev = prevCurrencyRef.current;
    if (prev !== currency) {
      const ratio = FX_RATES[currency] / FX_RATES[prev];
      setExpPriceLocal((v) => Math.max(1, Math.round(v * ratio)));
      setRfqTargetPriceLocal((v) => Math.max(1, Math.round(v * ratio)));
      setCargoValueLocal((v) => Math.max(100, Math.round(v * ratio)));
      prevCurrencyRef.current = currency;
    }
  }, [currency]);

  const categories = ["All", "Clean Energy", "Food & Gourmet", "Apparel", "Health & Wellness", "Electronics"];

  const filteredRetail = RETAIL_PRODUCTS.filter((p) => {
    const matchCat = catFilter === "All" || p.category === catFilter;
    const matchCountry = countryFilter === "All" || p.country === countryFilter;
    const q = searchQuery.toLowerCase();
    const matchSearch =
      !searchQuery.trim() ||
      p.title.toLowerCase().includes(q) ||
      p.seller.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.country.toLowerCase().includes(q);
    return matchCat && matchCountry && matchSearch;
  });

  const filteredWholesale = wholesaleListings.filter((w) => {
    const q = searchQuery.toLowerCase();
    return (
      !searchQuery.trim() ||
      w.title.toLowerCase().includes(q) ||
      w.supplier.toLowerCase().includes(q) ||
      w.category.toLowerCase().includes(q) ||
      w.country.toLowerCase().includes(q)
    );
  });

  // Deterministic logistics estimate (convert local invoice value to base USD for freight/duty calculation)
  const sameCountry = origin === destination;
  const estDays = sameCountry ? "2–3 days" : "11–16 days";
  const cargoValueUSD = cargoValueLocal / FX_RATES[currency];
  const freightUSD = sameCountry ? Math.round(weightKg * 0.4) : Math.round(weightKg * 2.1 + 180);
  const dutyRate = sameCountry ? 0 : 0.065; // Preferential BRICS+ tariff
  const dutyUSD = cargoValueUSD * dutyRate;
  const landedUSD = cargoValueUSD + freightUSD + dutyUSD;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="brics-card flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-amber-500/15 via-orange-500/10 to-rose-500/15 p-5">
        <div>
          <h1 className="text-lg font-bold tracking-tight">BricsMart & BricsTrade Commerce</h1>
          <p className="text-xs text-[var(--text-secondary)]">
            Shop retail on BricsMart, trade B2B on BricsTrade, or launch your own Export-Import business with AI Rating
          </p>
        </div>
        <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 text-[11px] font-semibold sm:flex sm:w-auto sm:text-xs">
          {[
            { id: "b2c" as const, label: "BricsMart", icon: ShoppingBag },
            { id: "b2b" as const, label: "BricsTrade", icon: Factory },
            { id: "export" as const, label: "Export/Import", icon: Sparkles },
            { id: "logistics" as const, label: "BricsFreight", icon: Truck },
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

      {/* TAB 1: AMAZON B2C RETAIL */}
      {tab === "b2c" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCatFilter(c)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    catFilter === c
                      ? "mod-btn"
                      : "border border-[var(--border-subtle)] bg-[var(--bg-surface)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <select
              aria-label="Filter by origin country"
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium outline-none"
            >
              <option value="All">All BRICS+ Origins</option>
              {COUNTRIES.map((c) => (
                <option key={c} value={c}>
                  {COUNTRY_FLAGS[c]} {c}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {filteredRetail.map((prod) => (
              <div
                key={prod.id}
                className="brics-card flex flex-col justify-between overflow-hidden rounded-2xl p-4"
              >
                <div>
                  <ProductVisualBanner category={prod.category} country={prod.country} />
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold leading-snug">{prod.title}</h3>
                    {prod.badge && (
                      <span className="ml-2 shrink-0 rounded-lg bg-amber-500/20 px-2 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-300">
                        {prod.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-[var(--text-secondary)]">
                    <span>{prod.seller}</span>
                    {prod.verified && <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />}
                  </div>

                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-500">
                      <Star className="h-3.5 w-3.5 fill-current" />
                      {prod.rating}
                    </span>
                    <span className="text-[var(--text-secondary)]">
                      ({prod.reviews.toLocaleString()} reviews)
                    </span>
                  </div>

                  <div className="mt-3 flex items-baseline gap-2">
                    <span className="text-lg font-bold mod-text">
                      {formatMoney(prod.priceUSD, currency)}
                    </span>
                    <span className="text-xs text-[var(--text-secondary)] line-through">
                      {formatMoney(prod.originalPriceUSD, currency)}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                    Delivery: {prod.deliveryDays}
                  </div>

                  <div className="mt-3 rounded-xl mod-soft p-2.5 text-[11px] mod-text">
                    <span className="font-semibold">BricsAI Insight:</span> {prod.aiHighlight}
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  {countryPolicies[bricsId.country]?.blockedProductCategories.includes(
                    prod.category
                  ) ? (
                    <div className="flex-1 rounded-xl border border-rose-500/40 bg-rose-500/10 py-2 text-center text-xs font-bold text-rose-700 dark:text-rose-300">
                      Restricted in {bricsId.country}
                    </div>
                  ) : (() => {
                    const inCartQty = cart.find((i) => i.productId === prod.id)?.quantity ?? 0;
                    return (
                      <button
                        type="button"
                        onClick={() => addToCart(prod.id)}
                        className="mod-btn inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-semibold"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        <span>{inCartQty > 0 ? `In Cart (${inCartQty}) • Add +1` : "Add to Cart"}</span>
                      </button>
                    );
                  })()}
                  <button
                    type="button"
                    onClick={() =>
                      openAiWithPrompt(`Compare "${prod.title}" specs, customs duty, and alternatives`)
                    }
                    className="rounded-xl border border-[var(--border-subtle)] px-2.5 py-2 text-xs hover:mod-border"
                    title="Ask BricsAI"
                  >
                    <Sparkles className="h-3.5 w-3.5 mod-text" />
                  </button>
                </div>
              </div>
            ))}
          </div>
          {filteredRetail.length === 0 && (
            <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
              <p>No BricsMart products match your current category, origin, or search filter.</p>
              {(catFilter !== "All" || countryFilter !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setCatFilter("All");
                    setCountryFilter("All");
                  }}
                  className="mod-btn mt-3 rounded-xl px-3 py-1.5 text-xs font-semibold"
                >
                  Reset Retail Filters
                </button>
              )}
            </div>
          )}

          {retailOrders.length > 0 && (
            <div className="brics-card rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span>My BricsMart Orders ({retailOrders.length})</span>
                <span className="mod-text">Cross-Border Delivery Tracker</span>
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {retailOrders.map((ord) => (
                  <div
                    key={ord.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold mod-text">{ord.orderNumber}</span>
                      <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-300">
                        {ord.status}
                      </span>
                    </div>
                    <div className="mt-1 font-semibold">{ord.summary}</div>
                    <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--text-secondary)]">
                      <span>
                        {ord.totalAmount.toLocaleString()} {ord.currency} • {ord.createdAt}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            openVoucher({
                              kind: "receipt",
                              title: `BricsMart Receipt • ${ord.orderNumber}`,
                              subtitle: ord.summary,
                              refCode: ord.orderNumber,
                              holderName: bricsId.fullName,
                              bricsIdNumber: bricsId.idNumber,
                              country: bricsId.country,
                              amountText: `${ord.totalAmount.toLocaleString()} ${ord.currency}`,
                              status: ord.status,
                              issuedAt: ord.createdAt,
                              meta: [
                                { label: "Order ID", value: ord.id },
                                { label: "Settlement Rail", value: `BricsPay Local (${ord.currency})` },
                                { label: "Delivery Status", value: ord.status },
                              ],
                            })
                          }
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-semibold text-[var(--text-primary)] hover:mod-border"
                        >
                          <Printer className="h-3 w-3" />
                          <span>View Receipt</span>
                        </button>
                        {ord.status !== "Delivered" && (
                          <button
                            type="button"
                            onClick={() => advanceOrderStatus(ord.id)}
                            className="mod-border mod-soft rounded-lg border px-2 py-0.5 font-semibold"
                          >
                            Simulate Next Step →
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ALIBABA B2B WHOLESALE */}
      {tab === "b2b" && (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            {filteredWholesale.length === 0 && (
              <div className="brics-card rounded-2xl p-6 text-center text-xs text-[var(--text-secondary)]">
                No BricsTrade wholesale listings match your search.
              </div>
            )}
            {filteredWholesale.map((item) => {
              const isBlockedCat = countryPolicies[
                bricsId.country
              ]?.blockedProductCategories.includes(item.category);
              return (
              <div
                key={item.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-medium">
                        {COUNTRY_FLAGS[item.country]} {item.country}
                      </span>
                      <span className="text-[var(--text-secondary)]">{item.category}</span>
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <ShieldCheck className="h-3.5 w-3.5" /> {item.yearsActive} yrs Verified
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold">{item.title}</h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Supplier: {item.supplier} • Lead Time: {item.leadTimeDays} days • MOQ:{" "}
                      {item.moq} {item.unit}
                    </p>
                  </div>
                  <div className="rounded-xl mod-soft px-3 py-1.5 text-center">
                    <div className="text-[10px] font-semibold uppercase mod-text">
                      AI Reliability
                    </div>
                    <div className="text-sm font-bold mod-text">
                      {item.aiReliabilityScore}/100
                    </div>
                  </div>
                </div>

                {/* Tiered Pricing */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {item.tiers.map((tier) => (
                    <div
                      key={tier.minQty}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-center"
                    >
                      <div className="text-[11px] text-[var(--text-secondary)]">
                        {tier.minQty}+ {item.unit}
                      </div>
                      <div className="mt-0.5 text-sm font-bold">
                        {formatMoney(tier.priceUSD, currency)}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {isBlockedCat ? (
                    <span className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-700 dark:text-rose-300">
                      Restricted in {bricsId.country}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedListing(item);
                        setRfqQty(item.moq);
                        setRfqTargetPriceLocal(
                          Math.round(item.tiers[0].priceUSD * FX_RATES[currency])
                        );
                      }}
                      className="mod-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>Request Quotation (RFQ)</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      openAiWithPrompt(`Draft a B2B negotiation & escrow checklist for ${item.title}`)
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold hover:mod-border"
                  >
                    <Sparkles className="h-3.5 w-3.5 mod-text" />
                    <span>AI Negotiate</span>
                  </button>
                </div>
              </div>
            );
            })}
          </div>

          {/* RFQ Form & Submitted RFQs */}
          <div className="space-y-4">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
              <h2 className="text-sm font-bold">
                {selectedListing ? `RFQ: ${selectedListing.title}` : "Quick B2B RFQ Builder"}
              </h2>
              {selectedListing ? (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitRFQ(
                      selectedListing.id,
                      selectedListing.title,
                      rfqQty,
                      rfqTargetPriceLocal,
                      rfqDest,
                      rfqNotes
                    );
                    setSelectedListing(null);
                  }}
                  className="mt-3 space-y-3 text-xs"
                >
                  <div>
                    <label className="mb-1 block font-semibold">
                      Quantity ({selectedListing.unit})
                    </label>
                    <input
                      type="number"
                      min={selectedListing.moq}
                      value={rfqQty}
                      onChange={(e) => {
                        const qty = Number(e.target.value);
                        setRfqQty(qty);
                        const matchedTier = [...selectedListing.tiers]
                          .reverse()
                          .find((t) => qty >= t.minQty);
                        if (matchedTier) {
                          setRfqTargetPriceLocal(
                            Math.round(matchedTier.priceUSD * FX_RATES[currency])
                          );
                        }
                      }}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">
                      Target Unit Price ({CURRENCY_SYMBOLS[currency]} {currency})
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={rfqTargetPriceLocal}
                      onChange={(e) => setRfqTargetPriceLocal(Number(e.target.value))}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Destination Country</label>
                    <select
                      value={rfqDest}
                      onChange={(e) => setRfqDest(e.target.value as BricsCountry)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                    >
                      {COUNTRIES.map((c) => (
                        <option key={c} value={c}>
                          {COUNTRY_FLAGS[c]} {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block font-semibold">Specs & Escrow Terms</label>
                    <textarea
                      rows={2}
                      value={rfqNotes}
                      onChange={(e) => setRfqNotes(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mod-btn w-full rounded-xl py-2 font-semibold"
                  >
                    Submit RFQ (+40 XP)
                  </button>
                </form>
              ) : (
                <p className="mt-2 text-xs text-[var(--text-secondary)]">
                  Click &ldquo;Request Quotation (RFQ)&rdquo; on any wholesale listing to configure MOQ, target price, and BricsPay Escrow terms.
                </p>
              )}
            </div>

            {rfqs.length > 0 && (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
                <h3 className="text-xs font-bold uppercase text-[var(--text-secondary)]">
                  Your Submitted RFQs ({rfqs.length})
                </h3>
                <div className="mt-2.5 space-y-2">
                  {rfqs.map((r) => (
                    <div
                      key={r.id}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-xs"
                    >
                      <div className="flex items-center justify-between font-semibold">
                        <span className="truncate">{r.listingTitle}</span>
                        <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="h-3 w-3" /> {r.status}
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                        Qty: {r.quantity} • Target: {formatMoney(r.targetPriceUSD, currency)}/unit • Total:{" "}
                        <strong className="text-[var(--text-primary)]">
                          {formatMoney(r.targetPriceUSD * r.quantity, currency)}
                        </strong>{" "}
                        • Dest: {COUNTRY_FLAGS[r.destination]} {r.destination}
                      </div>
                      {r.notes && (
                        <div className="mt-0.5 truncate text-[10px] text-[var(--text-secondary)]">
                          {r.notes}
                        </div>
                      )}
                      {r.status === "Submitted" && (
                        <button
                          type="button"
                          onClick={() => advanceRFQStatus(r.id, "Quoted")}
                          className="mod-border mod-soft mt-2 rounded-lg border px-2.5 py-1 text-[11px] font-semibold"
                        >
                          Simulate Supplier Quote (+15 XP)
                        </button>
                      )}
                      {r.status === "Quoted" && (
                        <button
                          type="button"
                          onClick={() => advanceRFQStatus(r.id, "Escrow Ready")}
                          className="mod-btn mt-2 rounded-lg px-2.5 py-1 text-[11px] font-semibold"
                        >
                          Lock BricsPay Escrow (+50 XP)
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Open Sovereign G2B Tenders (from BricsGov) */}
            <div className="brics-card rounded-2xl p-4">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase mod-text">
                <Landmark className="h-3.5 w-3.5" />
                <span>Open G2B Sovereign Tenders ({govTenders.length})</span>
              </div>
              <div className="mt-2.5 space-y-2.5 text-xs">
                {govTenders.map((ten) => (
                  <div
                    key={ten.id}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3"
                  >
                    <div className="font-bold leading-snug">{ten.title}</div>
                    <div className="mt-1 text-[11px] text-[var(--text-secondary)]">
                      {COUNTRY_FLAGS[ten.country]} {ten.agency} • Budget:{" "}
                      <strong className="text-[var(--text-primary)]">
                        {formatMoney(ten.budgetBase, currency)}
                      </strong>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[11px] text-[var(--text-secondary)]">
                        {ten.bidsCount} bids • Fair {ten.aiFairnessScore}/100
                      </span>
                      <button
                        type="button"
                        disabled={ten.biddedByMe}
                        onClick={() => submitTenderBid(ten.id)}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                          ten.biddedByMe
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300"
                            : "mod-btn"
                        }`}
                      >
                        {ten.biddedByMe ? "Bid Submitted ✓" : "Submit Bid (+75 XP)"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: CROSS-BORDER LOGISTICS & CUSTOMS ESTIMATOR */}
      {tab === "logistics" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <h2 className="text-base font-bold">BRICS+ Cross-Border Customs & Freight Estimator</h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              Instant landed-cost estimate with preferential BRICS+ trade corridor tariffs
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs">
              <div>
                <label className="mb-1 block font-semibold">Origin Country</label>
                <select
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value as BricsCountry)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {COUNTRY_FLAGS[c]} {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold">Destination Country</label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value as BricsCountry)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                >
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c}>
                      {COUNTRY_FLAGS[c]} {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block font-semibold">
                  Invoice Value ({CURRENCY_SYMBOLS[currency]} {currency})
                </label>
                <input
                  type="number"
                  min={100}
                  value={cargoValueLocal}
                  onChange={(e) => setCargoValueLocal(Math.max(100, Number(e.target.value)))}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block font-semibold">Shipment Weight (kg)</label>
                <input
                  type="number"
                  min={1}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Math.max(1, Number(e.target.value)))}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5">
            <div className="text-xs font-bold uppercase mod-text">
              AI Landed Cost Breakdown ({origin} → {destination})
            </div>
            <div className="mt-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Estimated Transit Time</span>
                <span className="font-semibold">{estDays}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Cargo Value</span>
                <span className="font-semibold">{formatMoney(cargoValueUSD, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">BRICS Express Freight</span>
                <span className="font-semibold">{formatMoney(freightUSD, currency)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">
                  {sameCountry ? "Domestic Corridor (0% Duty)" : "Preferential Duty (6.5%)"}
                </span>
                <span className="font-semibold">{formatMoney(dutyUSD, currency)}</span>
              </div>
              <div className="flex justify-between border-t border-[var(--border-subtle)] pt-2.5 text-base font-bold">
                <span>Total Landed Cost</span>
                <span className="mod-text">
                  {formatMoney(landedUSD, currency)}
                </span>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  awardXP(35);
                  showToast(
                    `Reserved BRICS Express Corridor (${origin} → ${destination}, ${weightKg} kg) (+35 XP)`
                  );
                }}
                className="mod-btn flex-1 rounded-xl px-3 py-2 text-xs font-semibold"
              >
                Book Express Corridor (+35 XP)
              </button>
              <button
                type="button"
                onClick={() =>
                  openAiWithPrompt(
                    `Generate HS Code, Certificate of Origin, and preferential tariff checklist for ${weightKg}kg shipment from ${origin} to ${destination} (value ${formatMoney(cargoValueUSD, currency)}).`
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs font-semibold hover:mod-border"
              >
                <Sparkles className="h-3.5 w-3.5 mod-text" />
                <span>AI Customs Checklist</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: START EXPORT-IMPORT BUSINESS WITH AI RATING */}
      {tab === "export" && (
        <div className="grid gap-5 lg:grid-cols-2">
          <div className="brics-card rounded-2xl p-5">
            <h2 className="text-base font-bold">
              Open Export-Import Business Studio (Anyone Can Start)
            </h2>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              List your products for global BRICS+ buyers — BricsAI automatically scores your export readiness & trust rating.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                publishWholesaleListing({
                  title: expTitle,
                  category: expCategory,
                  moq: expMoq,
                  unit: expUnit,
                  unitPriceLocal: expPriceLocal,
                  leadTimeDays: expLeadDays,
                  aiReliabilityScore: computedAiRating,
                });
                setExpTitle("");
                setTab("b2b");
              }}
              className="mt-4 space-y-3 text-xs"
            >
              <div>
                <label className="mb-1 block font-semibold">Export / Import Product Name</label>
                <input
                  type="text"
                  required
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                  placeholder="e.g. Organic Malabar Turmeric & Black Pepper (Export Grade)"
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-semibold">Category</label>
                  <select
                    value={expCategory}
                    onChange={(e) => setExpCategory(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  >
                    <option>Agriculture & Spices</option>
                    <option>Energy Storage</option>
                    <option>Textiles & Handloom</option>
                    <option>Chemicals & Pharma</option>
                    <option>Electronics & IoT</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Lead Time (Days)</label>
                  <input
                    type="number"
                    min={1}
                    value={expLeadDays}
                    onChange={(e) => setExpLeadDays(Number(e.target.value))}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="mb-1 block font-semibold">Min Order (MOQ)</label>
                  <input
                    type="number"
                    min={1}
                    value={expMoq}
                    onChange={(e) => setExpMoq(Number(e.target.value))}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">Unit</label>
                  <input
                    type="text"
                    value={expUnit}
                    onChange={(e) => setExpUnit(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-semibold">
                    Unit Price ({CURRENCY_SYMBOLS[currency]})
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={expPriceLocal}
                    onChange={(e) => setExpPriceLocal(Number(e.target.value))}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                <div className="font-semibold">AI Rating Factors</div>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={expHsReady}
                    onChange={(e) => setExpHsReady(e.target.checked)}
                    className="accent-orange-600"
                  />
                  <span>8-Digit HS Code & Customs Docs Ready (+24 pts)</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={expCertReady}
                    onChange={(e) => setExpCertReady(e.target.checked)}
                    className="accent-orange-600"
                  />
                  <span>ISO / BIS / Organic Quality Certified (+24 pts)</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={expEscrow}
                    onChange={(e) => setExpEscrow(e.target.checked)}
                    className="accent-orange-600"
                  />
                  <span>100% Local-Currency BricsPay Escrow Enabled (+20 pts)</span>
                </label>
              </div>

              <button type="submit" className="mod-btn w-full rounded-xl py-2.5 font-semibold">
                Launch Export-Import Listing on BricsTrade (+100 XP)
              </button>
            </form>
          </div>

          {/* Live AI Rating Preview */}
          <div className="brics-card space-y-4 rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold">Live BricsAI Export-Import Rating</h3>
              <span className="mod-soft rounded-full px-3 py-1 text-sm font-extrabold">
                {computedAiRating} / 100
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-[var(--bg-elevated)]">
              <div
                className="mod-bar h-full rounded-full transition-all"
                style={{ width: `${computedAiRating}%` }}
              />
            </div>
            <div className="space-y-2 text-xs">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                <strong>BricsID Supplier Identity:</strong>{" "}
                {bricsId.kycStatus === "Verified"
                  ? "Verified (30/30 pts)"
                  : "Pending Step 3 (22/30 pts — complete KYC for max score)"}
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
                <strong>Target Settlement Currency:</strong> {currency} (Local-Currency Rail) • Unit Est:{" "}
                {CURRENCY_SYMBOLS[currency]}
                {expPriceLocal.toLocaleString("en-US")}
              </div>
              <button
                type="button"
                onClick={() => {
                  showToast(`BricsAI Rating simulated: ${computedAiRating}/100`);
                  openAiWithPrompt(
                    `Analyze export demand across BRICS+ for "${expTitle || expCategory}" with AI Rating ${computedAiRating}/100.`
                  );
                }}
                className="mod-border mod-soft inline-flex w-full items-center justify-center gap-1.5 rounded-xl border py-2 font-semibold"
              >
                <Sparkles className="h-4 w-4" />
                <span>Ask BricsAI for Buyer Demand & Tariff Tips</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
