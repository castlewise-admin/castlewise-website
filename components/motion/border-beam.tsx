"use client";

import type { CSSProperties, ReactNode } from "react";
import { useReducedMotion } from "motion/react";

type BorderBeamProps = {
  children?: ReactNode;
  className?: string;
  /** Beam color — defaults to CastleWise cyan */
  color?: string;
  durationSec?: number;
  size?: number;
  active?: boolean;
};

/**
 * Soft border-riding glow inspired by libraries.dev border-beam.
 * Pure CSS animation; disabled under prefers-reduced-motion.
 */
export function BorderBeam({
  children,
  className = "",
  color = "var(--cw-cyan)",
  durationSec = 8,
  size = 140,
  active = true,
}: BorderBeamProps) {
  const reduce = useReducedMotion();
  const showBeam = active && !reduce;

  return (
    <div
      className={`cw-border-beam ${className}`.trim()}
      style={
        {
          "--beam-color": color,
          "--beam-duration": `${durationSec}s`,
          "--beam-size": `${size}px`,
        } as CSSProperties
      }
      data-beam={showBeam ? "on" : "off"}
      aria-hidden={children ? undefined : true}
    >
      {children}
      {showBeam && <span className="cw-border-beam-ray" aria-hidden="true" />}
    </div>
  );
}
