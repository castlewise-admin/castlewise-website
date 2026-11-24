"use client";

import { USALProvider } from "@usal/react";

export function UsalRoot({ children }: { children: React.ReactNode }) {
  return (
    <USALProvider
      config={{
        once: false,
        defaults: {
          animation: "fade",
          direction: "u",
          duration: 800,
          threshold: 15,
        },
      }}
    >
      {children}
    </USALProvider>
  );
}
