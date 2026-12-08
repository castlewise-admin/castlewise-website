"use client";

import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Check,
  FileCheck2,
  FileLock2,
  Gavel,
  ShieldCheck,
  Vote,
} from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const portalFeatures = [
  { icon: Gavel, title: "Structured tendering", copy: "SOP workflows from society listing to floated tenders — no ad-hoc WhatsApp trails." },
  { icon: FileLock2, title: "Document vault", copy: "Secure storage with maker-checker controls so every offer and notice leaves an audit trail." },
  { icon: Vote, title: "Secured OTP e-voting", copy: "OTP-backed member votes with clear ≥51% mandates on every key milestone." },
  { icon: ShieldCheck, title: "Verified developers", copy: "200+ CastleWise-verified developers compete on preference match and market fit." },
  { icon: BellRing, title: "Member clarity", copy: "Real-time notifications so every member sees the exact same status and next step." },
  { icon: FileCheck2, title: "Compliance ready", copy: "Consultant access and GR-2026 checkpoints without losing digital transparency." },
];

const models = [
  {
    name: "Developer-Led",
    tag: "Lowest committee workload",
    copy: "A developer manages planning through execution. Ideal for societies wanting minimal day-to-day involvement.",
    points: ["Developer runs planning to handover", "Lowest member workload", "Silver & Gold offline support"],
    flagship: false,
  },
  {
    name: "Limited Self Development",
    tag: "Flagship model",
    copy: "The control and value upside of self-development paired with professional risk management.",
    points: ["Higher redevelopment value", "Collective buying advantage", "Reduced execution burden", "Platinum offline plan"],
    flagship: true,
  },
  {
    name: "Self Development",
    tag: "Maximum society control",
    copy: "The society keeps full control and appoints specialist contractors and experts through the portal.",
    points: ["Maximum member control", "End-to-end expert support", "Diamond offline plan"],
    flagship: false,
  },
];

const journey = [
  "Enquiry and society onboarding",
  "Pre-compliance and feasibility assessment",
  "Digital tendering and side-by-side offers",
  "OTP member voting and developer appointment",
  "Construction monitoring and post-compliance conveyance",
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

      <section className="cw-section cw-section--surface">
        <div className="wrap">
          <Reveal className="cw-section-head">
            <h2>Redevelopment models</h2>
            <p>Pick the balance of control, value upside, and committee workload that fits your society.</p>
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {models.map((m) => (
              <StaggerItem key={m.name}>
                <article
                  className="cw-surface-card is-interactive flex h-full flex-col gap-3"
                  style={
                    m.flagship
                      ? { boxShadow: "0 0 0 1.5px var(--cw-cyan), 0 18px 40px -20px rgba(22, 146, 196, 0.25)" }
                      : undefined
                  }
                >
                  <span
                    className="self-start rounded-full px-2.5 py-0.5 text-xs font-bold"
                    style={{ background: "var(--cw-cyan-soft)", color: "var(--cw-cyan)" }}
                  >
                    {m.tag}
                  </span>
                  <h3>{m.name}</h3>
                  <p className="text-[0.94rem]" style={{ color: "var(--cw-body)" }}>
                    {m.copy}
                  </p>
                  <ul className="mt-2 m-0 grid list-none gap-2 p-0">
                    {m.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--cw-ink)" }}>
                        <Check size={15} style={{ color: "var(--cw-cyan)" }} aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="cw-section">
        <div className="wrap">
          <Reveal className="cw-section-head">
            <h2>Five-stage society journey</h2>
            <p>Structured progression from initial enquiry to final conveyance.</p>
          </Reveal>
          <Stagger className="m-0 grid max-w-3xl list-none gap-3 p-0" stagger={0.06}>
            {journey.map((step, idx) => (
              <StaggerItem key={step}>
                <div className="cw-surface-card flex items-center gap-4 px-5 py-4">
                  <span className="font-mono text-sm font-bold" style={{ color: "var(--cw-cyan)" }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-semibold" style={{ color: "var(--cw-ink)" }}>
                    {step}
                  </span>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-7" delay={0.1}>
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
