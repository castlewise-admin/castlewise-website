/** CastleWise motion tokens — align with Emil Kowalski / transitions.dev guidance. */
export const easeOut = [0.23, 1, 0.32, 1] as const;
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const duration = {
  instant: 0.1,
  fast: 0.15,
  normal: 0.22,
  medium: 0.35,
  slow: 0.55,
  count: 1.1,
} as const;

export const springSnappy = { type: "spring" as const, stiffness: 420, damping: 36 };
export const springSoft = { type: "spring" as const, stiffness: 280, damping: 28 };

export const revealHidden = { opacity: 0, y: 16 };
export const revealShow = { opacity: 1, y: 0 };
