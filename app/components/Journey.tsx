"use client";

import { useEffect, useRef } from "react";

const steps = [
  {
    title: "Enquiry",
    copy: "Society raises interest with OTP-secured terms acceptance.",
  },
  {
    title: "Appoint & plan",
    copy: "Members vote to appoint CastleWise as PMC, then buy Digital Tendering or End-to-End.",
  },
  {
    title: "Tender & match",
    copy: "Market Test, preference matching, intimation notices, and floated tenders.",
  },
  {
    title: "Vote & build",
    copy: "Members approve offers, appoint a developer, then track construction compliance.",
  },
];

export function Journey() {
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = railRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          node.classList.add("is-in");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={railRef} className="journey-rail">
      {steps.map((step) => (
        <article key={step.title} className="step">
          <span className="step-dot" aria-hidden="true" />
          <h3>{step.title}</h3>
          <p>{step.copy}</p>
        </article>
      ))}
    </div>
  );
}
