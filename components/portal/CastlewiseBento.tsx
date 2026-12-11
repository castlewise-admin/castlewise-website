"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { formatLandSize } from "@/lib/public-stats";
import { usePublicStats } from "@/lib/use-public-stats";
import { motion, useReducedMotion, type TargetAndTransition } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Bell,
  Building2,
  Check,
  FileLock2,
  Gavel,
  Handshake,
  MapPin,
  Scale,
  Star,
  UserPlus,
  Users,
  Vote,
} from "lucide-react";

const developers = [
  ["Skyline Builders", 92],
  ["Urban Growth Co.", 78],
  ["Metro Developers", 64],
] as const;

const societyFeatures = [
  [Bell, "Notification to all"],
  [Check, "GR compliance"],
  [Vote, "E-voting"],
  [Gavel, "Transparent tendering"],
  [Scale, "Offer comparison"],
  [FileLock2, "Document vault"],
  [UserPlus, "Add your own consultant"],
] as const;

const PIE_COLORS = ["#173a8f", "#3b82e8", "#7cc8fa"] as const;

const societyCards = [
  {
    Icon: Users,
    title: "Member participation",
    note: "% of members, by activity",
    data: [
      ["Consent", 82, "82%"],
      ["E-vote", 74, "74%"],
      ["Meetings", 61, "61%"],
    ],
  },
  {
    Icon: Star,
    title: "Star rated developers",
    note: "Star rating out of 5",
    data: [
      ["Skyline", 4.8, "4.8★"],
      ["Urban", 4.4, "4.4★"],
      ["Metro", 4.1, "4.1★"],
    ],
  },
  {
    Icon: BadgeCheck,
    title: "CDR",
    note: "Castlewise Developer Rating out of 100",
    data: [
      ["Skyline", 92, "92"],
      ["Urban", 78, "78"],
      ["Metro", 64, "64"],
    ],
  },
] as const;

const stats = [
  [Building2, "Registered societies", "1,240+", "+12% this month", 78],
  [MapPin, "Land opportunity", "", "Total listed plot land", 64],
  [Handshake, "Closed deals", "In Progress", "Completed", 0],
  [Gavel, "Tenders floated", "In Progress", "Active", 0],
] as const;

const developerFeatures = [
  ["/images/Bento/leakage.png", "Leakage-free E-tendering", "Transparent bidding system"],
  ["/images/Bento/pipeline.png", "Opportunity pipeline", "Track potential projects"],
  ["/images/Bento/expansionbeyondboundaries.png", "Expansion beyond boundaries", "Regional outreach"],
  ["/images/Bento/marketanalysis.png", "Market analysis", "Real-time valuation and data"],
  ["/images/Bento/virtualvisit.png", "Virtual visit (ILO)", "Interactive site inspection"],
  ["/images/Bento/verifieddeal.png", "Verified deals", "Due diligence and compliance"],
] as const;

const cardClass =
  "group relative rounded-2xl border border-white bg-gradient-to-br from-white/94 to-[#eaf3ff]/85 p-4 shadow-[0_0_0_1px_rgba(35,104,232,0.08),0_8px_22px_rgba(42,92,180,0.1)] transition duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_rgba(35,104,232,0.16),0_14px_28px_rgba(42,92,180,0.16)] before:pointer-events-none before:absolute before:inset-1 before:rounded-[12px] before:border before:border-white/80";

type Datum = readonly (readonly [string, number, string])[];

/** Endless fill, hold, ease back. `delay` offsets each item's phase. */
const loop = (delay = 0, duration = 4.8) => ({
  duration,
  delay,
  times: [0, 0.3, 0.82, 1],
  repeat: Infinity,
  ease: "easeInOut" as const,
});

/** Returns looping motion props, or the finished state for reduced-motion users. */
function useLoop() {
  const reduce = useReducedMotion();
  return (from: TargetAndTransition, to: TargetAndTransition, delay = 0) => {
    if (reduce) return { initial: false as const, animate: to };
    const keys = Object.keys(to) as (keyof TargetAndTransition)[];
    const frames = Object.fromEntries(keys.map((k) => [k, [from[k], to[k], to[k], from[k]]]));
    return { initial: from, animate: frames as TargetAndTransition, transition: loop(delay) };
  };
}

const describe = (label: string, data: Datum) =>
  `${label}: ${data.map((d) => `${d[0]} ${d[2]}`).join(", ")}`;

/** Member participation: concentric radial rings. */
function RadialChart({ data, label }: { data: Datum; label: string }) {
  const play = useLoop();
  return (
    <div className="mt-3 grid grid-cols-[auto_1fr] items-center gap-3" role="img" aria-label={describe(label, data)}>
      <svg viewBox="0 0 80 80" width="78" height="78" className="-rotate-90">
        {data.map(([name, v], i) => (
          <g key={name} fill="none" strokeWidth="6">
            <circle cx="40" cy="40" r={35 - i * 10} stroke="#dbe7fb" />
            <motion.circle
              cx="40" cy="40" r={35 - i * 10}
              stroke={PIE_COLORS[i]} strokeLinecap="round"
              {...play({ pathLength: 0.08 }, { pathLength: v / 100 }, i * 0.25)}
            />
          </g>
        ))}
      </svg>
      <ul className="m-0 grid list-none gap-1.5 p-0">
        {data.map(([name, , text], i) => (
          <li key={name} className="grid grid-cols-[8px_1fr_auto] items-center gap-1.5 text-[0.72rem]">
            <em className="block size-2 rounded-full" style={{ background: PIE_COLORS[i] }} />
            <span>{name}</span>
            <b>{text}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Star ratings: rows of stars that fill to the score. */
function StarChart({ data, label }: { data: Datum; label: string }) {
  const play = useLoop();
  const row = (color: string, filled: boolean) => (
    <span className="flex w-max" style={{ color }}>
      {[0, 1, 2, 3, 4].map((n) => (
        <Star key={n} size={13} fill={filled ? "currentColor" : "none"} />
      ))}
    </span>
  );
  return (
    <ul className="mt-3 grid h-[78px] list-none content-center gap-2 p-0" role="img" aria-label={describe(label, data)}>
      {data.map(([name, v, text], i) => (
        <li key={name} className="flex items-center justify-between gap-1 text-[0.72rem]">
          <span className="w-11">{name}</span>
          <span className="relative">
            {row("#b8cbee", false)}
            <motion.span
              className="absolute inset-0"
              {...play({ clipPath: "inset(0 100% 0 0)" }, { clipPath: `inset(0 ${100 - v * 20}% 0 0)` }, i * 0.3)}
            >
              {row("#f2a91d", true)}
            </motion.span>
          </span>
          <b>{text}</b>
        </li>
      ))}
    </ul>
  );
}

/** CDR: vertical columns. */
function ColumnChart({ data, label }: { data: Datum; label: string }) {
  const play = useLoop();
  return (
    <div className="mt-3 flex h-[78px] items-end justify-around gap-2" role="img" aria-label={describe(label, data)}>
      {data.map(([name, v, text], i) => (
        <div key={name} className="flex h-full flex-1 flex-col items-center justify-end text-[0.68rem] leading-tight">
          <b>{text}</b>
          <div className="flex w-5 flex-1 items-end">
            <motion.i
              className="block w-full rounded-t-md"
              style={{ height: `${v}%`, background: PIE_COLORS[i], originY: 1 }}
              {...play({ scaleY: 0.2 }, { scaleY: 1 }, i * 0.2)}
            />
          </div>
          <span>{name}</span>
        </div>
      ))}
    </div>
  );
}

type StatKind = "ring" | "gauge" | "wave" | "blocks";

/** Developer stats: one chart style per card, same value shown four ways. */
function StatChart({ kind, value, label }: { kind: StatKind; value: number; label: string }) {
  const play = useLoop();
  const reduce = useReducedMotion();
  const clip = `cwb-${useId().replace(/:/g, "")}`;
  const arc = { fill: "none", strokeWidth: 5, strokeLinecap: "round" as const };

  return (
    <div className="flex size-[56px] shrink-0 flex-col items-center justify-center" role="img" aria-label={`${label} progress ${value}%`}>
      {kind === "ring" && (
        <svg viewBox="0 0 48 48" width="40" height="40" className="-rotate-90">
          <circle cx="24" cy="24" r="19" {...arc} stroke="#dbe7fb" />
          <motion.circle cx="24" cy="24" r="19" {...arc} stroke="#2368e8" {...play({ pathLength: 0.1 }, { pathLength: value / 100 })} />
        </svg>
      )}
      {kind === "gauge" && (
        <svg viewBox="0 0 48 28" width="52" height="31">
          <path d="M5 25a19 19 0 0 1 38 0" {...arc} stroke="#dbe7fb" />
          <motion.path d="M5 25a19 19 0 0 1 38 0" {...arc} stroke="#173a8f" {...play({ pathLength: 0.1 }, { pathLength: value / 100 }, 0.3)} />
        </svg>
      )}
      {kind === "wave" && (
        <svg viewBox="0 0 48 48" width="40" height="40">
          <clipPath id={clip}>
            <circle cx="24" cy="24" r="21" />
          </clipPath>
          <circle cx="24" cy="24" r="22" fill="#eaf3ff" stroke="#7cc8fa" strokeWidth="2" />
          <g clipPath={`url(#${clip})`}>
            <motion.g {...play({ y: 34 }, { y: 48 - value * 0.48 })}>
              <motion.path
                d="M-48 0q12-6 24 0t24 0t24 0t24 0V48H-48Z"
                fill="#7cc8fa"
                animate={reduce ? undefined : { x: [0, 48] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
              />
            </motion.g>
          </g>
        </svg>
      )}
      {kind === "blocks" && (
        <div className="grid h-10 w-11 grid-cols-5 content-center gap-[3px]">
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} className="block h-[13px] overflow-hidden rounded-[2px] bg-[#dbe7fb]">
              <motion.em
                className="block h-full bg-[#3b82e8]"
                style={{ width: `${Math.max(0, Math.min(1, value / 10 - i)) * 100}%` }}
                {...play({ opacity: 0.1 }, { opacity: 1 }, i * 0.12)}
              />
            </i>
          ))}
        </div>
      )}
      <b className="text-[0.68rem] leading-tight">{value}%</b>
    </div>
  );
}

const STAT_KINDS: readonly StatKind[] = ["ring", "gauge", "wave", "blocks"];
const SOCIETY_CHARTS = [RadialChart, StarChart, ColumnChart] as const;

/** A different idle movement for each developer feature icon. */
const ICON_MOTIONS: TargetAndTransition[] = [
  { y: [0, -5, 0] },
  { x: [0, 5, 0] },
  { scale: [1, 1.1, 1] },
  { rotate: [0, -7, 7, 0] },
  { rotateY: [0, 180, 360] },
  { y: [0, -7, 0, -3, 0] },
];

export function CastlewiseBento() {
  const [tab, setTab] = useState<"society" | "developer">("society");
  const [all, setAll] = useState(false);
  const play = useLoop();
  const reduce = useReducedMotion();
  const href = tab === "society" ? "/for-society" : "/for-developer";
  const { data: liveStats } = usePublicStats();
  const landLabel = liveStats?.areaOfOpportunity || formatLandSize(liveStats?.builtUpArea ?? 0).label;
  const landscapeStats = stats.map((item) => {
    if (item[1] === "Land opportunity") {
      return ([item[0], item[1], landLabel, item[3], item[4]] as const);
    }
    if (item[1] === "Registered societies") {
      const countLabel = liveStats ? `${liveStats.societyCount.toLocaleString()}+` : item[2];
      return ([item[0], item[1], countLabel, item[3], item[4]] as const);
    }
    return item;
  });

  return (
    <section
      id="portal"
      className="relative isolate box-border min-h-[760px] overflow-hidden bg-[#a9d3ff] px-6 py-14 text-[#0d1b4c] max-md:min-h-0 max-md:px-3 max-md:py-8"
    >
      <img
        src="/images/bento.png"
        alt=""
        draggable={false}
        className="pointer-events-none absolute inset-0 -z-10 size-full select-none object-cover object-[center_72%]"
      />

      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <header className="lg:sticky lg:top-28">
        

          <h2 className="mt-3.5 mb-4 font-[family-name:var(--font-display)] text-[clamp(2rem,3.6vw,3.3rem)] leading-[1.12] tracking-[-0.03em] text-[#0d1b4c]">
            Whole Redevelopment,
            <br />
            <span className="text-[#2368e8]">in One Place</span>
          </h2>

          <p className="max-w-[44ch] text-[1rem] leading-relaxed text-[#27407a]">
            Connect, collaborate and unlock new opportunities for your society, developer and
            community.
          </p>

          <Link
            href={href}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#ffffff] px-6 py-3 font-semibold text-white transition duration-300 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-0.5"
          >
            Explore portal <ArrowRight size={16} />
          </Link>
        </header>

        <div className="min-w-0">
          <div className="flex gap-1.5 pl-3.5 max-sm:pl-0" role="group" aria-label="Show features for">
            {(["society", "developer"] as const).map((id) => {
              const active = tab === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setTab(id);
                  }}
                  className={`inline-flex items-center gap-2 rounded-t-[14px] px-5 py-3 text-[0.95rem] font-semibold transition duration-300 ease-[cubic-bezier(0.2,0,0,1)] max-sm:px-3.5 ${
                    active ? "bg-[#0d1f5c] text-white" : "bg-white/65 text-[#0d1b4c]"
                  }`}
                >
                  {id === "society" ? <Users size={18} /> : <Building2 size={18} />}
                  {id === "society" ? "For Societies" : "For Developers"}
                </button>
              );
            })}
          </div>

          <div className="relative h-[560px] overflow-hidden rounded-[22px] border border-white bg-white/70 shadow-[0_0_0_1px_rgba(35,104,232,0.12),0_18px_50px_rgba(42,92,180,0.15)] before:pointer-events-none before:absolute before:inset-[5px] before:rounded-[17px] before:border before:border-white/80 before:shadow-[inset_0_0_0_1px_rgba(35,104,232,0.07)] grid grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] max-md:h-auto max-md:max-h-none max-md:min-h-[480px] max-md:grid-rows-none">
            <motion.div
              className="relative z-[1] grid min-h-0 content-start gap-3.5 overflow-y-auto p-[18px] [grid-area:1/1] md:content-stretch"
              initial={false}
              animate={tab === "society" ? { opacity: 1, visibility: "visible" } : { opacity: 0, visibility: "hidden" }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="border-l-4 border-[#2368e8] pl-2.5 font-[family-name:var(--font-display)] text-[1.15rem] text-[#0d1b4c]">
                  Society highlights
                </h3>
                <Link href="/for-society" className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-[#173a8f]">
                  Society portal <ArrowRight size={14} />
                </Link>
              </div>

                  <div className="grid grid-cols-1 gap-3.5 md:grid-cols-[1.25fr_1fr]">
                    <div className={`${cardClass}`}>
                      <h4 className="text-[0.92rem] leading-snug text-[#0d1b4c]">
                        Top listed verified developers
                      </h4>
                      {developers.map(([name, v], i) => (
                        <div
                          key={name}
                          className="mt-[18px] text-[0.84rem]"
                        >
                          <div className="mb-1.5 flex justify-between">
                            <span>{name}</span>
                            <b>{v}%</b>
                          </div>
                          <i className="block h-[11px] overflow-hidden rounded-[9px] bg-[#dbe7fb]">
                            <motion.em
                              className="relative block h-full overflow-hidden rounded-[9px]"
                              style={{ width: `${v}%`, background: PIE_COLORS[i], originX: 0 }}
                              {...play({ scaleX: 0.15 }, { scaleX: 1 }, i * 0.25)}
                            >
                              {!reduce && (
                                <motion.span
                                  className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                                  animate={{ x: ["-100%", "300%"] }}
                                  transition={{ duration: 1.8, delay: i * 0.25, repeat: Infinity, repeatDelay: 0.6 }}
                                />
                              )}
                            </motion.em>
                          </i>
                        </div>
                      ))}
                    </div>

                    <div className={`${cardClass}`}>
                      <h4 className="text-[0.92rem] leading-snug text-[#0d1b4c]">Features</h4>
                      <ul className="mt-3 grid list-none gap-2.5 p-0">
                        {societyFeatures.slice(0, all ? 7 : 4).map(([Icon, label], i) => (
                          <li
                            key={label}
                            className="flex items-center gap-2.5 text-[0.86rem]"
                          >
                            <motion.span
                              className="grid size-[22px] shrink-0 place-items-center rounded-full bg-[#2e9e4f] text-white"
                              animate={reduce ? undefined : { scale: [1, 1.22, 1], boxShadow: ["0 0 0 0px rgba(46,158,79,0.5)", "0 0 0 6px rgba(46,158,79,0)", "0 0 0 0px rgba(46,158,79,0)"] }}
                              transition={{ duration: 0.9, delay: i * 0.4, repeat: Infinity, repeatDelay: 2 }}
                            >
                              <Icon size={13} />
                            </motion.span>
                            {label}
                          </li>
                        ))}
                      </ul>
                      <button
                        type="button"
                        className="mt-3 text-[0.82rem] font-semibold text-[#2368e8]"
                        aria-expanded={all}
                        onClick={() => setAll(!all)}
                      >
                        {all ? "Show fewer" : "Show all 7 features"}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {societyCards.map(({ Icon, title, note, data }, i) => {
                      const Chart = SOCIETY_CHARTS[i];
                      return (
                      <div
                        key={title}
                        className={`${cardClass}`}
                      >
                        <div className="flex items-center gap-2">
                          <motion.span
                            className="shrink-0 text-[#2368e8]"
                            animate={reduce ? undefined : { y: [0, -3, 0] }}
                            transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                          >
                            <Icon size={18} />
                          </motion.span>
                          <h4 className="text-[0.92rem] leading-snug text-[#0d1b4c]">{title}</h4>
                        </div>
                        <Chart data={data} label={title} />
                        <small className="mt-1 block text-[0.76rem] leading-snug text-[#47619a]">
                          {note}
                        </small>
                      </div>
                      );
                    })}
                  </div>
            </motion.div>
            <motion.div
              className="relative z-[1] grid min-h-0 content-start gap-3.5 overflow-y-auto p-[18px] [grid-area:1/1] md:content-stretch"
              initial={false}
              animate={tab === "developer" ? { opacity: 1, visibility: "visible" } : { opacity: 0, visibility: "hidden" }}
              transition={{ duration: reduce ? 0 : 0.25 }}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="border-l-4 border-[#2368e8] pl-2.5 font-[family-name:var(--font-display)] text-[1.15rem] text-[#0d1b4c]">
                  Redevelopment opportunity landscape
                </h3>
                <Link href="/for-developer" className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold text-[#173a8f]">
                  Developer portal <ArrowRight size={14} />
                </Link>
              </div>

                  <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                    {landscapeStats.map(([Icon, label, value, note, ring], n) => (
                      <div
                        key={label}
                        className={`${cardClass}`}
                      >
                        <div className="flex items-center gap-2">
                          <Icon size={16} className="shrink-0 text-[#2368e8]" />
                          <span className="text-[0.8rem] leading-tight">{label}</span>
                        </div>
                        <div className="mt-1.5 flex items-end justify-between gap-2">
                          <div>
                            <strong className="mt-1 block text-[1.55rem] text-[#0d1b4c]">
                              {value}
                            </strong>
                            <small className="mt-1 block text-[0.76rem] leading-snug text-[#47619a]">
                              {note}
                            </small>
                          </div>
                          <StatChart kind={STAT_KINDS[n]} value={ring} label={label} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {developerFeatures.map(([img, title, note], i) => (
                      <Link
                        key={title}
                        href="/for-developer"
                        className={`${cardClass} flex items-center gap-2.5 pb-5 text-[#0d1b4c] no-underline`}
                      >
                        <motion.img
                          src={img}
                          alt=""
                          width={64}
                          height={64}
                          className="size-16 shrink-0 object-contain mix-blend-multiply"
                          animate={reduce ? undefined : ICON_MOTIONS[i]}
                          transition={{ duration: 3, delay: i * 0.25, repeat: Infinity, ease: "easeInOut" }}
                        />
                        <div>
                          <h4 className="text-[0.92rem] leading-snug">{title}</h4>
                          <small className="mt-1 block text-[0.76rem] leading-snug text-[#47619a]">
                            {note}
                          </small>
                        </div>
                        <motion.span
                          className="absolute right-2.5 bottom-2"
                          animate={reduce ? undefined : { x: [0, 4, 0] }}
                          transition={{ duration: 1.4, delay: i * 0.2, repeat: Infinity }}
                        >
                          <ArrowRight size={14} />
                        </motion.span>
                      </Link>
                    ))}
                  </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}