"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

type Scene = "tendering" | "pipeline" | "expansion" | "verified" | "site-visit" | "market" | "network" | "leads" | "credibility" | "showcase";

export type ToolkitItem = { icon: LucideIcon; title: string; tag: string; scene: Scene; copy: string };

const CYCLE = 5; // seconds each tool stays in the spotlight
const INK = "var(--cw-cyan)";

/* Brand colour mixed with white or transparency */
const tone = (pct: number, base = "white") => `color-mix(in srgb, var(--cw-cyan) ${pct}%, ${base})`;
const loop = (s: boolean, delay = 0, dur = 4) => (s ? { duration: 0 } : { duration: dur, delay, repeat: Infinity, ease: "easeInOut" as const });

function starPath(cx: number, cy: number, R: number, r: number) {
    return Array.from({ length: 10 }, (_, i) => {
        const a = (Math.PI / 5) * i - Math.PI / 2;
        const rad = i % 2 ? r : R;
        return `${cx + Math.cos(a) * rad},${cy + Math.sin(a) * rad}`;
    }).join(" ");
}

/* Small animated blueprint for each tool. `s` = still (reduced motion) */
function Drawing({ scene, s }: { scene: Scene; s: boolean }) {
    switch (scene) {
        case "tendering":
            return (
                <g>
                    <rect x={92} y={110} width={136} height={72} rx={10} fill={tone(30)} stroke={INK} strokeWidth={1.5} />
                    <rect x={110} y={100} width={100} height={12} rx={4} fill="white" stroke={INK} />
                    {[0, 1, 2].map((i) => (
                        <motion.g key={i} animate={s ? { y: 0, opacity: 0 } : { y: [-70, 8, 8], opacity: [0, 1, 0] }}
                            transition={s ? { duration: 0 } : { duration: 4.5, delay: i * 0.7, repeat: Infinity, ease: "easeIn", times: [0, 0.4, 0.5] }}>
                            <rect x={128 + i * 18} y={34} width={48} height={34} rx={5} fill="white" stroke={INK} strokeWidth={1.5} />
                            <path d={`M${128 + i * 18} 36l24 17 24-17`} fill="none" stroke={INK} strokeWidth={1.5} />
                        </motion.g>
                    ))}
                    <motion.g animate={s ? undefined : { scale: [0, 0, 1, 1, 0] }} style={{ transformOrigin: "160px 146px" }} transition={loop(s, 0, 4.5)}>
                        <circle cx={160} cy={146} r={16} fill={INK} />
                        <path d="M153 146l5 5 9-10" fill="none" stroke="white" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
                    </motion.g>
                    <text x={160} y={204} textAnchor="middle" fontSize={11} fill={tone(80, "black")}>sealed bids, one record</text>
                </g>
            );

        case "pipeline":
            return (
                <g>
                    {["Match", "Qualify", "Bid"].map((l, c) => (
                        <g key={l}>
                            <rect x={30 + c * 92} y={34} width={78} height={156} rx={10} fill={tone(c === 2 ? 20 : 8)} stroke={tone(40)} />
                            <text x={69 + c * 92} y={52} textAnchor="middle" fontSize={11} fontWeight={600} fill={tone(90, "black")}>{l}</text>
                        </g>
                    ))}
                    {[0, 1, 2].map((i) => (
                        <motion.g key={i} animate={s ? { x: i * 92 } : { x: [0, 0, 92, 92, 184, 184, 0] }}
                            transition={s ? { duration: 0 } : { duration: 7, delay: i * 0.5, repeat: Infinity, ease: "easeInOut", times: [0, 0.12, 0.3, 0.5, 0.68, 0.9, 1] }}>
                            <rect x={36} y={66 + i * 38} width={66} height={28} rx={7} fill="white" stroke={INK} strokeWidth={1.4} />
                            <circle cx={48} cy={80 + i * 38} r={5} fill={INK} />
                            <rect x={58} y={76 + i * 38} width={34} height={4} rx={2} fill={tone(45)} />
                            <rect x={58} y={83 + i * 38} width={22} height={4} rx={2} fill={tone(25)} />
                        </motion.g>
                    ))}
                </g>
            );

        case "expansion":
            return (
                <g>
                    {[0, 1].map((i) => (
                        <motion.circle key={i} cx={110} cy={118} r={20} fill="none" stroke={INK} strokeWidth={1.2}
                            animate={s ? { r: 40, opacity: 0.3 } : { r: [20, 120], opacity: [0.7, 0] }}
                            transition={s ? { duration: 0 } : { duration: 3.6, delay: i * 1.8, repeat: Infinity, ease: "easeOut" }} />
                    ))}
                    {[[196, 62], [258, 104], [226, 160], [160, 176], [268, 48]].map(([x, y], i) => (
                        <g key={i}>
                            <motion.line x1={110} y1={118} x2={x} y2={y} stroke={tone(60)} strokeWidth={1.2} strokeDasharray="4 4"
                                animate={s ? undefined : { opacity: [0, 1, 1, 0] }} transition={loop(s, i * 0.35, 4.5)} />
                            <motion.g style={{ transformOrigin: `${x}px ${y}px` }} animate={s ? undefined : { scale: [0, 1.15, 1, 1, 0] }} transition={loop(s, 0.4 + i * 0.35, 4.5)}>
                                <path d={`M${x} ${y + 12}c-9-9-12-14-12-19a12 12 0 0 1 24 0c0 5-3 10-12 19z`} fill={tone(70)} stroke={INK} />
                                <circle cx={x} cy={y - 7} r={4} fill="white" />
                            </motion.g>
                        </g>
                    ))}
                    <circle cx={110} cy={118} r={14} fill={INK} />
                    <circle cx={110} cy={118} r={5} fill="white" />
                </g>
            );

        case "verified":
            return (
                <g>
                    <g transform="translate(-48 0)">
                        <path d="M160 36L222 58V108C222 148 192 172 160 184C128 172 98 148 98 108V58Z" fill={tone(14)} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
                        <motion.path d="M132 108l20 20 38-42" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round"
                            initial={{ pathLength: 0 }} animate={s ? { pathLength: 1 } : { pathLength: [0, 1, 1, 0] }} transition={loop(s, 0.2, 4.5)} />
                    </g>
                    {["Identity", "Land title", "Mandate"].map((t, i) => (
                        <motion.g key={t} animate={s ? undefined : { opacity: [0.25, 1, 1, 0.25] }} transition={loop(s, 0.6 + i * 0.5, 4.5)}>
                            <circle cx={200} cy={80 + i * 36} r={9} fill={INK} />
                            <path d={`M${195.5} ${80 + i * 36}l3 3 5.5-6.5`} fill="none" stroke="white" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
                            <text x={216} y={84 + i * 36} fontSize={12} fontWeight={600} fill={tone(90, "black")}>{t}</text>
                        </motion.g>
                    ))}
                </g>
            );

        case "site-visit":
            return (
                <g>
                    <rect x={104} y={66} width={112} height={108} rx={4} fill="white" stroke={INK} strokeWidth={1.5} />
                    <path d="M96 66l64-26 64 26" fill="none" stroke={INK} strokeWidth={1.5} strokeLinejoin="round" />
                    {Array.from({ length: 12 }, (_, i) => (
                        <rect key={i} x={116 + (i % 4) * 25} y={78 + Math.floor(i / 4) * 30} width={15} height={18} rx={2} fill={tone(22)} stroke={tone(60)} />
                    ))}
                    <motion.rect x={100} width={120} height={14} fill={tone(35)} animate={s ? { y: 100 } : { y: [60, 160, 60] }} transition={loop(s, 0, 4.5)} />
                    {[[84, 44, 1, 1], [236, 44, -1, 1], [84, 188, 1, -1], [236, 188, -1, -1]].map(([x, y, dx, dy], i) => (
                        <path key={i} d={`M${x} ${y + dy * 16}V${y}H${x + dx * 16}`} fill="none" stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
                    ))}
                    <motion.circle cx={252} cy={30} r={4} fill={INK} animate={s ? undefined : { opacity: [1, 0.2, 1] }} transition={loop(s, 0, 1.4)} />
                    <text x={50} y={34} fontSize={11} fontWeight={600} fill={tone(90, "black")}>Virtual walkthrough</text>
                </g>
            );

        case "market":
            return (
                <g>
                    <line x1={36} y1={176} x2={290} y2={176} stroke={tone(60)} />
                    {[62, 88, 74, 110, 98, 130].map((h, i) => (
                        <motion.rect key={i} x={48 + i * 42} width={26} rx={4} fill={tone(22)}
                            initial={{ y: 176, height: 0 }} animate={s ? { y: 176 - h * 0.7, height: h * 0.7 } : { y: [176, 176 - h * 0.7, 176 - h * 0.7, 176], height: [0, h * 0.7, h * 0.7, 0] }}
                            transition={loop(s, i * 0.12, 5)} />
                    ))}
                    <motion.path d="M56 150L98 128L140 136L182 92L224 80L266 44" fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"
                        initial={{ pathLength: 0 }} animate={s ? { pathLength: 1 } : { pathLength: [0, 1, 1, 0] }} transition={loop(s, 0.3, 5)} />
                    <motion.circle cx={266} cy={44} r={7} fill={INK} animate={s ? undefined : { scale: [0, 0, 1, 1, 0], opacity: [0, 0, 1, 1, 0] }} style={{ transformOrigin: "266px 44px" }} transition={loop(s, 0.3, 5)} />
                </g>
            );

        case "network": {
            const nodes = Array.from({ length: 7 }, (_, i) => {
                const a = (Math.PI * 2 * i) / 7 - Math.PI / 2;
                return [160 + Math.cos(a) * 100, 110 + Math.sin(a) * 74] as const;
            });
            return (
                <g>
                    {nodes.map(([x, y], i) => (
                        <g key={i}>
                            <line x1={160} y1={110} x2={x} y2={y} stroke={tone(50)} strokeWidth={1.2} />
                            <circle cx={x} cy={y} r={10} fill="white" stroke={INK} strokeWidth={1.5} />
                            <circle cx={x} cy={y} r={3.5} fill={INK} />
                            <motion.circle r={3.5} fill={INK}
                                animate={s ? { cx: 160, cy: 110, opacity: 0 } : { cx: [160, x], cy: [110, y], opacity: [1, 0] }}
                                transition={s ? { duration: 0 } : { duration: 2.2, delay: i * 0.45, repeat: Infinity, ease: "easeOut" }} />
                        </g>
                    ))}
                    <circle cx={160} cy={110} r={20} fill={INK} />
                    <circle cx={160} cy={110} r={8} fill="white" />
                </g>
            );
        }

        case "leads":
            return (
                <g>
                    {[
                        { n: "120 flats", c: "78% consent", t: "6 months" },
                        { n: "86 flats", c: "64% consent", t: "9 months" },
                        { n: "210 flats", c: "91% consent", t: "3 months" },
                    ].map((r, i) => (
                        <g key={i}>
                            <rect x={32} y={36 + i * 52} width={256} height={42} rx={10} fill="white" stroke={tone(55)} />
                            <circle cx={56} cy={57 + i * 52} r={11} fill={tone(30)} />
                            <text x={76} y={54 + i * 52} fontSize={12} fontWeight={600} fill={tone(95, "black")}>{r.n}</text>
                            <text x={76} y={70 + i * 52} fontSize={10} fill={tone(75, "black")}>{r.c} · {r.t}</text>
                            <motion.g style={{ transformOrigin: `262px ${57 + i * 52}px` }} animate={s ? undefined : { scale: [0, 0, 1.15, 1, 1, 0] }} transition={loop(s, i * 0.7, 5)}>
                                <circle cx={262} cy={57 + i * 52} r={12} fill={INK} />
                                <path d={`M256 ${57 + i * 52}l4 4 8-9`} fill="none" stroke="white" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
                            </motion.g>
                        </g>
                    ))}
                </g>
            );

        case "credibility":
            return (
                <g>
                    <rect x={66} y={30} width={188} height={152} rx={14} fill="white" stroke={tone(60)} strokeWidth={1.5} />
                    <circle cx={104} cy={72} r={20} fill={tone(30)} />
                    <rect x={134} y={58} width={64} height={7} rx={3.5} fill={tone(50)} />
                    <rect x={134} y={74} width={44} height={5} rx={2.5} fill={tone(25)} />
                    <motion.g style={{ transformOrigin: "224px 72px" }} animate={s ? undefined : { scale: [0.9, 1.08, 0.9] }} transition={loop(s, 0, 3)}>
                        <circle cx={224} cy={72} r={16} fill={INK} />
                        <text x={224} y={76} textAnchor="middle" fontSize={10} fontWeight={700} fill="white">CDR</text>
                    </motion.g>
                    {[0, 1, 2, 3, 4].map((i) => (
                        <motion.polygon key={i} points={starPath(100 + i * 30, 124, 11, 4.5)} fill={INK} style={{ transformOrigin: `${100 + i * 30}px 124px` }}
                            animate={s ? undefined : { scale: [0, 1.2, 1, 1, 0] }} transition={loop(s, i * 0.2, 5)} />
                    ))}
                    <rect x={90} y={152} width={140} height={8} rx={4} fill={tone(18)} />
                    <motion.rect x={90} y={152} height={8} rx={4} fill={INK} initial={{ width: 0 }} animate={s ? { width: 120 } : { width: [0, 120, 120, 0] }} transition={loop(s, 0.4, 5)} />
                </g>
            );

        case "showcase":
            return (
                <g>
                    <defs><clipPath id="showcase-clip"><rect x={62} y={42} width={196} height={118} rx={8} /></clipPath></defs>
                    <rect x={54} y={34} width={212} height={134} rx={12} fill="white" stroke={INK} strokeWidth={1.8} />
                    <g clipPath="url(#showcase-clip)">
                        <motion.g animate={s ? { x: 0 } : { x: [0, 0, -204, -204, -408, -408, 0] }}
                            transition={s ? { duration: 0 } : { duration: 9, repeat: Infinity, ease: "easeInOut", times: [0, 0.2, 0.27, 0.5, 0.57, 0.9, 1] }}>
                            {[0, 1, 2].map((i) => (
                                <g key={i} transform={`translate(${62 + i * 204} 42)`}>
                                    <rect width={196} height={118} fill={tone(6 + i * 4)} />
                                    {[[24, 54, 38], [66, 30, 62], [110, 44, 48], [152, 62, 30]].map(([x, y, h], n) => (
                                        <rect key={n} x={x} y={118 - h - y + 30} width={30} height={h + 20} rx={3} fill={tone(30 + n * 12 + i * 6)} stroke={INK} />
                                    ))}
                                    <rect x={16} y={12} width={70} height={7} rx={3.5} fill={tone(70)} />
                                </g>
                            ))}
                        </motion.g>
                    </g>
                    <line x1={160} y1={168} x2={160} y2={190} stroke={INK} strokeWidth={2} />
                    <line x1={128} y1={192} x2={192} y2={192} stroke={INK} strokeWidth={2.5} strokeLinecap="round" />
                </g>
            );
    }
}

function Spotlight({ scene, s }: { scene: Scene; s: boolean }) {
    return (
        <div className="relative overflow-hidden rounded-2xl border" style={{ borderColor: tone(35), background: tone(5) }}>
            <div aria-hidden="true" className="absolute inset-0" style={{
                backgroundImage: `linear-gradient(${tone(10, "transparent")} 1px, transparent 1px), linear-gradient(90deg, ${tone(10, "transparent")} 1px, transparent 1px)`,
                backgroundSize: "24px 24px",
            }} />
            {["left-3 top-3 border-l-2 border-t-2 rounded-tl-md", "right-3 top-3 border-r-2 border-t-2 rounded-tr-md", "left-3 bottom-3 border-b-2 border-l-2 rounded-bl-md", "right-3 bottom-3 border-b-2 border-r-2 rounded-br-md"].map((c) => (
                <span key={c} aria-hidden="true" className={`absolute h-4 w-4 ${c}`} style={{ borderColor: tone(60) }} />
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

/* Drop-in replacement for CapabilityExplorer: same props */
export function DeveloperToolkit({ id, heading, lead, items }: { id?: string; heading: string; lead?: string; items: ToolkitItem[] }) {
    const tags = ["All", ...Array.from(new Set(items.map((i) => i.tag)))];
    const [tag, setTag] = useState("All");
    const [spot, setSpot] = useState(0);
    const reduce = !!useReducedMotion();
    const shown = items.filter((f) => tag === "All" || f.tag === tag);
    const active = spot % shown.length;
    const current = shown[active];

    /* Advances on its own; any click restarts the timer */
    useEffect(() => {
        if (reduce) return;
        const t = setTimeout(() => setSpot((v) => v + 1), CYCLE * 1000);
        return () => clearTimeout(t);
    }, [spot, tag, reduce]);

    return (
        <div id={id}>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">
                <div className="md:max-w-2xl">
                    <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{heading}</h2>
                    {lead && <p className="mt-3 leading-7">{lead}</p>}
                </div>
                <div role="tablist" aria-label="Filter tools" className="flex flex-wrap gap-2 md:max-w-md md:justify-end">
                    {tags.map((t) => (
                        <button key={t} type="button" role="tab" aria-selected={t === tag} onClick={() => { setTag(t); setSpot(0); }}
                            className="relative rounded-full border px-4 py-2 text-sm font-semibold" style={{ borderColor: tone(35) }}>
                            {t === tag && <motion.span layoutId={`${id ?? "toolkit"}-pill`} className="absolute inset-0 rounded-full" style={{ background: tone(25) }} />}
                            <span className="relative">{t}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-10 grid items-center gap-8 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-14">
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

                <div className="order-1 lg:order-2">
                    <Spotlight scene={current.scene} s={reduce} />
                    <div className="mt-5 flex items-center justify-between gap-4 text-sm">
                        <span className="rounded-full px-3 py-1 font-semibold" style={{ background: tone(18) }}>{current.tag}</span>
                        <span aria-live="off">{active + 1} of {shown.length}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
