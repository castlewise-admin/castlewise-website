export type PublicStats = {
  societyMemberCount: number;
  developerCount: number;
  societyCount: number;
};

export const PUBLIC_STATS_FALLBACK: PublicStats = {
  societyMemberCount: 978,
  developerCount: 41,
  societyCount: 178,
};

type StatsResponse = {
  success?: boolean;
  data?: Partial<PublicStats>;
};

export async function fetchPublicStats(
  init?: RequestInit,
): Promise<PublicStats> {
  try {
    const res = await fetch("/api/public/stats", {
      ...init,
      headers: { Accept: "application/json", ...(init?.headers ?? {}) },
    });
    if (!res.ok) return PUBLIC_STATS_FALLBACK;
    const json = (await res.json()) as StatsResponse;
    if (!json?.success || !json.data) return PUBLIC_STATS_FALLBACK;
    return {
      societyMemberCount: Number(json.data.societyMemberCount) || 0,
      developerCount: Number(json.data.developerCount) || 0,
      societyCount: Number(json.data.societyCount) || 0,
    };
  } catch {
    return PUBLIC_STATS_FALLBACK;
  }
}
