"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import { AppWindow } from "@/components/chrome/AppWindow";
import "@/components/chrome/AppWindow.css";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

const PAGE_TITLES: Record<string, string> = {
  "/": "Castlewise - Real Estate Digital Ecosystem",
  "/for-society": "Castlewise — For societies",
  "/for-developer": "Castlewise — For developers",
  "/events": "Castlewise — Events",
  "/solutions": "Castlewise — Solutions",
  "/gallery": "Castlewise — Gallery",
  "/pricing": "Castlewise — Plans",
  "/contact": "Castlewise — Contact",
};

export function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const title = PAGE_TITLES[pathname] ?? "Castlewise — Redevelopment portal";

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
