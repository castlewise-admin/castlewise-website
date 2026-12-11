"use client";

import { EcosystemSection } from "@/components/about/EcosystemSection";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import {
  CheckCircle2,
  FileLock2,
  FileText,
  Scale,
  ShieldCheck,
  Users,
  Zap,
} from "lucide-react";

const principles = [
  {
    icon: ShieldCheck,
    title: "Facilitator, never the developer",
    copy: "Castlewise facilitates transparent tendering and acts as PMC only when society members appoint it. We never take a developer stake.",
  },
  {
    icon: CheckCircle2,
    title: "Governed digital workflows",
    copy: "OTP login, role-based committee access, maker-checker controls, and auditable ≥51% member mandates on every milestone.",
  },
  {
    icon: Users,
    title: "14+ years of execution depth",
    copy: "Legal, technical, financial, and project coordination under one roof — offline advisory backed by the digital portal.",
  },
];

const scope = [
  { icon: FileText, title: "Feasibility assessments", copy: "Structured technical and financial viability analysis before your society commits a single rupee." },
  { icon: Scale, title: "Developer evaluation", copy: "RERA standing, financials, and past delivery records verified and compared side by side." },
  { icon: FileLock2, title: "Legal & statutory support", copy: "Development agreements, 79A notices, sanctions, and new-building conveyance under one roof." },
  { icon: Zap, title: "Project coordination", copy: "Construction milestones, transit rent disbursements, and quality checkpoints tracked to handover." },
  { icon: FileText, title: "Leakage-free digital tendering", copy: "Structured e-tenders with complete audit trails and zero offline backchannels." },
  { icon: Users, title: "Member participation", copy: "Real-time notifications and OTP-authenticated e-voting so every flat owner stays informed." },
];

export function AboutContent() {
  return (
    <main>
      <section className="cw-page-hero cw-page-hero--center">
        <div className="wrap">
          <Reveal>
            <span className="cw-eyebrow">
              <span className="cw-eyebrow-dot" aria-hidden="true" />
              About Castlewise
            </span>
            <h1>
              Fourteen years of delivery, <span style={{ color: "var(--cw-cyan)" }}>governed online.</span>
            </h1>
            <p className="cw-page-lead">
              Castlewise is India&apos;s Land Transaction Lifecycle Management
              platform — uniting legal, technical, financial, and PMC capability
              with a transparent GR-2026 digital portal.
            </p>
          </Reveal>
        </div>
      </section>

      <EcosystemSection />

      <section className="cw-section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {principles.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <article className="cw-surface-card is-interactive h-full">
                    <div
                      className="w-10 h-10 rounded-[12px] grid place-items-center mb-4"
                      style={{ background: "var(--cw-cyan-soft)", color: "var(--cw-cyan)" }}
                    >
                      <Icon size={20} strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <h3 className="mb-2">{item.title}</h3>
                    <p className="text-[0.94rem]" style={{ color: "var(--cw-body)" }}>
                      {item.copy}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <section className="cw-section cw-section--surface">
        <div className="wrap">
          <Reveal>
            <div className="cw-section-head">
              <span className="cw-eyebrow">
                <span className="cw-eyebrow-dot" aria-hidden="true" />
                End-to-end scope
              </span>
              <h2>Scope we cover</h2>
              <p>Full redevelopment capability under one accountable roof, stage by stage.</p>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {scope.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="h-full">
                  <article className="cw-surface-card is-interactive h-full">
                    <div
                      className="w-10 h-10 rounded-[12px] grid place-items-center mb-4"
                      style={{ background: "var(--cw-cyan-soft)", color: "var(--cw-cyan)" }}
                    >
                      <Icon size={19} strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <h3 className="mb-2">{item.title}</h3>
                    <p className="text-[0.93rem]" style={{ color: "var(--cw-body)" }}>
                      {item.copy}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>
    </main>
  );
}
