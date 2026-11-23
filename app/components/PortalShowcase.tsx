"use client";

import {
  Building2,
  Check,
  ChevronLeft,
  ChevronRight,
  Coins,
  Construction,
  GraduationCap,
  Headset,
  Info,
  Landmark,
  LogOut,
  Megaphone,
  Store,
  Users,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

type Workspace = "society" | "developer";

const GRADIENT = "linear-gradient(135deg, #1cafda 0%, #175483 55%, #131346 100%)";
const GRADIENT_TILE = "linear-gradient(145deg, #1cafda 0%, #175483 50%, #212e62 100%)";
const GRADIENT_IDLE = "linear-gradient(145deg, #f4f8ff 0%, #deedfa 100%)";
const GRADIENT_STEP = "linear-gradient(160deg, #1cafda 0%, #175483 50%, #131346 100%)";

const societyNav = [
  "Dashboard",
  "Details",
  "Market Test",
  "Members",
  "Consultants",
  "Documents",
  "Approvals",
  "Tender",
  "Offers",
  "Plan Selection",
  "Developer Listing",
  "Feedback",
];

const developerNav = [
  "Dashboard",
  "Profile",
  "Preferences",
  "Credibility",
  "Projects",
  "Intimation Notices",
  "Tenders",
  "Plan Purchase",
];

const societySteps = [
  { step: "01", title: "Create Tender", status: "complete" as const },
  { step: "02", title: "Intimation Notice", status: "complete" as const },
  { step: "03", title: "Float Tender", status: "complete" as const },
  { step: "04", title: "Voting", status: "complete" as const },
  { step: "05", title: "Developer Appointment", status: "current" as const },
  { step: "06", title: "Construction", status: "incomplete" as const },
];

const societyMetrics = [
  { label: "Total Members", value: "5", Icon: Users },
  { label: "Quorum Count", value: "0", Icon: Check },
  { label: "Total Flat", value: "5", Icon: Building2 },
  { label: "Total Shops", value: "0", Icon: Store },
  { label: "Plot/Land Size", value: "18.58 sq.m", Icon: Landmark },
];

const societyStats = [
  { title: "Intimation Notices Sent", value: "3", sub: "Cycles used" },
  { title: "LOIs Received", value: "4", sub: "Interested developers" },
  { title: "Offers Received", value: "4", sub: "Pending review" },
  { title: "Offers Voting Status", value: "71.43%", sub: "Members voted" },
  { title: "Developer Appointment Voting", value: "—", sub: "Not started" },
  { title: "Appointed Developer", value: "Pending", sub: "Total RERA Projects: 1" },
  { title: "Shortlisted Developers", value: "2", sub: "Ready for appointment" },
];

const developerKpis = [
  { label: "Deals Won", value: 1, tone: "bg-green-50 text-green-600" },
  { label: "Deals Not Converted", value: 1, tone: "bg-red-50 text-red-600" },
  { label: "Deal Shortlisted", value: 2, tone: "bg-teal-50 text-teal-600" },
  { label: "Preferences Matched", value: 4, tone: "bg-blue-50 text-blue-600" },
  { label: "Interest Expressed", value: 0, tone: "bg-cyan-50 text-cyan-600" },
  { label: "Completed Projects", value: 0, tone: "bg-green-50 text-green-600" },
  { label: "Completed RERA Projects", value: 0, tone: "bg-indigo-50 text-indigo-600" },
  { label: "On-going RERA Projects", value: 1, tone: "bg-orange-50 text-orange-600" },
  { label: "Intimation Notices Received", value: 9, tone: "bg-orange-50 text-orange-500" },
  { label: "Tenders Received", value: 0, tone: "bg-amber-50 text-amber-600" },
  { label: "Tender Responses Sent", value: 3, tone: "bg-blue-50 text-blue-600" },
  { label: "Shortlisted Tenders", value: 2, tone: "bg-cyan-50 text-cyan-600" },
];

function BuildingSVG({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M4 26V9L14 3L24 9V26H17V18H11V26H4Z" fill={active ? "white" : "#175483"} />
      <rect x="9" y="11" width="3" height="3" rx="0.5" fill={active ? "rgba(28,175,218,0.8)" : "rgba(255,255,255,0.9)"} />
      <rect x="16" y="11" width="3" height="3" rx="0.5" fill={active ? "rgba(28,175,218,0.8)" : "rgba(255,255,255,0.9)"} />
      <rect x="9" y="16" width="3" height="3" rx="0.5" fill={active ? "rgba(28,175,218,0.8)" : "rgba(255,255,255,0.9)"} />
      <rect x="16" y="16" width="3" height="3" rx="0.5" fill={active ? "rgba(28,175,218,0.8)" : "rgba(255,255,255,0.9)"} />
      <path d="M4 10L14 4L24 10" stroke={active ? "rgba(255,255,255,0.5)" : "#1cafda"} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function DeveloperSVG({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 28 28" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M4 14H12V25H4V14Z" fill={active ? "white" : "#175483"} />
      <path d="M12 18H17V25H12V18Z" fill={active ? "white" : "#175483"} />
      <rect x="6" y="16" width="2" height="2" rx="0.5" fill={active ? "rgba(28,175,218,0.8)" : "rgba(255,255,255,0.9)"} />
      <rect x="9" y="16" width="2" height="2" rx="0.5" fill={active ? "rgba(28,175,218,0.8)" : "rgba(255,255,255,0.9)"} />
      <rect x="6" y="20" width="2" height="2" rx="0.5" fill={active ? "rgba(28,175,218,0.8)" : "rgba(255,255,255,0.9)"} />
      <rect x="9" y="20" width="2" height="2" rx="0.5" fill={active ? "rgba(28,175,218,0.8)" : "rgba(255,255,255,0.9)"} />
      <rect x="13.5" y="20" width="2" height="2" rx="0.5" fill={active ? "rgba(28,175,218,0.8)" : "rgba(255,255,255,0.9)"} />
      <path d="M19 3H21V25H19V3Z" fill={active ? "white" : "#175483"} />
      <path d="M6 7H23V9H6V7Z" fill={active ? "white" : "#175483"} />
      <line x1="20" y1="4" x2="13" y2="7" stroke={active ? "rgba(255,255,255,0.6)" : "rgba(28,175,218,0.8)"} strokeWidth="1" />
      <line x1="8" y1="9" x2="8" y2="11.5" stroke={active ? "rgba(255,255,255,0.8)" : "#1cafda"} strokeWidth="1.5" />
      <rect x="6" y="11.5" width="4" height="1.5" rx="0.5" fill={active ? "rgba(255,255,255,0.9)" : "#1cafda"} />
    </svg>
  );
}

function EntityScoreDial({ score = 25 }: { score?: number }) {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;
  const amber = score < 50;

  return (
    <div className="relative h-[168px] w-[168px] shrink-0" style={{ filter: `drop-shadow(0 10px 8px ${amber ? "rgba(245,158,11,0.25)" : "rgba(34,197,94,0.25)"})` }}>
      <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
        <defs>
          <linearGradient id="cwEntityScoreRing" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={amber ? "#FDE68A" : "#86EFAC"} />
            <stop offset="40%" stopColor={amber ? "#F59E0B" : "#22C55E"} />
            <stop offset="72%" stopColor={amber ? "#D97706" : "#16A34A"} />
            <stop offset="100%" stopColor={amber ? "#B45309" : "#15803D"} />
          </linearGradient>
          <radialGradient id="cwEntityScoreDisc" cx="36%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="62%" stopColor={amber ? "#FFF7ED" : "#F0FDF4"} />
            <stop offset="100%" stopColor={amber ? "#FFEDD5" : "#DCFCE7"} />
          </radialGradient>
        </defs>
        <circle cx="60" cy="60" r="57" fill="url(#cwEntityScoreDisc)" />
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#E5EEF9" strokeWidth="12" />
        <circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="url(#cwEntityScoreRing)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-[family-name:var(--font-inter)] text-[28px] font-bold leading-none text-[#212e62]">
          {score}%
        </span>
        <span className="mt-1 font-[family-name:var(--font-manrope)] text-[10px] font-bold uppercase tracking-wider text-[#64748b]">
          Entity Score
        </span>
      </div>
    </div>
  );
}

function MiniPie({ percent = 71 }: { percent?: number }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <svg viewBox="0 0 72 72" className="mx-auto h-[72px] w-[72px]" aria-hidden="true">
      <circle cx="36" cy="36" r={r} fill="none" stroke="#E2E8F0" strokeWidth="10" />
      <circle
        cx="36"
        cy="36"
        r={r}
        fill="none"
        stroke="url(#cwPieGrad)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        transform="rotate(-90 36 36)"
      />
      <defs>
        <linearGradient id="cwPieGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1cafda" />
          <stop offset="55%" stopColor="#175483" />
          <stop offset="100%" stopColor="#131346" />
        </linearGradient>
      </defs>
      <text x="36" y="40" textAnchor="middle" className="fill-[#212e62]" style={{ fontSize: 12, fontWeight: 700 }}>
        {percent}%
      </text>
    </svg>
  );
}

export function PortalShowcase() {
  const [workspace, setWorkspace] = useState<Workspace>("society");
  const nav = workspace === "society" ? societyNav : developerNav;
  const userName = workspace === "society" ? "Secretary Davidson" : "Brady";

  return (
    <section className="section portal-showcase" id="portal" aria-labelledby="portal-title">
      <div className="wrap">
        <div className="section-head center" data-enter>
          <h2 id="portal-title">The CastleWise portal — as societies and developers use it</h2>
          <p>
            Exact product UI preview: society tendering dashboard and developer
            workspace, cloned from the live CastleWise portal.
          </p>
        </div>

        <div className="mb-5 flex justify-center" data-enter>
          <div className="inline-flex gap-1 rounded-full border border-[#E5EEF9] bg-[#F7FBFF] p-1">
            <button
              type="button"
              className="rounded-full px-4 py-2 text-[13px] font-bold transition-all font-[family-name:var(--font-manrope)]"
              style={
                workspace === "society"
                  ? { background: GRADIENT, color: "white", boxShadow: "0 4px 14px rgba(23,84,131,0.3)" }
                  : { color: "#64748b" }
              }
              onClick={() => setWorkspace("society")}
            >
              Society workspace
            </button>
            <button
              type="button"
              className="rounded-full px-4 py-2 text-[13px] font-bold transition-all font-[family-name:var(--font-manrope)]"
              style={
                workspace === "developer"
                  ? { background: GRADIENT, color: "white", boxShadow: "0 4px 14px rgba(23,84,131,0.3)" }
                  : { color: "#64748b" }
              }
              onClick={() => setWorkspace("developer")}
            >
              Developer workspace
            </button>
          </div>
        </div>

        <div
          className="overflow-hidden rounded-2xl border border-[#E5EEF9] bg-[#F0F7FF] shadow-[0_24px_60px_rgba(19,19,70,0.12)]"
          data-enter
        >
          {/* TopMenuBar */}
          <header
            className="flex h-[56px] items-center justify-between border-b border-[#E5EEF9] bg-white/80 px-3 backdrop-blur-md md:px-5"
            style={{ boxShadow: "0 1px 4px rgba(33,46,98,0.06)" }}
          >
            <div className="flex items-center gap-3">
              <Image
                src="/castlewise-logo.png"
                alt="CastleWise"
                width={120}
                height={36}
                className="h-9 w-auto"
              />
              <span className="rounded-full bg-[#EEF8FC] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#175483] font-[family-name:var(--font-manrope)]">
                Preview
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="mr-1.5 hidden items-center gap-2 rounded-full border border-[#D5E6F5] bg-[#EEF4FF] px-2.5 py-1 shadow-[0_1px_2px_rgba(23,84,131,0.03)] md:flex">
                <span
                  className="flex h-5 w-5 select-none items-center justify-center rounded-full text-[10px] font-bold text-white shadow-sm"
                  style={{ background: "linear-gradient(to bottom right, #1cafda, #175483)" }}
                >
                  {userName.charAt(0)}
                </span>
                <span className="text-[11px] font-semibold text-[#175483] font-[family-name:var(--font-manrope)]">
                  {userName}
                </span>
              </div>
              <span className="relative flex h-9 w-9 items-center justify-center rounded-lg text-[#212e62]">
                <span className="text-lg">🔔</span>
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold leading-none text-white shadow-[0_0_0_2px_#fff]">
                  {workspace === "society" ? "22" : "48"}
                </span>
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-lg text-[#212e62]">
                <LogOut size={18} strokeWidth={1.8} />
              </span>
            </div>
          </header>

          <div className="flex min-h-[560px]">
            {/* MasterSidebar */}
            <aside
              className="hidden w-[64px] flex-col items-center gap-3 border-r border-[#E5EEF9] bg-white py-4 md:flex"
              style={{ boxShadow: "1px 0 6px rgba(33,46,98,0.06)" }}
            >
              {(
                [
                  { id: "society" as const, label: "Redevelopment", Icon: BuildingSVG },
                  { id: "developer" as const, label: "Developer", Icon: DeveloperSVG },
                ] as const
              ).map((mod) => {
                const active = workspace === mod.id;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    aria-label={mod.label}
                    className={`relative flex w-full justify-center ${active ? "scale-105" : ""}`}
                    onClick={() => setWorkspace(mod.id)}
                  >
                    {active ? (
                      <span className="absolute left-0 top-1/2 h-9 w-[3px] -translate-y-1/2 rounded-r-full bg-[#212e62]" />
                    ) : null}
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-xl"
                      style={{
                        background: active ? GRADIENT_TILE : GRADIENT_IDLE,
                        boxShadow: active
                          ? "0 4px 14px rgba(23,84,131,0.4), inset 0 1px 0 rgba(255,255,255,0.2)"
                          : "0 2px 8px rgba(23,84,131,0.12), inset 0 1px 0 rgba(255,255,255,0.95)",
                      }}
                    >
                      <mod.Icon active={active} />
                    </span>
                  </button>
                );
              })}
              <span
                className="mt-1 flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: GRADIENT_IDLE }}
                title="Tutorial"
              >
                <GraduationCap size={18} className="text-[#175483]" />
              </span>
              <span
                className="flex h-10 w-10 items-center justify-center rounded-xl"
                style={{ background: GRADIENT_IDLE }}
                title="Contact"
              >
                <Headset size={18} className="text-[#175483]" />
              </span>
            </aside>

            {/* SectionSidebar */}
            <aside
              className="hidden w-[200px] flex-col border-r border-[#E5EEF9] bg-white md:flex"
              style={{ boxShadow: "2px 0 10px -2px rgba(33,46,98,0.08)" }}
            >
              <div className="flex items-center justify-between border-b border-[#EEF4FF] px-4 py-4">
                <span className="text-[15px] font-bold text-[#212e62] font-[family-name:var(--font-manrope)]">
                  {workspace === "society" ? "Redevelopment" : "Developer"}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-lg text-[#175483]">
                  <ChevronLeft size={16} />
                </span>
              </div>
              <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-3">
                {nav.map((item, index) => {
                  const active = index === 0;
                  return (
                    <div
                      key={item}
                      className="rounded-lg px-3 py-2.5 text-[12px] font-semibold font-[family-name:var(--font-manrope)]"
                      style={
                        active
                          ? { background: GRADIENT, color: "white", boxShadow: "0 4px 12px rgba(23,84,131,0.25)" }
                          : { color: "#475569" }
                      }
                    >
                      {item}
                    </div>
                  );
                })}
              </nav>
            </aside>

            {/* Main */}
            <div className="min-w-0 flex-1 overflow-auto p-3 md:p-6" key={workspace}>
              {workspace === "society" ? (
                <div className="space-y-4 font-[family-name:var(--font-manrope)]">
                  {/* Hero */}
                  <div className="rounded-2xl border border-[#E5EEF9] bg-white p-4 md:p-5" style={{ zoom: 0.92 }}>
                    <div className="flex flex-col gap-4 md:flex-row md:items-stretch">
                      <div className="relative h-[180px] w-full shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#EEF4FF] to-[#DEEDFA] md:h-auto md:w-[200px]">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Building2 className="h-16 w-16 text-[#175483] opacity-30" />
                        </div>
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-4">
                        <div>
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-green-100 px-2.5 py-1 text-[12px] font-bold text-green-700">
                              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                              Active
                            </span>
                            <span className="rounded border border-[#E5EEF9] px-2.5 py-1 text-[12px] font-bold uppercase tracking-wide text-[#64748b]">
                              Society
                            </span>
                            <span className="rounded-full bg-[#F1F5F9] px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-[#64748b]">
                              Digital Tendering
                            </span>
                            <span className="rounded-full bg-[#EEF8FC] px-3 py-1 text-[12px] font-bold uppercase tracking-wider text-[#175483]">
                              Plan Expiry: 27 Apr 2027
                            </span>
                          </div>
                          <h3 className="text-[18px] font-bold leading-snug text-[#175483] md:text-[22px]">
                            Tendering
                          </h3>
                          <p className="mt-1 flex items-center gap-1 text-[14px] text-[#64748b]">
                            <span className="text-[#1cafda]">📍</span>
                            SOC335951 · C D A (O), PUNE, MAHARASHTRA
                          </p>
                        </div>

                        <div className="grid grid-cols-2 gap-x-2 gap-y-3 lg:grid-cols-5">
                          {societyMetrics.map(({ label, value, Icon }) => (
                            <div key={label}>
                              <div className="mb-0.5 flex items-center gap-1.5 text-[#4a5568]">
                                <Icon size={16} />
                                <p className="truncate text-[13px] font-medium">{label}</p>
                                {label === "Quorum Count" ? (
                                  <Info size={12} className="text-[#94a3b8]" />
                                ) : null}
                              </div>
                              <p className="text-[15px] font-bold text-[#212e62]">{value}</p>
                            </div>
                          ))}
                        </div>

                        <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                          <div
                            className="flex min-w-0 items-center gap-3 rounded-2xl p-3 text-white shadow-[0_8px_18px_rgba(23,84,131,0.28)]"
                            style={{ background: GRADIENT }}
                          >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                              <Megaphone size={20} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[13px] font-medium leading-tight text-white/90">
                                Intimation Notice Cycles Left
                              </p>
                              <p className="mt-1 text-[16px] font-bold leading-tight">2</p>
                            </div>
                          </div>
                          <div
                            className="flex min-w-0 items-center gap-3 rounded-2xl p-3 text-white shadow-[0_8px_18px_rgba(23,84,131,0.28)]"
                            style={{ background: GRADIENT }}
                          >
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                              <Coins size={20} />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[13px] font-medium leading-tight text-white/90">
                                Balance ACM
                              </p>
                              <p className="mt-1 break-all text-[16px] font-bold leading-tight">
                                1,85,000
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex w-full shrink-0 flex-col items-center justify-between gap-3 self-stretch rounded-2xl border border-[#E5EEF9] bg-white p-4 md:w-[220px]">
                        <EntityScoreDial score={25} />
                        <div className="text-center">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#94a3b8]">
                            Current Stage
                          </p>
                          <p className="mt-1 flex items-center justify-center gap-1 text-[13px] font-bold text-[#175483]">
                            <Construction size={14} />
                            Developer Appointment
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ProgressSteps */}
                  <div className="mb-1 rounded-2xl border border-[#E5EEF9] bg-white p-3">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5EEF9] bg-white shadow-md">
                        <ChevronLeft size={16} className="text-[#175483]" />
                      </span>
                      <div className="flex flex-1 gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
                        {societySteps.map((step) => {
                          const isComplete = step.status === "complete";
                          const isCurrent = step.status === "current";
                          return (
                            <div
                              key={step.step}
                              className="relative flex w-[140px] shrink-0 flex-col items-center rounded-2xl px-3 pb-3 pt-4 md:w-[150px]"
                              style={{
                                background: isCurrent ? GRADIENT_STEP : "white",
                                border: isComplete
                                  ? "1.5px solid #175483"
                                  : isCurrent
                                    ? "2px solid #175483"
                                    : "1.5px solid #E5EEF9",
                                boxShadow: isCurrent
                                  ? "0 4px 16px rgba(28,175,218,0.28)"
                                  : isComplete
                                    ? "0 2px 8px rgba(23,84,131,0.12)"
                                    : "0 1px 4px rgba(33,46,98,0.06)",
                              }}
                            >
                              <div
                                className="absolute left-3 top-2.5 flex h-6 w-6 items-center justify-center rounded-full text-[9px] font-bold"
                                style={{
                                  background: isComplete
                                    ? "linear-gradient(135deg, #1cafda, #175483)"
                                    : isCurrent
                                      ? "white"
                                      : "#F0F5FF",
                                  color: isComplete ? "white" : isCurrent ? "#175483" : "#94a3b8",
                                }}
                              >
                                {isComplete ? <Check size={12} strokeWidth={2.5} /> : step.step}
                              </div>
                              <div className="mb-2 mt-1 flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
                                <Building2
                                  size={22}
                                  className={isCurrent ? "text-white" : "text-[#175483]"}
                                />
                              </div>
                              <div
                                className="mb-1 text-center text-[10px] font-bold leading-tight tracking-wider"
                                style={{ color: isCurrent ? "white" : isComplete ? "#175483" : "#94a3b8" }}
                              >
                                {step.title}
                              </div>
                              <div
                                className={`text-center text-[9px] leading-tight font-[family-name:var(--font-inter)] ${isCurrent ? "text-white/90" : "text-[#94a3b8]"}`}
                              >
                                {isCurrent ? "In Progress" : isComplete ? "Completed" : "Pending"}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E5EEF9] bg-white shadow-md">
                        <ChevronRight size={16} className="text-[#175483]" />
                      </span>
                    </div>
                  </div>

                  {/* Stats cards */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 md:gap-4">
                    {societyStats.map((stat, index) => (
                      <div
                        key={stat.title}
                        className="flex h-full flex-col rounded-[12px] bg-white p-3 shadow-[6px_6px_54px_0px_rgba(0,0,0,0.05)] md:p-4"
                      >
                        <h4 className="mb-2 text-[13px] font-bold text-[#202224] font-[family-name:var(--font-nunito-sans)] md:text-[14px]">
                          {stat.title}
                        </h4>
                        <div className="flex flex-1 flex-col items-center justify-center py-2">
                          {index === 3 ? <MiniPie percent={71} /> : null}
                          {index !== 3 ? (
                            <p className="text-[22px] font-bold text-[#212e62] font-[family-name:var(--font-inter)]">
                              {stat.value}
                            </p>
                          ) : null}
                          <p className="mt-1 text-center text-[11px] font-medium text-[#64748b]">
                            {stat.sub}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="md:px-4">
                    <h3 className="text-[15px] font-bold text-[#212e62] font-[family-name:var(--font-inter)] md:text-[18px]">
                      Dashboard
                    </h3>
                    <p className="mt-0.5 text-[12px] text-[#64748b] font-[family-name:var(--font-manrope)]">
                      Welcome to your Castlewise developer workspace
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:px-4 lg:grid-cols-4">
                    {developerKpis.map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-[12px] bg-white p-4 shadow-[6px_6px_54px_0px_rgba(0,0,0,0.05)] md:p-5"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${kpi.tone}`}>
                            <Building2 size={20} />
                          </div>
                          <div>
                            <p className="text-left text-[22px] font-bold leading-tight text-[#212e62] font-[family-name:var(--font-inter)]">
                              {kpi.value}
                            </p>
                            <p className="text-left text-[11px] font-medium text-[#64748b] font-[family-name:var(--font-manrope)]">
                              {kpi.label}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-2 grid gap-4 md:grid-cols-2 md:px-4">
                    <div className="rounded-[12px] bg-white p-4 shadow-[6px_6px_54px_0px_rgba(0,0,0,0.05)] md:p-5">
                      <div className="mb-4 flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EEF4FF]">
                          <Building2 size={16} className="text-[#175483]" />
                        </div>
                        <h4 className="text-[14px] font-bold text-[#202224] font-[family-name:var(--font-nunito-sans)]">
                          Society Overview
                        </h4>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-[12px] bg-white p-4 shadow-[6px_6px_54px_0px_rgba(0,0,0,0.05)]">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                              <Users size={20} />
                            </div>
                            <div>
                              <p className="text-[22px] font-bold text-[#212e62] font-[family-name:var(--font-inter)]">45</p>
                              <p className="text-[11px] text-[#64748b] font-[family-name:var(--font-manrope)]">
                                Registered Society
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="rounded-[12px] bg-white p-4 shadow-[6px_6px_54px_0px_rgba(0,0,0,0.05)]">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                              <Building2 size={20} />
                            </div>
                            <div>
                              <p className="text-[22px] font-bold text-[#212e62] font-[family-name:var(--font-inter)]">115</p>
                              <p className="text-[11px] text-[#64748b] font-[family-name:var(--font-manrope)]">
                                Listed Society
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-[12px] bg-white p-4 shadow-[6px_6px_54px_0px_rgba(0,0,0,0.05)] md:p-5">
                      <div className="mb-4 flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#EEF4FF]">
                          <Check size={16} className="text-[#175483]" />
                        </div>
                        <h4 className="text-[14px] font-bold text-[#202224] font-[family-name:var(--font-nunito-sans)]">
                          Getting Started
                        </h4>
                      </div>
                      <ul className="space-y-2.5">
                        {[
                          "Complete your organisation profile",
                          "Add at least one RERA project",
                          "Set your location preferences",
                          "Respond to intimation notices",
                        ].map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-3 text-[13px] text-[#475569] font-[family-name:var(--font-manrope)]"
                          >
                            <span className="h-5 w-5 shrink-0 rounded-full border-2 border-[#E5EEF9]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="portal-cta-row mt-6" data-enter>
          <p className="m-0 max-w-[42ch] text-[0.95rem] text-[var(--muted-brand)]">
            Same shell as platform.dev.castlewise.in — OTP login, maker-checker,
            tenders, offers, and developer deal pipeline.
          </p>
          <div className="hero-actions">
            <a className="btn btn-accent" href="https://platform.castlewise.in">
              Open live portal
            </a>
            <a className="btn btn-ghost" href="/solutions">
              Explore solutions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
