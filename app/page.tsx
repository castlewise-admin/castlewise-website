import { AppFrame } from "./components/AppFrame";
import { Bento } from "./components/Bento";
import { Journey } from "./components/Journey";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { Spotlight } from "./components/Spotlight";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />

      <main id="main">
        <Spotlight>
          <section className="hero" id="top" aria-labelledby="hero-title">
            <div className="hero-inner" data-enter>
              <div className="hero-copy">
                <div className="hero-brand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/castlewise-logo.png"
                    alt="CastleWise — It's a deal!"
                    width={280}
                    height={72}
                  />
                </div>
                <h1 id="hero-title">
                  Society Redevelopment,{" "}
                  <span className="hero-mark">Simplified.</span>
                </h1>
                <p className="hero-lead">
                  One governed SaaS portal for enquiry, voting, digital tendering, and
                  construction compliance — built for Indian housing societies and the
                  developers who earn their trust.
                </p>
                <div className="hero-actions">
                  <a className="btn btn-accent" href="#enquiry">
                    Raise Enquiry
                  </a>
                  <a className="btn btn-ghost" href="#portal">
                    See the portal
                  </a>
                </div>
                <div className="hero-proof">
                  <span className="proof-chip">OTP login</span>
                  <span className="proof-chip">≥51% member votes</span>
                  <span className="proof-chip">CDR star tiers</span>
                  <span className="proof-chip">Maker-checker</span>
                </div>
              </div>

              <div className="hero-stage">
                <AppFrame />
              </div>
            </div>
          </section>
        </Spotlight>

        <section className="section" id="portal" aria-labelledby="portal-title">
          <div className="wrap">
            <div className="section-head center">
              <h2 id="portal-title">A redevelopment OS, not another folder of PDFs</h2>
              <p>
                Societies, members, consultants, and developers share one workspace —
                from first enquiry to post-construction compliance.
              </p>
            </div>
            <Bento />
          </div>
        </section>

        <section className="section" id="products" aria-labelledby="products-title">
          <div className="wrap">
            <div className="section-head center">
              <h2 id="products-title">Two products. One clear choice.</h2>
              <p>
                Run transparent digital tendering alone, or appoint CastleWise as PMC for
                the full journey through construction.
              </p>
            </div>

            <div className="product-grid">
              <article className="product-tile">
                <h3>Digital Tendering</h3>
                <p>
                  For societies that mainly need a fair, digital developer selection
                  process.
                </p>
                <ul>
                  <li>Registration, plan purchase, and society listing</li>
                  <li>Tender creation, intimations, and floated offers</li>
                  <li>Member voting on developer proposals</li>
                </ul>
              </article>

              <article className="product-tile is-accent">
                <h3>End-to-End</h3>
                <p>
                  For societies that want CastleWise as PMC from appointment through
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

        <section className="section" id="journey" aria-labelledby="journey-title">
          <div className="wrap">
            <div className="section-frame">
              <div className="section-pad">
                <div className="section-head">
                  <h2 id="journey-title">From interest to appointment</h2>
                  <p>
                    End-to-End covers enquiry to construction. Digital Tendering skips PMC
                    appointment and runs Registration → Plan → Listing → Tender → Vote.
                  </p>
                </div>
                <Journey />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="audiences" aria-labelledby="audiences-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="audiences-title">Built for societies. Open to developers who earn it.</h2>
              <p>
                Authorised members run approvals. Unit holders vote. Developers build CDR
                credibility and respond to matched opportunities.
              </p>
            </div>

            <div className="audience-grid">
              <article className="audience-panel">
                <h3>For housing societies</h3>
                <p>
                  Chairman, president, and secretary roles drive the process. Unit holders
                  stay informed and vote when decisions need a mandate.
                </p>
                <ul>
                  <li>Dashboard with stage stepper, LOIs, offers, and voting status</li>
                  <li>Market Test before inviting developers</li>
                  <li>Consultants, documents, approvals, and tender tooling in one place</li>
                </ul>
              </article>

              <article className="audience-panel">
                <h3>For developers</h3>
                <p>
                  Complete your profile, add RERA projects, set preferences, then respond
                  to intimations and tenders.
                </p>
                <div className="cdr-ladder" aria-label="CastleWise Developer Rating tiers">
                  <div className="cdr-rung">
                    <span>Budding</span>
                    <span>★</span>
                  </div>
                  <div className="cdr-rung">
                    <span>Emerging</span>
                    <span>★★</span>
                  </div>
                  <div className="cdr-rung">
                    <span>Established</span>
                    <span>★★★</span>
                  </div>
                  <div className="cdr-rung">
                    <span>Renowned</span>
                    <span>★★★★</span>
                  </div>
                  <div className="cdr-rung">
                    <span>Elite</span>
                    <span>★★★★★</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="pricing" aria-labelledby="pricing-title">
          <div className="wrap">
            <div className="section-head center">
              <h2 id="pricing-title">Society plans, priced per member</h2>
              <p>
                Example packaging from the product demo. Live prices sync from the plan
                API when you register.
              </p>
            </div>

            <div className="price-grid">
              <article className="price-tile">
                <h3>Standard</h3>
                <p className="role">Small societies</p>
                <p className="amount">
                  ₹2,400 <span>/ 6 months</span>
                </p>
              </article>
              <article className="price-tile is-popular">
                <h3>Premium</h3>
                <p className="role">Most popular</p>
                <p className="amount">
                  ₹4,800 <span>/ 12 months</span>
                </p>
              </article>
              <article className="price-tile">
                <h3>Ultra</h3>
                <p className="role">Advanced / best value</p>
                <p className="amount">
                  ₹9,600 <span>/ 12 months</span>
                </p>
              </article>
            </div>
            <p className="price-note">
              Entitlements include ACM, developer reach quota, intimation cycles,
              duration, extensions, and upgrades. Developer plans run yearly. Launch offer
              benefits till 31-12-2026.
            </p>
          </div>
        </section>

        <section className="section" id="trust" aria-labelledby="trust-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="trust-title">A facilitator you can hold accountable</h2>
              <p>
                CastleWise does not build the project. It runs digital tendering — and
                acts as PMC only when members appoint it.
              </p>
            </div>
            <div className="trust-grid">
              <article className="trust-item">
                <h3>Consent first</h3>
                <p>OTP login, role-based access, and consent flows on every gated step.</p>
              </article>
              <article className="trust-item">
                <h3>Maker-checker</h3>
                <p>
                  Members, consultants, tender changes, and appointments require dual
                  control.
                </p>
              </article>
              <article className="trust-item">
                <h3>India-ready</h3>
                <p>
                  Built for co-operative societies and apartments — with RERA-aware
                  developer projects.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="close-band" id="enquiry" aria-labelledby="enquiry-title">
          <div className="wrap">
            <div className="close-row">
              <div>
                <h2 id="enquiry-title">Put redevelopment on a governed path</h2>
                <p>
                  Raise an enquiry for your society, or open the portal to register as a
                  society or developer.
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

      <SiteFooter />
    </>
  );
}
