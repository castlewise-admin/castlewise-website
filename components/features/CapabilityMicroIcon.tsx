"use client";

import type { ComponentType } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { CapabilitySceneId } from "@/components/features/CapabilityScene";

type IconProps = {
  size?: number;
  strokeWidth?: number;
  className?: string;
};

type CapabilityMicroIconProps = {
  scene: CapabilitySceneId;
  icon: ComponentType<IconProps>;
  size?: number;
  strokeWidth?: number;
  active?: boolean;
  className?: string;
};

type MicroMotion = {
  animate: Record<string, number | number[]>;
  transition: {
    duration: number;
    repeat?: number;
    repeatDelay?: number;
    ease?: "easeInOut" | "easeOut" | "linear";
  };
};

/** Looping micro-motions matched to each capability — only when active. */
function microMotion(
  scene: CapabilitySceneId,
  reduce: boolean | null,
  active: boolean,
): MicroMotion {
  if (reduce || !active) {
    return {
      animate: { rotate: 0, scale: 1, y: 0, x: 0 },
      transition: { duration: 0.2 },
    };
  }

  switch (scene) {
    case "notifications":
      return {
        animate: { rotate: [0, -14, 12, -10, 8, -4, 0], y: [0, -1, 0] },
        transition: { duration: 1.35, repeat: Infinity, repeatDelay: 1.1, ease: "easeInOut" },
      };
    case "workflows":
      return {
        animate: { scale: [1, 1.08, 1], y: [0, -1.5, 0] },
        transition: { duration: 1.5, repeat: Infinity, repeatDelay: 0.9, ease: "easeInOut" },
      };
    case "voting":
      return {
        animate: { scale: [1, 1.12, 1], rotate: [0, -4, 4, 0] },
        transition: { duration: 1.2, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" },
      };
    case "tendering":
      return {
        animate: { rotate: [0, -8, 8, 0], scale: [1, 1.05, 1] },
        transition: { duration: 1.8, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" },
      };
    case "vault":
      return {
        animate: { y: [0, -2, 0], scale: [1, 1.06, 1] },
        transition: { duration: 1.4, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" },
      };
    case "consultant":
      return {
        animate: { x: [0, 2, 0], scale: [1, 1.1, 1] },
        transition: { duration: 1.3, repeat: Infinity, repeatDelay: 1.1, ease: "easeInOut" },
      };
    case "comparison":
      return {
        animate: { x: [0, -3, 3, 0], rotate: [0, -6, 6, 0] },
        transition: { duration: 1.6, repeat: Infinity, repeatDelay: 0.7, ease: "easeInOut" },
      };
    case "partition":
      return {
        animate: { scale: [1, 1.08, 0.96, 1] },
        transition: { duration: 1.7, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" },
      };
    case "star-badge":
      return {
        animate: { rotate: [0, -12, 12, 0], scale: [1, 1.15, 1] },
        transition: { duration: 1.8, repeat: Infinity, repeatDelay: 0.6, ease: "easeInOut" },
      };
    case "cdr":
      return {
        animate: { scale: [1, 1.1, 1], y: [0, -1.5, 0] },
        transition: { duration: 1.5, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" },
      };
    case "pipeline":
      return {
        animate: { y: [0, -3, 0], x: [0, 2, 0] },
        transition: { duration: 1.4, repeat: Infinity, repeatDelay: 0.9, ease: "easeInOut" },
      };
    case "expansion":
      return {
        animate: { y: [0, -4, 0], scale: [1, 1.12, 1] },
        transition: { duration: 1.3, repeat: Infinity, repeatDelay: 0.85, ease: "easeInOut" },
      };
    case "verified":
      return {
        animate: { scale: [1, 1.14, 1], rotate: [0, -3, 0] },
        transition: { duration: 1.25, repeat: Infinity, repeatDelay: 1.15, ease: "easeInOut" },
      };
    case "site-visit":
      return {
        animate: { scale: [1, 1.08, 1], rotate: [0, 6, -6, 0] },
        transition: { duration: 2, repeat: Infinity, repeatDelay: 0.7, ease: "easeInOut" },
      };
    case "market":
      return {
        animate: { y: [0, -2, 0], scale: [1, 1.06, 1] },
        transition: { duration: 1.2, repeat: Infinity, repeatDelay: 0.9, ease: "easeInOut" },
      };
    case "network":
      return {
        animate: { scale: [1, 1.12, 1], rotate: [0, 5, -5, 0] },
        transition: { duration: 1.8, repeat: Infinity, repeatDelay: 0.8, ease: "easeInOut" },
      };
    case "leads":
      return {
        animate: { y: [0, -2.5, 0], scale: [1, 1.08, 1] },
        transition: { duration: 1.35, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" },
      };
    case "credibility":
      return {
        animate: { scale: [1, 1.1, 1], y: [0, -1, 0] },
        transition: { duration: 1.5, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" },
      };
    case "showcase":
      return {
        animate: { rotate: [0, -5, 5, 0], y: [0, -2, 0] },
        transition: { duration: 1.6, repeat: Infinity, repeatDelay: 0.9, ease: "easeInOut" },
      };
    default:
      return {
        animate: { scale: [1, 1.06, 1] },
        transition: { duration: 1.4, repeat: Infinity, repeatDelay: 1, ease: "easeInOut" },
      };
  }
}

export function CapabilityMicroIcon({
  scene,
  icon: Icon,
  size = 17,
  strokeWidth = 1.9,
  active = true,
  className,
}: CapabilityMicroIconProps) {
  const reduce = useReducedMotion();
  const motionProps = microMotion(scene, reduce, active);

  return (
    <motion.span
      className={className}
      animate={motionProps.animate}
      transition={motionProps.transition}
      style={{
        display: "grid",
        placeItems: "center",
        width: "100%",
        height: "100%",
        lineHeight: 0,
        transformOrigin: "center center",
      }}
    >
      <Icon size={size} strokeWidth={strokeWidth} aria-hidden />
    </motion.span>
  );
}
