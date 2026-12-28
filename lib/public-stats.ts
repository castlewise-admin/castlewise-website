export type PublicStats = {
  societyMemberCount: number;
  developerCount: number;
  societyCount: number;
  /** Total plot land size of listed societies, in square meters. */
  builtUpArea: number;
  /** Same total, ready to display, e.g. "220k sq.mtr". */
  areaOfOpportunity: string;
};

export const PUBLIC_STATS_FALLBACK: PublicStats = {
  societyMemberCount: 0,
  developerCount: 0,
  societyCount: 0,
  builtUpArea: 0,
  areaOfOpportunity: "0 sq.mtr",
};

export function formatLandSize(squareMeters: number): {
  value: number;
  suffix: string;
  label: string;
  decimals: number;
} {
  const sqM = Math.max(0, Number.isFinite(squareMeters) ? squareMeters : 0);
  if (sqM >= 1_000_000) {
    const value = Math.round((sqM / 1_000_000) * 10) / 10;
    const text = Number.isInteger(value) ? String(value) : value.toFixed(1);
    return {
      value,
      suffix: "m sq.mtr",
      label: `${text}m sq.mtr`,
      decimals: Number.isInteger(value) ? 0 : 1,
    };
  }
  if (sqM >= 1000) {
    const value = Math.round((sqM / 1000) * 10) / 10;
    const text = Number.isInteger(value) ? String(value) : value.toFixed(1);
    return {
      value,
      suffix: "k sq.mtr",
      label: `${text}k sq.mtr`,
      decimals: Number.isInteger(value) ? 0 : 1,
    };
  }
  const value = Math.round(sqM);
  return { value, suffix: " sq.mtr", label: `${value} sq.mtr`, decimals: 0 };
}

type StatsResponse = {
  success?: boolean;
  stale?: boolean;
  data?: Partial<PublicStats> & {
    areaOfOpportunity?: string;
  };
};

/** Browser calls same-origin proxy; the route fetches platform.castlewise.in server-side. */
const PUBLIC_STATS_URL = "/api/public/stats";

export async function fetchPublicStats(
  init?: RequestInit,
): Promise<PublicStats> {
  const res = await fetch(PUBLIC_STATS_URL, {
    ...init,
    cache: "no-store",
    headers: { Accept: "application/json", ...(init?.headers ?? {}) },
  });
  if (!res.ok) {
    throw new Error("Public stats request failed");
  }
  const json = (await res.json()) as StatsResponse;
  // A stale reply is treated as a failure, so a failed poll keeps the last live figures.
  if (!json?.success || !json.data || json.stale) {
    throw new Error("Public stats response was empty");
  }
  const builtUpArea = Number(json.data.builtUpArea);
  const landSize = Number.isFinite(builtUpArea) ? builtUpArea : 0;
  const areaOfOpportunity =
    typeof json.data.areaOfOpportunity === "string" && json.data.areaOfOpportunity.trim()
      ? json.data.areaOfOpportunity.trim()
      : formatLandSize(landSize).label;

  return {
    societyMemberCount: Number(json.data.societyMemberCount) || 0,
    developerCount: Number(json.data.developerCount) || 0,
    societyCount: Number(json.data.societyCount) || 0,
    builtUpArea: landSize,
    areaOfOpportunity,
  };
}
