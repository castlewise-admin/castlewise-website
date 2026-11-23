import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact CastleWise",
  description:
    "Contact CastleWise in Erandwane, Pune. Raise an enquiry or open the portal.",
};

export default function ContactPage() {
  return (
    <main id="main">
      <section className="page-hero">
        <div className="wrap" data-enter>
          <h1>Talk to CastleWise</h1>
          <p>
            Your trusted partner through every stage of redevelopment. Register.
            Explore. Succeed.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="split-panel" data-enter>
            <article className="panel is-accent">
              <h3>Get in touch</h3>
              <ul>
                <li>
                  Phone:{" "}
                  <a href="tel:+919923125299" style={{ color: "var(--blue-glow)" }}>
                    9923125299
                  </a>
                </li>
                <li>
                  Web:{" "}
                  <a href="https://www.castlewise.in" style={{ color: "var(--blue-glow)" }}>
                    www.castlewise.in
                  </a>
                </li>
                <li>
                  Portal:{" "}
                  <a
                    href="https://platform.castlewise.in"
                    style={{ color: "var(--blue-glow)" }}
                  >
                    platform.castlewise.in
                  </a>
                </li>
              </ul>
              <div className="hero-actions" style={{ marginTop: "1.5rem" }}>
                <a className="btn btn-accent" href="https://www.castlewise.in">
                  Raise Enquiry
                </a>
                <a className="btn btn-ghost" href="https://platform.castlewise.in">
                  Portal Login
                </a>
              </div>
            </article>
            <article className="panel">
              <h3>Visit</h3>
              <p>
                302, Shree Vidyanand Terraces Society, Dr Ketkar Rd, off Prabhat
                Road, near Kaimadni High School, Erandwane, Pune, Maharashtra
                411004
              </p>
              <p style={{ marginTop: "1rem", color: "var(--muted-brand)" }}>
                Be Wise choose Castlewise.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  );
}
