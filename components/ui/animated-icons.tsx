"use client";

import { motion, useReducedMotion } from "motion/react";

/**
 * Outlane-inspired animated SVG micro-icons with smooth living stroke-draw
 * and subtle geometric accents. All use currentColor for crisp theming.
 */

export function AnimatedShieldIcon({ size = 20 }: { size?: number }) {
  const reduce = useReducedMotion();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.75L4.75 5.8V11.6C4.75 16.35 7.82 20.52 12 21.75C16.18 20.52 19.25 16.35 19.25 11.6V5.8L12 2.75Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <motion.path
        d="M8.75 12.25L10.95 14.45L15.4 10"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={reduce ? false : { pathLength: 0.2, opacity: 0.5 }}
        animate={
          reduce
            ? { pathLength: 1, opacity: 1 }
            : { pathLength: [0.2, 1, 1, 0.2], opacity: [0.5, 1, 1, 0.5] }
        }
        transition={{ duration: 3.4, repeat: Infinity, ease: [0.23, 1, 0.32, 1] }}
      />
    </svg>
  );
}

export function AnimatedVoteIcon({ size = 20 }: { size?: number }) {
  const reduce = useReducedMotion();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.75"
        y="12.25"
        width="16.5"
        height="7.75"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <motion.path
        d="M8.5 12.25V5.75C8.5 4.92 9.17 4.25 10 4.25H14C14.83 4.25 15.5 4.92 15.5 5.75V12.25"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        animate={reduce ? undefined : { y: [-1.5, 1, -1.5] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
      />
      <path d="M10.4 8.2L11.6 9.4L13.8 7.2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AnimatedVaultIcon({ size = 20 }: { size?: number }) {
  const reduce = useReducedMotion();
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="4"
        y="4.5"
        width="16"
        height="15"
        rx="3"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <motion.circle
        cx="12"
        cy="12"
        r="3.25"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeDasharray="4 2.5"
        animate={reduce ? undefined : { rotate: 360 }}
        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: "12px 12px" }}
      />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
}
