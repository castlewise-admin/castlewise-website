"use client";

import * as React from "react";
import { motion, useReducedMotion } from "motion/react";
import { Check, FileLock2, Scale, Vote } from "lucide-react";
import { KobraOtpInput } from "@/components/kobra/kobra-otp";
import { duration, easeOut } from "@/components/motion/tokens";

/**
 * Stageshow-style hero product shot: portal window + floating OTP satellite.
 * Satellite sits on the larger window as its own card (not clipped by it).
 */
export function PortalHeroStage() {
  const reduceMotion = useReducedMotion();
  const [otp, setOtp] = React.useState("");
  const [otpState, setOtpState] = React.useState<"idle" | "invalid" | "verified">(
    "idle",
  );

  const handleOtpChange = (val: string) => {
    setOtp(val);
    if (val.length === 6) {
      setOtpState(val === "202651" ? "verified" : "invalid");
    } else {
      setOtpState("idle");
    }
  };

  const quorum = otpState === "verified" ? 53.1 : 49.2;
  const mandatePassed = otpState === "verified";

  return (
    <div className="cw-portal-stage" aria-label="CastleWise portal preview">
      <motion.div
        className="cw-portal-stage__window"
        initial={reduceMotion ? false : { opacity: 0, y: 14, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: duration.medium, delay: 0.08, ease: easeOut }}
      >
        <div className="cw-portal-stage__bar" aria-hidden="true">
          <span className="cw-portal-stage__lights">
            <span />
            <span />
            <span />
          </span>
          <span className="cw-portal-stage__url">platform.castlewise.in/society</span>
        </div>

        <div className="cw-portal-stage__body">
          <aside className="cw-portal-stage__side" aria-hidden="true">
            <div className="cw-portal-stage__side-mark">CW</div>
            <div className="cw-portal-stage__side-bar is-active" />
            <div className="cw-portal-stage__side-bar" />
            <div className="cw-portal-stage__side-bar" />
            <div className="cw-portal-stage__side-bar" />
          </aside>

          <div className="cw-portal-stage__main">
            <div className="cw-portal-stage__heading">
              <div>
                <strong>Sunrise Towers CHS</strong>
                <span>Resolution #04 · Developer selection</span>
              </div>
              <span
                className={`cw-portal-stage__status${mandatePassed ? " is-pass" : ""}`}
              >
                {mandatePassed ? "Mandate passed" : "Awaiting quorum"}
              </span>
            </div>

            <div className="cw-portal-stage__quorum">
              <div className="cw-portal-stage__quorum-top">
                <span>Live member consent</span>
                <strong>{quorum.toFixed(1)}%</strong>
              </div>
              <div className="cw-portal-stage__track" aria-hidden="true">
                <motion.div
                  className={`cw-portal-stage__fill${mandatePassed ? " is-pass" : ""}`}
                  animate={{ width: `${quorum}%` }}
                  transition={{ duration: duration.normal, ease: easeOut }}
                />
                <span className="cw-portal-stage__mark" title="51% GR threshold" />
              </div>
              <span className="cw-portal-stage__threshold">51% GR-2026 threshold</span>
            </div>

            <ul className="cw-portal-stage__rows">
              <li>
                <span className="cw-portal-stage__row-icon">
                  <Scale size={14} />
                </span>
                <div>
                  <strong>Offer matrix open</strong>
                  <span>5 verified bids · carpet · corpus · rent</span>
                </div>
                <Check size={14} className="cw-portal-stage__tick" aria-hidden="true" />
              </li>
              <li>
                <span className="cw-portal-stage__row-icon">
                  <Vote size={14} />
                </span>
                <div>
                  <strong>OTP e-voting live</strong>
                  <span>Flat owners · resident &amp; NRI</span>
                </div>
                <span className="cw-portal-stage__live">Live</span>
              </li>
              <li aria-hidden="true">
                <span className="cw-portal-stage__row-icon">
                  <FileLock2 size={14} />
                </span>
                <div>
                  <span className="cw-portal-stage__ghost" />
                  <span className="cw-portal-stage__ghost cw-portal-stage__ghost--sm" />
                </div>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>

      {/* Separate floating card on top of the larger portal window */}
      <motion.div
        className="cw-portal-stage__satellite"
        initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: duration.medium, delay: 0.18, ease: easeOut }}
      >
        <div className="cw-portal-stage__sat-head">
          <div>
            <strong>Flat B-402 · Ballot</strong>
            <span>Enter demo OTP 202651</span>
          </div>
        </div>

        <div className="cw-portal-stage__otp-box">
          <KobraOtpInput
            value={otp}
            onChange={handleOtpChange}
            invalid={otpState === "invalid"}
            success={otpState === "verified"}
            error="Invalid OTP — try 202651"
            successLabel="Vote recorded · audit hash saved"
            aria-label="Try member e-voting OTP"
          />
        </div>

        <div className="cw-portal-stage__sat-actions">
          <button
            type="button"
            className="cw-mini-chip-btn"
            onClick={() => handleOtpChange("202651")}
          >
            Valid OTP
          </button>
          <button
            type="button"
            className="cw-mini-chip-btn"
            onClick={() => handleOtpChange("111111")}
          >
            Invalid
          </button>
          {otp.length > 0 ? (
            <button
              type="button"
              className="cw-mini-chip-btn"
              onClick={() => handleOtpChange("")}
            >
              Reset
            </button>
          ) : null}
        </div>
      </motion.div>
    </div>
  );
}
