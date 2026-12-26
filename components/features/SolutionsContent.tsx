"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Check,
  FileCheck2,
  FileLock2,
  Gavel,
  ShieldCheck,
  Star,
  Vote,
} from "lucide-react";
import { RedevelopmentSop } from "@/components/features/RedevelopmentSop";
import { Reveal } from "@/components/motion";

/* Brand colour mixed with white or transparency */
const tone = (pct: number, base = "white") => `color-mix(in srgb, var(--cw-cyan) ${pct}%, ${base})`;
const CYAN = "var(--cw-cyan)";
const CYCLE = 6; // seconds each console view stays open

const proof = ["verified developers", "≥67% member mandates", "Encrypted, secured member e-Voting", "GR-2026 checkpoints"];
const stages = ["Initiation", "Consultation", "Tendering", "Appointment", "Completion"];

const tracks = [
  {
    id: "full",
    label: "Full PMC support",
    lead: "End-to-end support from the first member notice to new-building conveyance.",
    covers: [0, 1, 2, 3, 4],
    points: ["Society listing, notices and consent tracking", "Tender floated and offers compared side by side", "E-voting, agreements and milestone tracking"],
  },
  {
    id: "tender",
    label: "Digital tendering",
    lead: "Leakage-free tendering that runs alongside the consultant you already have.",
    covers: [2, 3],
    points: ["Invite your consultant into the workspace", "Publish the tender to verified developers", "Compare e-offers and cast your e-vote securely"],
  },
];

/* ------------------------------------------------------------------ */
/* Isometric tower: floors on Castlewise are built, the rest are ghosts */
/* ------------------------------------------------------------------ */
const p = (x: number, y: number, z: number) => `${190 + (x - y) * 0.866},${225 + (x + y) * 0.5 - z}`;
const poly = (...pts: [number, number, number][]) => pts.map((v) => p(...v)).join(" ");

function Box({ x, y, z, w, d, h, ghost = false }: { x: number; y: number; z: number; w: number; d: number; h: number; ghost?: boolean }) {
  const X = x + w, Y = y + d, Z = z + h;
  const common = ghost
    ? { stroke: tone(55), strokeDasharray: "3 3", fill: tone(4, "transparent") }
    : {};
  return (
    <g stroke={tone(90)} strokeWidth={0.8} strokeLinejoin="round">
      <polygon points={poly([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z])} fill={tone(35)} {...common} />
      <polygon points={poly([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z])} fill={tone(65)} {...common} />
      <polygon points={poly([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} fill={tone(14)} {...common} />
    </g>
  );
}

function Tower({ covers, still }: { covers: number[]; still: boolean }) {
  return (
    <svg viewBox="40 20 420 350" className="w-full" role="img" aria-label={`Stages on Castlewise: ${covers.map((i) => stages[i]).join(", ")}`}>
      <Box x={-20} y={-20} z={0} w={170} d={140} h={12} />
      {stages.map((name, i) => {
        const z = 12 + i * 36;
        const on = covers.includes(i);
        const lx = 190 + 130 * 0.866, ly = 225 + 65 - (z + 12);
        return (
          <g key={name}>
            <motion.g initial={false} animate={{ opacity: on ? 1 : 0, y: on ? 0 : -16 }} transition={still ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 14, delay: on ? i * 0.06 : 0 }}>
              <Box x={0} y={0} z={z} w={130} d={100} h={24} />
              {[0, 1, 2, 3].map((n) => (
                <motion.polygon key={n} fill="white" stroke={tone(90)}
                  points={poly([12 + n * 30, 100, z + 5], [28 + n * 30, 100, z + 5], [28 + n * 30, 100, z + 19], [12 + n * 30, 100, z + 19])}
                  animate={still || !on ? undefined : { opacity: [1, 0.3, 1] }} transition={{ duration: 2.4, delay: n * 0.3 + i * 0.2, repeat: Infinity }} />
              ))}
              {[0, 1, 2].map((n) => (
                <polygon key={n} points={poly([130, 14 + n * 30, z + 5], [130, 28 + n * 30, z + 5], [130, 28 + n * 30, z + 19], [130, 14 + n * 30, z + 19])} fill="white" stroke={tone(90)} />
              ))}
            </motion.g>
            <motion.g initial={false} animate={{ opacity: on ? 0 : 1 }} transition={{ duration: still ? 0 : 0.3 }}>
              <Box x={0} y={0} z={z} w={130} d={100} h={24} ghost />
            </motion.g>
            <line x1={lx + 8} y1={ly} x2={lx + 30} y2={ly} stroke={on ? CYAN : tone(45)} strokeWidth={1.2} strokeDasharray={on ? undefined : "3 3"} />
            <text x={lx + 38} y={ly - 1} fontSize={12} fontWeight={700} fill={on ? tone(100, "black") : tone(55, "black")}>{name}</text>
            <text x={lx + 38} y={ly + 11} fontSize={9.5} fill={on ? CYAN : tone(50, "black")}>{on ? "On Castlewise" : "Your consultant"}</text>
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Portal console: sample product screens for each capability          */
/* ------------------------------------------------------------------ */
const grow = (still: boolean, delay = 0) => (still ? { duration: 0 } : { duration: 0.9, delay, ease: "easeOut" as const });

function Chip({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold" style={{ background: tone(16) }}>{children}</span>;
}

function TenderView({ still }: { still: boolean }) {
  const cols = ["Offer A", "Offer B", "Offer C"];
  const rows: [string, string[]][] = [
    ["Carpet bonus", ["24%", "28%", "26%"]],
    ["Corpus", ["₹2.1 Cr", "₹2.6 Cr", "₹2.4 Cr"]],
    ["Monthly rent", ["₹55k", "₹62k", "₹58k"]],
  ];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h4 className="font-semibold">Comparative statement</h4><Chip><Gavel size={13} aria-hidden="true" />3 verified offers</Chip></div>
      <div className="mt-5 grid grid-cols-4 gap-2 text-xs font-semibold" style={{ color: "var(--cw-muted)" }}>
        <span />{cols.map((c) => <span key={c} className="text-center">{c}</span>)}
      </div>
      <div className="relative mt-2">
        {!still && (
          <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-11 rounded-xl" style={{ background: tone(10), outline: `1.5px solid ${tone(60)}` }}
            animate={{ y: [0, 48, 96, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
        )}
        {rows.map(([label, vals]) => (
          <div key={label} className="relative mb-1 grid h-11 grid-cols-4 items-center gap-2 text-sm">
            <span className="font-semibold">{label}</span>
            {vals.map((v, i) => (
              <span key={i} className="rounded-lg py-2 text-center font-semibold tabular-nums" style={{ background: i === 1 ? tone(22) : tone(5), color: i === 1 ? "var(--cw-ink)" : "inherit" }}>{v}</span>
            ))}
          </div>
        ))}
      </div>
      <p className="mt-4 text-xs" style={{ color: "var(--cw-muted)" }}>Same fields, same format, visible to authorised members only.</p>
    </div>
  );
}

function VaultView({ still }: { still: boolean }) {
  const files = [["Development agreement", "v3", true], ["Sanction letter", "v2", true], ["NOC from authority", "v1", false]] as const;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h4 className="font-semibold">Document vault</h4><Chip><FileLock2 size={13} aria-hidden="true" />Maker-checker on</Chip></div>
      <ul className="mt-5 space-y-2.5">
        {files.map(([n, v, ok], i) => (
          <motion.li key={n} initial={still ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.4, delay: i * 0.15 }}
            className="flex items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-sm" style={{ borderColor: tone(28) }}>
            <span className="flex items-center gap-3 font-semibold"><span className="grid h-8 w-8 place-items-center rounded-lg" style={{ background: tone(14), color: CYAN }}><FileCheck2 size={16} aria-hidden="true" /></span>{n}</span>
            <span className="flex items-center gap-2 text-xs font-semibold"><span className="rounded-md px-2 py-0.5" style={{ background: tone(14) }}>{v}</span><span style={{ color: ok ? CYAN : "var(--cw-muted)" }}>{ok ? "Checked" : "Awaiting checker"}</span></span>
          </motion.li>
        ))}
      </ul>
      <p className="mt-4 text-xs" style={{ color: "var(--cw-muted)" }}>Every view and download is written to the access log.</p>
    </div>
  );
}

function VoteView({ still }: { still: boolean }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h4 className="font-semibold">Appoint the shortlisted developer?</h4><Chip><Vote size={13} aria-hidden="true" />OTP verified</Chip></div>
      {[["In favour", 64, true], ["Against", 36, false]].map(([l, v, win], i) => (
        <div key={l as string} className="mt-5">
          <div className="mb-1.5 flex justify-between text-sm font-semibold"><span>{l}</span><span className="tabular-nums">{v}%</span></div>
          <div className="relative h-3.5 rounded-full" style={{ background: tone(12) }}>
            <motion.span className="absolute inset-y-0 left-0 rounded-full" style={{ background: win ? CYAN : tone(45) }} initial={{ width: still ? `${v}%` : 0 }} animate={{ width: `${v}%` }} transition={grow(still, 0.15 + i * 0.15)} />
            {win && <span className="absolute -bottom-1.5 -top-1.5 w-0.5" style={{ left: "51%", background: "var(--cw-ink)" }} />}
          </div>
        </div>
      ))}
      <p className="mt-3 text-xs" style={{ color: "var(--cw-muted)" }}>The line marks the 51% mandate.</p>
      <div className="mt-6 flex gap-2">
        {[4, 8, 1, 7, 0, 3].map((d, i) => (
          <motion.span key={i} initial={still ? false : { opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 + i * 0.12 }}
            className="grid h-11 flex-1 place-items-center rounded-lg border bg-white font-bold" style={{ borderColor: tone(40), color: CYAN }}>{d}</motion.span>
        ))}
      </div>
    </div>
  );
}

function DevView({ still }: { still: boolean }) {
  const devs = [["Developer A", 92, 94], ["Developer B", 88, 81], ["Developer C", 81, 76]] as const;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h4 className="font-semibold">Shortlist by preference match</h4><Chip><ShieldCheck size={13} aria-hidden="true" />RERA verified</Chip></div>
      <ul className="mt-5 space-y-3">
        {devs.map(([n, cdr, match], i) => (
          <li key={n} className="rounded-xl border bg-white p-4" style={{ borderColor: tone(28) }}>
            <div className="flex items-center justify-between gap-3 text-sm font-semibold">
              <span className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-full" style={{ background: tone(20), color: CYAN }}><Star size={15} aria-hidden="true" /></span>{n}</span>
              <span className="text-xs" style={{ color: "var(--cw-muted)" }}>CDR {cdr}</span>
            </div>
            <div className="mt-3 flex items-center gap-3 text-xs"><span className="w-20 shrink-0">Match {match}%</span>
              <span className="relative h-2 flex-1 overflow-hidden rounded-full" style={{ background: tone(12) }}>
                <motion.span className="absolute inset-y-0 left-0 rounded-full" style={{ background: CYAN }} initial={{ width: still ? `${match}%` : 0 }} animate={{ width: `${match}%` }} transition={grow(still, i * 0.15)} />
              </span>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs" style={{ color: "var(--cw-muted)" }}>Sample names shown. Real tenders list verified developers only.</p>
    </div>
  );
}

function NoticeView({ still }: { still: boolean }) {
  const items = [["Vote opens tomorrow at 10:00", "Just now"], ["New offer uploaded to the tender", "5 min ago"], ["Sanction letter released to all members", "1 hr ago"], ["Special general body meeting notice", "Yesterday"]];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h4 className="font-semibold">What every member sees</h4><Chip><BellRing size={13} aria-hidden="true" />Same status for all</Chip></div>
      <ul className="mt-5 space-y-2.5">
        {items.map(([t, when], i) => (
          <motion.li key={t} initial={still ? false : { opacity: 0, y: -14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", stiffness: 220, damping: 20, delay: i * 0.18 }}
            className="flex items-center gap-3 rounded-xl border bg-white px-4 py-3 text-sm" style={{ borderColor: tone(28) }}>
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: i === 0 ? CYAN : tone(35) }} />
            <span className="flex-1 font-semibold">{t}</span>
            <span className="shrink-0 text-xs" style={{ color: "var(--cw-muted)" }}>{when}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

function ComplyView({ still }: { still: boolean }) {
  const list = [["51% consent threshold", true], ["Officer attendance recorded", true], ["Open inspection rights", true], ["Consultant access by role", true], ["Final sanction filed", false]] as const;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h4 className="font-semibold">GR-2026 checkpoints</h4><Chip><FileCheck2 size={13} aria-hidden="true" />4 of 5 done</Chip></div>
      <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row">
        <svg viewBox="0 0 120 120" className="h-32 w-32 shrink-0" aria-hidden="true">
          <circle cx={60} cy={60} r={48} fill="none" stroke={tone(14)} strokeWidth={12} />
          <motion.circle cx={60} cy={60} r={48} fill="none" stroke={CYAN} strokeWidth={12} strokeLinecap="round" transform="rotate(-90 60 60)" initial={{ pathLength: still ? 0.8 : 0 }} animate={{ pathLength: 0.8 }} transition={grow(still)} />
          <text x={60} y={68} textAnchor="middle" fontSize={24} fontWeight={700} fill={tone(100, "black")}>80%</text>
        </svg>
        <ul className="w-full space-y-2">
          {list.map(([t, done], i) => (
            <motion.li key={t} initial={still ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }} className="flex items-center gap-3 text-sm font-semibold">
              <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full" style={done ? { background: CYAN, color: "white" } : { border: `1.5px dashed ${tone(60)}` }}>{done && <Check size={12} strokeWidth={3} aria-hidden="true" />}</span>
              <span style={{ color: done ? "inherit" : "var(--cw-muted)" }}>{t}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* Simple view used for a compact console entry */
function SimpleView({ title, copy }: { title: string; copy?: string }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h4 className="font-semibold">{title}</h4></div>
      {copy && <p className="mt-3 text-sm" style={{ color: "var(--cw-muted)" }}>{copy}</p>}
    </div>
  );
}

/* Reduced console items (user requested only three entries) */
const console_ = [
  {
    icon: BellRing,
    title: "Register",
    copy: "Register your society and admin users on the platform.",
    slug: "register",
    View: (props: { still: boolean }) => <SimpleView title="Register" copy="Register your society and admin users on the platform." />,
  },
  {
    icon: FileCheck2,
    title: "Add all members",
    copy: "Add member records and contact details so notices reach everyone.",
    slug: "add-members",
    View: (props: { still: boolean }) => <SimpleView title="Add all members" copy="Add member records and contact details so notices reach everyone." />,
  },
  {
    icon: Vote,
    title: "Take redevelopment consent, plan purchase to go ahead",
    copy: "Run OTP-verified votes and capture consents needed to proceed.",
    slug: "consent",
    View: (props: { still: boolean }) => <SimpleView title="Take redevelopment consent, plan purchase to go ahead" copy="Run OTP-verified votes and capture consents needed to proceed." />,
  },
];

export function SolutionsContent() {
  const reduce = !!useReducedMotion();
  const [track, setTrack] = useState(0);
  const [view, setView] = useState(0);
  const t = tracks[track];
  const cur = console_[view];

  useEffect(() => {
    if (reduce) return;
    const id = setTimeout(() => setView((v) => (v + 1) % console_.length), CYCLE * 1000);
    return () => clearTimeout(id);
  }, [view, reduce]);

  return (
    <main>
      <section className="cw-page-hero cw-page-hero--center">
        <div className="wrap">
          <Reveal>
            <span className="cw-eyebrow">
              <span className="cw-eyebrow-dot" aria-hidden="true" />
              Solutions
            </span>
            <h1>
              Solutions that move <span style={{ color: "var(--cw-cyan)" }}>societies forward.</span>
            </h1>
            <p className="cw-page-lead">
              Enter at any stage — full end-to-end PMC support or leakage-free
              digital tendering alongside your existing consultant.
            </p>
            <ul className="mt-9 flex flex-wrap justify-center gap-3">
              {proof.map((x, i) => (
                <motion.li key={x} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
                  className="inline-flex items-center gap-2 rounded-full border bg-white px-4 py-2 text-sm font-semibold" style={{ borderColor: tone(30) }}>
                  <Check size={14} strokeWidth={2.5} style={{ color: CYAN }} aria-hidden="true" />{x}
                </motion.li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Entry point: toggle a track and the tower builds or ghosts its floors */}
      <section className="cw-section" style={{ paddingTop: "2.5rem" }}>
        <div className="wrap">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Choose your entry point</h2>
              <p className="mt-4 max-w-lg leading-7" style={{ color: "var(--cw-body)" }}>Both tracks run on the same governed portal. Pick the one that fits where your society is today.</p>

              <div role="tablist" aria-label="Entry point" className="mt-8 flex w-full max-w-md rounded-full border p-1" style={{ borderColor: tone(30), background: tone(5) }}>
                {tracks.map((tr, i) => (
                  <button key={tr.id} type="button" role="tab" aria-selected={i === track} onClick={() => setTrack(i)} className="relative flex-1 rounded-full px-4 py-2.5 text-sm font-semibold">
                    {i === track && <motion.span layoutId="solutions-track" className="absolute inset-0 rounded-full" style={{ background: CYAN }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 32 }} />}
                    <span className="relative" style={{ color: i === track ? "white" : "inherit" }}>{tr.label}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div key={t.id} initial={reduce ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.25 }}>
                  <p className="mt-7 max-w-lg text-lg font-semibold leading-8">{t.lead}</p>
                  <ul className="mt-6 space-y-3.5">
                    {t.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-3 text-sm leading-6">
                        <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full" style={{ background: tone(18), color: CYAN }}><Check size={12} strokeWidth={3} aria-hidden="true" /></span>{pt}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </Reveal>

            <Reveal>
              <figure className="relative overflow-hidden rounded-3xl border p-4 md:p-6" style={{ borderColor: tone(30), background: tone(4) }}>
                <div aria-hidden="true" className="absolute inset-0" style={{ backgroundImage: `linear-gradient(${tone(9, "transparent")} 1px, transparent 1px), linear-gradient(90deg, ${tone(9, "transparent")} 1px, transparent 1px)`, backgroundSize: "28px 28px" }} />
                <figcaption className="relative flex flex-wrap justify-between gap-2 text-xs font-semibold">
                  <span>Your redevelopment, floor by floor</span>
                  <span className="inline-flex items-center gap-4" style={{ color: "var(--cw-muted)" }}>
                    <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm" style={{ background: tone(65) }} />On Castlewise</span>
                    <span className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm border border-dashed" style={{ borderColor: tone(60) }} />Your consultant</span>
                  </span>
                </figcaption>
                <div className="relative"><Tower covers={t.covers} still={reduce} /></div>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Portal console: a sample product window that cycles through capabilities */}
      {/* <section className="cw-section" style={{ paddingTop: "3rem" }}>
        <div className="wrap">
          <Reveal className="cw-section-head">
            <h2>Online portal capabilities</h2>
            <p>A governed digital ecosystem built for transparency and GR-2026 compliance. Here is how it looks inside.</p>
          </Reveal>

          <Reveal>
            <div className="overflow-hidden rounded-3xl border bg-white" style={{ borderColor: tone(30), boxShadow: `0 30px 60px -30px ${tone(45, "transparent")}` }}>
              <div className="flex items-center gap-4 border-b px-5 py-3" style={{ borderColor: tone(18), background: tone(5) }}>
                <span className="flex gap-1.5" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className="h-2.5 w-2.5 rounded-full" style={{ background: tone(25 + i * 10) }} />)}</span>
                <span className="min-w-0 flex-1 truncate rounded-full bg-white px-4 py-1 text-xs" style={{ border: `1px solid ${tone(20)}`, color: "var(--cw-muted)" }}>platform.castlewise.in/{cur.slug}</span>
                <span className="hidden text-xs font-semibold sm:block" style={{ color: "var(--cw-muted)" }}>Sample data</span>
              </div>

              <div className="grid md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <ul className="flex gap-1 overflow-x-auto border-b p-3 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:p-4" style={{ borderColor: tone(18) }}>
                  {console_.map(({ icon: Icon, title, copy }, i) => {
                    const on = i === view;
                    return (
                      <li key={title} className="shrink-0 md:shrink">
                        <button type="button" aria-pressed={on} onClick={() => setView(i)} className="relative block w-full rounded-xl px-3.5 py-3 text-left">
                          {on && <motion.span layoutId="console-nav" className="absolute inset-0 rounded-xl" style={{ background: tone(12), boxShadow: `inset 0 0 0 1px ${tone(35)}` }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 400, damping: 34 }} />}
                          <span className="relative flex items-center gap-3">
                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg" style={{ background: on ? CYAN : tone(14), color: on ? "white" : CYAN }}><Icon size={18} strokeWidth={1.85} aria-hidden="true" /></span>
                            <span className="whitespace-nowrap text-sm font-semibold md:whitespace-normal">{title}</span>
                          </span>
                          <motion.span initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.25 }} className="relative hidden overflow-hidden text-[0.8rem] leading-6 md:block">
                            <span className="block pb-1 pl-12 pt-2" style={{ color: "var(--cw-body)" }}>{copy}</span>
                          </motion.span>
                          {on && !reduce && <motion.span key={`${view}-bar`} aria-hidden="true" className="absolute bottom-0 left-3.5 right-3.5 h-0.5 origin-left rounded-full" style={{ background: CYAN }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: CYCLE, ease: "linear" }} />}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div className="min-h-[24rem] p-6 md:p-10" style={{ background: `linear-gradient(${tone(3)}, white)` }}>
                  <AnimatePresence mode="wait">
                    <motion.div key={cur.slug} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
                      <cur.View still={reduce} />
                      <p className="mt-6 text-sm leading-6 md:hidden" style={{ color: "var(--cw-body)" }}>{cur.copy}</p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section> */}

      <RedevelopmentSop />

      <section className="cw-section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          {/* <Reveal>
            <div className="relative overflow-hidden rounded-3xl px-7 py-14 text-center md:px-16 md:py-20" style={{ background: "var(--cw-ink)", color: "white" }}>
              <motion.div aria-hidden="true" className="pointer-events-none absolute -inset-10"
                style={{ backgroundImage: "linear-gradient(30deg, rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(150deg, rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "48px 48px" }}
                animate={reduce ? undefined : { y: [0, 48] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} />
              <div className="relative mx-auto max-w-2xl">
                <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl" style={{ color: "white" }}>Start where your society is today.</h2>
                <p className="mt-4 leading-7" style={{ color: "rgba(255,255,255,0.8)" }}>Compare plans for full PMC support or digital tendering, and move to the next stage with every member on the same page.</p>
                <div className="mt-9 flex flex-wrap justify-center gap-4">
                  <Link href="/plans" className="cw-pill-btn cw-pill-btn--white cw-pill-btn--lg">View society plans<ArrowRight size={16} aria-hidden="true" /></Link>
                  <Link href="/contact" className="inline-flex items-center gap-2 rounded-full border px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10" style={{ borderColor: "rgba(255,255,255,0.4)" }}>Talk to the team<ArrowUpRight size={15} aria-hidden="true" /></Link>
                </div>
              </div>
            </div>
          </Reveal> */}
        </div>
      </section>
    </main>
  );
}
