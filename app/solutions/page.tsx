import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions — CastleWise Portal & Redevelopment Models",
  description:
    "Digital tendering, end-to-end PMC support, and redevelopment models including Limited Self Development.",
};

const portalCards = [
  {
    title: "Structured tendering",
    copy: "SOP workflows from listing to floated tenders — no ad-hoc WhatsApp trails.",
  },
  {
    title: "Document vault",
    copy: "Secure storage with maker-checker so every offer and notice leaves a trail.",
  },
  {
    title: "Secured e-voting",
    copy: "OTP-backed member votes with clear ≥51% mandates on key decisions.",
  },
  {
    title: "Verified developers",
    copy: "200+ CastleWise-verified developers compete on preference match and market fit.",
  },
  {
    title: "Member clarity",
    copy: "Real-time notifications so every member sees the same status and next step.",
  },
  {
    title: "Compliance ready",
    copy: "Consultant access and lifecycle checkpoints without losing digital transparency.",
  },
] as const;

const journey = [
  "Enquiry and society onboarding",
  "Pre-compliance and feasibility",
  "Digital tendering and offers",
  "Member voting and appointment",
  "Construction and post-compliance",
] as const;

export default function SolutionsPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-enter>
          <h1>Solutions that move societies forward</h1>
          <p>
            At any stage, CastleWise takes you forward — full journey support or
            digital tendering beside an existing PMC.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head" data-enter>
            <h2>Online portal</h2>
            <p>
              Pioneering a digital ecosystem for transparency, connectivity, and
              efficiency across the land-transaction lifecycle.
            </p>
          </div>
          <div className="land-feature-stream" data-enter>
            {portalCards.map((card) => (
              <article key={card.title}>
                <h3>{card.title}</h3>
                <p>{card.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head" data-enter>
            <h2>Redevelopment models</h2>
            <p>
              Smart models. Better outcomes — including CastleWise&apos;s
              flagship LSD.
            </p>
          </div>
          <div className="split-panel" data-enter>
            <article className="panel">
              <h3>Developer-Led</h3>
              <p>
                A developer manages planning through execution. Simpler for
                societies that want less day-to-day involvement.
              </p>
            </article>
            <article className="panel">
              <h3>Self Development</h3>
              <p>
                The society keeps control and works with appointed experts. The
                portal uses contractor appointment rather than developer-offer
                voting.
              </p>
            </article>
          </div>
          <article
            className="panel is-accent"
            style={{ marginTop: "1rem" }}
            data-enter
          >
            <h3>Limited Self Development (LSD)</h3>
            <p>
              Flagship model — control and value of self-development with
              professional risk management. Higher redevelopment value,
              collective buying advantage, and reduced execution burden.
            </p>
          </article>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head" data-enter>
            <h2>Society journey</h2>
            <p>Process ensures progress — from enquiry to appointment.</p>
          </div>
          <ol className="land-offline" data-enter>
            {journey.map((step, i) => (
              <li key={step}>
                <strong>
                  {i + 1}. {step}
                </strong>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
