"use client";

const steps = [
  {
    id: "01",
    title: "Enquiry",
    copy: "Society raises interest with OTP-secured terms acceptance.",
  },
  {
    id: "02",
    title: "Appoint & plan",
    copy: "Members vote (≥51%) to appoint CastleWise as PMC when needed, then choose Digital Tendering or End-to-End.",
  },
  {
    id: "03",
    title: "Tender & match",
    copy: "Market Test, preference matching, intimation notices, and floated tenders to verified developers.",
  },
  {
    id: "04",
    title: "Vote & build",
    copy: "Members approve offers, appoint a developer, then track construction compliance through handover.",
  },
];

export function Journey() {
  return (
    <div className="journey-rail" data-stage-rail>
      {steps.map((step) => (
        <article key={step.id} className="journey-step">
          <div className="journey-dot" aria-hidden="true">
            {step.id}
          </div>
          <div>
            <h3>{step.title}</h3>
            <p>{step.copy}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
