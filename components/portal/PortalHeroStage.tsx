"use client";

import { motion, useReducedMotion } from "motion/react";
import { EcosystemOrbit } from "@/components/portal/ecosystem-orbit";
import { duration, easeOut } from "@/components/motion/tokens";

export function PortalHeroStage() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="cw-portal-stage"
      aria-label="Castlewise ecosystem preview"
      initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: duration.medium, delay: 0.08, ease: easeOut }}
    >
      <div style={{ transform: "scale(1.30)", transformOrigin: "center" }}>
        <EcosystemOrbit />
      </div>
    </motion.div>
  );
}
