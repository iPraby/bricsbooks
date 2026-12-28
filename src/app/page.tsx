"use client";

import React from "react";
import { BricsProvider, useBrics } from "@/context/BricsContext";
import { AppShell } from "@/components/shell/AppShell";
import { SocialLiveModule } from "@/components/modules/SocialLiveModule";
import { CommerceModule } from "@/components/modules/CommerceModule";
import { NewsModule } from "@/components/modules/NewsModule";
import { CoursesModule } from "@/components/modules/CoursesModule";
import { InvestorsModule } from "@/components/modules/InvestorsModule";
import { LifeModule } from "@/components/modules/LifeModule";
import { GovModule } from "@/components/modules/GovModule";
import { IdentityWalletModule } from "@/components/modules/IdentityWalletModule";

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
