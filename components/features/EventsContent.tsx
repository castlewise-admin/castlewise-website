"use client";

import { Calendar, MapPin, Users } from "lucide-react";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const events = [
  {
    date: "18 Dec 2026",
    title: "Society Leaders Roundtable — GR 2026 readiness",
    type: "In-person",
    where: "CastleWise House, Erandwane, Pune",
    meta: "Chairs, treasurers & PMC members",
    copy: "A closed-door session on what the 2026 framework changes for consent thresholds, officer-attended selection, and member inspection rights.",
  },
  {
    date: "08 Jan 2027",
    title: "Developer Connect: pipelines in Tier-2 cities",
    type: "Webinar",
    where: "Online — CastleWise portal",
    meta: "Verified developers & channel partners",
    copy: "Walk through live opportunity pipelines beyond Mumbai–Pune: how societies are pre-qualified and how tenders are structured.",
  },
  {
    date: "22 Jan 2027",
    title: "Member e-voting & document vault walkthrough",
    type: "Product demo",
    where: "Online — live demo",
    meta: "Society committees & consultants",
    copy: "A 45-minute guided tour of OTP-authenticated e-voting, the versioned document vault, and side-by-side offer comparison.",
  },
  {
    date: "05 Feb 2027",
    title: "Consultant & PMC partner onboarding",
    type: "In-person",
    where: "CastleWise House, Erandwane, Pune",
    meta: "PMCs, legal & technical consultants",
    copy: "Onboard your consultancy into the CastleWise workflow: role-based access, maker-checker sign-offs, and shared tender rooms.",
  },
  {
    date: "19 Feb 2027",
    title: "Annual redevelopment summit 2027",
    type: "Summit",
    where: "TBA — Pune",
    meta: "Societies, developers & investors",
    copy: "One day with every stakeholder in the room: GR-compliance updates, closed-deal showcases, and CDR developer awards.",
  },
  {
    date: "Mar 2027",
    title: "Quarterly market report: Pune redevelopment index",
    type: "Report launch",
    where: "Online — published on portal",
    meta: "Open to all members",
    copy: "Pricing benchmarks, consent timelines, and verified developer activity across Pune micro-markets.",
  },
];

export function EventsContent() {
  return (
    <main>
      <section className="cw-page-hero cw-page-hero--center">
        <div className="wrap">
          <Reveal>
            <span className="cw-eyebrow">
              <span className="cw-eyebrow-dot" aria-hidden="true" />
              Ecosystem events
            </span>
            <h1>
              Events for the <span style={{ color: "var(--cw-cyan)" }}>redevelopment ecosystem.</span>
            </h1>
            <p className="cw-page-lead">
              Roundtables, live product demos, and summits where societies,
              verified developers, and consultants make the GR-2026 framework
              practical.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cw-section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <Stagger className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <StaggerItem key={event.title}>
                <article className="cw-surface-card is-interactive flex h-full flex-col gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-1.5 text-sm font-semibold tabular"
                      style={{ color: "var(--cw-ink)" }}
                    >
                      <Calendar size={15} aria-hidden="true" />
                      {event.date}
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-xs font-bold"
                      style={{ background: "var(--cw-cyan-soft)", color: "var(--cw-cyan)" }}
                    >
                      {event.type}
                    </span>
                  </div>

                  <h3 className="text-[1.12rem]">{event.title}</h3>
                  <p className="text-[0.92rem]" style={{ color: "var(--cw-body)" }}>
                    {event.copy}
                  </p>

                  <div
                    className="mt-auto flex flex-col gap-1.5 pt-3 text-xs font-medium"
                    style={{ borderTop: "1px solid var(--cw-border)", color: "var(--cw-muted)" }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin size={13} aria-hidden="true" />
                      {event.where}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Users size={13} aria-hidden="true" />
                      {event.meta}
                    </span>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </main>
  );
}
