"use client";

import * as React from "react";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  FileLock2,
  Scale,
  Users,
  Vote,
} from "lucide-react";
import { AnimatedBeam } from "@/components/magicui/animated-beam";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

/**
 * CastleWise Portal Hub Architecture powered by Magic UI AnimatedBeam.
 * Shows how societies, flat owners, consultants, verified developers,
 * tenders, and the GR-2026 vault connect live through one governed portal.
 */
export function PortalAnimatedBeam() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const societyRef = React.useRef<HTMLDivElement>(null);
  const membersRef = React.useRef<HTMLDivElement>(null);
  const consultantRef = React.useRef<HTMLDivElement>(null);
  const hubRef = React.useRef<HTMLDivElement>(null);
  const devRef = React.useRef<HTMLDivElement>(null);
  const tenderRef = React.useRef<HTMLDivElement>(null);
  const vaultRef = React.useRef<HTMLDivElement>(null);

  return (
    <div className="cw-beam-card">
      <div className="cw-beam-header">
        <div>
          <span className="cw-eyebrow">
            <span className="cw-eyebrow-dot" aria-hidden="true" />
            Inside the CastleWise Portal
          </span>
          <h3>One governed portal connecting every stakeholder in real time</h3>
          <p>
            Instead of scattered WhatsApp groups, paper circulars, and offline
            negotiations — every society notice, developer bid, OTP vote, and
            document flows through one verifiable hub.
          </p>
        </div>
        <span className="cw-beam-live-pill">
          <i aria-hidden="true" />
          Live portal architecture
        </span>
      </div>

      {/* Animated Beam Diagram Canvas */}
      <div ref={containerRef} className="cw-beam-stage">
        <div className="cw-beam-col">
          <div ref={societyRef} className="cw-beam-node">
            <span className="cw-beam-node-icon">
              <Building2 size={18} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <strong>Housing Society</strong>
              <span>Committee & 79A notices</span>
            </div>
          </div>

          <div ref={membersRef} className="cw-beam-node">
            <span className="cw-beam-node-icon">
              <Users size={18} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <strong>Flat Owners</strong>
              <span>OTP e-voting & live updates</span>
            </div>
          </div>

          <div ref={consultantRef} className="cw-beam-node">
            <span className="cw-beam-node-icon">
              <Scale size={18} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <strong>PMC & Legal</strong>
              <span>Feasibility & draft DA review</span>
            </div>
          </div>
        </div>

        {/* Center CastleWise Portal Hub */}
        <div className="cw-beam-center-col">
          <div ref={hubRef} className="cw-beam-hub">
            <div className="cw-beam-hub-ring" aria-hidden="true" />
            <img
              src="/castlewise-logo-final.png"
              alt="CastleWise Portal" 
              width={118}
              height={32}
            />
            <span className="cw-beam-hub-label"></span>
          </div>
        </div>

        <div className="cw-beam-col">
          <div ref={devRef} className="cw-beam-node">
            <span className="cw-beam-node-icon">
              <BadgeCheck size={18} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <strong>Verified Developers</strong>
              <span>RERA & CDR vetted bidders</span>
            </div>
          </div>

          <div ref={tenderRef} className="cw-beam-node">
            <span className="cw-beam-node-icon">
              <Vote size={18} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <strong>Digital Tender Room</strong>
              <span>Side-by-side bid matrix</span>
            </div>
          </div>

          <div ref={vaultRef} className="cw-beam-node">
            <span className="cw-beam-node-icon">
              <FileLock2 size={18} strokeWidth={1.9} aria-hidden="true" />
            </span>
            <div>
              <strong>GR-2026 Audit Vault</strong>
              <span>Maker-checker signed records</span>
            </div>
          </div>
        </div>

        {/* Left → Hub Beams */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={societyRef}
          toRef={hubRef}
          curvature={-42}
          pathWidth={2.5}
          pathOpacity={0.28}
          duration={4}
          delay={0}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={membersRef}
          toRef={hubRef}
          curvature={0}
          pathWidth={2.5}
          pathOpacity={0.28}
          duration={3.6}
          delay={0.5}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={consultantRef}
          toRef={hubRef}
          curvature={42}
          pathWidth={2.5}
          pathOpacity={0.28}
          duration={4.2}
          delay={1}
        />

        {/* Hub → Right Beams */}
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={devRef}
          toRef={hubRef}
          curvature={-42}
          pathWidth={2.5}
          pathOpacity={0.28}
          reverse
          duration={4.1}
          delay={0.25}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={tenderRef}
          toRef={hubRef}
          curvature={0}
          pathWidth={2.5}
          pathOpacity={0.28}
          reverse
          duration={3.5}
          delay={0.8}
        />
        <AnimatedBeam
          containerRef={containerRef}
          fromRef={vaultRef}
          toRef={hubRef}
          curvature={42}
          pathWidth={2.5}
          pathOpacity={0.28}
          reverse
          duration={4.4}
          delay={1.2}
        />
      </div>

      {/* Curiosity-driven Dual Registration Bar */}
      <div className="cw-beam-cta-bar">
        <div className="cw-beam-cta-copy">
          <strong>Want to see live tenders, feasibility templates & verified CDR ratings?</strong>
          <span>Free account creation takes under two minutes on the CastleWise portal.</span>
        </div>
        <div className="cw-beam-cta-actions">
          <ShimmerButton href="https://platform.castlewise.in" external variant="dark" size="sm">
            Register your society
            <ArrowRight size={14} aria-hidden="true" />
          </ShimmerButton>
          <ShimmerButton href="https://platform.castlewise.in" external variant="light" size="sm">
            Register as a developer
            <ArrowRight size={14} aria-hidden="true" />
          </ShimmerButton>
        </div>
      </div>
    </div>
  );
}
