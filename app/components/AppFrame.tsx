"use client";

import { useEffect, useRef } from "react";

type AppFrameProps = {
  compact?: boolean;
};

export function AppFrame({ compact = false }: AppFrameProps) {
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = fillRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add("run");
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-frame" aria-label="CastleWise society portal preview">
      <div className="app-chrome" aria-hidden="true">
        <span className="app-dot" />
        <span className="app-dot" />
        <span className="app-dot" />
        <div className="app-url">platform.castlewise.in / society / dashboard</div>
      </div>

      <div className="app-body">
        {!compact && (
          <aside className="app-side" aria-hidden="true">
            <strong>Society portal</strong>
            <button type="button" aria-current="true">
              Dashboard
            </button>
            <button type="button">Members &amp; Units</button>
            <button type="button">Documents</button>
            <button type="button">Tender</button>
            <button type="button">Offers</button>
            <button type="button">CastleWise Vote</button>
          </aside>
        )}

        <div className="app-main">
          <div className="app-kicker-row">
            <div>
              <h3>Shanti Co-operative Society</h3>
              <p style={{ margin: "0.2rem 0 0", color: "var(--muted)", fontSize: "0.82rem" }}>
                End-to-End · Mumbai · 84 units
              </p>
            </div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontSize: "0.8rem", color: "var(--success)", fontWeight: 600 }}>
              <span className="app-pulse" aria-hidden="true" />
              Voting live
            </div>
          </div>

          <div className="stage-track" aria-label="Redevelopment stages">
            <div className="stage is-done">Enquiry</div>
            <div className="stage is-done">Appointment</div>
            <div className="stage is-done">Registration</div>
            <div className="stage is-active">Tendering</div>
            <div className="stage">Construction</div>
          </div>

          <div className="vote-panel">
            <div className="vote-card">
              <h4>Member vote · Developer offer</h4>
              <p>Requires ≥51% approval before appointment.</p>
              <div className="vote-meter" aria-hidden="true">
                <span ref={fillRef} className="vote-fill" />
              </div>
              <div className="vote-meta">
                <span>67% in favour</span>
                <span>56 / 84 voted</span>
              </div>
            </div>

            <div className="offer-card">
              <h4>Matched developer</h4>
              <p>Preference match · CDR tier</p>
              <p style={{ marginTop: "0.75rem", color: "white", fontWeight: 650 }}>
                Horizon Realty
              </p>
              <p className="stars" aria-label="Established tier">
                ★★★★☆ Established
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
