"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
} from "react";
import {
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  FilePlus2,
  FilePenLine,
  IdCard,
  ListChecks,
  MailPlus,
  Megaphone,
  Pause,
  Play,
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

/** Exact Castlewise portal SOP sequence (society dashboard rail). */
const SOP_STEPS: SopStep[] = [
  {
    id: "registration",
    title: "Registration",
    status: "Completed",
    statusTone: "done",
    copy: "Society profile, committee roles, and flat directory are set up so every later step sits on a verified record.",
    icon: IdCard,
  },
  {
    id: "buy-plan",
    title: "Buy Plan",
    status: "Premium",
    statusTone: "plan",
    copy: "Pick the portal plan that matches your society size, developer reach, and intimation-notice allowance.",
    icon: FilePlus2,
  },
  {
    id: "listing",
    title: "Listing",
    status: "Completed",
    statusTone: "done",
    copy: "The society listing goes live with structured requirements — the starting point for governed tendering.",
    icon: ListChecks,
  },
  {
    id: "pre-tendering",
    title: "Pre-Tendering",
    status: "Completed",
    statusTone: "done",
    copy: "Diligence, readiness checks, and checklist sign-offs before any tender document is drafted.",
    icon: ClipboardCheck,
  },
  {
    id: "create-tender",
    title: "Create Tender",
    status: "Completed",
    statusTone: "done",
    copy: "Draft the RFP, evaluation matrix, and commercial terms so every developer sees the same brief.",
    icon: FilePenLine,
  },
  {
    id: "intimation-notice",
    title: "Intimation Notice",
    status: "Completed",
    statusTone: "done",
    copy: "Statutory intimation notices go out to Castlewise verified developers — logged, versioned, and auditable.",
    icon: MailPlus,
  },
  { 
    id: "float-tender",
    title: "Float Tender",
    status: "Completed",
    statusTone: "done",
    copy: "The tender is floated to Castlewise-verified developers on a level field — no leakage, no side channels.",
    icon: Megaphone,
  },
  {
    id: "voting",
    title: "Voting",
    status: "Completed",
    statusTone: "done",
    copy: "Encrypted, secured member e-Voting with live ≥67% GR-2026 quorum tracking on the appointment mandate.",
    icon: Vote,
  },
  {
    id: "developer-appointment",
    title: "Developer Appointment",
    status: "Completed",
    statusTone: "done",
    copy: "After the mandate passes, the selected developer is formally appointed with the decision on record.",
    icon: Building2,
  },
];

const springSnap = { type: "spring" as const, duration: 0.4, bounce: 0 };

/** How long each step stays open while the rail plays by itself.
    The toolbar progress bar creeps toward the next step over this time. */
const STEP_SECONDS = 4.5;

export function RedevelopmentSop() {
  const reduce = useReducedMotion();
  const reactId = useId();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true); // the person's own play/pause choice
  const [hovered, setHovered] = useState(false); // reading the rail or detail pauses it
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

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const card = document.getElementById(`${reactId}-step-${active}`);
    if (!card) return;

    const cardLeft = card.offsetLeft;
    const cardRight = cardLeft + card.offsetWidth;
    const viewLeft = rail.scrollLeft;
    const viewRight = viewLeft + rail.clientWidth;
    const pad = 28;

    if (cardLeft < viewLeft + pad) {
      rail.scrollTo({
        left: Math.max(0, cardLeft - pad),
        behavior: reduce ? "auto" : "smooth",
      });
    } else if (cardRight > viewRight - pad) {
      rail.scrollTo({
        left: cardRight - rail.clientWidth + pad,
        behavior: reduce ? "auto" : "smooth",
      });
    }
  }, [active, reactId, reduce]);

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
              Redevelopment SOP —{" "}
              <span style={{ color: "var(--cw-cyan)" }}>exactly as on the portal.</span>
            </h2>
            <p>
              The same nine governed checkpoints societies follow inside Castlewise —
              from registration to developer appointment — presented with clearer
              hierarchy and motion.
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
              role="tablist"
              aria-label="Redevelopment SOP steps"
              onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
              onPointerLeave={() => setHovered(false)}
            >
              <div className="cw-sop__track" aria-hidden="true" />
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
