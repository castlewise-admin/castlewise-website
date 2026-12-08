"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

type Sweep = {
  id: number;
  from: number;
  to: number;
  tone: "paste" | "success";
};

type RingBox = {
  x: number;
  y: number;
  width: number;
  height: number;
};

const SWEEP_TIMING = {
  paste: { duration: 0.4, stagger: 0.045 },
  success: { duration: 0.42, stagger: 0.048 },
} as const;

const DIGIT_SPRING = { type: "spring", duration: 0.3, bounce: 0 } as const;

export interface KobraOtpInputProps {
  length?: number;
  value: string;
  onChange: (value: string) => void;
  onComplete?: (value: string) => void;
  invalid?: boolean;
  success?: boolean;
  error?: string;
  successLabel?: string;
  dark?: boolean;
  disabled?: boolean;
  "aria-label"?: string;
}

export function KobraOtpInput({
  length = 6,
  value,
  onChange,
  onComplete,
  invalid = false,
  success = false,
  error,
  successLabel,
  dark = false,
  disabled = false,
  "aria-label": ariaLabel = "One-time verification code",
}: KobraOtpInputProps) {
  const reduceMotion = useReducedMotion();
  const containerRef = React.useRef<HTMLDivElement>(null);
  const inputRef = React.useRef<HTMLInputElement>(null);
  const slotRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const [focused, setFocused] = React.useState(false);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [ringBox, setRingBox] = React.useState<RingBox | null>(null);
  const [shaking, setShaking] = React.useState(false);
  const [sweep, setSweep] = React.useState<Sweep | null>(null);
  const sweepIdRef = React.useRef(0);
  const prevInvalidRef = React.useRef(invalid); 
  const prevSuccessRef = React.useRef(success);
  const everShownRef = React.useRef(false);

  const digits = React.useMemo(() => {
    const clean = value.replace(/\D/g, "").slice(0, length);
    return Array.from({ length }, (_, i) => clean[i] ?? "");
  }, [value, length]);

  const isComplete = value.length === length;

  // Trigger shake when invalid flips to true
  React.useEffect(() => {
    if (invalid && !prevInvalidRef.current && !reduceMotion) {
      setShaking(true);
      const t = window.setTimeout(() => setShaking(false), 280);
      prevInvalidRef.current = invalid;
      return () => window.clearTimeout(t);
    }
    prevInvalidRef.current = invalid;
  }, [invalid, reduceMotion]);

  // Trigger success sweep when success flips to true
  React.useEffect(() => {
    if (success && !prevSuccessRef.current && !reduceMotion) {
      sweepIdRef.current += 1;
      setSweep({ id: sweepIdRef.current, from: 0, to: length, tone: "success" });
    }
    prevSuccessRef.current = success;
  }, [success, length, reduceMotion]);

  // Clear sweep after animation completes
  React.useEffect(() => {
    if (!sweep) return;
    const { duration, stagger } = SWEEP_TIMING[sweep.tone];
    const totalMs = (duration + stagger * (sweep.to - sweep.from)) * 1000;
    const t = window.setTimeout(() => setSweep(null), totalMs);
    return () => window.clearTimeout(t);
  }, [sweep]);

  // Measure active slot for sliding focus ring
  const measureRing = React.useCallback(() => {
    const container = containerRef.current;
    const slot = slotRefs.current[activeIndex];
    if (!container || !slot) return;
    const cRect = container.getBoundingClientRect();
    const sRect = slot.getBoundingClientRect();
    setRingBox({
      x: sRect.left - cRect.left,
      y: sRect.top - cRect.top,
      width: sRect.width,
      height: sRect.height,
    });
  }, [activeIndex]);

  React.useLayoutEffect(() => {
    if (!focused) return;
    measureRing();
    const container = containerRef.current;
    if (!container || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measureRing);
    ro.observe(container);
    return () => ro.disconnect();
  }, [focused, activeIndex, measureRing]);

  React.useEffect(() => {
    if (focused && ringBox) {
      everShownRef.current = true;
    }
  }, [focused, ringBox]);

  const commit = (nextRaw: string, isPaste = false) => {
    const clean = nextRaw.replace(/\D/g, "").slice(0, length);
    if (isPaste && !reduceMotion && clean.length > value.length) {
      sweepIdRef.current += 1;
      setSweep({
        id: sweepIdRef.current,
        from: value.length,
        to: clean.length,
        tone: "paste",
      });
    }
    onChange(clean);
    const nextIdx = Math.min(clean.length, length - 1);
    setActiveIndex(nextIdx);
    if (clean.length === length) {
      onComplete?.(clean);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    const isMulti = raw.replace(/\D/g, "").length - value.length > 1;
    commit(raw, isMulti);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text/plain");
    const clean = pasted.replace(/\D/g, "").slice(0, length);
    if (clean) {
      commit(clean, true);
    }
  };

  const handleSlotClick = (idx: number) => {
    if (disabled) return;
    inputRef.current?.focus();
    const target = Math.min(idx, value.length);
    setActiveIndex(target);
  };

  const showRing = focused && ringBox !== null && !success;

  return (
    <div className="kobra-otp-root">
      <div
        ref={containerRef}
        className={`kobra-otp-row${shaking ? " kobra-otp-shake" : ""}${dark ? " kobra-otp--dark" : ""}`}
        onClick={() => !disabled && inputRef.current?.focus()}
      >
        <input
          ref={inputRef}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9]*"
          maxLength={length}
          value={value}
          disabled={disabled}
          aria-label={ariaLabel}
          aria-invalid={invalid || undefined}
          onChange={handleInputChange}
          onPaste={handlePaste}
          onFocus={() => {
            setFocused(true);
            setActiveIndex(Math.min(value.length, length - 1));
          }}
          onBlur={() => setFocused(false)}
          onKeyUp={(e) => {
            const pos = e.currentTarget.selectionStart ?? value.length;
            setActiveIndex(Math.min(pos, length - 1));
          }}
          className="kobra-otp-hidden-input"
        />

        {digits.map((char, index) => {
          const isActive = focused && activeIndex === index;
          const swept = sweep !== null && index >= sweep.from && index < sweep.to;
          const delay =
            swept && sweep?.tone === "paste"
              ? (index - sweep.from) * SWEEP_TIMING.paste.stagger
              : 0;

          return (
            <React.Fragment key={index}>
              {index === Math.floor(length / 2) && (
                <span className="kobra-otp-sep" aria-hidden="true" />
              )}
              <div
                ref={(el) => {
                  slotRefs.current[index] = el;
                }}
                data-slot="input-otp-slot"
                data-active={isActive || undefined}
                data-filled={Boolean(char) || undefined}
                data-success={success || undefined}
                data-invalid={invalid || undefined}
                onClick={() => handleSlotClick(index)}
                className="kobra-otp-slot"
              >
                {swept && sweep && (
                  <span
                    key={`${sweep.id}-${index}`}
                    className={
                      sweep.tone === "success"
                        ? "kobra-otp-trail kobra-otp-trail--success"
                        : "kobra-otp-trail"
                    }
                    style={
                      {
                        "--otp-trail-index": index - sweep.from,
                      } as React.CSSProperties
                    }
                  />
                )}

                <span className="kobra-otp-digit-stage">
                  {!char && (
                    <span
                      className={`kobra-otp-placeholder${isActive ? " is-active" : ""}`}
                      aria-hidden="true"
                    >
                      {isActive ? "" : "•"}
                    </span>
                  )}
                  <AnimatePresence initial={false} mode="popLayout">
                    {char && (
                      <motion.span
                        key={`${index}-${char}`}
                        initial={
                          reduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, y: 6, rotateX: -35 }
                        }
                        animate={
                          reduceMotion
                            ? { opacity: 1 }
                            : { opacity: 1, y: 0, rotateX: 0 }
                        }
                        exit={
                          reduceMotion
                            ? { opacity: 0, transition: { duration: 0 } }
                            : { opacity: 0, y: -4, rotateX: 15, transition: { duration: 0.14 } }
                        }
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { ...DIGIT_SPRING, delay }
                        }
                        style={{
                          transformOrigin: "center bottom",
                          display: "inline-block",
                        }}
                        className="kobra-otp-digit"
                      >
                        {char}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </div>
            </React.Fragment>
          );
        })}

        {/* Sliding spring focus ring */}
        <motion.span
          aria-hidden="true"
          className={`kobra-otp-ring${invalid ? " is-invalid" : ""}`}
          initial={false}
          animate={{
            x: ringBox?.x ?? 0,
            y: ringBox?.y ?? 0,
            width: ringBox?.width ?? 0,
            height: ringBox?.height ?? 0,
            opacity: showRing ? 1 : 0,
          }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                x: everShownRef.current
                  ? { type: "spring", duration: 0.3, bounce: 0 }
                  : { duration: 0 },
                y: everShownRef.current
                  ? { type: "spring", duration: 0.3, bounce: 0 }
                  : { duration: 0 },
                width: { type: "spring", duration: 0.3, bounce: 0 },
                height: { type: "spring", duration: 0.3, bounce: 0 },
                opacity: { duration: 0.16, ease: [0.23, 1, 0.32, 1] },
              }
          }
        />
      </div>

      {/* Status feedback */}
      <div className="kobra-otp-status" aria-live="polite">
        {invalid && error && (
          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            className="kobra-otp-msg kobra-otp-msg--error"
          >
            <AlertCircle size={14} aria-hidden="true" />
            <span>{error}</span>
          </motion.p>
        )}
        {success && successLabel && (
          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="kobra-otp-msg kobra-otp-msg--success"
          >
            <CheckCircle2 size={14} aria-hidden="true" />
            <span>{successLabel}</span>
          </motion.p>
        )}
        {!invalid && !success && !isComplete && (
          <p className="kobra-otp-hint">
            Enter 6-digit OTP or use demo code <code>202651</code>
          </p>
        )}
      </div>
    </div>
  );
}
