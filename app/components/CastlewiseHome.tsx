"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileLock2,
  Scale,
  Vote,
} from "lucide-react";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { CastlewiseBento } from "@/components/portal/CastlewiseBento";
import { PortalHeroStage } from "@/components/portal/PortalHeroStage";
// import { PortalAnimatedBeam } from "@/components/portal/PortalAnimatedBeam";
import {
  AnimatedShieldIcon,
  AnimatedVaultIcon,
  AnimatedVoteIcon,
} from "@/components/ui/animated-icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { LiveStats } from "@/components/stats/LiveStats";
import "./CastlewiseHome.css";
import RedevelopmentLifecycle from "./RedevelopmentLifecycle";

gsap.registerPlugin(useGSAP);

const LIFECYCLE_STAGES = [
  {
    num: "01",
    short: "Enquiry & onboarding",
    title: "Society registration & member directory",
    copy: "Set up your society workspace, verify committee roles, and onboard every flat owner with OTP-verified contact details.",
    items: [
      "Wing-wise & flat-wise member partition",
      "Role-based Chairman, Secretary & Treasurer access",
      "Invite your existing PMC or legal adviser anytime",
    ],
  },
  {
    num: "02",
    short: "Pre-compliance",
    title: "Feasibility assessment & GR-2026 groundwork",
    copy: "Establish land potential, FSI/TDR entitlement, and statutory notices before floating a single tender.",
    items: [
      "Structured technical & financial feasibility report",
      "79A resolution templates & digital notice delivery",
      "Versioned document vault open to members",
    ],
  },
  {
    num: "03",
    short: "Digital tendering",
    title: "Leakage-free e-tendering with verified developers",
    copy: "Receive bids exclusively from RERA-verified, financially vetted developers in one normalised side-by-side matrix.",
    items: [
      "Reach Castlewise-verified RERA developers",
      "Maker-checker bid opening with zero backchannels",
      "Instant carpet bonus, corpus & transit rent comparison",
    ],
  },
  {
    num: "04",
    short: "OTP e-voting",
    title: "Secured member voting with ≥51% mandate",
    copy: "Every registered flat owner votes with 6-digit OTP verification and live quorum tracking built for Registrar inspection.",
    items: [
      "OTP authentication per flat owner",
      "Real-time ≥51% GR-2026 statutory threshold",
      "Immutable vote audit record & resolution export",
    ],
  },
  {
    num: "05",
    short: "Execution & handover",
    title: "Agreement execution through conveyance",
    copy: "Track the Development Agreement, transit rent schedules, construction milestones, and final new-building conveyance.",
    items: [
      "Development Agreement within 3-month window",
      "Milestone-linked construction & rent monitoring",
      "Post-compliance closure and final conveyance",
    ],
  },
];

export function CastlewiseHome() {
  const reduceMotion = useReducedMotion();
  const [stageIdx, setStageIdx] = React.useState(2);
  const activeStage = LIFECYCLE_STAGES[stageIdx];
  const heroRef = React.useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (reduceMotion) return;

      const chunks = gsap.utils.toArray<HTMLElement>(".cw-hero-chunk");
      if (!chunks.length) return;

      gsap.from(chunks, {
        opacity: 0,
        y: 12,
        filter: "blur(4px)",
        duration: 0.3,
        ease: "power2.out",
        stagger: 0.1,
        clearProps: "filter",
      });
    },
    { scope: heroRef, dependencies: [reduceMotion] },
  );

  return (
    <div className="home-root home-root--window">
      {/* Hero: brand + one promise + portal product stage */}
      <section className="cw-hero cw-hero--window" ref={heroRef}>
        <div className="wrap cw-hero-grid">
          <div className="cw-hero-copy">


            <h1 className="cw-hero-title cw-hero-chunk">
              Redevelopment made
              <span className="cw-hero-title-muted">
                simpler, faster and transparent
              </span>
            </h1>

            <p className="cw-hero-lead cw-hero-chunk">
              One governed portal for enquiry, OTP member voting, leakage-free
              digital tendering, and construction compliance — for housing
              societies and the developers they choose.
            </p>

            <div className="cw-hero-actions cw-hero-chunk">
              <ShimmerButton
                href="https://platform.castlewise.in"
                external
                variant="dark"
                size="lg"
              >
                Open the portal
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </ShimmerButton>
              <Link
                href="/contact"
                className="cw-pill-btn cw-pill-btn--white cw-pill-btn--lg"
              >
                Raise an enquiry
                <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
              </Link>
            </div>

            <div
              className="cw-hero-pillars cw-hero-chunk"
              aria-label="Portal highlights"
            >
              <div className="cw-hero-pillar">
                <span className="cw-hero-pillar-icon" aria-hidden="true">
                  <Scale size={14} />
                </span>
                <div>
                  <strong>Digital tendering</strong>
                  <span>Side-by-side RERA bids</span>
                </div>
              </div>
              <div className="cw-hero-pillar">
                <span className="cw-hero-pillar-icon" aria-hidden="true">
                  <Vote size={14} />
                </span>
                <div>
                  <strong>Secured OTP e-voting</strong>
                  <span>Auditable GR consent</span>
                </div>
              </div>
              <div className="cw-hero-pillar">
                <span className="cw-hero-pillar-icon" aria-hidden="true">
                  <FileLock2 size={14} />
                </span>
                <div>
                  <strong>Document vault</strong>
                  <span>Maker-checker signed</span>
                </div>
              </div>
            </div>
          </div>

          <PortalHeroStage />
        </div>
      </section>

      <LiveStats />

      <CastlewiseBento />

      <RedevelopmentLifecycle />
    </div>
  );
}
