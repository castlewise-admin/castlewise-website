import type { ReactNode } from "react";

const strokeProps = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const ORBIT_ICONS: Record<string, ReactNode> = {
  soc: (
    <>
      <circle cx="26" cy="11" r="4" {...strokeProps} />
      <circle cx="15" cy="15" r="3" {...strokeProps} />
      <circle cx="37" cy="15" r="3" {...strokeProps} />
      <path
        d="M9 24c0-4 2-6 6-6M43 24c0-4-2-6-6-6M19 24c0-4 3-6 7-6s7 2 7 6"
        {...strokeProps}
      />
      <path
        d="M14 48V31h12v17M26 48V27h12v21M10 48h32M18 36h4M18 41h4M31 32h4M31 38h4"
        {...strokeProps}
      />
    </>
  ),
  dev: (
    <path
      d="M14 48V8h16v40M30 48V22h10v26M8 48h38M20 15h4M20 23h4M20 31h4M20 39h4M34 28h2M34 34h2M34 40h2"
      {...strokeProps}
    />
  ),
  inv: (
    <path
      d="M6 38l12-12 8 7 18-19M34 14h10v10M10 48V36h8v12M22 48V30h8v18M34 48V24h8v24M6 48h40"
      {...strokeProps}
    />
  ),
  land: (
    <path
      d="M6 26L26 8l20 18M12 22v26h28V22M20 48V34h10v14M36 28v6M36 22c3 0 4 2 4 4s-1 4-4 4-4-2-4-4 1-4 4-4z"
      {...strokeProps}
    />
  ),
  ch: (
    <path
      d="M4 28l10-8 8 2 6-4 12 8M14 20L4 28M42 26l-10 12-6 2M30 22l-8 8c-2 2 0 5 3 4l5-3M22 36l-4 4M16 34l-3 3M27 41l-3 3"
      {...strokeProps}
    />
  ),
};
