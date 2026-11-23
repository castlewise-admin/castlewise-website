import { AtriumHero } from "./components/AtriumHero";
import { IconCards } from "./components/IconCards";
import { Journey } from "./components/Journey";
import { PortalShowcase } from "./components/PortalShowcase";
import StatsCounter from "@/components/ui/stats-counter";
import { GlowBorderCard } from "@/components/ui/glow-border-card";

const capabilityCards = [
  {
    title: "Governed votes",
    copy: "Member mandates stay auditable — OTP login and ≥51% thresholds on key decisions.",
    icon: "vote" as const,
  },
  {
    title: "Document control",
    copy: "Maker-checker trails for tenders, offers, and construction paperwork.",
    icon: "docs" as const,
  },
  {
    title: "Verified network",
    copy: "200+ CastleWise-verified developers compete on a fair digital marketplace.",
    icon: "network" as const,
  },
  {
    title: "Lifecycle flow",
    copy: "From enquiry to post-compliance — one path, not a pile of consultants.",
    icon: "flow" as const,
  },
  {
    title: "Member clarity",
    copy: "Everyone sees the same status, proposals, and next step — no back-channel fog.",
    icon: "users" as const,
  },
  {
    title: "Compliance shield",
    copy: "Legal and technical checkpoints baked into the process, not bolted on later.",
    icon: "shield" as const,
  },
];

export default function Home() {
  return (
    <main id="main">
      <AtriumHero />

      <section className="section" aria-labelledby="proof-title">
        <div className="wrap">
          <div className="section-head center" data-enter>
            <h2 id="proof-title">One hub for online and offline excellence</h2>
            <p>
              Technology, expertise, and transparency under one roof — for
              societies that need clarity before they choose a developer.
            </p>
          </div>
          <div className="stat-row" data-enter>
            <article className="stat-tile">
              <strong>
                <StatsCounter value={14} suffix="+" />
              </strong>
              <span>Years of redevelopment expertise</span>
            </article>
            <article className="stat-tile">
              <strong>
                <StatsCounter value={200} suffix="+" />
              </strong>
              <span>CastleWise-verified developers</span>
            </article>
            <article className="stat-tile">
              <strong>
                <StatsCounter value={51} suffix="%" />
              </strong>
              <span>Member vote mandate for key decisions</span>
            </article>
            <article className="stat-tile">
              <strong>
                <StatsCounter value={5} />
              </strong>
              <span>Journey stages from clarity to completion</span>
            </article>
          </div>
        </div>
      </section>

      <PortalShowcase />

      <section className="section" id="products" aria-labelledby="products-title">
        <div className="wrap">
          <div className="section-head" data-enter>
            <h2 id="products-title">Two products. One clear choice.</h2>
            <p>
              Run transparent digital tendering alone, or appoint CastleWise as
              PMC for the full journey through construction compliance.
            </p>
          </div>
          <div className="split-panel" data-enter>
            <GlowBorderCard
              width="100%"
              height="auto"
              aspectRatio="auto"
              borderRadius="20px"
              gradientColors={["#1b89b5", "#38b9de", "#bbbdc2", "#1d2d60"]}
              className="!bg-transparent !p-0"
            >
              <article className="panel" style={{ border: 0, height: "100%" }}>
                <h3>Digital Tendering</h3>
                <p>
                  For societies that need a fair, digital developer selection —
                  with or without their own consultant.
                </p>
                <ul>
                  <li>Registration, plan purchase, and society listing</li>
                  <li>Market test, intimations, and floated tenders</li>
                  <li>Member voting on developer proposals</li>
                </ul>
              </article>
            </GlowBorderCard>
            <article className="panel is-accent">
              <h3>End-to-End</h3>
              <p>
                CastleWise as PMC when members appoint it — from enquiry through
                construction compliance.
              </p>
              <ul>
                <li>CastleWise PMC appointment vote (≥51%)</li>
                <li>Pre-compliance, tendering, and offer management</li>
                <li>Pre-, during-, and post-construction document control</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="trust" aria-labelledby="trust-title">
        <div className="wrap">
          <div className="section-head" data-enter>
            <h2 id="trust-title">Why societies trust CastleWise</h2>
            <p>Beyond traditional consulting — structured execution at every stage.</p>
          </div>
          <IconCards items={capabilityCards} />
        </div>
      </section>

      <section className="section" id="journey" aria-labelledby="journey-title">
        <div className="wrap">
          <div className="section-head" data-enter>
            <h2 id="journey-title">From interest to appointment</h2>
            <p>
              End-to-End covers enquiry to construction. Digital Tendering skips
              PMC appointment and runs Registration → Plan → Listing → Tender →
              Vote.
            </p>
          </div>
          <div data-enter>
            <Journey />
          </div>
        </div>
      </section>

      <section className="close-band" id="enquiry" aria-labelledby="enquiry-title">
        <div className="wrap">
          <div className="close-row" data-enter>
            <div>
              <h2 id="enquiry-title">Put redevelopment on a governed path</h2>
              <p>
                Raise an enquiry for your society, or open the portal to register
                as a society or developer.
              </p>
            </div>
            <div className="hero-actions">
              <a className="btn btn-accent" href="https://www.castlewise.in">
                Raise Enquiry
              </a>
              <a className="btn btn-ghost" href="https://platform.castlewise.in">
                Portal Login
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
