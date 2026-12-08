"use client";

import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  FileCheck2,
  FileLock2,
  Gavel,
  ShieldCheck,
  Vote,
} from "lucide-react";
import { RedevelopmentSop } from "@/components/features/RedevelopmentSop";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const portalFeatures = [
  { icon: Gavel, title: "Structured tendering", copy: "SOP workflows from society listing to floated tenders — no ad-hoc WhatsApp trails." },
  { icon: FileLock2, title: "Document vault", copy: "Secure storage with maker-checker controls so every offer and notice leaves an audit trail." },
  { icon: Vote, title: "Secured OTP e-voting", copy: "OTP-backed member votes with clear ≥51% mandates on every key milestone." },
  { icon: ShieldCheck, title: "Verified developers", copy: "200+ CastleWise-verified developers compete on preference match and market fit." },
  { icon: BellRing, title: "Member clarity", copy: "Real-time notifications so every member sees the exact same status and next step." },
  { icon: FileCheck2, title: "Compliance ready", copy: "Consultant access and GR-2026 checkpoints without losing digital transparency." },
];

export function SolutionsContent() {
  return (
    <main>
      <section className="cw-page-hero cw-page-hero--center">
        <div className="wrap">
          <Reveal>
            <span className="cw-eyebrow">
              <span className="cw-eyebrow-dot" aria-hidden="true" />
              Solutions
            </span>
            <h1>
              Solutions that move <span style={{ color: "var(--cw-cyan)" }}>societies forward.</span>
            </h1>
            <p className="cw-page-lead">
              Enter at any stage — full end-to-end PMC support or leakage-free
              digital tendering alongside your existing consultant.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cw-section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <Reveal className="cw-section-head">
            <h2>Online portal capabilities</h2>
            <p>A governed digital ecosystem built for transparency and GR-2026 compliance.</p>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {portalFeatures.map((f) => {
              const Icon = f.icon;
              return (
                <StaggerItem key={f.title}>
                  <article className="cw-surface-card is-interactive h-full">
                    <div
                      className="mb-4 grid h-10 w-10 place-items-center rounded-[12px]"
                      style={{ background: "var(--cw-cyan-soft)", color: "var(--cw-cyan)" }}
                    >
                      <Icon size={20} strokeWidth={1.85} aria-hidden="true" />
                    </div>
                    <h3 className="mb-2">{f.title}</h3>
                    <p className="text-[0.93rem]" style={{ color: "var(--cw-body)" }}>
                      {f.copy}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      <RedevelopmentSop />

      <section className="cw-section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <Reveal>
            <Link href="/plans" className="cw-pill-btn cw-pill-btn--dark cw-pill-btn--lg">
              View society plans
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
