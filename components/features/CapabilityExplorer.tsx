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
import {
  CapabilityScene,
  type CapabilitySceneId,
} from "@/components/features/CapabilityScene";
import { CapabilityMicroIcon } from "@/components/features/CapabilityMicroIcon";
import { duration, easeOut, easeOutExpo } from "@/components/motion/tokens";

export type CapabilityItem = {
  icon: ComponentType<{
    size?: number;
    strokeWidth?: number;
    className?: string;
  }>;
  title: string;
  copy: string;
  tag?: string;
  scene: CapabilitySceneId;
};

type CapabilityExplorerProps = {
  heading: string;
  lead: string;
  items: CapabilityItem[];
  /** Unique prefix so layoutId indicators never collide across pages */
  id: string;
};

/** Viewport-heights of scroll runway per capability while pinned. */
const STEP_VH = 70;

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

function scrollWindowTo(top: number, instant: boolean) {
  const lenis = window.__cwLenis;

  if (lenis?.scrollTo) {
    lenis.scrollTo(top, { immediate: instant });
    return;
  }

  window.scrollTo({
    top,
    behavior: instant ? "auto" : "smooth",
  });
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
  const [pinned, setPinned] = useState(false);
  const moveFocus = useRef(false);
  const pinRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const lockTimer = useRef<number | null>(null);
  const inView = useInView(panelRef, { once: true, amount: 0.2 });

  const current = items[active] ?? items[0];
  const ActiveIcon = current.icon;
  const progress = (active + 1) / items.length;

  const { scrollYProgress } = useScroll({
    target: pinRef,
    // Pin when the sticky block reaches under the header — keep the top of the window in view
    offset: ["start 72px", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const inPin = value > 0.002 && value < 0.995;
    setPinned(inPin);

    if (!scrollMode || manualLock || items.length === 0) return;

    // Hold the first card at entry, last card at exit — avoid jumping straight to the bottom
    const clamped = Math.min(0.999, Math.max(0, value));
    const next = Math.min(
      items.length - 1,
      Math.max(0, Math.floor(clamped * items.length)),
    );
    setActive((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    if (!moveFocus.current) return;
    moveFocus.current = false;
    document.getElementById(`${id}-tab-${active}`)?.focus();
  }, [active, id]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const tab = document.getElementById(`${id}-tab-${active}`);
    if (!tab) return;
    const tabTop = tab.offsetTop;
    const tabBottom = tabTop + tab.offsetHeight;
    const viewTop = rail.scrollTop;
    const viewBottom = viewTop + rail.clientHeight;
    if (tabTop < viewTop + 8) {
      rail.scrollTo({ top: Math.max(0, tabTop - 12), behavior: reduce ? "auto" : "smooth" });
    } else if (tabBottom > viewBottom - 8) {
      rail.scrollTo({
        top: tabBottom - rail.clientHeight + 12,
        behavior: reduce ? "auto" : "smooth",
      });
    }
  }, [active, id, reduce]);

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

    scrollWindowTo(target, !!reduce);

    lockTimer.current = window.setTimeout(() => {
      setManualLock(false);
    }, reduce ? 50 : 850);
  };

  const shell = (
    <div
      ref={panelRef}
      className={`cw-cap-explorer__panel${pinned && scrollMode ? " is-pinned" : ""}`}
    >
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
          ref={railRef}
          className="cw-cap-explorer__rail"
          role="tablist"
          aria-label={heading}
          aria-orientation="vertical"
        >
          {items.map((item, index) => {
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
                  <CapabilityMicroIcon
                    scene={item.scene}
                    icon={item.icon}
                    size={17}
                    strokeWidth={1.9}
                    active={selected}
                  />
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
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={current.title}
              className="cw-cap-explorer__detail"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{
                type: "spring",
                duration: reduce ? 0.2 : 0.4,
                bounce: 0,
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
                  <CapabilityMicroIcon
                    scene={current.scene}
                    icon={ActiveIcon}
                    size={26}
                    strokeWidth={1.7}
                    active
                  />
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

              <CapabilityScene scene={current.scene} />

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

  const head = (
    <div className="cw-cap-explorer__head">
      <h2>{heading}</h2>
      <p>{lead}</p>
      {scrollMode ? (
        <p className="cw-cap-explorer__scroll-hint">
          Scroll to move through the toolkit — or click any capability.
        </p>
      ) : null}
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      {scrollMode ? (
        <div
          ref={pinRef}
          className="cw-cap-scroll"
          style={{ height: `${Math.max(items.length * STEP_VH, 180)}vh` }}
        >
          <div className="cw-cap-sticky">
            <div className="cw-cap-explorer">
              {head}
              {shell}
            </div>
          </div>
        </div>
      ) : (
        <div ref={pinRef} className="cw-cap-explorer">
          {head}
          {shell}
        </div>
      )}
    </MotionConfig>
  );
}
