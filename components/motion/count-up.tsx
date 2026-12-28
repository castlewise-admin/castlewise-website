"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { duration, easeOut } from "./tokens";
import "./count-up.css";

type CountUpProps = {
  value: number;
  suffix?: string;
  suffixClassName?: string;
  prefix?: string;
  decimals?: number;
  className?: string;
  durationSec?: number;
};

/** Two cycles so a digit can roll forward past 9 without rewinding. */
const REEL = [
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
];

function RollingDigit({
  digit,
  active,
  reduce,
  durationSec,
}: {
  digit: number;
  active: boolean;
  reduce: boolean;
  durationSec: number;
}) {
  const [offset, setOffset] = useState(reduce ? digit : 0);
  const [animate, setAnimate] = useState(!reduce);
  const offsetRef = useRef(offset);
  offsetRef.current = offset;

  useEffect(() => {
    if (!active && !reduce) return;

    const current = offsetRef.current;
    const shown = ((current % 10) + 10) % 10;
    const delta = (digit - shown + 10) % 10;

    if (reduce || delta === 0) {
      if (current !== digit) {
        setAnimate(false);
        setOffset(digit);
      }
      return;
    }

    const next = current + delta;
    if (next < REEL.length) {
      setAnimate(true);
      setOffset(next);
      return;
    }

    const parked = shown;
    let cancelled = false;
    setAnimate(false);
    setOffset(parked);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (cancelled) return;
        setAnimate(true);
        setOffset(parked + delta);
      });
    });
    return () => {
      cancelled = true;
    };
  }, [digit, active, reduce]);

  useEffect(() => {
    if (offset < 10) return;
    const timeout = window.setTimeout(() => {
      setAnimate(false);
      setOffset(offset % 10);
      // Paint the snap with transitions off, then arm the next roll.
      // Turning motion back on in the same frame rewinds 9 into 0.
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
    }, durationSec * 1000 + 40);
    return () => window.clearTimeout(timeout);
  }, [offset, durationSec]);

  return (
    <span className="cw-count-digit">
      <span
        className="cw-count-digit__reel"
        style={{
          transform: `translate3d(0, calc(${offset} * -1em), 0)`,
          transition: animate
            ? `transform ${durationSec}s cubic-bezier(0.23, 1, 0.32, 1)`
            : "none",
        }}
      >
        {REEL.map((cell, index) => (
          <span key={index} className="cw-count-digit__cell">
            {cell}
          </span>
        ))}
      </span>
    </span>
  );
}

/** Holds the counter's space while its value is still loading. */
export function CountUpPlaceholder() {
  return (
    <span className="cw-count cw-count--loading" aria-hidden="true">
      <span className="cw-count__skeleton" />
    </span>
  );
}

export function CountUp({
  value,
  suffix = "",
  suffixClassName,
  prefix = "",
  decimals = 0,
  className,
  durationSec = duration.count,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion() ?? false;
  const enteredValue = useRef<number | null>(null);

  if (inView && enteredValue.current === null) {
    enteredValue.current = value;
  }

  const liveUpdate =
    enteredValue.current !== null && value !== enteredValue.current;
  const spinDuration = liveUpdate ? Math.min(0.55, durationSec) : durationSec;

  const formatted =
    decimals > 0
      ? value.toFixed(decimals)
      : Math.round(value).toLocaleString("en-IN");
  const chars = formatted.split("");

  return (
    <motion.span
      ref={ref}
      className={["cw-count", className].filter(Boolean).join(" ")}
      aria-label={`${prefix}${formatted}${suffix}`.trim()}
      initial={reduce ? false : { opacity: 0, y: 6 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: duration.medium, ease: easeOut }}
    >
      {prefix ? <span aria-hidden="true">{prefix}</span> : null}
      <span aria-hidden="true" className="cw-count__value">
        {chars.map((char, index) => {
          const fromEnd = chars.length - index;
          if (/\d/.test(char)) {
            return (
              <RollingDigit
                key={`d${fromEnd}`}
                digit={Number(char)}
                active={inView}
                reduce={reduce}
                durationSec={spinDuration}
              />
            );
          }
          return (
            <span key={`s${fromEnd}`} className="cw-count__sep">
              {char}
            </span>
          );
        })}
      </span>
      {suffix ? (
        <span aria-hidden="true" className={suffixClassName}>
          {suffix}
        </span>
      ) : null}
    </motion.span>
  );
}
