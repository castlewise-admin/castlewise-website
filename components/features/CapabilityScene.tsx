"use client";

import type { ComponentType, ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BadgeCheck,
  Bell,
  Building2,
  Check,
  FileLock2,
  FileText,
  MapPin,
  ShieldCheck,
  Star,
  UserPlus,
  Users,
  Vote,
} from "lucide-react";
import { CapabilityMicroIcon } from "@/components/features/CapabilityMicroIcon";
import { duration, easeOut } from "@/components/motion/tokens";

export type CapabilitySceneId =
  | "notifications"
  | "workflows"
  | "voting"
  | "tendering"
  | "vault"
  | "consultant"
  | "comparison"
  | "partition"
  | "star-badge"
  | "cdr"
  | "pipeline"
  | "expansion"
  | "verified"
  | "site-visit"
  | "market"
  | "network"
  | "leads"
  | "credibility"
  | "showcase";

type CapabilitySceneProps = {
  scene: CapabilitySceneId;
};

const springIn = { type: "spring" as const, duration: 0.4, bounce: 0 };

function SceneIcon({
  scene,
  icon,
  size = 14,
}: {
  scene: CapabilitySceneId;
  icon: ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: number;
}) {
  return (
    <CapabilityMicroIcon
      scene={scene}
      icon={icon}
      size={size}
      strokeWidth={1.9}
      active
    />
  );
}

function SceneShell({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  return (
    <div className="cw-cap-scene" aria-hidden="true">
      <div className="cw-cap-scene__chrome">
        <span className="cw-cap-scene__lights">
          <i />
          <i />
          <i />
        </span>
        <span className="cw-cap-scene__url">{label}</span>
      </div>
      <div className="cw-cap-scene__body">{children}</div>
    </div>
  );
}

function NotificationsScene({ reduce }: { reduce: boolean | null }) {
  const items = [
    { title: "Vote opens tonight", meta: "All members · now", delay: 0 },
    { title: "Tender pack released", meta: "Wing A–D · 2m", delay: 0.08 },
    { title: "Document signed", meta: "Committee · 14m", delay: 0.16 },
  ];

  return (
    <SceneShell label="platform.castlewise.in/alerts">
      <ul className="cw-cap-scene__stack">
        {items.map((item, i) => (
          <motion.li
            key={item.title}
            className="cw-cap-scene__card"
            initial={reduce ? false : { opacity: 0, x: 18, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ ...springIn, delay: reduce ? 0 : item.delay }}
          >
            <span className="cw-cap-scene__icon-chip">
              <SceneIcon scene="notifications" icon={Bell} />
            </span>
            <span>
              <strong>{item.title}</strong>
              <em>{item.meta}</em>
            </span>
            {i === 0 ? <span className="cw-cap-scene__pulse" /> : null}
          </motion.li>
        ))}
      </ul>
    </SceneShell>
  );
}

function WorkflowsScene({ reduce }: { reduce: boolean | null }) {
  const steps = ["Enquiry logged", "Officer notified", "51% tracked", "Open inspection"];
  return (
    <SceneShell label="GR-2026 workflow">
      <ol className="cw-cap-scene__steps">
        {steps.map((step, i) => (
          <motion.li
            key={step}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springIn, delay: reduce ? 0 : i * 0.07 }}
          >
            <span className={`cw-cap-scene__check${i < 3 ? " is-done" : ""}`}>
              {i < 3 ? (
                <SceneIcon scene="workflows" icon={Check} size={12} />
              ) : (
                <span>{i + 1}</span>
              )}
            </span>
            <span>{step}</span>
          </motion.li>
        ))}
      </ol>
      <motion.div
        className="cw-cap-scene__meter"
        initial={reduce ? false : { scaleX: 0 }}
        animate={{ scaleX: 0.72 }}
        transition={{ duration: duration.slow, ease: easeOut, delay: reduce ? 0 : 0.15 }}
        style={{ transformOrigin: "left center" }}
      />
    </SceneShell>
  );
}

function VotingScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="Secure e-vote">
      <div className="cw-cap-scene__vote">
        <div className="cw-cap-scene__otp" aria-hidden="true">
          {["2", "0", "2", "6", "5", "1"].map((digit, i) => (
            <motion.span
              key={`${digit}-${i}`}
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...springIn, delay: reduce ? 0 : 0.05 * i }}
            >
              {digit}
            </motion.span>
          ))}
        </div>
        <motion.div
          className="cw-cap-scene__quorum"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: duration.medium, delay: reduce ? 0 : 0.25 }}
        >
          <div className="cw-cap-scene__quorum-top">
            <span>Live consent</span>
            <strong>53.1%</strong>
          </div>
          <div className="cw-cap-scene__track">
            <motion.span
              initial={reduce ? false : { width: "42%" }}
              animate={{ width: "53.1%" }}
              transition={{ duration: duration.slow, ease: easeOut, delay: reduce ? 0 : 0.2 }}
            />
            <i title="51%" />
          </div>
          <span className="cw-cap-scene__pass">
            <SceneIcon scene="voting" icon={Vote} size={13} /> Mandate passed
          </span>
        </motion.div>
      </div>
    </SceneShell>
  );
}

function TenderingScene({ reduce }: { reduce: boolean | null }) {
  const rows = [
    { name: "Offer A", score: 92 },
    { name: "Offer B", score: 84 },
    { name: "Offer C", score: 78 },
  ];
  return (
    <SceneShell label="Leakage-free tender room">
      <div className="cw-cap-scene__table">
        {rows.map((row, i) => (
          <motion.div
            key={row.name}
            className={`cw-cap-scene__row${i === 0 ? " is-lead" : ""}`}
            initial={reduce ? false : { opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...springIn, delay: reduce ? 0 : i * 0.08 }}
          >
            <span>{row.name}</span>
            <div className="cw-cap-scene__bar">
              <motion.i
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: row.score / 100 }}
                transition={{ duration: duration.slow, ease: easeOut, delay: reduce ? 0 : 0.1 + i * 0.08 }}
                style={{ transformOrigin: "left center" }}
              />
            </div>
            <strong>{row.score}</strong>
          </motion.div>
        ))}
      </div>
    </SceneShell>
  );
}

function VaultScene({ reduce }: { reduce: boolean | null }) {
  const docs = [
    { name: "Development Agreement.pdf", ver: "v3.2" },
    { name: "NOC — Fire.pdf", ver: "v1.0" },
    { name: "Sanction letter.pdf", ver: "v2.1" },
  ];
  return (
    <SceneShell label="Document vault">
      <ul className="cw-cap-scene__docs">
        {docs.map((doc, i) => (
          <motion.li
            key={doc.name}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springIn, delay: reduce ? 0 : i * 0.07 }}
          >
            <span className="cw-cap-scene__icon-chip">
              <SceneIcon scene="vault" icon={FileLock2} />
            </span>
            <span>
              <strong>{doc.name}</strong>
              <em>Maker-checker · {doc.ver}</em>
            </span>
            <BadgeCheck size={15} className="cw-cap-scene__ok" />
          </motion.li>
        ))}
      </ul>
    </SceneShell>
  );
}

function ConsultantScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="Invite consultant">
      <motion.div
        className="cw-cap-scene__invite"
        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={springIn}
      >
        <span className="cw-cap-scene__avatar">
          <SceneIcon scene="consultant" icon={UserPlus} size={18} />
        </span>
        <div>
          <strong>Add PMC / legal adviser</strong>
          <em>Role-based access · audit logged</em>
        </div>
        <motion.span
          className="cw-cap-scene__cta"
          animate={reduce ? undefined : { scale: [1, 1.04, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          Invite
        </motion.span>
      </motion.div>
      <div className="cw-cap-scene__chips">
        {["View vault", "Comment", "No vote"].map((chip, i) => (
          <motion.span
            key={chip}
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springIn, delay: reduce ? 0 : 0.12 + i * 0.06 }}
          >
            {chip}
          </motion.span>
        ))}
      </div>
    </SceneShell>
  );
}

function ComparisonScene({ reduce }: { reduce: boolean | null }) {
  const cols = [
    { label: "Carpet", a: "28%", b: "22%" },
    { label: "Corpus", a: "₹18L", b: "₹14L" },
    { label: "Rent", a: "₹85k", b: "₹72k" },
  ];
  return (
    <SceneShell label="Normalised comparison">
      <div className="cw-cap-scene__compare">
        <div className="cw-cap-scene__compare-head">
          <span />
          <span>Dev A</span>
          <span>Dev B</span>
        </div>
        {cols.map((col, i) => (
          <motion.div
            key={col.label}
            className="cw-cap-scene__compare-row"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springIn, delay: reduce ? 0 : i * 0.07 }}
          >
            <span>{col.label}</span>
            <strong>{col.a}</strong>
            <span>{col.b}</span>
          </motion.div>
        ))}
      </div>
    </SceneShell>
  );
}

function PartitionScene({ reduce }: { reduce: boolean | null }) {
  const groups = [
    { label: "Wing A", count: 42, tone: "a" },
    { label: "Wing B", count: 38, tone: "b" },
    { label: "Consented", count: 61, tone: "c" },
  ];
  return (
    <SceneShell label="Member partitions">
      <div className="cw-cap-scene__partitions">
        {groups.map((g, i) => (
          <motion.div
            key={g.label}
            className={`cw-cap-scene__part cw-cap-scene__part--${g.tone}`}
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springIn, delay: reduce ? 0 : i * 0.08 }}
          >
            <SceneIcon scene="partition" icon={Users} size={16} />
            <strong>{g.count}</strong>
            <em>{g.label}</em>
          </motion.div>
        ))}
      </div>
    </SceneShell>
  );
}

function StarBadgeScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="Star Developer">
      <motion.div
        className="cw-cap-scene__badge"
        initial={reduce ? false : { opacity: 0, scale: 0.85, rotate: -6 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={springIn}
      >
        <SceneIcon scene="star-badge" icon={Star} size={28} />
        <div>
          <strong>Star Developer</strong>
          <em>Verified handover record</em>
        </div>
      </motion.div>
      <ul className="cw-cap-scene__ticks">
        {["On-time delivery", "RERA clean", "Member rated"].map((t, i) => (
          <motion.li
            key={t}
            initial={reduce ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...springIn, delay: reduce ? 0 : 0.15 + i * 0.06 }}
          >
            <Check size={13} strokeWidth={3} /> {t}
          </motion.li>
        ))}
      </ul>
    </SceneShell>
  );
}

function CdrScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="CastleWise Developer Rating">
      <div className="cw-cap-scene__cdr">
        <motion.div
          className="cw-cap-scene__gauge"
          initial={reduce ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={springIn}
        >
          <svg viewBox="0 0 120 70" className="cw-cap-scene__gauge-svg">
            <path
              d="M10 60 A50 50 0 0 1 110 60"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <motion.path
              d="M10 60 A50 50 0 0 1 110 60"
              fill="none"
              stroke="#7DD3FC"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray="157"
              initial={reduce ? { strokeDashoffset: 35 } : { strokeDashoffset: 157 }}
              animate={{ strokeDashoffset: 35 }}
              transition={{ duration: duration.slow, ease: easeOut, delay: reduce ? 0 : 0.1 }}
            />
          </svg>
          <strong>8.7</strong>
          <em>CDR</em>
        </motion.div>
        <div className="cw-cap-scene__cdr-meta">
          <SceneIcon scene="cdr" icon={ShieldCheck} size={16} />
          <span>Independent · outcome-backed</span>
        </div>
      </div>
    </SceneShell>
  );
}

function PipelineScene({ reduce }: { reduce: boolean | null }) {
  const stages = ["Matched", "RFP open", "Bid in", "Shortlist"];
  return (
    <SceneShell label="Opportunity pipeline">
      <div className="cw-cap-scene__pipeline">
        {stages.map((s, i) => (
          <motion.div
            key={s}
            className={`cw-cap-scene__pipe${i === 1 ? " is-active" : i < 1 ? " is-done" : ""}`}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springIn, delay: reduce ? 0 : i * 0.07 }}
          >
            <i />
            <span>{s}</span>
          </motion.div>
        ))}
      </div>
      <motion.div
        className="cw-cap-scene__card cw-cap-scene__card--solo"
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...springIn, delay: reduce ? 0 : 0.2 }}
      >
        <SceneIcon scene="pipeline" icon={Building2} size={15} />
        <span>
          <strong>Green Park CHS</strong>
          <em>84 flats · Bandstand</em>
        </span>
      </motion.div>
    </SceneShell>
  );
}

function ExpansionScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="New markets">
      <div className="cw-cap-scene__map">
        {[
          { top: "22%", left: "28%", label: "Pune" },
          { top: "48%", left: "52%", label: "Thane" },
          { top: "62%", left: "34%", label: "Nashik" },
        ].map((pin, i) => (
          <motion.span
            key={pin.label}
            className="cw-cap-scene__pin"
            style={{ top: pin.top, left: pin.left }}
            initial={reduce ? false : { opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springIn, delay: reduce ? 0 : i * 0.1 }}
          >
            <SceneIcon scene="expansion" icon={MapPin} size={12} />
            {pin.label}
          </motion.span>
        ))}
        <svg className="cw-cap-scene__map-svg" viewBox="0 0 200 120" aria-hidden="true">
          <motion.path
            d="M40 30 C70 20, 90 50, 110 45 S150 70, 170 55"
            fill="none"
            stroke="rgba(125,211,252,0.45)"
            strokeWidth="2"
            strokeDasharray="4 4"
            initial={reduce ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: duration.slow, ease: easeOut }}
          />
        </svg>
      </div>
    </SceneShell>
  );
}

function VerifiedScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="Verified deal position">
      <ul className="cw-cap-scene__ticks cw-cap-scene__ticks--block">
        {["Society identity verified", "Land title position clear", "Member mandate checked"].map(
          (t, i) => (
            <motion.li
              key={t}
              initial={reduce ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ ...springIn, delay: reduce ? 0 : i * 0.08 }}
            >
              <SceneIcon scene="verified" icon={BadgeCheck} size={15} /> {t}
            </motion.li>
          ),
        )}
      </ul>
    </SceneShell>
  );
}

function SiteVisitScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="Virtual site visit">
      <motion.div
        className="cw-cap-scene__site"
        initial={reduce ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={springIn}
      >
        <div className="cw-cap-scene__site-grid">
          {["Plans", "Structure", "Approvals", "Constraints"].map((cell, i) => (
            <motion.span
              key={cell}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: reduce ? 0 : 0.08 * i, duration: duration.medium }}
            >
              {cell}
            </motion.span>
          ))}
        </div>
        <em>
          <SceneIcon scene="site-visit" icon={FileText} size={13} /> Digital diligence pack
        </em>
      </motion.div>
    </SceneShell>
  );
}

function MarketScene({ reduce }: { reduce: boolean | null }) {
  const bars = [42, 58, 71, 64, 88];
  return (
    <SceneShell label="Market analysis">
      <div className="cw-cap-scene__chart">
        {bars.map((h, i) => (
          <motion.span
            key={i}
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: h / 100 }}
            transition={{ duration: duration.medium, ease: easeOut, delay: reduce ? 0 : i * 0.05 }}
            style={{ transformOrigin: "bottom center" }}
          />
        ))}
      </div>
      <p className="cw-cap-scene__chart-caption">Catchment pricing · demand signal</p>
    </SceneShell>
  );
}

function NetworkScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="Governed network">
      <div className="cw-cap-scene__network">
        <motion.span
          className="cw-cap-scene__node is-hub"
          initial={reduce ? false : { scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={springIn}
        >
          CW
        </motion.span>
        {["Society", "PMC", "Partner"].map((n, i) => (
          <motion.span
            key={n}
            className={`cw-cap-scene__node is-n${i}`}
            initial={reduce ? false : { opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ ...springIn, delay: reduce ? 0 : 0.1 + i * 0.08 }}
          >
            {n}
          </motion.span>
        ))}
      </div>
    </SceneShell>
  );
}

function LeadsScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="Qualified leads">
      <ul className="cw-cap-scene__stack">
        {[
          { title: "Lakeview CHS", meta: "112 flats · 58% consent" },
          { title: "Orchid Heights", meta: "64 flats · title clear" },
        ].map((item, i) => (
          <motion.li
            key={item.title}
            className="cw-cap-scene__card"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springIn, delay: reduce ? 0 : i * 0.1 }}
          >
            <span className="cw-cap-scene__icon-chip">
              <SceneIcon scene="leads" icon={Building2} />
            </span>
            <span>
              <strong>{item.title}</strong>
              <em>{item.meta}</em>
            </span>
          </motion.li>
        ))}
      </ul>
    </SceneShell>
  );
}

function CredibilityScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="Public credibility">
      <motion.div
        className="cw-cap-scene__profile"
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springIn}
      >
        <span className="cw-cap-scene__avatar">
          <SceneIcon scene="credibility" icon={ShieldCheck} size={18} />
        </span>
        <div>
          <strong>Your CDR profile</strong>
          <em>Delivery · timelines · ratings</em>
        </div>
        <span className="cw-cap-scene__score">8.4</span>
      </motion.div>
    </SceneShell>
  );
}

function ShowcaseScene({ reduce }: { reduce: boolean | null }) {
  return (
    <SceneShell label="Tender room showcase">
      <div className="cw-cap-scene__showcase">
        {["Track record", "Engineering", "Proposal"].map((card, i) => (
          <motion.div
            key={card}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...springIn, delay: reduce ? 0 : i * 0.08 }}
          >
            <SceneIcon scene="showcase" icon={FileText} />
            <strong>{card}</strong>
          </motion.div>
        ))}
      </div>
    </SceneShell>
  );
}

function renderScene(scene: CapabilitySceneId, reduce: boolean | null) {
  switch (scene) {
    case "notifications":
      return <NotificationsScene reduce={reduce} />;
    case "workflows":
      return <WorkflowsScene reduce={reduce} />;
    case "voting":
      return <VotingScene reduce={reduce} />;
    case "tendering":
      return <TenderingScene reduce={reduce} />;
    case "vault":
      return <VaultScene reduce={reduce} />;
    case "consultant":
      return <ConsultantScene reduce={reduce} />;
    case "comparison":
      return <ComparisonScene reduce={reduce} />;
    case "partition":
      return <PartitionScene reduce={reduce} />;
    case "star-badge":
      return <StarBadgeScene reduce={reduce} />;
    case "cdr":
      return <CdrScene reduce={reduce} />;
    case "pipeline":
      return <PipelineScene reduce={reduce} />;
    case "expansion":
      return <ExpansionScene reduce={reduce} />;
    case "verified":
      return <VerifiedScene reduce={reduce} />;
    case "site-visit":
      return <SiteVisitScene reduce={reduce} />;
    case "market":
      return <MarketScene reduce={reduce} />;
    case "network":
      return <NetworkScene reduce={reduce} />;
    case "leads":
      return <LeadsScene reduce={reduce} />;
    case "credibility":
      return <CredibilityScene reduce={reduce} />;
    case "showcase":
      return <ShowcaseScene reduce={reduce} />;
    default:
      return null;
  }
}

export function CapabilityScene({ scene }: CapabilitySceneProps) {
  const reduce = useReducedMotion();

  return (
    <div className="cw-cap-explorer__scene">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={scene}
          className="cw-cap-explorer__scene-inner"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.99 }}
          transition={
            reduce
              ? { duration: duration.fast }
              : { type: "spring", duration: 0.4, bounce: 0 }
          }
        >
          {renderScene(scene, reduce)}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
