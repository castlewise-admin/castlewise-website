"use client";

import * as React from "react";
import { EcosystemHub } from "./EcosystemHub";
import { ORBIT_ICONS } from "./OrbitIcons";
import {
  NODE_RADIUS,
  ORBIT_CX,
  ORBIT_CY,
  ORBIT_NODES,
  ORBIT_R,
  STAGE_H,
  STAGE_W,
} from "./data";
import "./EcosystemOrbit.css";

function buildTicks() {
  return Array.from({ length: 72 }, (_, i) => {
    const a = (i * 5 * Math.PI) / 180;
    const major = i % 6 === 0;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    return {
      x1: ORBIT_CX + cos * (major ? 260 : 264),
      y1: ORBIT_CY + sin * (major ? 260 : 264),
      x2: ORBIT_CX + cos * (major ? 274 : 268),
      y2: ORBIT_CY + sin * (major ? 274 : 268),
    };
  });
}

const TICKS = buildTicks();

export function EcosystemOrbit() {
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const nodeRefs = React.useRef<(HTMLButtonElement | null)[]>([]);
  const labRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const tipRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const midRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const spokeRefs = React.useRef<(SVGLineElement | null)[]>([]);
  const hoverRef = React.useRef(-1);

  const [ready, setReady] = React.useState(false);
  const [shown, setShown] = React.useState(false);
  const [narrow, setNarrow] = React.useState(false);
  const [hover, setHover] = React.useState(-1);

  React.useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    stage.querySelectorAll<SVGGeometryElement>(".eco-orbit__node svg *").forEach((el) => {
      let len = 60;
      try {
        len = Math.ceil(el.getTotalLength()) + 2;
      } catch {
        /* ignore */
      }
      el.style.setProperty("--l", String(len));
    });

    setReady(true);
    const t = window.setTimeout(() => setShown(true), 80);
    return () => window.clearTimeout(t);
  }, []);

  React.useEffect(() => {
    const wrap = wrapRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;

    const fit = () => {
      const w = wrap.clientWidth;
      const s = Math.min(1, w / 960);
      stage.style.transform = `translate(${88 * s}px, ${28 * s}px) scale(${s})`;
      wrap.style.height = `${680 * s}px`;
      setNarrow(s < 0.7);
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let ang = 0;
    let speed = 0;
    let last = performance.now();
    let auto = 0;
    let tAuto = 0;
    let outing = false;
    let raf = 0;
    let cancelled = false;

    const replay = () => {
      setShown(false);
      ang = 0;
      auto = 0;
      tAuto = 0;
      window.setTimeout(() => {
        if (!cancelled) setShown(true);
      }, 40);
    };

    const frame = (t: number) => {
      if (cancelled) return;
      const dt = Math.min(0.12, (t - last) / 1000);
      last = t;
      const target = reduce ? 0 : hoverRef.current > -1 ? 0 : 12;
      speed += (target - speed) * Math.min(1, dt * 2.6);
      ang += speed * dt;

      if (!reduce && !outing && ang >= 360) {
        outing = true;
        stageRef.current?.classList.add("is-out");
        window.setTimeout(() => {
          if (cancelled) return;
          stageRef.current?.classList.remove("is-out");
          outing = false;
          replay();
        }, 1000);
      }

      tAuto += dt;
      if (tAuto > 2.8) {
        tAuto = 0;
        auto = (auto + 1) % ORBIT_NODES.length;
      }

      const act = hoverRef.current > -1 ? hoverRef.current : auto;

      ORBIT_NODES.forEach((o, i) => {
        const th = ((o.angle + ang) * Math.PI) / 180;
        const c = Math.cos(th);
        const s = Math.sin(th);
        const x = ORBIT_CX + ORBIT_R * c;
        const y = ORBIT_CY + ORBIT_R * s;
        const node = nodeRefs.current[i];
        const lab = labRefs.current[i];
        const tip = tipRefs.current[i];
        const mid = midRefs.current[i];
        const spoke = spokeRefs.current[i];

        if (node) {
          node.style.transform = `translate3d(${(x - NODE_RADIUS).toFixed(2)}px, ${(y - NODE_RADIUS).toFixed(2)}px, 0)`;
          node.classList.toggle("is-on", act === i);
        }

        if (lab) {
          const lx = x + c * (NODE_RADIUS + 32);
          const ly = y + s * (NODE_RADIUS + 14);
          lab.style.transform = `translate3d(${lx.toFixed(2)}px, ${ly.toFixed(2)}px, 0) translate(${(-(1 - c) / 2 * 100).toFixed(2)}%, ${(-(1 - s) / 2 * 100).toFixed(2)}%)`;
          lab.style.textAlign = c < -0.35 ? "right" : c > 0.35 ? "left" : "center";
          lab.classList.toggle("is-on", act === i);
        }

        if (tip) {
          tip.style.transform = `translate3d(${(x + c * (NODE_RADIUS + 11)).toFixed(2)}px, ${(y + s * (NODE_RADIUS + 11)).toFixed(2)}px, 0) scale(${act === i ? 1.5 : 1})`;
        }

        if (mid) {
          const m = ((o.angle + 36 + ang) * Math.PI) / 180;
          mid.style.transform = `translate3d(${(ORBIT_CX + ORBIT_R * Math.cos(m)).toFixed(2)}px, ${(ORBIT_CY + ORBIT_R * Math.sin(m)).toFixed(2)}px, 0)`;
        }

        if (spoke) {
          spoke.setAttribute("x1", String(ORBIT_CX + 118 * c));
          spoke.setAttribute("y1", String(ORBIT_CY + 118 * s));
          spoke.setAttribute("x2", String(x - NODE_RADIUS * c));
          spoke.setAttribute("y2", String(y - NODE_RADIUS * s));
          spoke.style.opacity = act === i ? "0.9" : "0.3";
        }
      });

      raf = requestAnimationFrame(frame);
    };

    raf = requestAnimationFrame(frame);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  const setHoverIndex = (i: number) => {
    hoverRef.current = i;
    setHover(i);
  };

  return (
    <div
      className={`eco-orbit${narrow ? " is-narrow" : ""}${ready ? " is-ready" : ""} mt-16 pr-8`}
      ref={wrapRef}
      aria-label="Castlewise ecosystem orbit"
    >
      <div
        className={`eco-orbit__stage${shown ? " is-go" : ""}`}
        ref={stageRef}
      >
        <svg
          className="eco-orbit__rings"
          viewBox={`0 0 ${STAGE_W} ${STAGE_H}`}
          width={STAGE_W}
          height={STAGE_H}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="eco-orbit-gc" x1="0" x2="1">
              <stop offset="0" stopColor="#f2a20c" stopOpacity="0" />
              <stop offset="1" stopColor="#f2a20c" />
            </linearGradient>
          </defs>
          <g className="eco-orbit__spin eco-orbit__spin--a1">
            {TICKS.map((tick, i) => (
              <line
                key={i}
                className="eco-orbit__tick"
                x1={tick.x1}
                y1={tick.y1}
                x2={tick.x2}
                y2={tick.y2}
              />
            ))}
          </g>
          <circle className="eco-orbit__soft" cx={ORBIT_CX} cy={ORBIT_CY} r="168" />
          <circle className="eco-orbit__ring" cx={ORBIT_CX} cy={ORBIT_CY} r="250" />
          <g className="eco-orbit__spin eco-orbit__spin--a2">
            <circle
              className="eco-orbit__comet"
              cx={ORBIT_CX}
              cy={ORBIT_CY}
              r="250"
            />
          </g>
          <g className="eco-orbit__spin eco-orbit__spin--a3">
            <circle
              className="eco-orbit__dash"
              cx={ORBIT_CX}
              cy={ORBIT_CY}
              r="205"
            />
          </g>
          <circle className="eco-orbit__amber" cx={ORBIT_CX} cy={ORBIT_CY} r="150" />
          <g className="eco-orbit__spin eco-orbit__spin--a4">
            <circle cx="530" cy="320" r="4" fill="#f2a20c" />
            <circle cx="230" cy="320" r="4" fill="#f2a20c" />
            <circle cx="380" cy="170" r="3" fill="#22b8e8" />
            <circle cx="380" cy="470" r="3" fill="#22b8e8" />
          </g>
          <circle className="eco-orbit__halo" cx={ORBIT_CX} cy={ORBIT_CY} r="150" />
          <circle
            className="eco-orbit__halo eco-orbit__halo--b"
            cx={ORBIT_CX}
            cy={ORBIT_CY}
            r="150"
          />
          <g>
            {ORBIT_NODES.map((node, i) => (
              <line
                key={`spoke-${node.key}`}
                ref={(el) => {
                  spokeRefs.current[i] = el;
                }}
                className="eco-orbit__spoke"
                x1={ORBIT_CX}
                y1={ORBIT_CY}
                x2={ORBIT_CX}
                y2={ORBIT_CY}
                style={{ animationDelay: `${i * 0.3}s` }}
              />
            ))}
          </g>
        </svg>

        <EcosystemHub />

        {ORBIT_NODES.map((node, i) => (
          <React.Fragment key={node.key}>
            <button
              type="button"
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              className={`eco-orbit__node${shown ? " is-show" : ""}`}
              aria-label={node.title}
              aria-pressed={hover === i}
              onPointerEnter={() => setHoverIndex(i)}
              onPointerLeave={() => setHoverIndex(-1)}
              onClick={() => setHoverIndex(hover === i ? -1 : i)}
            >
              <span className="eco-orbit__node-in">
                <svg viewBox="0 0 52 52" aria-hidden="true">
                  {ORBIT_ICONS[node.key]}
                </svg>
              </span>
            </button>

            <div
              ref={(el) => {
                labRefs.current[i] = el;
              }}
              className={`eco-orbit__lab${shown ? " is-show" : ""}`}
            >
              <b>{node.title}</b>
              <span>{node.description}</span>
            </div>

            <div
              ref={(el) => {
                tipRefs.current[i] = el;
              }}
              className={`eco-orbit__dot eco-orbit__ldot${shown ? " is-show" : ""}`}
              aria-hidden="true"
            />

            <div
              ref={(el) => {
                midRefs.current[i] = el;
              }}
              className={`eco-orbit__dot${shown ? " is-show" : ""}`}
              aria-hidden="true"
            />
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
