"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Bell,
  Building2,
  CalendarClock,
  Check,
  FileCheck2,
  FileLock2,
  Landmark,
  MessageSquareText,
  Scale,
  ShieldCheck,
  Users,
  Vote,
} from "lucide-react";
import { BorderBeam } from "@/components/motion/border-beam";
import { CountUp } from "@/components/motion/count-up";
import { duration, easeOut, springSnappy } from "@/components/motion/tokens";

type Audience = "society" | "developer";

type Progress = { label: string; value: number; display: string; marker?: { at: number; label: string } };
type Activity = { icon: ReactNode; text: string; time: string };

const content: Record<
  Audience,
  {
    verify: {
      title: string;
      body: string;
      profile: string;
      reviewer: string;
      checks: string[];
      score: { label: string; display: string; value: number };
    };
    progress: { title: string; body: string; rows: Progress[] };
    members: { title: string; body: string; status: string; feed: Activity[] };
    stat: { value: number; suffix: string; label: string; hint: string };
    vault: { title: string; body: string; files: { name: string; meta: string }[] };
    cta: { href: string; label: string };
  }
> = {
  society: {
    verify: {
      title: "Only verified developers can bid",
      body: "Track record, financials and past delivery are checked before a developer ever reaches your society.",
      profile: "Developer profile",
      reviewer: "Reviewed by CastleWise",
      checks: ["RERA registration", "Financial statements", "Past project delivery", "Legal and title checks"],
      score: { label: "CastleWise rating", display: "4.6 / 5", value: 92 },
    },
    progress: {
      title: "A process the committee can defend",
      body: "GR-compliant steps, open tenders and side-by-side offers at every stage.",
      rows: [
        { label: "Member consent", value: 82, display: "82%", marker: { at: 51, label: "51% quorum" } },
        { label: "Documents verified", value: 100, display: "12 of 12" },
        { label: "Developer offers compared", value: 100, display: "5 of 5" },
      ],
    },
    members: {
      title: "Every member stays informed",
      body: "The same updates for everyone, and voting from anywhere with an OTP.",
      status: "All members notified",
      feed: [
        { icon: <Bell size={16} />, text: "Offer comparison shared with members", time: "Today" },
        { icon: <CalendarClock size={16} />, text: "E-vote opens Friday at 6 PM", time: "Scheduled" },
      ],
    },
    stat: {
      value: 82,
      suffix: "%",
      label: "Live consent mandate",
      hint: "Crossing the GR-2026 51% quorum",
    },
    vault: {
      title: "Versioned document vault",
      body: "Agreements, NOCs and sanction letters with maker-checker controls.",
      files: [
        { name: "Development Agreement draft", meta: "v3 · Maker-checker" },
        { name: "79A statutory notice", meta: "Signed · Shared" },
        { name: "Offer comparison matrix", meta: "5 bids · Open" },
      ],
    },
    cta: { href: "/for-society", label: "See all society features" },
  },
  developer: {
    verify: {
      title: "Bid on verified society tenders",
      body: "Every society on the portal has its registration, resolution and title records checked before a tender goes live.",
      profile: "Society profile",
      reviewer: "Mandate confirmed by CastleWise",
      checks: ["Society registration", "General body resolution", "Title and conveyance records", "Member carpet area data"],
      score: { label: "Document completeness", display: "96%", value: 96 },
    },
    progress: {
      title: "A fair, structured bidding process",
      body: "Every developer receives the same requirements, deadlines and evaluation criteria.",
      rows: [
        { label: "Profile verification", value: 100, display: "Complete" },
        { label: "Bid documents uploaded", value: 75, display: "6 of 8" },
        { label: "Pre-bid queries answered", value: 100, display: "4 of 4" },
      ],
    },
    members: {
      title: "A direct line to the committee",
      body: "Ask questions, get answers and follow tender updates in one place, with no middlemen.",
      status: "Tender open",
      feed: [
        { icon: <FileCheck2 size={16} />, text: "New tender published by a verified society", time: "Today" },
        { icon: <MessageSquareText size={16} />, text: "Committee answered your pre-bid query", time: "Yesterday" },
      ],
    },
    stat: {
      value: 96,
      suffix: "%",
      label: "Society dossier ready",
      hint: "Title, resolution and carpet data verified",
    },
    vault: {
      title: "Tender room documents",
      body: "Shared requirements pack — identical for every bidder.",
      files: [
        { name: "RFP & evaluation matrix", meta: "Locked · Identical" },
        { name: "Site constraints pack", meta: "Plans · Photos" },
        { name: "Pre-bid Q&A log", meta: "4 answers · Public" },
      ],
    },
    cta: { href: "/for-developer", label: "Explore developer opportunities" },
  },
};

const cardClass =
  "group relative overflow-hidden rounded-[18px] bg-[var(--cw-surface)] p-6 shadow-[var(--cw-shadow-card)] transition-[transform,box-shadow] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] sm:p-7 hover:-translate-y-[3px] hover:shadow-[var(--cw-shadow-hover)]";

const panelClass = "rounded-[14px] border border-[var(--cw-border)] bg-[var(--cw-ground)]";

function CardHeader({ icon, title, body }: { icon: ReactNode; title: string; body: string }) {
  return (
    <div className="flex flex-col items-start gap-4 sm:flex-row">
      <span
        aria-hidden="true"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--cw-cyan-soft)] text-[var(--cw-cyan)] transition-transform duration-200 group-hover:scale-105"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <h3>{title}</h3>
        <p className="mt-1.5 max-w-[46ch] text-[0.94rem] leading-relaxed text-[var(--cw-body)]">{body}</p>
      </div>
    </div>
  );
}

function Swap({ id, children, className = "" }: { id: string; children: ReactNode; className?: string }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={id}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: duration.normal, ease: easeOut }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

function Bar({ value, delay = 0, tone = "cyan" }: { value: number; delay?: number; tone?: "cyan" | "emerald" }) {
  return (
    <motion.span
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: value / 100 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 1.1, delay, ease: easeOut }}
      className={`absolute inset-0 origin-left rounded-full ${
        tone === "emerald" ? "bg-[var(--cw-emerald)]" : "bg-[var(--cw-cyan)]"
      }`}
    />
  );
}

function ProgressRow({ row, delay }: { row: Progress; delay: number }) {
  const complete = row.value === 100;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3 text-[0.85rem]">
        <span className="text-[var(--cw-body)]">{row.label}</span>
        <span className="font-semibold tabular-nums text-[var(--cw-ink)]">{row.display}</span>
      </div>
      <div className="relative h-1.5 rounded-full bg-[var(--cw-recess)]">
        <Bar value={row.value} delay={delay} tone={complete ? "emerald" : "cyan"} />
        {row.marker && (
          <span
            className="absolute -top-1 bottom-[-4px] w-px bg-[var(--cw-ink)]/40"
            style={{ left: `${row.marker.at}%` }}
            aria-hidden="true"
          />
        )}
      </div>
      {row.marker && (
        <div className="relative mt-1.5 h-4 text-[0.72rem] text-[var(--cw-muted)]">
          <span className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${row.marker.at}%` }}>
            {row.marker.label}
          </span>
        </div>
      )}
    </div>
  );
}

function AvatarStack() {
  const people = ["AK", "RS", "MP", "NJ"];
  return (
    <div className="flex -space-x-2" aria-label="28 members connected">
      {people.map((person, i) => (
        <motion.span
          key={person}
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 * i, duration: duration.medium, ease: easeOut }}
          className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--cw-surface)] bg-[var(--cw-subtle)] text-[0.68rem] font-semibold text-[var(--cw-ink)] transition-transform duration-200 hover:-translate-y-0.5 hover:z-10"
        >
          {person}
        </motion.span>
      ))}
      <span
        aria-hidden="true"
        className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--cw-surface)] bg-[var(--cw-ink)] text-[0.66rem] font-semibold tabular-nums text-white"
      >
        +24
      </span>
    </div>
  );
}

function GlowFollow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`relative ${className}`}>{children}</div>;
}

const reveal = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.07, ease: easeOut },
  }),
};

export function CastlewiseBento() {
  const [audience, setAudience] = useState<Audience>("society");
  const c = content[audience];
  const reduce = useReducedMotion();

  const options: { id: Audience; label: string; icon: ReactNode }[] = [
    { id: "society", label: "For societies", icon: <Building2 size={16} aria-hidden="true" /> },
    { id: "developer", label: "For developers", icon: <Landmark size={16} aria-hidden="true" /> },
  ];

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="portal"
        aria-labelledby="portal-heading"
        className="cw-section border-t border-[var(--cw-border)] font-[family-name:var(--font-body)] text-[var(--cw-ink)]"
      >
        <div className="wrap">
          <header className="mb-10 grid gap-6 lg:mb-12 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-12">
            <div>
              <p className="cw-eyebrow">
                <span className="cw-eyebrow-dot" aria-hidden="true" />
                The CastleWise portal
              </p>
              <h2 id="portal-heading">
                Your whole redevelopment,
                <span className="block text-[var(--cw-ink-soft)]">in one place.</span>
              </h2>
            </div>

            <div className="lg:pb-1">
              <p className="max-w-[44ch] text-[1.03rem] leading-relaxed text-[var(--cw-body)]">
                Tenders, verification, member voting and documents share one record, so the committee,
                members and developers all see the same thing.
              </p>

              <div
                role="group"
                aria-label="Show features for"
                className="mt-5 inline-flex rounded-full border border-[var(--cw-border)] bg-[var(--cw-subtle)] p-1"
              >
                {options.map((option) => {
                  const active = audience === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAudience(option.id)}
                      className={`relative flex min-h-[40px] items-center gap-2 rounded-full px-4 text-[0.88rem] font-semibold transition-colors duration-200 sm:px-5 ${
                        active ? "text-white" : "text-[var(--cw-body)] hover:text-[var(--cw-ink)]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="portal-audience-pill"
                          className="absolute inset-0 rounded-full bg-[var(--cw-ink)] shadow-[var(--cw-shadow-pill)]"
                          transition={springSnappy}
                        />
                      )}
                      <span className="relative flex items-center gap-2">
                        {option.icon}
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </header>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto_auto]">
            {/* Verification — hero tile */}
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.15 }}
              custom={0}
              className={`${cardClass} flex flex-col lg:col-span-7 lg:row-span-2`}
            >
              <BorderBeam className="absolute inset-0 rounded-[18px]" durationSec={10} size={160} />
              <GlowFollow className="relative z-[1] flex flex-1 flex-col">
                <Swap id={`verify-head-${audience}`}>
                  <CardHeader icon={<ShieldCheck size={20} />} title={c.verify.title} body={c.verify.body} />
                </Swap>

                <div className={`${panelClass} mt-7 flex flex-1 flex-col`}>
                  <Swap id={`verify-panel-${audience}`} className="flex flex-1 flex-col">
                    <div className="flex items-center justify-between gap-3 border-b border-[var(--cw-border)] px-5 py-4">
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          aria-hidden="true"
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] bg-[var(--cw-ink)] text-white"
                        >
                          {audience === "society" ? <Building2 size={19} /> : <Landmark size={19} />}
                        </span>
                        <div>
                          <p className="text-[0.92rem] font-semibold text-[var(--cw-ink)]">{c.verify.profile}</p>
                          <p className="text-[0.78rem] text-[var(--cw-muted)]">{c.verify.reviewer}</p>
                        </div>
                      </div>
                      <motion.span
                        key={`verified-${audience}`}
                        initial={reduce ? false : { scale: 0.92, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--cw-emerald-soft)] px-3 py-1.5 text-[0.76rem] font-semibold text-[var(--cw-emerald)]"
                      >
                        <Check size={14} strokeWidth={2.75} aria-hidden="true" />
                        Verified
                      </motion.span>
                    </div>

                    <ul className="flex flex-1 flex-col divide-y divide-[var(--cw-border)] px-5">
                      {c.verify.checks.map((item, i) => (
                        <motion.li
                          key={item}
                          initial={reduce ? false : { opacity: 0, x: -6 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.05 * i, duration: duration.medium, ease: easeOut }}
                          className="flex min-h-[50px] flex-1 items-center justify-between gap-3"
                        >
                          <span className="text-[0.9rem] text-[var(--cw-ink)]">{item}</span>
                          <span className="inline-flex items-center gap-1.5 text-[0.8rem] font-medium text-[var(--cw-emerald)]">
                            <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                            Checked
                          </span>
                        </motion.li>
                      ))}
                    </ul>

                    <div className="border-t border-[var(--cw-border)] px-5 py-5">
                      <div className="mb-2.5 flex items-baseline justify-between gap-3">
                        <span className="text-[0.85rem] text-[var(--cw-body)]">{c.verify.score.label}</span>
                        <span className="font-[family-name:var(--font-display)] text-[1rem] font-bold tabular-nums text-[var(--cw-ink)]">
                          {c.verify.score.display}
                        </span>
                      </div>
                      <div className="relative h-1.5 rounded-full bg-[var(--cw-recess)]">
                        <Bar value={c.verify.score.value} delay={0.2} />
                      </div>
                    </div>
                  </Swap>
                </div>
              </GlowFollow>
            </motion.article>

            {/* Live consent / dossier stat */}
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              custom={1}
              className={`${cardClass} lg:col-span-5`}
            >
              <Swap id={`stat-${audience}`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span
                      aria-hidden="true"
                      className="mb-4 flex h-10 w-10 items-center justify-center rounded-[12px] bg-[var(--cw-cyan-soft)] text-[var(--cw-cyan)]"
                    >
                      <Vote size={20} />
                    </span>
                    <p className="text-[0.85rem] font-semibold text-[var(--cw-muted)]">{c.stat.label}</p>
                    <p className="mt-3 font-[family-name:var(--font-display)] text-[3.1rem] font-bold leading-none tracking-[-0.04em] text-[var(--cw-ink)]">
                      <CountUp value={c.stat.value} suffix={c.stat.suffix} />
                    </p>
                    <p className="mt-3 max-w-[28ch] text-[0.9rem] text-[var(--cw-body)]">{c.stat.hint}</p>
                  </div>
                  <div
                    className="cw-consent-ring shrink-0"
                    style={{ ["--progress" as string]: c.stat.value / 100 }}
                    aria-hidden="true"
                  >
                    <div className="cw-consent-ring-label">
                      <strong>
                        <CountUp value={c.stat.value} suffix="%" />
                      </strong>
                      <span>of target</span>
                    </div>
                  </div>
                </div>
              </Swap>
            </motion.article>

            {/* Tender progress */}
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              custom={2}
              className={`${cardClass} lg:col-span-5`}
            >
              <Swap id={`progress-${audience}`}>
                <CardHeader icon={<Scale size={20} />} title={c.progress.title} body={c.progress.body} />
                <div className="mt-6 space-y-4">
                  {c.progress.rows.map((row, i) => (
                    <ProgressRow key={row.label} row={row} delay={0.12 + i * 0.08} />
                  ))}
                </div>
              </Swap>
            </motion.article>

            {/* Members / committee line */}
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              custom={3}
              className={`${cardClass} lg:col-span-7`}
            >
              <Swap id={`members-${audience}`}>
                <CardHeader icon={<Users size={20} />} title={c.members.title} body={c.members.body} />

                <div className="mt-6 flex items-center justify-between gap-3">
                  <AvatarStack />
                  <span className="inline-flex items-center gap-2 rounded-full bg-[var(--cw-emerald-soft)] px-3 py-1.5 text-[0.76rem] font-semibold text-[var(--cw-emerald)]">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--cw-emerald)] opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[var(--cw-emerald)]" />
                    </span>
                    {c.members.status}
                  </span>
                </div>

                <ul className={`${panelClass} mt-4 divide-y divide-[var(--cw-border)]`}>
                  {c.members.feed.map((item) => (
                    <li key={item.text} className="flex min-h-[48px] items-center gap-3 px-4 py-2.5">
                      <span className="shrink-0 text-[var(--cw-cyan)]" aria-hidden="true">
                        {item.icon}
                      </span>
                      <span className="min-w-0 flex-1 text-[0.87rem] text-[var(--cw-ink)]">{item.text}</span>
                      <span className="shrink-0 text-[0.76rem] text-[var(--cw-muted)]">{item.time}</span>
                    </li>
                  ))}
                </ul>
              </Swap>
            </motion.article>

            {/* Document vault mini */}
            <motion.article
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              custom={4}
              className={`${cardClass} lg:col-span-5`}
            >
              <Swap id={`vault-${audience}`}>
                <CardHeader icon={<FileLock2 size={20} />} title={c.vault.title} body={c.vault.body} />
                <ul className="mt-5 space-y-2.5">
                  {c.vault.files.map((file, i) => (
                    <motion.li
                      key={file.name}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.06 * i, duration: duration.medium, ease: easeOut }}
                      className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--cw-border)] bg-[var(--cw-ground)] px-3.5 py-3 transition-colors duration-150 hover:border-[rgba(22,146,196,0.35)]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-[0.88rem] font-semibold text-[var(--cw-ink)]">{file.name}</p>
                        <p className="text-[0.74rem] text-[var(--cw-muted)]">{file.meta}</p>
                      </div>
                      <span
                        aria-hidden="true"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--cw-cyan-soft)] text-[var(--cw-cyan)]"
                      >
                        <FileLock2 size={14} />
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </Swap>
            </motion.article>
          </div>

          <div className="mt-8 flex">
            <Link href={c.cta.href} className="cw-pill-btn cw-pill-btn--white group">
              {c.cta.label}
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
