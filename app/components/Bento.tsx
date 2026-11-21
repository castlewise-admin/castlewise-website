export function Bento() {
  return (
    <div className="bento">
      <article className="bento-cell bento-wide">
        <div className="bento-visual vote-visual" aria-hidden="true">
          <div className="mini-meter">
            <span className="mini-fill" />
          </div>
          <div className="mini-meta">
            <strong>67%</strong>
            <span>≥51% needed</span>
          </div>
        </div>
        <h3>Member democracy</h3>
        <p>
          ≥51% votes appoint CastleWise as PMC and approve developer offers — every mandate leaves a trail.
        </p>
      </article>

      <article className="bento-cell">
        <div className="bento-visual stars-visual" aria-hidden="true">
          <span>★★★★☆</span>
          <em>Established</em>
        </div>
        <h3>CDR credibility</h3>
        <p>Budding → Elite star tiers before a tender ever floats.</p>
      </article>

      <article className="bento-cell">
        <div className="bento-visual lock-visual" aria-hidden="true">
          <span className="lock-ring" />
          <span className="lock-core">OTP</span>
        </div>
        <h3>OTP-secured access</h3>
        <p>Mobile login across society, developer, and ops portals.</p>
      </article>

      <article className="bento-cell bento-wide">
        <div className="bento-visual stage-visual" aria-hidden="true">
          <span className="chip done">Enquiry</span>
          <span className="chip done">Appoint</span>
          <span className="chip active">Tender</span>
          <span className="chip">Build</span>
        </div>
        <h3>Phase-wise documents</h3>
        <p>
          Legal, technical, and financial compliance mapped from enquiry through post-construction.
        </p>
      </article>

      <article className="bento-cell">
        <div className="bento-visual check-visual" aria-hidden="true">
          <span>Maker</span>
          <span className="arrow">→</span>
          <span>Checker</span>
        </div>
        <h3>Dual control</h3>
        <p>Members, consultants, tenders, and appointments need two eyes.</p>
      </article>

      <article className="bento-cell">
        <div className="bento-visual match-visual" aria-hidden="true">
          <span className="orb society">Society</span>
          <span className="beam" />
          <span className="orb developer">Developer</span>
        </div>
        <h3>Market Test</h3>
        <p>Preference matching before intimations go out.</p>
      </article>
    </div>
  );
}
