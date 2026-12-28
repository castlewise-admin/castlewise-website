"use client";

import { motion, useReducedMotion } from "motion/react";
import { CountUp, CountUpPlaceholder } from "@/components/motion/count-up";
import { duration, easeOut } from "@/components/motion/tokens";
import "./live-stats.css";
import {
  formatLandSize,
  type PublicStats,
} from "@/lib/public-stats";
import { usePublicStats } from "@/lib/use-public-stats";

type Metric = {
  key: Exclude<keyof PublicStats, "areaOfOpportunity">;
  label: string;
  tone: "navy" | "cyan" | "ink" | "amber";
  icon: string;
  badge: string;
};

const METRICS: Metric[] = [
  {
    key: "societyCount",
    label: "Societies on the portal",
    tone: "navy",
    icon: "/Icon/society-icon-animated.svg",
    badge: "building-2",
  },
  {
    key: "developerCount",
    label: "Verified developers",
    tone: "cyan",
    icon: "/Icon/developer-icon-animated.svg",
    badge: "verified",
  },
  {
    key: "societyMemberCount",
    label: "Society members",
    tone: "ink",
    icon: "/Icon/happy-family-icon-animated.svg",
    badge: "users",
  },
  {
    key: "builtUpArea",
    label: "Area of Opportunity",
    tone: "amber",
    icon: "/Icon/built-up-area-icon-animated.svg",
    badge: "map-pin",
  },
];

type LiveStatsProps = {
  className?: string;
  compact?: boolean;
};

export function LiveStats({ className, compact = false }: LiveStatsProps) {
  const reduceMotion = useReducedMotion();
  const { data: stats, isSuccess } = usePublicStats();
  const landSize = formatLandSize(stats?.builtUpArea ?? 0);
  const ready = isSuccess;

  return (
    <section
      className={[
        "cw-live-stats",
        compact ? "cw-live-stats--compact" : "",
        className ?? "",
      ]
        .filter(Boolean)
        .join(" ")}
      aria-label="Castlewise live portal figures"
      data-ready={ready ? "true" : "false"}
    >
      <div className="wrap cw-live-stats__inner">
        <motion.header
          className="cw-live-stats__head"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: duration.slow, ease: easeOut }}
        >
          <span className="cw-live-stats__eyebrow">
            <span className="cw-live-stats__live-dot" />
            Live portal figures
          </span>

          <h2>
            Numbers from the <span>Castlewise</span> platform
          </h2>

          <p>A growing ecosystem for India&apos;s Real Estate journey.</p>

          <div className="cw-live-stats__divider">
            <span />
          </div>
        </motion.header>

        <div className="cw-live-stats__board">
          {METRICS.map((metric, index) => (
            <motion.article
              key={metric.key}
              className={`cw-stat-card cw-stat-card--${metric.tone}`}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: duration.slow,
                delay: reduceMotion ? 0 : 0.1 + index * 0.12,
                ease: easeOut,
              }}
            >
              <div className="cw-stat-card__badge" aria-hidden="true">
                {metric.badge === "building-2" && (
                  <svg viewBox="0 0 24 24">
                    <path d="M4 21V4h12v17M16 10h4v11M8 8h2m3 0h-1M8 12h2m3 0h-1M8 16h2m3 0h-1M10 21v-3h3v3" />
                  </svg>
                )}
                {metric.badge === "verified" && (
                  <svg viewBox="0 0 24 24">
                    <path d="M12 2.5l2.4 1.4 2.8-.1 1.1 2.6 2.3 1.6-.6 2.8.6 2.8-2.3 1.6-1.1 2.6-2.8-.1L12 21.5l-2.4-1.4-2.8.1-1.1-2.6-2.3-1.6.6-2.8-.6-2.8 2.3-1.6 1.1-2.6 2.8.1L12 2.5Z" />
                    <path d="m8.5 12 2.3 2.3 4.8-4.8" />
                  </svg>
                )}
                {metric.badge === "users" && (
                  <svg viewBox="0 0 24 24">
                    <circle cx="9" cy="8" r="3" />
                    <circle cx="17" cy="9" r="2.5" />
                    <path d="M3 20v-2a6 6 0 0 1 12 0v2m1-5a5 5 0 0 1 5 5" />
                  </svg>
                )}
                {metric.badge === "map-pin" && (
                  <svg viewBox="0 0 24 24">
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                )}
              </div>

              <div className="cw-stat-card__illustration">
                <div className="cw-stat-card__illustration-glow" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={metric.icon}
                  alt=""
                  className="cw-stat-card__icon"
                  draggable={false}
                />
              </div>

              <div className="cw-stat-card__copy">
                <p className="cw-stat-card__number">
                  {stats ? (
                    <CountUp
                      value={metric.key === "builtUpArea" ? landSize.value : stats[metric.key]}
                      suffix={metric.key === "builtUpArea" ? landSize.suffix : ""}
                      decimals={metric.key === "builtUpArea" ? landSize.decimals : 0}
                      suffixClassName="cw-stat-card__unit"
                      durationSec={1.15 + index * 0.1}
                    />
                  ) : (
                    <CountUpPlaceholder />
                  )}
                </p>
                <p className="cw-stat-card__label">{metric.label}</p>
              </div>

              <div className="cw-stat-card__bottom-line" />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
