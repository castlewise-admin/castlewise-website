"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentType,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { duration, easeOut, easeOutExpo } from "@/components/motion/tokens";

export type CapabilityItem = {
  icon: ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
    "aria-hidden"?: boolean | "true" | "false";
  }>;
  title: string;
  copy: string;
  tag?: string;
};

type CapabilityExplorerProps = {
  heading: string;
  lead: string;
  items: CapabilityItem[];
  /** Unique prefix so layoutId indicators never collide across pages */
  id: string;
};

function useDesktopScrollMode(reduce: boolean | null) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduce) {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia("(min-width: 900px)");
    const sync = () => setEnabled(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [reduce]);

  return enabled;
}

export function CapabilityExplorer({
  heading,
  lead,
  items,
  id,
}: CapabilityExplorerProps) {
  const reduce = useReducedMotion();
  const scrollMode = useDesktopScrollMode(reduce);
  const reactId = useId();
  const [active, setActive] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const moveFocus = useRef(false);
  const pinRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lockTimer = useRef<number | null>(null);
  const inView = useInView(panelRef, { once: true, amount: 0.2 });

  const current = items[active] ?? items[0];
  const ActiveIcon = current.icon;
  const progress = (active + 1) / items.length;

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    if (!scrollMode || manualLock || items.length === 0) return;
    const next = Math.min(
      items.length - 1,
      Math.max(0, Math.floor(value * items.length - 0.0001)),
    );
    setActive((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    document.getElementById(`${id}-tab-${active}`)?.focus();
  }, [active, id]);

  useEffect(() => {
    return () => {
      if (lockTimer.current) window.clearTimeout(lockTimer.current);
    };
  }, []);

  const select = (index: number, fromKeyboard = false) => {
    setActive(index);
    if (fromKeyboard) moveFocus.current = true;

    if (!scrollMode || !pinRef.current) return;

    setManualLock(true);
    if (lockTimer.current) window.clearTimeout(lockTimer.current);

    const el = pinRef.current;
    const range = Math.max(1, el.offsetHeight - window.innerHeight);
    const absoluteTop = window.scrollY + el.getBoundingClientRect().top;
    const target =
      absoluteTop + ((index + 0.45) / items.length) * range;

    window.scrollTo({
      top: target,
      behavior: reduce ? "auto" : "smooth",
    });

    lockTimer.current = window.setTimeout(() => {
      setManualLock(false);
    }, reduce ? 50 : 700);
  };

  const shell = (
    <div ref={panelRef} className="cw-cap-explorer__panel">
      <div className="cw-cap-explorer__progress" aria-hidden="true">
        <motion.span
          className="cw-cap-explorer__progress-bar"
          animate={{ scaleX: progress }}
          transition={{ duration: duration.medium, ease: easeOut }}
          style={{ transformOrigin: "left center" }}
        />
      </div>

      <div className="cw-cap-explorer__shell">
        <div
          className="cw-cap-explorer__rail"
          role="tablist"
          aria-label={heading}
          aria-orientation="vertical"
        >
          {items.map((item, index) => {
            const Icon = item.icon;
            const selected = index === active;
            const tabId = `${id}-tab-${index}`;
            const panelId = `${id}-panel`;

            return (
              <motion.button
                key={item.title}
                type="button"
                role="tab"
                id={tabId}
                aria-selected={selected}
                aria-controls={panelId}
                tabIndex={selected ? 0 : -1}
                className={`cw-cap-explorer__tab${selected ? " is-active" : ""}`}
                onClick={() => select(index)}
                initial={reduce || !inView ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: duration.slow,
                  delay: reduce || !inView ? 0 : Math.min(index, 8) * 0.04,
                  ease: easeOutExpo,
                }}
                onKeyDown={(event) => {
                  const go = (next: number) => select(next, true);
                  if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                    event.preventDefault();
                    go((index + 1) % items.length);
                  } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                    event.preventDefault();
                    go((index - 1 + items.length) % items.length);
                  } else if (event.key === "Home") {
                    event.preventDefault();
                    go(0);
                  } else if (event.key === "End") {
                    event.preventDefault();
                    go(items.length - 1);
                  }
                }}
              >
                {selected && !reduce ? (
                  <motion.span
                    layoutId={`${id}-active-rail`}
                    className="cw-cap-explorer__tab-glow"
                    transition={{ type: "spring", duration: 0.4, bounce: 0 }}
                    aria-hidden="true"
                  />
                ) : selected ? (
                  <span className="cw-cap-explorer__tab-glow" aria-hidden="true" />
                ) : null}

                <span className="cw-cap-explorer__tab-icon" aria-hidden="true">
                  <motion.span
                    animate={
                      selected && !reduce
                        ? { scale: [1, 1.08, 1] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.45, ease: easeOut }}
                    style={{ display: "grid", placeItems: "center" }}
                  >
                    <Icon size={17} strokeWidth={1.9} />
                  </motion.span>
                </span>
                <span className="cw-cap-explorer__tab-label">
                  <span className="cw-cap-explorer__tab-title">{item.title}</span>
                  {item.tag ? (
                    <span className="cw-cap-explorer__tab-tag">{item.tag}</span>
                  ) : null}
                </span>
              </motion.button>
            );
          })}
        </div>

        <div
          className="cw-cap-explorer__stage"
          role="tabpanel"
          id={`${id}-panel`}
          aria-labelledby={`${id}-tab-${active}`}
        >
          <div className="cw-cap-explorer__stage-mark" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.title}
                className="cw-cap-explorer__watermark"
                initial={reduce ? { opacity: 0.06 } : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 0.07, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                transition={{ duration: duration.medium, ease: easeOut }}
              >
                <ActiveIcon size={220} strokeWidth={1.1} />
              </motion.div>
            </AnimatePresence>
          </div>

          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={current.title}
              className="cw-cap-explorer__detail"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{
                duration: reduce ? duration.fast : duration.medium,
                ease: easeOutExpo,
              }}
            >
              <div className="cw-cap-explorer__detail-top">
                <div className="cw-cap-explorer__icon-wrap" aria-hidden="true">
                  <motion.span
                    className="cw-cap-explorer__icon-ring"
                    animate={
                      reduce
                        ? { scale: 1, opacity: 1 }
                        : { scale: [0.88, 1.04, 1], opacity: [0.35, 1, 1] }
                    }
                    transition={{ duration: 0.55, ease: easeOut }}
                  />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={current.title}
                      initial={
                        reduce
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.7, rotate: -8 }
                      }
                      animate={{ opacity: 1, scale: 1, rotate: 0 }}
                      exit={
                        reduce
                          ? { opacity: 0 }
                          : { opacity: 0, scale: 0.85, rotate: 6 }
                      }
                      transition={{
                        type: "spring",
                        duration: 0.45,
                        bounce: 0,
                      }}
                      style={{ display: "grid", placeItems: "center" }}
                    >
                      <ActiveIcon size={26} strokeWidth={1.7} />
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="cw-cap-explorer__index" aria-hidden="true">
                  {String(active + 1).padStart(2, "0")}
                  <span> / {String(items.length).padStart(2, "0")}</span>
                </span>
              </div>

              {current.tag ? (
                <span className="cw-cap-explorer__stage-tag">{current.tag}</span>
              ) : null}

              <h3>{current.title}</h3>
              <p>{current.copy}</p>

              <div className="cw-cap-explorer__pager" aria-hidden="true">
                {items.map((item, index) => (
                  <button
                    key={`${reactId}-${item.title}`}
                    type="button"
                    tabIndex={-1}
                    className={`cw-cap-explorer__dot${index === active ? " is-active" : ""}`}
                    onClick={() => select(index)}
                    aria-label={item.title}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="cw-cap-explorer">
        <div className="cw-cap-explorer__head">
          <h2>{heading}</h2>
          <p>{lead}</p>
          {scrollMode ? (
            <p className="cw-cap-explorer__scroll-hint">
              Scroll to move through the toolkit — or click any capability.
            </p>
          ) : null}
        </div>

        {scrollMode ? (
          <div
            ref={pinRef}
            className="cw-cap-scroll"
            style={{ height: `${Math.max(items.length * 38, 160)}vh` }}
          >
            <div className="cw-cap-sticky">{shell}</div>
          </div>
        ) : (
          <div ref={pinRef}>{shell}</div>
        )}
      </div>
    </MotionConfig>
  );
}
