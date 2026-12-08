"use client";

import * as React from "react";
import { Building2, HardHat, Users } from "lucide-react";
import { CountUp } from "@/components/motion/count-up";
import {
  fetchPublicStats,
  PUBLIC_STATS_FALLBACK,
  type PublicStats,
} from "@/lib/public-stats";

const METRICS: {
  key: keyof PublicStats;
  label: string;
  icon: typeof Users;
}[] = [
  { key: "societyCount", label: "Societies on the portal", icon: Building2 },
  { key: "developerCount", label: "Verified developers", icon: HardHat },
  { key: "societyMemberCount", label: "Society members", icon: Users },
];

type LiveStatsProps = {
  className?: string;
  compact?: boolean;
};

export function LiveStats({ className, compact = false }: LiveStatsProps) {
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
        <div className="cw-live-stats__head">
          <span className="cw-eyebrow">
            <span className="cw-eyebrow-dot" aria-hidden="true" />
            Live portal figures
          </span>
          <h2>Numbers from the CastleWise platform.</h2>
        </div>

        <div className="cw-live-stats__grid">
          {METRICS.map(({ key, label, icon: Icon }) => (
            <article key={key} className="cw-live-stats__card">
              <span className="cw-live-stats__icon" aria-hidden="true">
                <Icon size={18} strokeWidth={2} />
              </span>
              <strong className="cw-live-stats__value">
                <CountUp value={stats[key]} />
              </strong>
              <span className="cw-live-stats__label">{label}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
