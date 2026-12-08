"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { BadgeCheck, FileSignature, MapPin, Presentation, Star } from "lucide-react";
import { CountUp } from "@/components/motion/count-up";
import { duration, easeOut } from "@/components/motion/tokens";

const BEATS = [
  {
    id: "verify",
    title: "CDR profile verified",
    copy: "RERA, financials and handover history locked before you see a tender.",
    icon: BadgeCheck,
  },
  {
    id: "match",
    title: "Matched opportunity",
    copy: "Society dossier pre-qualified — consent status, flat count, land potential.",
    icon: MapPin,
  },
  {
    id: "bid",
    title: "Leakage-free bid room",
    copy: "Identical RFP pack for every developer. Clarifications stay on the record.",
    icon: FileSignature,
  },
  {
    id: "present",
    title: "Present & get selected",
    copy: "Showcase delivery record inside the society tender room with CDR in view.",
    icon: Presentation,
  },
];

export function DeveloperPipelineVisual() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setActive((v) => (v + 1) % BEATS.length);
    }, 3000);
    return () => window.clearInterval(id);
  }, [reduce]);

  const beat = BEATS[active];
  const Icon = beat.icon;

  return (
    <div className="cw-feature-stage cw-feature-stage--navy">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[0.76rem] font-semibold text-[#7DD3FC]">
            <Star size={13} aria-hidden="true" />
            Developer credibility loop
          </div>
          <h3 className="text-[1.55rem] text-white">Win on verified merit</h3>
          <p className="mt-2 max-w-[38ch] text-[0.95rem] leading-relaxed text-white/72">
            Every pursuit starts with a checked society dossier — and every delivery compounds your CastleWise Developer Rating.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3">
            {[
              { value: 200, suffix: "+", label: "Verified societies" },
              { value: 500, suffix: "+", label: "Tenders tracked" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[14px] border border-white/10 bg-white/5 px-4 py-3.5"
              >
                <strong className="block font-[family-name:var(--font-display)] text-[1.65rem] tabular-nums text-white">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </strong>
                <span className="mt-1 block text-[0.75rem] font-medium text-white/60">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="cw-pipeline-track">
            {BEATS.map((item, i) => {
              const StepIcon = item.icon;
              const isActive = i === active;
              const isDone = i < active;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-3 rounded-[14px] border px-4 py-3.5 text-left transition-[background-color,border-color,transform] duration-200 ${
                    isActive
                      ? "border-[rgba(125,211,252,0.45)] bg-white/10"
                      : "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                  }`}
                >
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-[10px] ${
                      isActive || isDone ? "bg-[#1692C4] text-white" : "bg-white/10 text-white/70"
                    }`}
                    aria-hidden="true"
                  >
                    <StepIcon size={16} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.9rem] font-semibold text-white">{item.title}</span>
                    <span className="block truncate text-[0.78rem] text-white/55">{item.copy}</span>
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full ${isActive ? "bg-[#7DD3FC]" : "bg-white/20"}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={beat.id}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: duration.normal, ease: easeOut }}
              className="mt-4 flex items-center gap-3 rounded-[14px] border border-white/12 bg-[#0a1436]/80 px-4 py-3.5"
            >
              <Icon size={18} className="text-[#7DD3FC]" aria-hidden="true" />
              <p className="text-[0.9rem] text-white/85">
                <strong className="font-semibold text-white">{beat.title}.</strong> {beat.copy}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
