"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

const chambers = [
  { id: "01", title: "Pre compliance" },
  { id: "02", title: "Developer appointment" },
  { id: "03", title: "Possession handover" },
  { id: "04", title: "Construction" },
  { id: "05", title: "Post compliance" },
];

export function AtriumHero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = gsap.utils.toArray<HTMLElement>(root.querySelectorAll("[data-chamber]"));
    const title = root.querySelector<HTMLElement>("#hero-title");
    const lead = root.querySelector<HTMLElement>(".hero-lead");
    const actions = root.querySelector<HTMLElement>(".hero-actions");
    const ctx = gsap.context(() => {
      if (!reduce) {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (title) intro.from(title, { y: 28, opacity: 0, duration: 0.85 }, 0.05);
        if (lead) intro.from(lead, { y: 18, opacity: 0, duration: 0.7 }, 0.2);
        if (actions) intro.from(actions, { y: 14, opacity: 0, duration: 0.6 }, 0.32);
      }

      if (!nodes.length) return;

      if (reduce) {
        nodes.forEach((el, i) => el.classList.toggle("is-lit", i === 2));
        return;
      }

      gsap.fromTo(
        nodes,
        { opacity: 0.4, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.09,
          duration: 0.85,
          ease: "power3.out",
          delay: 0.25,
          onComplete: () => {
            nodes.forEach((el, i) => el.classList.toggle("is-lit", i === 2));
          },
        },
      );
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={rootRef}>
      <div className="hero-rays" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            Redevelopment Made Faster. Simpler. Transparent.
          </p>
          <h1 id="hero-title">
            Building the Future of Land Transactions in India
          </h1>
          <p className="hero-lead">
            India&apos;s first Land Transaction Lifecycle Management company —
            14+ years of offline expertise with a governed online portal for
            societies and verified developers.
          </p>
          <div className="hero-actions">
            <a className="btn btn-accent" href="https://www.castlewise.in">
              Raise Enquiry
            </a>
            <a className="btn btn-ghost" href="/solutions">
              See solutions
            </a>
          </div>
          <div className="hero-proof">
            <span className="proof-chip">OTP login</span>
            <span className="proof-chip">≥51% member votes</span>
            <span className="proof-chip">200+ developers</span>
            <span className="proof-chip">Maker-checker</span>
          </div>
        </div>

        <div className="atrium" aria-label="Five-stage redevelopment atrium">
          <div className="atrium-chambers">
            {chambers.map((chamber) => (
              <article key={chamber.id} className="chamber" data-chamber>
                <span className="chamber-id">{chamber.id}</span>
                <span className="chamber-title">{chamber.title}</span>
              </article>
            ))}
          </div>
          <div className="atrium-desk">
            <div>
              <strong>Society portal desk</strong>
              <span>Tender · Vote · Documents · Market test</span>
            </div>
            <a className="btn btn-accent" href="https://platform.castlewise.in">
              Portal
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
