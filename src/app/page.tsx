"use client";

import React from "react";
import dynamic from "next/dynamic";
import { BricsProvider, useBrics } from "@/context/BricsContext";
import { AppShell } from "@/components/shell/AppShell";
import { SocialLiveModule } from "@/components/modules/SocialLiveModule";

function ModuleSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading module"
      className="space-y-4 animate-pulse"
    >
      <div className="brics-card h-24 rounded-2xl bg-[var(--bg-surface)]" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="brics-card h-44 rounded-2xl bg-[var(--bg-surface)]" />
        <div className="brics-card h-44 rounded-2xl bg-[var(--bg-surface)]" />
        <div className="brics-card h-44 rounded-2xl bg-[var(--bg-surface)]" />
      </div>
    </div>
  );
}

const CommerceModule = dynamic(
  () => import("@/components/modules/CommerceModule").then((m) => m.CommerceModule),
  { loading: () => <ModuleSkeleton /> }
);
const NewsModule = dynamic(
  () => import("@/components/modules/NewsModule").then((m) => m.NewsModule),
  { loading: () => <ModuleSkeleton /> }
);
const CoursesModule = dynamic(
  () => import("@/components/modules/CoursesModule").then((m) => m.CoursesModule),
  { loading: () => <ModuleSkeleton /> }
);
const InvestorsModule = dynamic(
  () => import("@/components/modules/InvestorsModule").then((m) => m.InvestorsModule),
  { loading: () => <ModuleSkeleton /> }
);
const LifeModule = dynamic(
  () => import("@/components/modules/LifeModule").then((m) => m.LifeModule),
  { loading: () => <ModuleSkeleton /> }
);
const GovModule = dynamic(
  () => import("@/components/modules/GovModule").then((m) => m.GovModule),
  { loading: () => <ModuleSkeleton /> }
);
const IdentityWalletModule = dynamic(
  () => import("@/components/modules/IdentityWalletModule").then((m) => m.IdentityWalletModule),
  { loading: () => <ModuleSkeleton /> }
);

function ActiveModuleRouter() {
  const { activeSection } = useBrics();

  switch (activeSection) {
    case "social":
      return <SocialLiveModule />;
    case "commerce":
      return <CommerceModule />;
    case "news":
      return <NewsModule />;
    case "courses":
      return <CoursesModule />;
    case "investors":
      return <InvestorsModule />;
    case "life":
      return <LifeModule />;
    case "gov":
      return <GovModule />;
    case "identity":
      return <IdentityWalletModule />;
    default:
      return <SocialLiveModule />;
  }
}

export default function HomePage() {
  return (
    <BricsProvider>
      <AppShell>
        <ActiveModuleRouter />
      </AppShell>
    </BricsProvider>
  );
}
