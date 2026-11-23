import type { Metadata } from "next";
import { GlowBorderCard } from "@/components/ui/glow-border-card";

export const metadata: Metadata = {
  title: "Society Plans — CastleWise",
  description:
    "Standard, Premium, and Ultra society plans priced per member. Pay for what matters. Start. Upgrade. Grow.",
};

const plans = [
  {
    name: "Standard",
    role: "Digital Tendering · starting point",
    amount: "₹1,500",
    term: "/ member · 3 months",
    popular: false,
    notes: ["Developer reach 50", "2 intimation notices", "ACM ₹75,000", "Up to 50 members"],
  },
  {
    name: "Premium",
    role: "Digital Tendering · most popular",
    amount: "₹2,400",
    term: "/ member · 6 months",
    popular: true,
    notes: [
      "Developer reach 100",
      "3 intimation notices",
      "ACM ₹2,00,000",
      "Interest-expressed tagging",
    ],
  },
  {
    name: "Ultra",
    role: "End-to-End journey",
    amount: "₹2,400",
    term: "/ member · 12 months",
    popular: false,
    notes: [
      "Developer reach 150",
      "4 intimation notices",
      "ACM ₹3,00,000",
      "Document version history",
    ],
  },
];

export default function PlansPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-enter>
          <h1>Society plans, priced per member</h1>
          <p>
            Three plans, two products. Catalog amounts before 18% GST — confirm
            live pricing at registration.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="price-grid" data-enter>
            {plans.map((plan) => {
              const tile = (
                <article
                  className={`price-tile${plan.popular ? " is-popular" : ""}`}
                  style={plan.popular ? undefined : { height: "100%" }}
                >
                  <h3>{plan.name}</h3>
                  <p className="role">{plan.role}</p>
                  <p className="amount">
                    {plan.amount} <span>{plan.term}</span>
                  </p>
                  <ul style={{ marginTop: "1.1rem", paddingLeft: "1.1rem" }}>
                    {plan.notes.map((note) => (
                      <li key={note} style={{ color: "var(--muted-brand)" }}>
                        {note}
                      </li>
                    ))}
                  </ul>
                </article>
              );

              if (!plan.popular) return <div key={plan.name}>{tile}</div>;

              return (
                <GlowBorderCard
                  key={plan.name}
                  width="100%"
                  height="auto"
                  aspectRatio="auto"
                  borderRadius="20px"
                  gradientColors={["#38b9de", "#1b89b5", "#bbbdc2", "#1d2d60"]}
                  className="!bg-transparent !p-0"
                >
                  {tile}
                </GlowBorderCard>
              );
            })}
          </div>
          <p className="price-note">
            Ultra is also available to societies on any CastleWise offline plan.
            Offline Silver–Diamond fees are presented separately and are not
            listed here. Payments via Razorpay.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head" data-enter>
            <h2>Offline support tiers</h2>
            <p>Planned. Tracked. Delivered. Fees depend on engagement model.</p>
          </div>
          <div className="split-panel" data-enter>
            <article className="panel">
              <h3>Silver & Gold</h3>
              <p>
                Essential to enhanced support for developer-led redevelopment —
                legal, technical, and project coordination.
              </p>
            </article>
            <article className="panel is-accent">
              <h3>Platinum & Diamond</h3>
              <p>
                Comprehensive support for Limited Self Development and full Self
                Development — including financial aspects of SD.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
