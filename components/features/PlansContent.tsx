"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const plans = [
  {
    name: "Standard",
    role: "Digital tendering · starting point",
    amount: "₹1,500",
    term: "/ member · 3 months",
    popular: false,
    notes: ["Developer reach up to 50", "2 statutory intimation notices", "ACM ₹75,000", "Up to 50 society members"],
  },
  {
    name: "Premium",
    role: "Digital tendering · most popular",
    amount: "₹2,400",
    term: "/ member · 6 months",
    popular: true,
    notes: ["Developer reach up to 100", "3 statutory intimation notices", "ACM ₹2,00,000", "Interest-expressed tagging"],
  },
  {
    name: "Ultra",
    role: "End-to-end journey",
    amount: "₹2,400",
    term: "/ member · 12 months",
    popular: false,
    notes: ["Developer reach up to 150", "4 statutory intimation notices", "ACM ₹3,00,000", "Full document version history"],
  },
];

const tiers = [
  { name: "Silver", desc: "Developer-led redevelopment with essential legal, technical, and managerial support." },
  { name: "Gold", desc: "Deeper legal, technical, and project coordination for developer-led projects." },
  { name: "Platinum", desc: "Limited Self Development — higher member value and control with professional risk management." },
  { name: "Diamond", desc: "Full Self Development — end-to-end legal, technical, managerial, and financial support." },
];

export function PlansContent() {
  return (
    <main>
      <section className="cw-page-hero cw-page-hero--center">
        <div className="wrap">
          <Reveal>
            <span className="cw-eyebrow">
              <span className="cw-eyebrow-dot" aria-hidden="true" />
              Society plans
            </span>
            <h1>
              Transparent plans, <span style={{ color: "var(--cw-cyan)" }}>priced per member.</span>
            </h1>
            <p className="cw-page-lead">
              Three online portal plans plus four offline advisory tiers. Catalog
              amounts exclude 18% GST — confirm live pricing at registration.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cw-section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <Stagger className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {plans.map((plan) => (
              <StaggerItem key={plan.name} className="h-full">
                <article
                  className="cw-surface-card is-interactive flex flex-col gap-3 h-full"
                  style={
                    plan.popular
                      ? { boxShadow: "0 0 0 1.5px var(--cw-cyan), 0 18px 40px -20px rgba(22, 146, 196, 0.25)" }
                      : undefined
                  }
                >
                  {plan.popular && (
                    <span
                      className="self-start px-2.5 py-0.5 rounded-full text-xs font-bold"
                      style={{ background: "var(--cw-cyan-soft)", color: "var(--cw-cyan)" }}
                    >
                      Most popular
                    </span>
                  )}
                  <h3>{plan.name}</h3>
                  <p className="text-sm" style={{ color: "var(--cw-muted)" }}>
                    {plan.role}
                  </p>

                  <div className="mt-2 flex items-baseline gap-1.5">
                    <strong
                      className="text-3xl font-bold tabular"
                      style={{ fontFamily: "var(--font-display)", color: "var(--cw-ink)" }}
                    >
                      {plan.amount}
                    </strong>
                    <span className="text-sm" style={{ color: "var(--cw-muted)" }}>
                      {plan.term}
                    </span>
                  </div>

                  <ul className="mt-3 grid gap-2.5 list-none p-0 m-0">
                    {plan.notes.map((note) => (
                      <li key={note} className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--cw-ink)" }}>
                        <Check size={15} style={{ color: "var(--cw-cyan)" }} aria-hidden="true" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5">
                    <a
                      href="https://platform.castlewise.in/login"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`cw-pill-btn w-full ${plan.popular ? "cw-pill-btn--dark" : "cw-pill-btn--white"}`}
                    >
                      Get started
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          <Reveal delay={0.1}>
            <p className="mt-6 text-sm" style={{ color: "var(--cw-muted)" }}>
              Ultra is also available to societies on any Castlewise offline plan.
              Offline Silver–Diamond fees are presented separately based on
              engagement scope. Payments processed via Razorpay.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cw-section cw-section--surface">
        <div className="wrap">
          <Reveal>
            <div className="cw-section-head">
              <h2>Offline advisory & PMC tiers</h2>
              <p>Planned, tracked, and delivered alongside the online portal.</p>
            </div>
          </Reveal>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {tiers.map((t) => (
              <StaggerItem key={t.name} className="h-full">
                <article className="cw-surface-card is-interactive flex flex-col gap-2 h-full">
                  <h3>{t.name}</h3>
                  <p className="text-[0.92rem]" style={{ color: "var(--cw-body)" }}>
                    {t.desc}
                  </p>
                  <span className="mt-auto pt-4 text-xs font-semibold" style={{ color: "var(--cw-cyan)" }}>
                    Offline advisory plan
                  </span>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-8" delay={0.05}>
            <Link href="/contact" className="cw-pill-btn cw-pill-btn--white">
              Request offline fee schedule
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
