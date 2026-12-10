"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Pause, Play } from "lucide-react";

type Stage = {
  short: string;
  title: string;
  copy: string;
  items: string[];
};

const STAGES: Stage[] = [
  {
    short: "Initiation",
    title: "Start your redevelopment journey.",
    copy: "Bring your society together and establish a clear foundation for redevelopment.",
    items: ["Society registration and profile setup", "Member communication and notifications", "Initial documentation and verification", "Redevelopment readiness assessment"],
  },
  {
    short: "Consultation",
    title: "Build the right foundation.",
    copy: "Connect with qualified consultants and make informed decisions at every step.",
    items: ["Appoint project consultants", "Manage member consent and voting", "Maintain society documents", "Ensure GR compliance"],
  },
  {
    short: "Tendering",
    title: "Discover and compare developers.",
    copy: "Run a transparent tendering process and evaluate developer proposals.",
    items: ["Publish redevelopment tenders", "Invite verified developers", "Compare technical and financial proposals", "Shortlist suitable developers"],
  },
  {
    short: "Appointment",
    title: "Make confident redevelopment decisions.",
    copy: "Complete the developer selection process with transparency and member participation.",
    items: ["Conduct developer appointment voting", "Track member consent", "Manage agreements and documentation", "Monitor project milestones"],
  },
  {
    short: "Completion",
    title: "Move towards your new beginning.",
    copy: "Keep track of construction progress, possession, and final conveyance.",
    items: ["Track construction updates", "Manage project communications", "Coordinate possession activities", "Complete conveyance documentation"],
  },
];

const DURATION = 4.5; // seconds per stage
const SMOOTH = [0.22, 1, 0.36, 1] as const; // gentle ease-out used for every move
const SPRING = { type: "spring", stiffness: 170, damping: 26, mass: 0.9 } as const;

/* Blue palette: the brand cyan plus a deep navy for contrast */
const palette = {
  "--lc-ink": "#0E1D49",
  "--lc-deep": "#16306B",
  "--lc-body": "#3A5183",
  "--lc-main": "var(--cw-cyan)",
  "--lc-bright": "color-mix(in srgb, var(--cw-cyan) 55%, white)",
  "--lc-line": "color-mix(in srgb, var(--cw-cyan) 35%, white)",
  "--lc-tint": "color-mix(in srgb, var(--cw-cyan) 14%, white)",
  "--lc-soft": "color-mix(in srgb, var(--cw-cyan) 7%, white)",
} as CSSProperties;

export default function RedevelopmentLifecycle() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovering, setHovering] = useState(false);
  const reduce = useReducedMotion();

  const running = !paused && !hovering && !reduce;
  const stage = STAGES[idx];

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % STAGES.length), DURATION * 1000);
    return () => clearTimeout(t);
  }, [idx, running]);

  const loop = (duration: number) => ({ duration, repeat: Infinity, ease: "easeInOut" as const });

  return (
    <section style={palette} className="relative w-full overflow-hidden bg-white py-12 text-[var(--lc-ink)] md:py-16">
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold leading-tight tracking-tight text-[var(--lc-ink)] md:text-4xl">
              From first enquiry to new-building conveyance.
            </h2>
            <p className="mt-3 max-w-2xl leading-7 text-[var(--lc-body)]">
              Enter at your society&apos;s current stage and keep every notice, tender, vote, and agreement in one portal.
            </p>
          </div>
          {!reduce && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[var(--lc-deep)] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[var(--lc-ink)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lc-main)] md:self-auto"
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
              {paused ? "Play loop" : "Pause loop"}
            </button>
          )}
        </div>

        <div
          className="mt-8 grid items-stretch gap-6 lg:grid-cols-[5fr_7fr]"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          {/* The building rises one floor per stage */}
          <div className="flex flex-col rounded-2xl border border-[var(--lc-line)] bg-white p-5">
            <div aria-hidden className="relative ml-auto h-20 w-4/5">
              <div className="absolute right-2 top-0 h-20 w-1.5 rounded-full bg-[var(--lc-main)]" />
              <div className="absolute right-0 top-2 h-1.5 w-3/4 rounded-full bg-[var(--lc-main)]" />
              <motion.div
                className="absolute right-[60%] top-3 flex origin-top flex-col items-center"
                animate={reduce ? undefined : { rotate: [-8, 8, -8] }}
                transition={loop(4)}
              >
                <span className="h-8 w-px bg-[var(--lc-deep)]" />
                <span className="h-5 w-10 rounded-sm bg-[var(--lc-deep)]" />
              </motion.div>
            </div>

            <div role="tablist" aria-label="Redevelopment stages" aria-orientation="vertical" className="mt-2 flex flex-1 flex-col-reverse gap-2">
              {STAGES.map((s, i) => {
                const active = i === idx;
                const built = i <= idx;
                return (
                  <motion.button
                    key={s.short}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls="lifecycle-panel"
                    onClick={() => setIdx(i)}
                    animate={{ x: active && !reduce ? 8 : 0 }}
                    whileHover={reduce ? undefined : { x: active ? 8 : 4 }}
                    transition={SPRING}
                    className={`relative flex min-h-14 flex-1 items-center justify-between overflow-hidden rounded-lg border-2 px-4 text-left transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--lc-deep)] ${
                      active
                        ? "border-[var(--lc-deep)] text-white"
                        : built
                          ? "border-[var(--lc-line)] bg-[var(--lc-tint)] text-[var(--lc-ink)]"
                          : "border-dashed border-[var(--lc-line)] bg-white text-[var(--lc-body)]"
                    }`}
                  >
                    {/* One navy fill slides from floor to floor instead of blinking on and off */}
                    {active && (
                      <motion.span
                        layoutId="lifecycle-fill"
                        aria-hidden
                        className="absolute inset-0 bg-[var(--lc-deep)]"
                        transition={reduce ? { duration: 0 } : SPRING}
                      />
                    )}

                    <span className="relative font-semibold">
                      {i + 1}. {s.short}
                    </span>
                    <span aria-hidden className="relative flex gap-1.5">
                      {[0, 1, 2, 3].map((w) => (
                        <motion.span
                          key={w}
                          className={`h-6 w-3.5 rounded-t-full transition-colors duration-500 ${
                            active ? "bg-[var(--lc-bright)]" : built ? "bg-[var(--lc-main)]" : "bg-[var(--lc-line)]/50"
                          }`}
                          animate={active && !reduce ? { opacity: [1, 0.35, 1] } : { opacity: 1 }}
                          transition={active ? { ...loop(2), delay: w * 0.25 } : { duration: 0.4 }}
                        />
                      ))}
                    </span>
                    {active && running && (
                      <motion.span
                        key={`bar-${idx}`}
                        aria-hidden
                        className="absolute bottom-0 left-0 h-1.5 w-full origin-left bg-[var(--lc-bright)]"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: DURATION, ease: "linear" }}
                      />
                    )}
                  </motion.button>
                );
              })}
            </div>
            <div className="mt-2 h-2 rounded-full bg-[var(--lc-deep)]" />
          </div>

          {/* Stage details */}
          <div className="min-h-[24rem] rounded-2xl border border-[var(--lc-line)] bg-[var(--lc-soft)] p-6 md:p-9">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={idx}
                id="lifecycle-panel"
                role="tabpanel"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={
                  reduce
                    ? { opacity: 0, transition: { duration: 0.22, ease: "easeIn" } }
                    : { opacity: 0, y: -10, transition: { duration: 0.22, ease: "easeIn" } }
                }
                transition={{ duration: 0.45, ease: SMOOTH }}
              >
                <span className="inline-flex rounded-full bg-[var(--lc-tint)] px-3 py-1 text-xs font-semibold text-[var(--lc-deep)]">
                  Stage {idx + 1} of {STAGES.length}
                </span>
                <h3 className="mt-4 text-2xl font-semibold tracking-tight text-[var(--lc-deep)] md:text-3xl">{stage.title}</h3>
                <p className="mt-3 leading-7 text-[var(--lc-body)]">{stage.copy}</p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {stage.items.map((item, i) => (
                    <motion.li
                      key={item}
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: SMOOTH, delay: 0.12 + i * 0.07 }}
                      className="flex items-center gap-3 rounded-xl border border-[var(--lc-line)] bg-white p-4"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--lc-deep)] text-white">
                        <Check size={16} strokeWidth={3} />
                      </span>
                      <span className="text-sm leading-6 md:text-base">{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
