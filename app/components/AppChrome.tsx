"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import { AppWindow } from "@/components/chrome/AppWindow";
import "@/components/chrome/AppWindow.css";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

const PAGE_TITLES: Record<string, string> = {
  "/": "CastleWise — Redevelopment portal",
  "/for-society": "CastleWise — For societies",
  "/for-developer": "CastleWise — For developers",
  "/events": "CastleWise — Events",
  "/solutions": "CastleWise — Solutions",
  "/plans": "CastleWise — Plans",
  "/about": "CastleWise — About",
  "/contact": "CastleWise — Contact",
};

export function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] ?? "CastleWise — Redevelopment portal";

  return (
    <MotionConfig reducedMotion="user">
      <AppWindow title={title} toolbar={<SiteHeader variant="window" />}>
        <div id="main" className="flex-1">
          {children}
        </div>
        <SiteFooter />
      </AppWindow>
    </MotionConfig>
  );
}
