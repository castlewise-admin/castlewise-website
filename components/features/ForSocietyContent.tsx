"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BadgeCheck, BellRing, FileLock2, GitCompareArrows, Landmark, ListChecks, Pause, Play, Scale, ShieldCheck, Smile, Star, UserPlus, Users, Vote } from "lucide-react";
import { ShimmerButton } from "@/components/magicui/shimmer-button";

const core = [
  {
    icon: BadgeCheck,
    title: "Verified developers",
    copy: "Only CastleWise-verified developers can participate in your tender — vetted for delivery record, financials, and RERA compliance.",
  },
  {
    icon: Smile,
    title: "One aligned society",
    copy: "One transparent process replaces conflicting advice. Every member sees the same numbers, the same offers, and the same next step.",
  },
  {
    icon: Users,
    title: "Connected members",
    copy: "Real-time notifications and OTP-backed e-voting keep every flat owner informed and involved from anywhere.",
  },
];

type Scene = "notifications" | "workflows" | "voting" | "tendering" | "vault" | "consultant" | "comparison" | "partition" | "star-badge" | "cdr";

const features: { icon: typeof BellRing; title: string; tag: string; scene: Scene; copy: string }[] = [
  { icon: BellRing, title: "Notifications to all", tag: "Members", scene: "notifications", copy: "Every tender update, vote deadline, and document release reaches all members instantly." },
  { icon: Landmark, title: "GR-2026 compliant workflows", tag: "Governance", scene: "workflows", copy: "Aligned to the Maharashtra redevelopment framework — 51% consent thresholds, officer attendance, and open inspection rights." },
  { icon: Vote, title: "Secured OTP e-voting", tag: "Governance", scene: "voting", copy: "6-digit OTP member voting with auditable records and clear ≥51% mandates on every major decision." },
  { icon: Scale, title: "Leakage-free tendering", tag: "Governance", scene: "tendering", copy: "Offers evaluated side by side on a level field — every clause and number visible to authorised members." },
  { icon: FileLock2, title: "Versioned document vault", tag: "Records", scene: "vault", copy: "Agreements, plans, NOCs, and sanction letters stored with maker-checker controls and full access logs." },
  { icon: UserPlus, title: "Bring your own consultant", tag: "Team", scene: "consultant", copy: "Invite your trusted PMC or legal adviser into the workspace with role-based permissions." },
  { icon: GitCompareArrows, title: "Normalised offer comparison", tag: "Records", scene: "comparison", copy: "Comparative statements make it simple to evaluate developer offers on carpet bonus, corpus, rent, and risk." },
  { icon: ListChecks, title: "Member partition", tag: "Members", scene: "partition", copy: "Segment members by flat, wing, or consent status so notices and votes reach the exact right group." },
  { icon: Star, title: "Star Developer badges", tag: "Credibility", scene: "star-badge", copy: "Shortlist proven performers with verified handover records and transparent past project delivery." },
  { icon: ShieldCheck, title: "CastleWise Developer Rating (CDR)", tag: "Credibility", scene: "cdr", copy: "An independent rating built from verified project outcomes, timelines, and member feedback." },
];

const stages = [
  { name: "Initiation", note: "Society profile, member notices and a readiness assessment." },
  { name: "Consultation", note: "Appoint consultants, record consent and keep GR compliance." },
  { name: "Tendering", note: "Publish the tender and compare verified developer proposals." },
  { name: "Appointment", note: "Members vote, then agreements and milestones are tracked." },
  { name: "Completion", note: "Construction updates, possession and final conveyance." },
];

const tags = ["All", "Members", "Governance", "Records", "Team", "Credibility"];

const CYCLE = 5; // seconds each toolkit feature stays in the spotlight

/* Brand colour mixed with white or transparency */
const tone = (pct: number, base = "white") => `color-mix(in srgb, var(--cw-cyan) ${pct}%, ${base})`;

/* Isometric projection: x and y lie on the floor, z points up */
const p = (x: number, y: number, z: number) => `${190 + (x - y) * 0.866},${225 + (x + y) * 0.5 - z}`;
const poly = (...pts: [number, number, number][]) => pts.map((v) => p(...v)).join(" ");

function Box({ x, y, z, w, d, h }: { x: number; y: number; z: number; w: number; d: number; h: number }) {
  const X = x + w, Y = y + d, Z = z + h;
  return (
    <g stroke={tone(90)} strokeWidth={0.8} strokeLinejoin="round">
      <polygon points={poly([x, Y, z], [X, Y, z], [X, Y, Z], [x, Y, Z])} fill={tone(35)} />
      <polygon points={poly([X, y, z], [X, Y, z], [X, Y, Z], [X, y, Z])} fill={tone(65)} />
      <polygon points={poly([x, y, Z], [X, y, Z], [X, Y, Z], [x, Y, Z])} fill={tone(14)} />
    </g>
  );
}

/* Fig. 1: a site model that gains one floor per stage */
function SiteModel({ stage, onSelect, still }: { stage: number; onSelect: (i: number) => void; still: boolean }) {
  return (
    <svg viewBox="0 0 400 400" className="w-full" role="img" aria-label={`Building model at stage ${stage + 1}: ${stages[stage].name}`}>
      {[[-35, -35], [153, -35], [-35, 123], [153, 123]].map(([x, y]) => (
        <Box key={`${x}${y}`} x={x} y={y} z={-10} w={12} d={12} h={10} />
      ))}
      <Box x={-35} y={-35} z={0} w={200} d={170} h={14} />
      {Array.from({ length: 19 }, (_, i) => (
        <polyline key={i} points={poly([-25 + i * 10, 135, 14], [-25 + i * 10, 135, i % 5 ? 10 : 5])} stroke={tone(100)} />
      ))}
      <Box x={-25} y={-10} z={14} w={10} d={10} h={200} />
      {Array.from({ length: 12 }, (_, i) => (
        <polyline key={i} points={poly([-25, 0, 20 + i * 16], [-15, 0, 36 + i * 16])} stroke={tone(100)} />
      ))}

      {stages.map((s, i) => {
        const z = 14 + i * 30;
        const built = i <= stage;
        return (
          <motion.g
            key={s.name}
            onClick={() => onSelect(i)}
            className="cursor-pointer"
            initial={false}
            animate={{ y: built ? 0 : -14, opacity: built ? 1 : 0.18 }}
            transition={still ? { duration: 0 } : { type: "spring", stiffness: 180, damping: 14 }}
          >
            <Box x={0} y={0} z={z} w={130} d={100} h={24} />
            {[0, 1, 2, 3].map((n) => (
              <motion.polygon
                key={n}
                points={poly([12 + n * 30, 100, z + 5], [28 + n * 30, 100, z + 5], [28 + n * 30, 100, z + 19], [12 + n * 30, 100, z + 19])}
                fill="white"
                stroke={tone(90)}
                animate={{ opacity: i === stage && !still ? [1, 0.2, 1] : 1 }}
                transition={i === stage && !still ? { duration: 1.4, delay: n * 0.2, repeat: Infinity } : { duration: 0.2 }}
              />
            ))}
            {[0, 1, 2].map((n) => (
              <polygon key={n} points={poly([130, 14 + n * 30, z + 5], [130, 28 + n * 30, z + 5], [130, 28 + n * 30, z + 19], [130, 14 + n * 30, z + 19])} fill="white" stroke={tone(90)} />
            ))}
            <Box x={-3} y={-3} z={z + 24} w={136} d={106} h={4} />
          </motion.g>
        );
      })}

      <g pointerEvents="none">
        <Box x={-25} y={-10} z={214} w={130} d={10} h={8} />
        <motion.g animate={still ? undefined : { y: [0, 18, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
          <polyline points={poly([90, -5, 214], [90, -5, 190])} stroke={tone(100)} strokeWidth={1.5} />
          <Box x={78} y={-12} z={180} w={24} d={14} h={10} />
        </motion.g>
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Toolkit drawings: one small animated blueprint per feature          */
/* ------------------------------------------------------------------ */

const INK = "var(--cw-cyan)";
const loop = (s: boolean, delay = 0, dur = 4) => (s ? { duration: 0 } : { duration: dur, delay, repeat: Infinity, ease: "easeInOut" as const });

function starPath(cx: number, cy: number, R: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = (Math.PI / 5) * i - Math.PI / 2;
    const rad = i % 2 ? r : R;
    return `${cx + Math.cos(a) * rad},${cy + Math.sin(a) * rad}`;
  }).join(" ");
}

function Drawing({ scene, s }: { scene: Scene; s: boolean }) {
  switch (scene) {
    case "notifications":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <motion.circle key={i} cx={160} cy={110} r={26} fill="none" stroke={INK} strokeWidth={1.2}
              animate={s ? { r: 60, opacity: 0.3 } : { r: [26, 100], opacity: [0.7, 0] }}
              transition={s ? { duration: 0 } : { duration: 2.6, delay: i * 0.85, repeat: Infinity, ease: "easeOut" }} />
          ))}
          <circle cx={160} cy={110} r={26} fill={tone(70)} />
          <path d="M160 96c-8 0-12 6-12 13v7l-4 5h32l-4-5v-7c0-7-4-13-12-13zM154 126a6 6 0 0 0 12 0" fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          {[[52, 44], [232, 50], [60, 154], [226, 152]].map(([x, y], i) => (
            <motion.g key={i} style={{ transformOrigin: `${x + 20}px ${y + 14}px` }}
              animate={s ? undefined : { scale: [0.85, 1, 1, 0.85], opacity: [0.35, 1, 1, 0.35] }}
              transition={loop(s, i * 0.6, 3.2)}>
              <rect x={x} y={y} width={40} height={28} rx={7} fill="white" stroke={tone(80)} />
              <circle cx={x + 11} cy={y + 14} r={4} fill={INK} />
              <rect x={x + 19} y={y + 9} width={14} height={3} rx={1.5} fill={tone(40)} />
              <rect x={x + 19} y={y + 16} width={10} height={3} rx={1.5} fill={tone(25)} />
            </motion.g>
          ))}
        </g>
      );

    case "workflows":
      return (
        <g>
          <path d="M70 140A90 90 0 0 1 250 140" fill="none" stroke={tone(18)} strokeWidth={14} strokeLinecap="round" />
          <motion.path d="M70 140A90 90 0 0 1 250 140" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={s ? { pathLength: 0.51 } : { pathLength: [0, 0.51, 0.51, 0.51] }}
            transition={loop(s, 0, 4.5)} />
          <text x={160} y={128} textAnchor="middle" fontSize={34} fontWeight={700} fill={tone(100, "black")}>51%</text>
          <text x={160} y={147} textAnchor="middle" fontSize={11} fill={tone(70, "black")}>consent threshold</text>
          {["Consent", "Officer", "Inspection"].map((t, i) => (
            <motion.g key={t} animate={s ? undefined : { opacity: [0.25, 1, 1, 0.25] }} transition={loop(s, 0.5 + i * 0.5, 4.5)}>
              <circle cx={56 + i * 92} cy={186} r={8} fill={INK} />
              <path d={`M${52 + i * 92} 186l3 3 5-6`} fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
              <text x={68 + i * 92} y={190} fontSize={10} fill={tone(80, "black")}>{t}</text>
            </motion.g>
          ))}
        </g>
      );

    case "voting":
      return (
        <g>
          {Array.from({ length: 6 }, (_, i) => (
            <g key={i}>
              <rect x={26 + i * 46} y={62} width={38} height={50} rx={9} fill="white" stroke={tone(70)} strokeWidth={1.5} />
              <motion.text x={45 + i * 46} y={96} textAnchor="middle" fontSize={26} fontWeight={700} fill={INK}
                animate={s ? undefined : { opacity: [0, 1, 1, 0] }}
                transition={s ? { duration: 0 } : { duration: 4.5, delay: i * 0.3, repeat: Infinity, times: [0, 0.1, 0.8, 1] }}>
                {(i * 7 + 3) % 10}
              </motion.text>
            </g>
          ))}
          <motion.g animate={s ? undefined : { scale: [1, 1, 1.06, 1] }} style={{ transformOrigin: "160px 156px" }} transition={loop(s, 0, 4.5)}>
            <rect x={100} y={138} width={120} height={36} rx={18} fill={INK} />
            <text x={160} y={161} textAnchor="middle" fontSize={13} fontWeight={600} fill="white">Cast vote</text>
          </motion.g>
          <motion.g animate={s ? undefined : { opacity: [0, 0, 1, 1, 0] }} transition={loop(s, 0, 4.5)}>
            <circle cx={252} cy={156} r={12} fill={tone(20)} stroke={INK} />
            <path d="M246 156l4 4 8-9" fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </motion.g>
        </g>
      );

    case "tendering":
      return (
        <g>
          <line x1={40} y1={170} x2={280} y2={170} stroke={tone(80)} strokeWidth={1.5} />
          {[{ x: 62, h: 70, l: "A" }, { x: 130, h: 102, l: "B" }, { x: 198, h: 84, l: "C" }].map((b, i) => (
            <g key={b.l}>
              <motion.rect x={b.x} width={60} rx={6} fill={i === 1 ? tone(70) : tone(35)}
                initial={{ y: 170, height: 0 }}
                animate={s ? { y: 170 - b.h, height: b.h } : { y: [170, 170 - b.h, 170 - b.h, 170], height: [0, b.h, b.h, 0] }}
                transition={loop(s, i * 0.25, 5)} />
              <text x={b.x + 30} y={190} textAnchor="middle" fontSize={12} fontWeight={600} fill={tone(80, "black")}>Offer {b.l}</text>
            </g>
          ))}
          <motion.line x1={40} x2={280} stroke={INK} strokeWidth={1.2} strokeDasharray="5 5"
            animate={s ? { y1: 68, y2: 68 } : { y1: [170, 68, 68, 170], y2: [170, 68, 68, 170] }} transition={loop(s, 0.6, 5)} />
        </g>
      );

    case "vault":
      return (
        <g>
          {[0, 1, 2].map((i) => (
            <motion.g key={i} initial={false} animate={s ? { y: 0, opacity: 1 } : { y: [-26, 0, 0, 0], opacity: [0, 1, 1, 0.9] }} transition={loop(s, i * 0.5, 4.5)}>
              <rect x={48 + i * 18} y={40 + i * 22} width={150} height={96} rx={10} fill="white" stroke={tone(75)} />
              <rect x={62 + i * 18} y={54 + i * 22} width={64} height={7} rx={3.5} fill={tone(40)} />
              <rect x={62 + i * 18} y={68 + i * 22} width={100} height={5} rx={2.5} fill={tone(20)} />
              <text x={178 + i * 18 - 10} y={58 + i * 22} fontSize={10} fontWeight={700} fill={INK}>v{i + 1}</text>
            </motion.g>
          ))}
          <g transform="translate(232 84)">
            <motion.path d="M10 24v-8a14 14 0 0 1 28 0v8" fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round"
              animate={s ? undefined : { y: [-5, 0, 0, -5] }} transition={loop(s, 1.2, 4.5)} />
            <rect x={2} y={24} width={44} height={34} rx={8} fill={INK} />
            <circle cx={24} cy={41} r={4} fill="white" />
          </g>
          <text x={254} y={168} textAnchor="middle" fontSize={10} fill={tone(80, "black")}>access logged</text>
        </g>
      );

    case "consultant":
      return (
        <g>
          <circle cx={110} cy={110} r={44} fill={tone(18)} stroke={INK} strokeWidth={1.5} />
          <rect x={88} y={96} width={44} height={36} rx={4} fill={tone(60)} />
          <rect x={96} y={104} width={8} height={8} fill="white" /><rect x={116} y={104} width={8} height={8} fill="white" />
          <rect x={96} y={118} width={8} height={8} fill="white" /><rect x={116} y={118} width={8} height={8} fill="white" />
          <line x1={160} y1={110} x2={250} y2={110} stroke={tone(60)} strokeWidth={1.5} strokeDasharray="4 5" />
          <motion.g animate={s ? { x: -30 } : { x: [60, -30, -30, 60], opacity: [0, 1, 1, 0] }} transition={loop(s, 0, 4.5)}>
            <circle cx={250} cy={96} r={16} fill="white" stroke={INK} strokeWidth={1.5} />
            <path d="M222 140a28 28 0 0 1 56 0z" fill="white" stroke={INK} strokeWidth={1.5} />
          </motion.g>
          <motion.g style={{ transformOrigin: "190px 74px" }} animate={s ? undefined : { scale: [0, 0, 1, 1, 0] }} transition={loop(s, 0, 4.5)}>
            <rect x={164} y={60} width={52} height={22} rx={11} fill={INK} />
            <text x={190} y={75} textAnchor="middle" fontSize={11} fontWeight={600} fill="white">PMC</text>
          </motion.g>
          <text x={160} y={186} textAnchor="middle" fontSize={11} fill={tone(80, "black")}>role-based access</text>
        </g>
      );

    case "comparison":
      return (
        <g>
          {["Carpet", "Corpus", "Rent", "Risk"].map((r, ri) => (
            <g key={r}>
              <text x={34} y={72 + ri * 34} fontSize={11} fill={tone(80, "black")}>{r}</text>
              {[0, 1, 2].map((c) => (
                <rect key={c} x={96 + c * 66} y={54 + ri * 34} width={58} height={26} rx={6} fill={c === 1 ? tone(28) : "white"} stroke={tone(50)} />
              ))}
            </g>
          ))}
          {["A", "B", "C"].map((l, c) => (
            <text key={l} x={125 + c * 66} y={42} textAnchor="middle" fontSize={12} fontWeight={700} fill={INK}>{l}</text>
          ))}
          <motion.rect x={90} width={204} height={34} rx={8} fill="none" stroke={INK} strokeWidth={2}
            animate={s ? { y: 50 } : { y: [50, 84, 118, 152, 50] }} transition={s ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }} />
        </g>
      );

    case "partition":
      return (
        <g>
          {Array.from({ length: 32 }, (_, i) => {
            const col = i % 8, row = Math.floor(i / 8);
            const group = col < 4 ? 0 : 1;
            return (
              <motion.circle key={i} cx={64 + col * 27 + (col > 3 ? 14 : 0)} cy={52 + row * 28} r={9} fill={INK}
                animate={s ? { opacity: group === 0 ? 1 : 0.2 } : { opacity: group === 0 ? [1, 1, 0.2, 0.2, 1] : [0.2, 0.2, 1, 1, 0.2] }}
                transition={s ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: "easeInOut", delay: row * 0.08 }} />
            );
          })}
          <line x1={166} y1={36} x2={166} y2={156} stroke={tone(50)} strokeDasharray="4 4" />
          <text x={115} y={182} textAnchor="middle" fontSize={11} fill={tone(80, "black")}>Wing A</text>
          <text x={219} y={182} textAnchor="middle" fontSize={11} fill={tone(80, "black")}>Wing B</text>
        </g>
      );

    case "star-badge":
      return (
        <g>
          {Array.from({ length: 12 }, (_, i) => {
            const a = (Math.PI / 6) * i;
            return (
              <motion.line key={i} x1={160 + Math.cos(a) * 62} y1={104 + Math.sin(a) * 62} x2={160 + Math.cos(a) * 84} y2={104 + Math.sin(a) * 84}
                stroke={INK} strokeWidth={2} strokeLinecap="round"
                animate={s ? undefined : { opacity: [0, 1, 0] }} transition={loop(s, i * 0.12, 3)} />
            );
          })}
          <circle cx={160} cy={104} r={52} fill={tone(14)} stroke={INK} strokeWidth={1.5} />
          <motion.polygon points={starPath(160, 104, 38, 16)} fill={INK} stroke={INK} strokeWidth={2} strokeLinejoin="round"
            style={{ transformOrigin: "160px 104px" }}
            animate={s ? undefined : { scale: [0.6, 1.12, 1, 1, 0.6], rotate: [-25, 0, 0, 0, -25] }} transition={loop(s, 0, 4)} />
          <rect x={112} y={166} width={96} height={24} rx={12} fill="white" stroke={INK} />
          <text x={160} y={182} textAnchor="middle" fontSize={11} fontWeight={600} fill={INK}>Star Developer</text>
        </g>
      );

    case "cdr":
      return (
        <g>
          <circle cx={100} cy={106} r={58} fill="none" stroke={tone(18)} strokeWidth={14} />
          <motion.circle cx={100} cy={106} r={58} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" transform="rotate(-90 100 106)"
            initial={{ pathLength: 0 }} animate={s ? { pathLength: 0.86 } : { pathLength: [0, 0.86, 0.86, 0] }} transition={loop(s, 0, 5)} />
          <text x={100} y={112} textAnchor="middle" fontSize={32} fontWeight={700} fill={tone(100, "black")}>86</text>
          <text x={100} y={130} textAnchor="middle" fontSize={11} fill={tone(70, "black")}>CDR</text>
          {[{ l: "Timelines", v: 0.9 }, { l: "Outcomes", v: 0.8 }, { l: "Feedback", v: 0.85 }].map((b, i) => (
            <g key={b.l}>
              <text x={186} y={76 + i * 36} fontSize={11} fill={tone(80, "black")}>{b.l}</text>
              <rect x={186} y={84 + i * 36} width={100} height={8} rx={4} fill={tone(18)} />
              <motion.rect x={186} y={84 + i * 36} height={8} rx={4} fill={INK}
                initial={{ width: 0 }} animate={s ? { width: 100 * b.v } : { width: [0, 100 * b.v, 100 * b.v, 0] }} transition={loop(s, 0.3 + i * 0.25, 5)} />
            </g>
          ))}
        </g>
      );
  }
}

/* A small drafting-table viewport that hosts the active drawing */
function Spotlight({ scene, s }: { scene: Scene; s: boolean }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: tone(35), background: `linear-gradient(${tone(5)}, ${tone(5)})` }}>
      <div aria-hidden="true" className="absolute inset-0" style={{
        backgroundImage: `linear-gradient(${tone(10, "transparent")} 1px, transparent 1px), linear-gradient(90deg, ${tone(10, "transparent")} 1px, transparent 1px)`,
        backgroundSize: "24px 24px",
      }} />
      {[["left-3 top-3 border-l-2 border-t-2", "rounded-tl-md"], ["right-3 top-3 border-r-2 border-t-2", "rounded-tr-md"], ["left-3 bottom-3 border-b-2 border-l-2", "rounded-bl-md"], ["right-3 bottom-3 border-b-2 border-r-2", "rounded-br-md"]].map(([c, r]) => (
        <span key={c} aria-hidden="true" className={`absolute h-4 w-4 ${c} ${r}`} style={{ borderColor: tone(60) }} />
      ))}
      <AnimatePresence mode="wait">
        <motion.svg key={scene} viewBox="0 0 320 220" className="relative block w-full" aria-hidden="true"
          initial={s ? false : { opacity: 0, scale: 0.94, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={s ? undefined : { opacity: 0, scale: 1.04 }} transition={{ duration: 0.35 }}>
          <Drawing scene={scene} s={s} />
        </motion.svg>
      </AnimatePresence>
    </div>
  );
}

export function ForSocietyContent() {
  const [stage, setStage] = useState(0);
  const [tag, setTag] = useState("All");
  const [spot, setSpot] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = !!useReducedMotion();
  const still = paused || reduce;
  const shown = features.filter((f) => tag === "All" || f.tag === tag);
  const active = spot % shown.length;
  const current = shown[active];

  useEffect(() => {
    if (still) return;
    const a = setInterval(() => setStage((s) => (s + 1) % stages.length), 3500);
    return () => clearInterval(a);
  }, [still]);

  /* Toolkit spotlight advances on its own; any click restarts the timer */
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setSpot((s) => s + 1), CYCLE * 1000);
    return () => clearTimeout(t);
  }, [spot, tag, reduce]);

  return (
    <main className="relative isolate overflow-hidden bg-white">
      {/* Blueprint grid that drifts behind the whole page */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-16 -z-10"
        style={{
          backgroundImage: `linear-gradient(30deg, ${tone(9, "transparent")} 1px, transparent 1px), linear-gradient(150deg, ${tone(9, "transparent")} 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
        animate={still ? undefined : { y: [0, 56] }}
        transition={{ duration: 9, repeat: Infinity, ease: "linear" }}
      />

      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight md:text-5xl">
            Redevelopment your <span style={{ color: "var(--cw-cyan)" }}>members can trust.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 md:text-lg md:leading-8">
            CastleWise gives your society a governed, transparent path from initial enquiry to new-building conveyance, with verified developers and full member participation at every step.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <ShimmerButton href="https://platform.castlewise.in" external variant="dark" size="lg">
              Register your society on the portal
              <ArrowRight size={16} aria-hidden="true" />
            </ShimmerButton>
           
          </div>

          <ol className="mt-10 space-y-3">
            {stages.map((s, i) => (
              <li key={s.name}>
                <button type="button" aria-pressed={i === stage} onClick={() => { setStage(i); setPaused(true); }}
                  className="w-full rounded-xl border bg-white px-5 py-3 text-left transition-colors"
                  style={{ borderColor: i === stage ? "var(--cw-cyan)" : tone(20), background: i === stage ? tone(10) : "white" }}>
                  <span className="font-semibold">{i + 1}. {s.name}</span>
                  {i === stage && <span className="mt-1 block text-sm leading-6">{s.note}</span>}
                </button>
              </li>
            ))}
          </ol>
        </div>

        <figure className="rounded-2xl border bg-white p-5 md:p-6" style={{ borderColor: tone(30) }}>
          <figcaption className="flex justify-between gap-4 pb-3 text-sm"><span>Fig. 1</span><span className="font-semibold">Your society, floor by floor</span></figcaption>
          <SiteModel stage={stage} still={reduce} onSelect={(i) => { setStage(i); setPaused(true); }} />
          <div className="mt-3 flex items-center justify-between gap-3 border-t pt-4 text-sm" style={{ borderColor: tone(15) }}>
            {!reduce ? (
              <button type="button" onClick={() => setPaused((v) => !v)} className="inline-flex items-center gap-2 font-semibold">
                {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />} {paused ? "Play" : "Pause"}
              </button>
            ) : <span>Select a floor</span>}
            <span aria-live="off">Stage {stage + 1} of 5: {stages[stage].name}</span>
          </div>
        </figure>
      </section>

      {/* Core promises */}
      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-10 md:grid-cols-3">
        {core.map(({ icon: Icon, title, copy }, i) => (
          <motion.article key={title} whileHover={reduce ? undefined : { y: -6 }} className="relative overflow-hidden rounded-2xl border bg-white p-7" style={{ borderColor: tone(30) }}>
            {!still && (
              <motion.span aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: "var(--cw-cyan)" }}
                initial={{ x: "-100%" }} animate={{ x: "100%" }}
                transition={{ duration: 1.5, delay: i * 1.5, repeat: Infinity, repeatDelay: 3, ease: "linear" }} />
            )}
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl" style={{ background: tone(14), boxShadow: `inset 0 0 0 1px ${tone(30)}` }}>
              <Icon size={28} strokeWidth={1.75} style={{ color: "var(--cw-cyan)" }} aria-hidden="true" />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-7">{copy}</p>
          </motion.article>
        ))}
      </section>

      {/* Toolkit: heading and filter tabs share one row, then a drafting-table spotlight */}
      <section id="society-toolkit" className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
          <div className="md:max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Everything your society needs</h2>
            <p className="mt-3 leading-7">One portal for the full redevelopment lifecycle: governed, auditable and member-first.</p>
          </div>
          <div role="tablist" aria-label="Filter features" className="flex flex-wrap gap-2 md:max-w-md md:justify-end">
            {tags.map((t) => (
              <button key={t} type="button" role="tab" aria-selected={t === tag} onClick={() => { setTag(t); setSpot(0); }}
                className="relative rounded-full border px-4 py-2 text-sm font-semibold" style={{ borderColor: tone(35) }}>
                {t === tag && <motion.span layoutId="tag-pill" className="absolute inset-0 rounded-full" style={{ background: tone(25) }} />}
                <span className="relative">{t}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
          {/* Index of features: the active one opens and fills its rail */}
          <ul className="order-2 lg:order-1">
            {shown.map(({ icon: Icon, title, copy }, i) => {
              const on = i === active;
              return (
                <li key={title} className="relative">
                  <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-0.5" style={{ background: tone(15) }} />
                  {on && (
                    <motion.span key={`${tag}-${title}-${spot}`} aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-0.5 origin-top" style={{ background: "var(--cw-cyan)" }}
                      initial={{ scaleY: reduce ? 1 : 0 }} animate={{ scaleY: 1 }} transition={{ duration: reduce ? 0 : CYCLE, ease: "linear" }} />
                  )}
                  <button type="button" aria-pressed={on} onClick={() => setSpot(i)} onMouseEnter={() => !on && setSpot(i)}
                    className="flex w-full items-start gap-4 py-3.5 pl-6 pr-2 text-left">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors"
                      style={{ background: on ? "var(--cw-cyan)" : tone(14), color: on ? "white" : "inherit" }}>
                      <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1 pt-2.5">
                      <span className="block font-semibold leading-6">{title}</span>
                      <motion.span initial={false} animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }} transition={{ duration: reduce ? 0 : 0.3 }}
                        className="block overflow-hidden text-sm leading-7">
                        <span className="block pt-1.5">{copy}</span>
                      </motion.span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Spotlight */}
          <div className="order-1 lg:order-2">
            <Spotlight scene={current.scene} s={reduce} />
            <div className="mt-5 flex items-center justify-between gap-4 text-sm">
              <span className="rounded-full px-3 py-1 font-semibold" style={{ background: tone(18) }}>{current.tag}</span>
              <span aria-live="off">{active + 1} of {shown.length}</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
