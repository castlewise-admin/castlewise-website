"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { CountUp } from "@/components/motion/count-up";
import { duration, easeOut } from "@/components/motion/tokens";
import {
  fetchPublicStats,
  PUBLIC_STATS_FALLBACK,
  type PublicStats,
} from "@/lib/public-stats";

type Metric = {
  key: keyof PublicStats;
  label: string;
  tone: "navy" | "cyan" | "ink";
  image?: string;
  imagePos?: string;
};

const METRICS: Metric[] = [
  {
    key: "societyCount",
    label: "Societies on the portal",
    tone: "navy",
    image: "/images/live-stats-redevelopment.jpg",
    imagePos: "center 30%",
  },
  {
    key: "developerCount",
    label: "Verified developers",
    tone: "cyan",
    image: "/images/live-stats-redevelopment.jpg",
    imagePos: "70% 55%",
  },
  {
    key: "societyMemberCount",
    label: "Society members",
    tone: "ink",
    image: "/images/live-stats-redevelopment.jpg",
    imagePos: "20% 70%",
  },
];

type LiveStatsProps = {
  className?: string;
  compact?: boolean;
};

export function LiveStats({ className, compact = false }: LiveStatsProps) {
  const reduceMotion = useReducedMotion();
  const [stats, setStats] = React.useState<PublicStats>(PUBLIC_STATS_FALLBACK);
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    let cancelled = false;
    fetchPublicStats()
      .then((data) => {
        if (!cancelled) {
          setStats(data);
          setReady(true);
        }
      })
      .catch(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      className={`cw-live-stats${compact ? " cw-live-stats--compact" : ""}${className ? ` ${className}` : ""}`}
      aria-label="CastleWise live portal figures"
      data-ready={ready ? "true" : "false"}
    >
      <div className="wrap">
        <motion.div
          className="cw-live-stats__head"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: duration.slow, ease: easeOut }}
        >
          <span className="cw-eyebrow">
            <span className="cw-eyebrow-dot" aria-hidden="true" />
            Live portal figures
          </span>
          <h2>Numbers from the CastleWise platform.</h2>
        </motion.div>

        <div className="cw-live-stats__board">
          {METRICS.map((metric, index) => (
            <motion.article
              key={metric.key}
              className={`cw-stat-card cw-stat-card--${metric.tone}`}
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: duration.slow,
                delay: reduceMotion ? 0 : 0.08 + index * 0.1,
                ease: easeOut,
              }}
            >
              <div className="cw-stat-card__frame">
                <p className="cw-stat-card__number">
                  <CountUp
                    value={stats[metric.key]}
                    durationSec={1.15 + index * 0.1}
                  />
                </p>
                <p className="cw-stat-card__label">{metric.label}</p>
              </div>

              <div className="cw-stat-card__media" aria-hidden="true">
                {metric.image ? (
                  <Image
                    src={metric.image}
                    alt=""
                    fill
                    sizes="180px"
                    className="cw-stat-card__photo"
                    style={{ objectPosition: metric.imagePos }}
                  />
                ) : null}
                <span className="cw-stat-card__gradient" />
                <span className="cw-stat-card__sheen" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
