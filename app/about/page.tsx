import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About CastleWise — Land Transaction Lifecycle Management",
  description:
    "Building India’s Largest Land Transaction Lifecycle Management Company. 14+ years of redevelopment expertise plus a governed online portal.",
};

export default function AboutPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-enter>
          <h1>About CastleWise</h1>
          <p>
            India&apos;s first Land Transaction Lifecycle Management (LTLM)
            company — created to simplify and bring transparency to land
            transactions and redevelopment.
          </p>
          <div className="vision-band">
            <p>
              Building India’s Largest Land Transaction Lifecycle Management
              Company
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split-panel" data-enter>
            <article className="panel">
              <h3>What we are</h3>
              <p>
                Redevelopment involves legal, technical, financial, and
                managerial decisions that affect every member. Societies often
                coordinate multiple consultants, evaluate complex proposals, and
                navigate unfamiliar processes with limited visibility.
              </p>
              <p style={{ marginTop: "0.85rem" }}>
                With over 14 years of redevelopment expertise, CastleWise brings
                legal, technical, financial, and project management under one
                roof — offline services plus the online portal.
              </p>
            </article>
            <article className="panel is-accent">
              <h3>What we are not</h3>
              <p>
                CastleWise facilitates tendering. It is the PMC only when members
                appoint it. It is not the developer.
              </p>
              <ul>
                <li>Consent-first OTP login and role-based access</li>
                <li>Maker-checker on members, consultants, and tenders</li>
                <li>≥51% member democracy on PMC and developer offers</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head" data-enter>
            <h2>Scope we cover</h2>
            <p>Leading real estate industry transformation — stage by stage.</p>
          </div>
          <div className="feature-rail" data-enter>
            {[
              "Feasibility assessments",
              "Developer evaluation",
              "Legal support",
              "Project coordination",
              "Digital tendering",
              "Member participation",
              "Redevelopment tracking",
            ].map((item, index) => (
              <article key={item} className="feature-row">
                <span className="idx">{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item}</h3>
                  <p>
                    Structured support so societies stay informed, involved, and
                    in control.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
