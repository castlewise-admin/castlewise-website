"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { MotionRoot } from "./MotionRoot";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { UsalRoot } from "./UsalRoot";

export function AppChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isFinalHome = pathname === "/";

  if (isFinalHome) {
    return <>{children}</>;
  }

  return (
    <UsalRoot>
      <MotionRoot>
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </MotionRoot>
    </UsalRoot>
  );
}
