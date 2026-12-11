"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CalendarClock,
  CheckCircle2,
  Clock,
  FileCheck2,
  Layers,
  Lightbulb,
  MapPin,
  Maximize2,
  MonitorPlay,
  Network,
  Phone,
  Presentation,
  Sparkles,
  Store,
  Users,
  Vote,
  X,
} from "lucide-react";
import { Reveal } from "@/components/motion";

const tone = (pct: number, base = "white") =>
  `color-mix(in srgb, var(--cw-cyan) ${pct}%, ${base})`;
const SMOOTH = [0.22, 1, 0.36, 1] as const;

type EventItem = {
  id: string;
  title: string;
  tagline: string;
  end: string;
  date: string;
  day: string;
  time: string;
  venue: string;
  venueDetail?: string;
  mapUrl: string;
  stall?: string;
  summary: string;
  description: string;
  highlight: string;
  offers: { icon: typeof Users; label: string }[];
  partner?: string;
  guest?: { name: string; role: string };
  contact: string;
  contactHref: string;
  contactAlt?: string;
  contactAltHref?: string;
  closing: string;
  poster: { src: string; alt: string; width: number; height: number };
};

const EVENTS: EventItem[] = [
  {
    id: "society-redevelopment-digital-transformation-summit",
    title: "Society Redevelopment Digital Transformation Summit",
    tagline: "Digital · Compliant · Transparent",
    end: "2026-12-13T21:00:00+05:30",
    date: "13 Dec 2026",
    day: "Sunday",
    time: "5:00 PM onwards",
    venue: "Kalmadi High School Auditorium",
    venueDetail: "6th floor, Erandwane, Pandurang Colony, Paud Phata Road, Pune",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Kalmadi+High+School+Auditorium+Erandwane+Pune",
    summary:
      "A focused summit for housing societies and apartments ready to adopt a digital, compliant, and transparent path to redevelopment.",
    description:
      "Join Castlewise and the Pune District Co-op Housing Society and Apartment Federation for an evening on end-to-end digital redevelopment — from society onboarding and tendering to voting, project tracking, and GR-2026 compliance.",
    highlight:
      "See a live demo of the Castlewise portal covering society onboarding, tendering and offers, voting and approvals, project tracking, documents and compliance, and verified developers.",
    offers: [
      { icon: MonitorPlay, label: "Live portal demo" },
      { icon: Layers, label: "End-to-end digital process" },
      { icon: FileCheck2, label: "2026 GR compliant" },
      { icon: Users, label: "Member engagement" },
      { icon: Vote, label: "Standardised workflows" },
    ],
    partner: "Pune District Co-op Housing Society and Apartment Federation",
    guest: {
      name: "Mr. Suhas Patwardhan",
      role: "Chairman, Pune District Co-op Housing Society and Apartment Federation",
    },
    contact: "+91 99231 25299",
    contactHref: "tel:+919923125299",
    contactAlt: "+91 97638 47724",
    contactAltHref: "tel:+919763847724",
    closing: "Register your society and see the portal in action.",
    poster: {
      src: "/images/event/SocietyRedevelopmentDigitalTransformation.png",
      alt: "Society Redevelopment Digital Transformation Summit poster — 13 December 2026 at Kalmadi High School Auditorium, Erandwane, Pune",
      width: 1054,
      height: 1492,
    },
  },
  {
    id: "redevelopment-expo-2026",
    title: "Castlewise Redevelopment Expo 2026",
    tagline: "Ideas | Experts | Solutions",
    end: "2026-11-01T18:00:00+05:30",
    date: "31 Oct & 1 Nov 2026",
    day: "Saturday & Sunday",
    time: "10:00 AM to 6:00 PM",
    venue: "Town Hall, PCMC",
    venueDetail: "Pimpri-Chinchwad, Pune",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Town+Hall+PCMC+Pimpri+Chinchwad",
    stall: "13",
    summary:
      "A two-day expo for housing societies to explore opportunities, meet verified developers, and connect with the right redevelopment stakeholders.",
    description:
      "Castlewise brings societies, developers, landowners, investors, and industry experts into one venue — with knowledge sessions and a live demonstration of the online portal that keeps every deal transparent.",
    highlight:
      "Experience the live Castlewise Online Portal demo on stage and see how societies, developers, landowners, investors, and experts work from one governed platform.",
    offers: [
      { icon: Users, label: "Meet developers" },
      { icon: Network, label: "Connect with experts" },
      { icon: Lightbulb, label: "Explore opportunities" },
      { icon: Presentation, label: "Knowledge sessions" },
      { icon: MonitorPlay, label: "Live portal demo" },
    ],
    contact: "+91 99231 25299",
    contactHref: "tel:+919923125299",
    closing: "Let's build a brighter future together.",
    poster: {
      src: "/images/event/expo.png",
      alt: "Castlewise Redevelopment Expo 2026 poster — 31 October and 1 November 2026 at Town Hall PCMC, stall 13",
      width: 1193,
      height: 1599,
    },
  },
];

type Filter = "upcoming" | "past";

function StatusBadge({ past }: { past: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold"
      style={
        past
          ? { background: "#EEF1F6", color: "#44506B" }
          : { background: tone(18), color: "var(--cw-deep, #16306B)" }
      }
    >
      <span
        className="h-2 w-2 rounded-full"
        style={{ background: past ? "#8A94A8" : "var(--cw-cyan)" }}
      />
      {past ? "Past event" : "Upcoming"}
    </span>
  );
}

function Fact({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: typeof Calendar;
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div
      className="flex items-start gap-3.5 rounded-2xl border bg-white p-4"
      style={{ borderColor: tone(25) }}
    >
      <span
        className="grid h-11 w-11 shrink-0 place-items-center rounded-xl"
        style={{ background: tone(14), color: "var(--cw-cyan)" }}
      >
        <Icon size={20} strokeWidth={1.85} aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <span className="block text-xs font-medium" style={{ color: "var(--cw-muted)" }}>
          {label}
        </span>
        <strong
          className="mt-0.5 block text-[0.95rem] font-semibold leading-snug"
          style={{ color: "var(--cw-ink)" }}
        >
          {value}
        </strong>
        {sub && (
          <span className="mt-0.5 block text-xs leading-5" style={{ color: "var(--cw-muted)" }}>
            {sub}
          </span>
        )}
      </div>
    </div>
  );
}

function MetaLine({
  icon: Icon,
  children,
}: {
  icon: typeof Calendar;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-center gap-2.5 text-sm" style={{ color: "var(--cw-body)" }}>
      <Icon size={16} strokeWidth={1.9} style={{ color: "var(--cw-cyan)" }} aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

/* ---------- Compact card (short details + View details button) ---------- */
function EventCard({
  ev,
  status,
  onZoom,
  onDetails,
  reduce,
}: {
  ev: EventItem;
  status: Filter;
  onZoom: () => void;
  onDetails: () => void;
  reduce: boolean;
}) {
  const past = status === "past";

  return (
    <article
      className="overflow-hidden rounded-3xl border bg-white"
      style={{
        borderColor: tone(28),
        boxShadow: `0 28px 60px -34px ${tone(40, "transparent")}`,
      }}
    >
      <div className="grid md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
        <div
          className="relative p-5 md:p-6"
          style={{ background: `linear-gradient(160deg, ${tone(10)}, ${tone(4)})` }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(${tone(8, "transparent")} 1px, transparent 1px), linear-gradient(90deg, ${tone(8, "transparent")} 1px, transparent 1px)`,
              backgroundSize: "28px 28px",
            }}
          />
          <motion.button
            type="button"
            onClick={onZoom}
            aria-label={`View the ${ev.title} poster full size`}
            whileHover={reduce ? undefined : { y: -6, rotate: -0.8 }}
            transition={{ duration: 0.4, ease: SMOOTH }}
            className="group relative mx-auto block w-full max-w-[260px] overflow-hidden rounded-2xl border bg-white text-left shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cw-cyan)]"
            style={{ borderColor: tone(30) }}
          >
            <Image
              src={ev.poster.src}
              alt={ev.poster.alt}
              width={ev.poster.width}
              height={ev.poster.height}
              sizes="(min-width: 768px) 260px, 70vw"
              className="h-auto w-full"
              priority={!past}
            />
            <span
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold opacity-0 shadow transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
              style={{ color: "var(--cw-ink)" }}
            >
              <Maximize2 size={13} aria-hidden="true" />
              View poster
            </span>
          </motion.button>
        </div>

        <div className="flex flex-col p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge past={past} />
            <span className="text-xs font-semibold" style={{ color: "var(--cw-muted)" }}>
              {ev.tagline}
            </span>
          </div>

          <h2 className="mt-4 text-2xl font-bold leading-tight tracking-tight md:text-3xl">
            {ev.title}
          </h2>

          <p
            className="mt-3 max-w-xl text-[0.95rem] leading-7"
            style={{ color: "var(--cw-body)" }}
          >
            {ev.summary}
          </p>

          <ul className="mt-5 grid gap-2.5">
            <MetaLine icon={Calendar}>
              {ev.date} · {ev.time}
            </MetaLine>
            <MetaLine icon={MapPin}>{ev.venue}</MetaLine>
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-3 md:mt-auto md:pt-7">
            <button
              type="button"
              onClick={onDetails}
              aria-haspopup="dialog"
              className="cw-pill-btn cw-pill-btn--dark"
            >
              View details
              <ArrowRight size={14} aria-hidden="true" />
            </button>
            <a href={ev.contactHref} className="cw-pill-btn cw-pill-btn--white cw-pill-btn--sm">
              <Phone size={14} aria-hidden="true" />
              {ev.contact}
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

/* ---------- Details popup (all information) ---------- */
function DetailsModal({
  ev,
  status,
  onClose,
  onZoom,
  escEnabled,
}: {
  ev: EventItem;
  status: Filter;
  onClose: () => void;
  onZoom: () => void;
  escEnabled: boolean;
}) {
  const past = status === "past";
  const titleId = `event-detail-${ev.id}`;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && escEnabled) onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, escEnabled]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-[90] grid place-items-center p-3 md:p-8"
      style={{ background: "rgba(10,20,54,0.7)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 8 }}
        transition={{ duration: 0.4, ease: SMOOTH }}
        data-lenis-prevent
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto overscroll-contain rounded-3xl bg-white shadow-2xl lg:overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          autoFocus
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full bg-white shadow-lg ring-1 ring-black/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cw-cyan)]"
          style={{ color: "var(--cw-ink)" }}
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="grid lg:h-[88vh] lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]">
          {/* Poster pane: stays fixed and centered while the info scrolls */}
          <div
            className="relative flex items-center justify-center p-6 pt-14 md:p-8 lg:pt-8"
            style={{ background: `linear-gradient(160deg, ${tone(10)}, ${tone(4)})` }}
          >
            <button
              type="button"
              onClick={onZoom}
              aria-label={`View the ${ev.title} poster full size`}
              className="group relative mx-auto block w-fit max-w-full overflow-hidden rounded-2xl border bg-white text-left shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--cw-cyan)]"
              style={{ borderColor: tone(30) }}
            >
              <Image
                src={ev.poster.src}
                alt={ev.poster.alt}
                width={ev.poster.width}
                height={ev.poster.height}
                sizes="(min-width: 1024px) 380px, 80vw"
                className="mx-auto h-auto max-h-[70vh] w-auto max-w-full object-contain lg:max-h-[78vh]"
              />
              <span
                className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold shadow"
                style={{ color: "var(--cw-ink)" }}
              >
                <Maximize2 size={13} aria-hidden="true" />
                Enlarge
              </span>
            </button>
          </div>

          {/* Info pane: scrolls on its own */}
          <div
            data-lenis-prevent
            className="flex flex-col overscroll-contain p-6 md:p-10 lg:h-full lg:overflow-y-auto lg:pt-14"
          >
            <div className="flex flex-wrap items-center gap-3">
              <StatusBadge past={past} />
              <span className="text-xs font-semibold" style={{ color: "var(--cw-muted)" }}>
                {ev.tagline}
              </span>
            </div>

            <h2
              id={titleId}
              className="mt-4 text-2xl font-bold leading-tight tracking-tight md:text-3xl"
            >
              {ev.title}
            </h2>
            <p className="mt-4 leading-7" style={{ color: "var(--cw-body)" }}>
              {ev.summary}
            </p>
            <p className="mt-3 text-sm leading-7" style={{ color: "var(--cw-muted)" }}>
              {ev.description}
            </p>

            {(ev.partner || ev.guest) && (
              <div
                className="mt-5 rounded-2xl border px-4 py-3.5"
                style={{ borderColor: tone(22), background: tone(5) }}
              >
                {ev.partner && (
                  <p className="text-sm leading-6" style={{ color: "var(--cw-body)" }}>
                    <span className="font-semibold" style={{ color: "var(--cw-ink)" }}>
                      In association with{" "}
                    </span>
                    {ev.partner}
                  </p>
                )}
                {ev.guest && (
                  <p
                    className={`text-sm leading-6 ${ev.partner ? "mt-1.5" : ""}`}
                    style={{ color: "var(--cw-body)" }}
                  >
                    <span className="font-semibold" style={{ color: "var(--cw-ink)" }}>
                      Chief guest:{" "}
                    </span>
                    {ev.guest.name}
                    <span style={{ color: "var(--cw-muted)" }}> — {ev.guest.role}</span>
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Fact icon={Calendar} label="Date" value={ev.date} sub={ev.day} />
              <Fact icon={Clock} label="Time" value={ev.time} />
              <Fact icon={MapPin} label="Venue" value={ev.venue} sub={ev.venueDetail} />
              {ev.stall ? (
                <Fact icon={Store} label="Visit Castlewise" value={`Stall No. ${ev.stall}`} />
              ) : (
                <Fact
                  icon={CheckCircle2}
                  label="Registration"
                  value="Open for societies"
                  sub="Call to reserve your seat"
                />
              )}
            </div>

            <div
              className="mt-6 flex items-start gap-4 rounded-2xl p-5"
              style={{ background: tone(8), border: `1px solid ${tone(28)}` }}
            >
              <span
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white"
                style={{ background: "var(--cw-deep, #16306B)" }}
              >
                <Sparkles size={18} strokeWidth={1.85} aria-hidden="true" />
              </span>
              <div>
                <strong className="block text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>
                  Special highlight
                </strong>
                <p className="mt-1 text-sm leading-6" style={{ color: "var(--cw-body)" }}>
                  {ev.highlight}
                </p>
              </div>
            </div>

            <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="What to expect">
              {ev.offers.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-semibold"
                  style={{ borderColor: tone(30) }}
                >
                  <Icon
                    size={15}
                    strokeWidth={2}
                    style={{ color: "var(--cw-cyan)" }}
                    aria-hidden="true"
                  />
                  {label}
                </li>
              ))}
            </ul>

            <div
              className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t pt-6"
              style={{ borderColor: tone(18) }}
            >
              <div>
                <p className="text-sm font-semibold" style={{ color: "var(--cw-ink)" }}>
                  {ev.closing}
                </p>
                <p className="mt-0.5 text-xs" style={{ color: "var(--cw-muted)" }}>
                  Team Castlewise
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a href={ev.contactHref} className="cw-pill-btn cw-pill-btn--white cw-pill-btn--sm">
                  <Phone size={14} aria-hidden="true" />
                  {ev.contact}
                </a>
                {ev.contactAlt && ev.contactAltHref && (
                  <a
                    href={ev.contactAltHref}
                    className="cw-pill-btn cw-pill-btn--white cw-pill-btn--sm"
                  >
                    <Phone size={14} aria-hidden="true" />
                    {ev.contactAlt}
                  </a>
                )}
                <a
                  href={ev.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cw-pill-btn cw-pill-btn--dark cw-pill-btn--sm"
                >
                  Open in Google Maps
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ---------- Poster lightbox ---------- */
function Lightbox({ ev, onClose }: { ev: EventItem; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${ev.title} poster`}
      className="fixed inset-0 z-[100] grid place-items-center p-4 md:p-8"
      style={{ background: "rgba(10,20,54,0.82)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close poster"
        autoFocus
        className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white text-[var(--cw-ink)] shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:right-8 md:top-8"
      >
        <X size={20} aria-hidden="true" />
      </button>
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.4, ease: SMOOTH }}
        className="max-h-full overflow-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={ev.poster.src}
          alt={ev.poster.alt}
          width={ev.poster.width}
          height={ev.poster.height}
          sizes="90vw"
          className="h-auto max-h-[88vh] w-auto max-w-full"
        />
      </motion.div>
    </motion.div>
  );
}

export function EventsContent() {
  const reduce = !!useReducedMotion();
  // `now` is only known in the browser, so server and first client render match.
  const [now, setNow] = useState<Date | null>(null);
  const [filter, setFilter] = useState<Filter>("upcoming");
  const [zoom, setZoom] = useState<EventItem | null>(null);
  const [details, setDetails] = useState<EventItem | null>(null);

  useEffect(() => {
    const d = new Date();
    setNow(d);
    if (!EVENTS.some((e) => new Date(e.end) >= d)) setFilter("past");
  }, []);

  const upcoming = now
    ? EVENTS.filter((e) => new Date(e.end) >= now).sort(
        (a, b) => +new Date(a.end) - +new Date(b.end),
      )
    : [];
  const past = now
    ? EVENTS.filter((e) => new Date(e.end) < now).sort(
        (a, b) => +new Date(b.end) - +new Date(a.end),
      )
    : [];
  const list = filter === "upcoming" ? upcoming : past;

  const tabs: { id: Filter; label: string; count: number }[] = [
    { id: "upcoming", label: "Upcoming", count: upcoming.length },
    { id: "past", label: "Past events", count: past.length },
  ];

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
              Events for the{" "}
              <span style={{ color: "var(--cw-cyan)" }}>redevelopment ecosystem.</span>
            </h1>
            <p className="cw-page-lead">
              Meet societies, verified developers, landowners, investors and experts — and see the
              Castlewise portal live.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="cw-section" style={{ paddingTop: "1.5rem" }}>
        <div className="wrap">
          <div
            role="tablist"
            aria-label="Filter events"
            className="mx-auto flex w-full max-w-md rounded-full border p-1"
            style={{ borderColor: tone(30), background: tone(5) }}
          >
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={filter === t.id}
                onClick={() => setFilter(t.id)}
                className="relative flex-1 rounded-full px-4 py-2.5 text-sm font-semibold"
              >
                {filter === t.id && (
                  <motion.span
                    layoutId="events-filter"
                    className="absolute inset-0 rounded-full"
                    style={{ background: "var(--cw-cyan)" }}
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 380, damping: 32 }
                    }
                  />
                )}
                <span
                  className="relative inline-flex items-center justify-center gap-2"
                  style={{ color: filter === t.id ? "white" : "inherit" }}
                >
                  {t.label}
                  <span
                    className="grid min-w-5 place-items-center rounded-full px-1.5 text-[0.7rem] font-bold leading-5"
                    style={
                      filter === t.id
                        ? { background: "rgba(255,255,255,0.25)" }
                        : { background: tone(16) }
                    }
                  >
                    {t.count}
                  </span>
                </span>
              </button>
            ))}
          </div>

          <div className="mt-10 md:mt-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={filter}
                role="tabpanel"
                className="grid gap-8"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduce
                    ? { opacity: 0, transition: { duration: 0.2, ease: "easeIn" } }
                    : { opacity: 0, y: -8, transition: { duration: 0.2, ease: "easeIn" } }
                }
                transition={{ duration: 0.4, ease: SMOOTH }}
              >
                {list.length > 0 ? (
                  list.map((ev) => (
                    <EventCard
                      key={ev.id}
                      ev={ev}
                      status={filter}
                      onZoom={() => setZoom(ev)}
                      onDetails={() => setDetails(ev)}
                      reduce={reduce}
                    />
                  ))
                ) : !now ? (
                  <div className="min-h-[40vh]" aria-hidden="true" />
                ) : (
                  <div
                    className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-dashed px-6 py-16 text-center"
                    style={{ borderColor: tone(45), background: tone(4) }}
                  >
                    <span
                      className="grid h-14 w-14 place-items-center rounded-2xl"
                      style={{ background: tone(16), color: "var(--cw-cyan)" }}
                    >
                      <CalendarClock size={26} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h2 className="mt-5 text-xl font-bold">
                      {filter === "upcoming"
                        ? "No upcoming events right now"
                        : "No past events listed yet"}
                    </h2>
                    <p
                      className="mt-2 max-w-md text-sm leading-6"
                      style={{ color: "var(--cw-body)" }}
                    >
                      {filter === "upcoming"
                        ? "New dates are announced here first. Call +91 99231 25299 or send an enquiry and we will share the next invite."
                        : "Completed events will appear here with posters and key takeaways."}
                    </p>
                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                      {filter === "upcoming" ? (
                        <button
                          type="button"
                          onClick={() => setFilter("past")}
                          className="cw-pill-btn cw-pill-btn--white"
                        >
                          View past events
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setFilter("upcoming")}
                          className="cw-pill-btn cw-pill-btn--white"
                        >
                          View upcoming
                        </button>
                      )}
                      <Link href="/contact" className="cw-pill-btn cw-pill-btn--dark">
                        Raise an enquiry
                        <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {details && (
          <DetailsModal
            key={details.id}
            ev={details}
            status={now && new Date(details.end) >= now ? "upcoming" : "past"}
            onClose={() => setDetails(null)}
            onZoom={() => setZoom(details)}
            escEnabled={!zoom}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>{zoom && <Lightbox ev={zoom} onClose={() => setZoom(null)} />}</AnimatePresence>
    </main>
  );
}
