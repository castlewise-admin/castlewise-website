"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
} from "react";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  FilePlus2,
  IdCard,
  Pause,
  Play,
  Users,
  Vote,
} from "lucide-react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { Reveal } from "@/components/motion";
import { duration, easeOut } from "@/components/motion/tokens";

type SopStep = {
  id: string;
  title: string;
  status: string;
  statusTone: "done" | "plan" | "next";
  copy: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
};

const SOP_STEPS: SopStep[] = [
  {
    id: "register",
    title: "Register",
    status: "Step 01",
    statusTone: "next",
    copy: "Create your society profile on Castlewise and set up the basic details needed to get started.",
    icon: IdCard,
  },
  {
    id: "add-members",
    title: "Add all members",
    status: "Step 02",
    statusTone: "next",
    copy: "Add every flat and society member so everyone can be included in updates, meetings, and decisions.",
    icon: Users,
  },
  {
    id: "meeting-module",
    title: "Start using meeting module",
    status: "Step 03",
    statusTone: "next",
    copy: "Use the meeting module to organise society meetings, share details, and keep members informed.",
    icon: CalendarDays,
  },
  {
    id: "redevelopment-consent",
    title: "Take redevelopment consent",
    status: "Step 04",
    statusTone: "next",
    copy: "Collect and track redevelopment consent from society members through the Castlewise platform.",
    icon: Vote,
  },
  {
    id: "plan-purchase",
    title: "Plan purchase to go ahead",
    status: "Step 05",
    statusTone: "next",
    copy: "Choose the suitable plan and move ahead with the next stage of your society's redevelopment journey.",
    icon: FilePlus2,
  },
];

const springSnap = { type: "spring" as const, duration: 0.4, bounce: 0 };
const STEP_SECONDS = 4.5;

export function RedevelopmentSop() {
  const reduce = useReducedMotion();
  const reactId = useId();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const railRef = useRef<HTMLDivElement>(null);
  const inView = useInView(railRef, { margin: "-15% 0px -15% 0px" });
  const current = SOP_STEPS[active] ?? SOP_STEPS[0];
  const ActiveIcon = current.icon;

  /* Autoplay: advance every few seconds, loop at the end, and only run
     while the rail is on screen, not hovered, and not paused. Any manual
     change of `active` restarts the timer because it is a dependency. */
  const running = playing && !hovered && inView && !reduce;

  useEffect(() => {
    if (!running) return;
    const id = setTimeout(
      () => setActive((a) => (a + 1) % SOP_STEPS.length),
      STEP_SECONDS * 1000,
    );
    return () => clearTimeout(id);
  }, [active, running]);

  const go = (next: number) => {
    setActive(Math.max(0, Math.min(SOP_STEPS.length - 1, next)));
  };

  return (
    <MotionConfig reducedMotion="user">
      <section className="cw-section cw-sop">
        <div className="wrap">
          <Reveal className="cw-sop__head">
            <span className="cw-eyebrow">
              <span className="cw-eyebrow-dot" aria-hidden="true" />
              Portal SOP
            </span>
            <h2>
              Get started with Castlewise —{" "}
              <span style={{ color: "var(--cw-cyan)" }}>five simple steps.</span>
            </h2>
            <p>
              Follow these five steps to register your society, bring members together,
              manage meetings, collect redevelopment consent, and move ahead with a plan.
            </p>
          </Reveal>

          <Reveal className="cw-sop__shell" delay={0.06}>
            <div className="cw-sop__toolbar">
              <div className="cw-sop__progress" aria-hidden="true">
                <motion.span
                  className="cw-sop__progress-bar"
                  animate={{
                    scaleX: running
                      ? [
                        (active + 1) / SOP_STEPS.length,
                        Math.min(1, (active + 2) / SOP_STEPS.length),
                      ]
                      : (active + 1) / SOP_STEPS.length,
                  }}
                  transition={
                    running
                      ? { duration: STEP_SECONDS, ease: "linear" }
                      : { duration: duration.medium, ease: easeOut }
                  }
                  style={{ transformOrigin: "left center" }}
                />
              </div>
              <span className="cw-sop__count">
                {String(active + 1).padStart(2, "0")}
                <span> / {String(SOP_STEPS.length).padStart(2, "0")}</span>
              </span>
              <div className="cw-sop__nav">
                {!reduce && (
                  <button
                    type="button"
                    className="cw-sop__nav-btn"
                    aria-label={playing ? "Pause automatic playback" : "Play automatically"}
                    aria-pressed={!playing}
                    onClick={() => setPlaying((v) => !v)}
                  >
                    {playing ? (
                      <Pause size={16} strokeWidth={2.2} aria-hidden="true" />
                    ) : (
                      <Play size={16} strokeWidth={2.2} aria-hidden="true" />
                    )}
                  </button>
                )}
                <button
                  type="button"
                  className="cw-sop__nav-btn"
                  aria-label="Previous SOP step"
                  disabled={active === 0}
                  onPointerDown={() => go(active - 1)}
                >
                  <ChevronLeft size={18} strokeWidth={2.2} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="cw-sop__nav-btn"
                  aria-label="Next SOP step"
                  disabled={active === SOP_STEPS.length - 1}
                  onPointerDown={() => go(active + 1)}
                >
                  <ChevronRight size={18} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              ref={railRef}
              className="cw-sop__rail"
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                alignItems: "stretch",
                gap: "clamp(12px, 2vw, 24px)",
                width: "100%",
                overflow: "visible",
                padding: "12px 0",
              }}
              role="tablist"
              aria-label="Redevelopment SOP steps"
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
              onPointerLeave={() => setHovered(false)}
            >
              {SOP_STEPS.map((step, index) => {
                const Icon = step.icon;
                const selected = index === active;
                const passed = index < active;

                return (
                  <motion.button
                    key={step.id}
                    type="button"
                    role="tab"
                    id={`${reactId}-step-${index}`}
                    aria-selected={selected}
                    aria-controls={`${reactId}-panel`}
                    tabIndex={selected ? 0 : -1}
                    className={[
                      "cw-sop__card",
                      selected ? "is-active" : "",
                      passed ? "is-passed" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    style={{
                      position: "relative",
                      flex: "1 1 160px",
                      width: "100%",
                      maxWidth: "200px",
                      minWidth: 0,
                    }}
                    onPointerDown={() => setActive(index)}
                    onKeyDown={(event) => {
                      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                        event.preventDefault();
                        go(index + 1);
                      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                        event.preventDefault();
                        go(index - 1);
                      } else if (event.key === "Home") {
                        event.preventDefault();
                        go(0);
                      } else if (event.key === "End") {
                        event.preventDefault();
                        go(SOP_STEPS.length - 1);
                      }
                    }}
                    whileTap={reduce ? undefined : { scale: 0.97 }}
                    transition={springSnap}
                  >
                    {selected && !reduce ? (
                      <motion.span
                        layoutId={`${reactId}-sop-glow`}
                        className="cw-sop__card-glow"
                        transition={springSnap}
                        aria-hidden="true"
                      />
                    ) : selected ? (
                      <span className="cw-sop__card-glow" aria-hidden="true" />
                    ) : null}

                    <span className="cw-sop__badge" aria-hidden="true">
                      <Check size={12} strokeWidth={3} />
                    </span>

                    <span className="cw-sop__icon" aria-hidden="true">
                      <Icon size={26} strokeWidth={1.7} />
                    </span>

                    <span className="cw-sop__label">
                      <strong>{step.title}</strong>
                      <em className={`cw-sop__status cw-sop__status--${step.statusTone}`}>
                        {step.status}
                      </em>
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <div
              className="cw-sop__detail"
              role="tabpanel"
              id={`${reactId}-panel`}
              aria-labelledby={`${reactId}-step-${active}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
              onPointerLeave={() => setHovered(false)}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  className="cw-sop__detail-inner"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={
                    reduce
                      ? { duration: duration.fast }
                      : { type: "spring", duration: 0.35, bounce: 0 }
                  }
                >
                  <span className="cw-sop__detail-icon" aria-hidden="true">
                    <ActiveIcon size={22} strokeWidth={1.75} />
                  </span>
                  <div className="cw-sop__detail-copy">
                    <div className="cw-sop__detail-top">
                      <h3>{current.title}</h3>
                      <span className={`cw-sop__status cw-sop__status--${current.statusTone}`}>
                        {current.status}
                      </span>
                    </div>
                    <p>{current.copy}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </section>
    </MotionConfig>
  );
}
