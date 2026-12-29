"use client";

import React, { useState } from "react";
import { CheckCircle2, Download, LogOut, RotateCcw } from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { PrimarySection, UserRole } from "@/types/brics";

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

export function RoleLifecycleSection({
  activeEscrowCount,
  onOpenEscrow,
}: {
  activeEscrowCount: number;
  onOpenEscrow: () => void;
}) {
  const {
    role,
    bricsId,
    walletBalances,
    transactions,
    lifeBookings,
    rfqs,
    retailOrders,
    courses,
    deals,
    takedownTickets,
    roleOnboardingCompleted,
    toggleOnboardingStep,
    offboardedRoles,
    offboardRole,
    reactivateRole,
    setActiveSection,
    showToast,
  } = useBrics();

  const [offboardReason, setOffboardReason] = useState("");
  const [handoverTo, setHandoverTo] = useState("Deputy Secretary • Sovereign Desk");
  const [ackEducatorArchive, setAckEducatorArchive] = useState(false);
  const [ackMerchantExit, setAckMerchantExit] = useState(false);
  const [ackInvestorExit, setAckInvestorExit] = useState(false);

  const steps = ROLE_ONBOARDING_STEPS[role];
  const completedSteps = steps.filter((s) => roleOnboardingCompleted[s.key]).length;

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
    <>
      {/* Role-Specific Onboarding Checklist */}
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
                  className="flex flex-1 items-center gap-2 text-start font-medium"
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

      {/* Safe Role Offboarding & Exit Hub */}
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
                    onClick={onOpenEscrow}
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
    </>
  );
}
