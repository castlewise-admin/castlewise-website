export type PublicStats = {
  societyMemberCount: number;
  developerCount: number;
  societyCount: number;
  /** Built-up area of opportunity, in lakh sq.ft. */
  builtUpArea: number;
};

export const PUBLIC_STATS_FALLBACK: PublicStats = {
  societyMemberCount: 978,
  developerCount: 41,
  societyCount: 178,
  builtUpArea: 48,
};

type StatsResponse = {
  success?: boolean;
  data?: Partial<PublicStats>;
};

const PUBLIC_STATS_URL =
  "https://platform.castlewise.in/api/public/stats";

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
  if (!json?.success || !json.data) {
    throw new Error("Public stats response was empty");
  }
  return {
    societyMemberCount: Number(json.data.societyMemberCount) || 0,
    developerCount: Number(json.data.developerCount) || 0,
    societyCount: Number(json.data.societyCount) || 0,
    builtUpArea:
      Number(json.data.builtUpArea) || PUBLIC_STATS_FALLBACK.builtUpArea,
  };
}
