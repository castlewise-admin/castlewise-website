"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, FileText, UserPlus, Users, Vote } from "lucide-react";
import { duration, easeOut } from "@/components/motion/tokens";

const STEPS = [
  {
    id: "register",
    label: "Register society",
    icon: UserPlus,
    detail: "Committee roles set · flat directory opened",
  },
  {
    id: "members",
    label: "Onboard members",
    icon: Users,
    detail: "OTP-verified contacts across wings",
  },
  {
    id: "consent",
    label: "Collect consent",
    icon: Vote,
    detail: "Live ≥51% GR-2026 quorum tracking",
  },
  {
    id: "docs",
    label: "Lock the record",
    icon: FileText,
    detail: "Notices & resolutions in the vault",
  },
];

export function SocietyLifecycleVisual() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => {
      setActive((v) => (v + 1) % STEPS.length);
    }, 2800);
    return () => window.clearInterval(id);
  }, [reduce]);

  const step = STEPS[active];
  const Icon = step.icon;
  const progress = ((active + 1) / STEPS.length) * 100;

  return (
    <div className="cw-feature-stage">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h3 className="text-[1.35rem]">Society onboarding to mandate</h3>
          <p className="mt-1.5 max-w-[40ch] text-[0.94rem] text-[var(--cw-body)]">
            A governed sequence every committee can defend — members see the same status at every step.
          </p>
        </div>
        <span className="rounded-full bg-[var(--cw-cyan-soft)] px-3 py-1.5 text-[0.76rem] font-semibold text-[var(--cw-cyan)]">
          Illustrative workflow
        </span>
      </div>

      <div className="relative mb-6 h-1.5 overflow-hidden rounded-full bg-[var(--cw-recess)]">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-[var(--cw-cyan)]"
          animate={{ width: `${progress}%` }}
          transition={{ duration: duration.medium, ease: easeOut }}
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((s, i) => {
          const StepIcon = s.icon;
          const isActive = i === active;
          const isDone = i < active;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setActive(i)}
              className={`cw-pipeline-step text-left ${isActive ? "is-active" : ""} ${isDone ? "is-done" : ""}`}
            >
              <span className="cw-pipeline-dot" aria-hidden="true" />
              <span>
                <span className="block text-[0.86rem] font-semibold text-[var(--cw-ink)]">{s.label}</span>
              </span>
              <StepIcon size={15} className="text-[var(--cw-cyan)]" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <div className="mt-5 overflow-hidden rounded-[16px] border border-[var(--cw-border)] bg-[var(--cw-ground)] p-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step.id}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: duration.normal, ease: easeOut }}
            className="flex items-start gap-4"
          >
            <span className="grid h-11 w-11 place-items-center rounded-[12px] bg-[var(--cw-ink)] text-white">
              <Icon size={20} aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[var(--cw-ink)]">{step.label}</p>
              <p className="mt-1 text-[0.92rem] text-[var(--cw-body)]">{step.detail}</p>
              <ul className="mt-3 space-y-1.5">
                {["Committee can export the audit trail", "Members notified in the same moment"].map((line) => (
                  <li key={line} className="flex items-center gap-2 text-[0.84rem] text-[var(--cw-ink)]">
                    <Check size={14} className="text-[var(--cw-emerald)]" strokeWidth={2.6} aria-hidden="true" />
                    {line}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
