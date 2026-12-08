"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { duration, easeOut } from "@/components/motion/tokens";

type AppWindowProps = {
  children: ReactNode;
  title?: string;
  toolbar?: ReactNode;
};

/**
 * Desktop app window shell for every CastleWise marketing page.
 * Rounded corners, traffic lights, optional title + toolbar — stageshow chrome geometry.
 */
export function AppWindow({
  children,
  title = "CastleWise — Redevelopment portal",
  toolbar,
}: AppWindowProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="cw-desk">
      <motion.div
        className="cw-app-window"
        role="presentation"
        initial={reduceMotion ? false : { scale: 0.985, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        transition={{
          duration: duration.medium,
          ease: easeOut,
        }}
      >
        <div className="cw-app-window__chrome" aria-hidden="true">
          <span className="cw-app-window__lights">
            <span className="cw-app-window__dot cw-app-window__dot--close" />
            <span className="cw-app-window__dot cw-app-window__dot--min" />
            <span className="cw-app-window__dot cw-app-window__dot--max" />
          </span>
          <span className="cw-app-window__title">{title}</span>
        </div>

        {toolbar ? <div className="cw-app-window__toolbar">{toolbar}</div> : null}

        <div className="cw-app-window__body">{children}</div>
      </motion.div>
    </div>
  );
}
