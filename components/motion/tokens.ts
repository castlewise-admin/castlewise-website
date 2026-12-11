/** Castlewise motion tokens — better-motion + project easing. */
export const easeOut = [0.23, 1, 0.32, 1] as const;
export const easeOutExpo = [0.16, 1, 0.3, 1] as const;

export const duration = {
  instant: 0.1,
  fast: 0.15,
  normal: 0.22,
  medium: 0.35,
  /** Infrequent entrance chunks — better-motion 300ms */
  slow: 0.3,
  count: 1.1,
} as const;

/** Duration-based springs, bounce always 0 (better-motion). */
export const springSnappy = { type: "spring" as const, duration: 0.3, bounce: 0 };
export const springSoft = { type: "spring" as const, duration: 0.45, bounce: 0 };
export const springTab = { type: "spring" as const, duration: 0.4, bounce: 0 };

export const revealHidden = { opacity: 0, y: 12, filter: "blur(4px)" };
export const revealShow = { opacity: 1, y: 0, filter: "blur(0px)" };

/** Default stagger between semantic entrance chunks */
export const staggerChunk = 0.1;
