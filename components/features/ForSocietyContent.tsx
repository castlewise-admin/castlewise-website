"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BellRing,
  FileLock2,
  GitCompareArrows,
  Landmark,
  ListChecks,
  Scale,
  ShieldCheck,
  Smile,
  Star,
  UserPlus,
  Users,
  Vote,
} from "lucide-react";
import { CapabilityExplorer } from "@/components/features/CapabilityExplorer";
import { SocietyLifecycleVisual } from "@/components/features/SocietyLifecycleVisual";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { Reveal } from "@/components/motion";

const core = [
  {
    icon: BadgeCheck,
    title: "Verified developers",
    copy: "Only CastleWise-verified developers can participate in your tender — vetted for delivery record, financials, and RERA compliance.",
  },
  {
    icon: Smile,
    title: "One aligned society",
    copy: "One transparent process replaces conflicting advice. Every member sees the same numbers, the same offers, and the same next step.",
  },
  {
    icon: Users,
    title: "Connected members",
    copy: "Real-time notifications and OTP-backed e-voting keep every flat owner informed and involved from anywhere.",
  },
];

const features = [
  {
    icon: BellRing,
    title: "Notifications to all",
    tag: "Members",
    scene: "notifications" as const,
    copy: "Every tender update, vote deadline, and document release reaches all members instantly.",
  },
  {
    icon: Landmark,
    title: "GR-2026 compliant workflows",
    tag: "Governance",
    scene: "workflows" as const,
    copy: "Aligned to the Maharashtra redevelopment framework — 51% consent thresholds, officer attendance, and open inspection rights.",
  },
  {
    icon: Vote,
    title: "Secured OTP e-voting",
    tag: "Governance",
    scene: "voting" as const,
    copy: "6-digit OTP member voting with auditable records and clear ≥51% mandates on every major decision.",
  },
  {
    icon: Scale,
    title: "Leakage-free tendering",
    tag: "Governance",
    scene: "tendering" as const,
    copy: "Offers evaluated side by side on a level field — every clause and number visible to authorised members.",
  },
  {
    icon: FileLock2,
    title: "Versioned document vault",
    tag: "Records",
    scene: "vault" as const,
    copy: "Agreements, plans, NOCs, and sanction letters stored with maker-checker controls and full access logs.",
  },
  {
    icon: UserPlus,
    title: "Bring your own consultant",
    tag: "Team",
    scene: "consultant" as const,
    copy: "Invite your trusted PMC or legal adviser into the workspace with role-based permissions.",
  },
  {
    icon: GitCompareArrows,
    title: "Normalised offer comparison",
    tag: "Records",
    scene: "comparison" as const,
    copy: "Comparative statements make it simple to evaluate developer offers on carpet bonus, corpus, rent, and risk.",
  },
  {
    icon: ListChecks,
    title: "Member partition",
    tag: "Members",
    scene: "partition" as const,
    copy: "Segment members by flat, wing, or consent status so notices and votes reach the exact right group.",
  },
  {
    icon: Star,
    title: "Star Developer badges",
    tag: "Credibility",
    scene: "star-badge" as const,
    copy: "Shortlist proven performers with verified handover records and transparent past project delivery.",
  },
  {
    icon: ShieldCheck,
    title: "CastleWise Developer Rating (CDR)",
    tag: "Credibility",
    scene: "cdr" as const,
    copy: "An independent rating built from verified project outcomes, timelines, and member feedback.",
  },
];

export function ForSocietyContent() {
  return (
    <main>
      <section className="cw-page-hero cw-page-hero--center">
        <div className="wrap">
          <Reveal>
            <span className="cw-eyebrow">
              <span className="cw-eyebrow-dot" aria-hidden="true" />
              For housing societies
            </span>
            <h1>
              Redevelopment your <span style={{ color: "var(--cw-cyan)" }}>members can trust.</span>
            </h1>
            <p className="cw-page-lead">
              CastleWise gives your society a governed, transparent path from
              initial enquiry to new-building conveyance — with verified developers
              and full member participation at every step.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <ShimmerButton href="https://platform.castlewise.in" external variant="dark" size="lg">
                Register your society on the portal
                <ArrowRight size={16} aria-hidden="true" />
              </ShimmerButton>
              <Link href="/plans" className="cw-pill-btn cw-pill-btn--white cw-pill-btn--lg">
                View society plans
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cw-section" style={{ paddingTop: "0.5rem" }}>
        <div className="wrap">
          <Reveal>
            <SocietyLifecycleVisual />
          </Reveal>
        </div>
      </section>

      <section className="cw-section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <Reveal>
            <div className="cw-pillar-strip">
              {core.map((item, index) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="cw-pillar">
                    <div className="cw-pillar__icon" aria-hidden="true">
                      <Icon size={19} strokeWidth={1.85} />
                      <span className="cw-pillar__icon-ring" style={{ animationDelay: `${index * 0.35}s` }} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </article>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cw-section cw-section--surface">
        <div className="wrap">
          <CapabilityExplorer
            id="society-toolkit"
            heading="Everything your society needs"
            lead="One portal for the full redevelopment lifecycle — governed, auditable, and member-first."
            items={features}
          />
        </div>
      </section>
    </main>
  );
}
