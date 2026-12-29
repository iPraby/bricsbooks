"use client";

import React from "react";
import { Compass, X, ChevronLeft, ChevronRight } from "lucide-react";
import { useBrics } from "@/context/BricsContext";
import { DeepLinkTarget, PrimarySection, UserRole } from "@/types/brics";

export interface TourStep {
  title: string;
  description: string;
  role: UserRole;
  section: PrimarySection;
  target: DeepLinkTarget;
}

export interface DemoTour {
  id: string;
  name: string;
  badge: string;
  steps: TourStep[];
}

export const DEMO_TOURS: DemoTour[] = [
  {
    id: "sme-export",
    name: "SME Export (INR → CNY)",
    badge: "Merchant",
    steps: [
      {
        title: "Open Export-Import AI Studio",
        description: "Configure MOQ, HS Code & local-currency pricing to get an automatic BricsAI reliability rating.",
        role: "Merchant",
        section: "commerce",
        target: { commerceTab: "export" },
      },
      {
        title: "Zero-Spread FX Swap",
        description: "Convert INR to CNY directly in BricsPay Wallet with a 7-day corridor sparkline and 0% spread.",
        role: "Merchant",
        section: "identity",
        target: { identityTab: "wallet" },
      },
      {
        title: "Unified Escrow Hub",
        description: "Track locked B2B escrow milestones, run AI dispute mediation, and release funds upon delivery.",
        role: "Merchant",
        section: "identity",
        target: { identityTab: "escrow" },
      },
    ],
  },
  {
    id: "medical-tourism",
    name: "Medical Tourism & e-Visa",
    badge: "Citizen",
    steps: [
      {
        title: "Accredited Surgery Packages",
        description: "Compare JCI & NABH hospitals across BRICS+ with local-currency surgical escrow protection.",
        role: "Citizen",
        section: "life",
        target: { lifeTab: "care" },
      },
      {
        title: "Fast-Track Medical e-Visa Desk",
        description: "Review and approve BricsID-linked medical e-Visa and customs clearances in BricsGov.",
        role: "Government",
        section: "gov",
        target: { govTab: "clearances" },
      },
      {
        title: "Printable QR Health Pass",
        description: "Open My Passes in BricsLife to view, print, or save PDF QR vouchers for booked care & flights.",
        role: "Citizen",
        section: "life",
        target: { lifeTab: "bookings" },
      },
    ],
  },
  {
    id: "university-job",
    name: "Digital University → Job",
    badge: "Citizen",
    steps: [
      {
        title: "Enroll in BricsLearn University",
        description: "Filter faculties, complete lessons in 6 AI-dubbed languages, and unlock verifiable certificates.",
        role: "Citizen",
        section: "courses",
        target: { coursesTab: "catalog" },
      },
      {
        title: "Apply via BRICS+ Talent Board",
        description: "Spot BricsLearn Credential Match badges and apply in 1 click using your verified BricsID.",
        role: "Citizen",
        section: "courses",
        target: { coursesTab: "talent" },
      },
      {
        title: "Trust Score & Onboarding",
        description: "Verify your radial Trust Score gauge, onboarding checklist, and safe role offboarding checks.",
        role: "Citizen",
        section: "identity",
        target: { identityTab: "id" },
      },
    ],
  },
  {
    id: "gov-ticket-appeal",
    name: "Sovereign Ticket & Appeal",
    badge: "Government",
    steps: [
      {
        title: "Raise Trackable Order Ticket",
        description: "Governments never auto-takedown posts — they submit order-backed tickets for independent review.",
        role: "Government",
        section: "gov",
        target: { govTab: "policies" },
      },
      {
        title: "Citizen Transparency & Appeal",
        description: "Citizens see the exact ticket number, policy violated, and can submit an appeal in BricsStream.",
        role: "Citizen",
        section: "social",
        target: { socialTab: "feed" },
      },
      {
        title: "Resolve Appeal in Ledger",
        description: "Filter Executed/Pending tickets and uphold or dismiss citizen appeals in the trackable ledger.",
        role: "Government",
        section: "gov",
        target: { govTab: "policies" },
      },
    ],
  },
];

export function GuidedTourBar() {
  const { activeTourId, tourStepIndex, setTourStep, stopTour, setRole, navigateTo } = useBrics();

  if (!activeTourId) return null;
  const tour = DEMO_TOURS.find((t) => t.id === activeTourId);
  if (!tour) return null;
  const step = tour.steps[tourStepIndex] ?? tour.steps[0];
  const isFirst = tourStepIndex <= 0;
  const isLast = tourStepIndex >= tour.steps.length - 1;

  const goToStep = (idx: number) => {
    const next = tour.steps[idx];
    if (!next) return;
    setTourStep(idx);
    setRole(next.role);
    navigateTo(next.section, next.target);
  };

  return (
    <div
      role="region"
      aria-label="Guided Stakeholder Tour"
      className="no-print mb-4 rounded-2xl border mod-border bg-gradient-to-r from-[var(--bg-surface)] to-[var(--bg-elevated)] p-3.5 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="mod-btn inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-bold">
            <Compass className="h-3.5 w-3.5" />
            <span>Tour: {tour.name}</span>
          </span>
          <span className="font-semibold mod-text">
            Step {tourStepIndex + 1} / {tour.steps.length}
          </span>
        </div>
        <button
          type="button"
          onClick={stopTour}
          className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2 py-1 text-[11px] font-semibold hover:mod-border"
        >
          <X className="h-3 w-3" />
          <span>Exit Tour</span>
        </button>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-[200px] flex-1">
          <div className="text-xs font-bold">{step.title}</div>
          <p className="text-[11px] text-[var(--text-secondary)]">{step.description}</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={isFirst}
            onClick={() => goToStep(tourStepIndex - 1)}
            className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs font-semibold disabled:opacity-40"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={() => (isLast ? stopTour() : goToStep(tourStepIndex + 1))}
            className="mod-btn inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold"
          >
            <span>{isLast ? "Finish Tour" : "Next Step"}</span>
            {!isLast && <ChevronRight className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
