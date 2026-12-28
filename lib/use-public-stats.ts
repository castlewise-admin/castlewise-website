"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPublicStats, PUBLIC_STATS_FALLBACK } from "@/lib/public-stats";

/** Refresh live portal figures every two minutes while the page is open. */
const POLL_MS = 2 * 60 * 1000;

export function usePublicStats() {
  const { data, isError, isSuccess } = useQuery({
    queryKey: ["public-stats"],
    queryFn: ({ signal }) => fetchPublicStats({ signal }),
    staleTime: POLL_MS,
    refetchInterval: POLL_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: false,
  });

  // Stay empty while loading so a stale fallback never flashes before the live figures.
  return {
    data: data ?? (isError ? PUBLIC_STATS_FALLBACK : undefined),
    isSuccess,
  };
}
