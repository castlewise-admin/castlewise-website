"use client";

import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  ChartLine,
  FileSignature,
  FileText,
  MapPin,
  Network,
  Presentation,
  ScanEye,
  Star,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { CapabilityExplorer } from "@/components/features/CapabilityExplorer";
import { DeveloperPipelineVisual } from "@/components/features/DeveloperPipelineVisual";
import { ShimmerButton } from "@/components/magicui/shimmer-button";
import { CountUp, Reveal } from "@/components/motion";
import {
  fetchPublicStats,
  PUBLIC_STATS_FALLBACK,
  type PublicStats,
} from "@/lib/public-stats";
import { useEffect, useState } from "react";

const features = [
  {
    icon: FileText,
    title: "Leakage-free e-tendering",
    tag: "Bidding",
    scene: "tendering" as const,
    copy: "Structured digital tenders with maker-checker controls. Every bid, clarification, and evaluation stays on the record.",
  },
  {
    icon: TrendingUp,
    title: "Opportunity pipelines",
    tag: "Deal flow",
    scene: "pipeline" as const,
    copy: "A live pipeline of society redevelopment mandates matched to your capacity, geography, and asset class.",
  },
  {
    icon: MapPin,
    title: "Expansion beyond boundaries",
    tag: "Deal flow",
    scene: "expansion" as const,
    copy: "Discover projects in new micro-markets and Tier-2 cities with local compliance context attached.",
  },
  {
    icon: BadgeCheck,
    title: "Verified deal position",
    tag: "Trust",
    scene: "verified" as const,
    copy: "Society identity, land title position, and member mandate are verified before you invest pursuit bandwidth.",
  },
  {
    icon: ScanEye,
    title: "Virtual site visit",
    tag: "Diligence",
    scene: "site-visit" as const,
    copy: "Inspect existing plans, structure, approvals, and constraints digitally before the first physical visit.",
  },
  {
    icon: ChartLine,
    title: "Market analysis",
    tag: "Diligence",
    scene: "market" as const,
    copy: "Catchment benchmarks, pricing signals, and demand data compiled by the CastleWise research desk.",
  },
  {
    icon: Network,
    title: "Network beyond cities",
    tag: "Network",
    scene: "network" as const,
    copy: "Connect with societies, PMCs, and channel partners across regions through one governed network.",
  },
  {
    icon: UserCheck,
    title: "Qualified leads",
    tag: "Deal flow",
    scene: "leads" as const,
    copy: "Every enquiry is pre-qualified with consent status, flat count, land potential, and decision timeline.",
  },
  {
    icon: FileSignature,
    title: "Public credibility profile",
    tag: "Trust",
    scene: "credibility" as const,
    copy: "Your delivery record, completed projects, and member ratings compound into a verified CDR profile.",
  },
  {
    icon: Presentation,
    title: "Project showcase",
    tag: "Bidding",
    scene: "showcase" as const,
    copy: "Present your track record, engineering team, and proposals directly inside the society tender room.",
  },
];

export function ForDeveloperContent() {
  const [stats, setStats] = useState<PublicStats>(PUBLIC_STATS_FALLBACK);

  useEffect(() => {
    let cancelled = false;
    fetchPublicStats().then((data) => {
      if (!cancelled) setStats(data);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const statCards = [
    { value: stats.societyCount, label: "Societies on the portal" },
    { value: stats.developerCount, label: "Verified developers" },
    { value: stats.societyMemberCount, label: "Society members" },
  ];

  return (
    <main>
      <section className="cw-page-hero cw-page-hero--center">
        <div className="wrap">
          <Reveal>
            <span className="cw-eyebrow">
              <span className="cw-eyebrow-dot" aria-hidden="true" />
              For verified developers
            </span>
            <h1>
              Win redevelopment deals <span style={{ color: "var(--cw-cyan)" }}>on merit.</span>
            </h1>
            <p className="cw-page-lead">
              CastleWise connects RERA-verified developers with housing societies
              actively evaluating redevelopment — with leakage-free tenders,
              qualified leads, and a CDR profile that builds trust before the
              first meeting.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <ShimmerButton href="https://platform.castlewise.in" external variant="dark" size="lg">
                Register as a verified developer
                <ArrowRight size={16} aria-hidden="true" />
              </ShimmerButton>
              <Link href="/contact" className="cw-pill-btn cw-pill-btn--white cw-pill-btn--lg">
                Request live tender preview
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cw-section" style={{ paddingTop: "0.5rem" }}>
        <div className="wrap">
          <Reveal>
            <DeveloperPipelineVisual />
          </Reveal>
        </div>
      </section>

      <section className="cw-section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <Reveal>
            <div className="cw-surface-card p-8 md:p-10">
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <h2 className="text-3xl">Societies come to you. Deals close faster.</h2>
                  <p className="mt-3" style={{ color: "var(--cw-body)" }}>
                    Every society on CastleWise has completed consent groundwork
                    and is actively evaluating redevelopment partners. Bid on
                    verified opportunities — not cold leads.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <a
                      href="https://platform.castlewise.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cw-pill-btn cw-pill-btn--dark"
                    >
                      Register as a developer
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                    <Link href="/contact" className="cw-pill-btn cw-pill-btn--white">
                      Talk to the team
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-6">
                  {statCards.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
                      style={{
                        background: "var(--cw-ground)",
                        border: "1px solid var(--cw-border)",
                      }}
                    >
                      <strong
                        className="block text-2xl font-bold tabular md:text-3xl"
                        style={{ fontFamily: "var(--font-display)", color: "var(--cw-ink)" }}
                      >
                        <CountUp value={s.value} />
                      </strong>
                      <span className="mt-1 block text-xs font-medium" style={{ color: "var(--cw-muted)" }}>
                        {s.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cw-section cw-section--surface">
        <div className="wrap">
          <CapabilityExplorer
            id="developer-toolkit"
            heading="Ten tools for winning redevelopment"
            lead="Everything a developer needs to find, qualify, bid, and deliver society redevelopment."
            items={features}
          />
        </div>
      </section>

      <section className="cw-section">
        <div className="wrap">
          <Reveal className="cw-section-head">
            <h2>Verified means verified</h2>
            <p>CastleWise vets developers before they view a single tender.</p>
          </Reveal>
          <Reveal>
            <div className="cw-pillar-strip">
              {[
                { icon: BadgeCheck, title: "KYC & financials", copy: "Identity, RERA registration, and financial standing verified during onboarding." },
                { icon: Building2, title: "Track record diligence", copy: "Completed projects, handover timelines, and litigation history reviewed by our desk." },
                { icon: Star, title: "CDR rating", copy: "Your CastleWise Developer Rating compounds with every verified delivery." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="cw-pillar">
                    <div className="cw-pillar__icon" aria-hidden="true">
                      <Icon size={19} />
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
    </main>
  );
}
