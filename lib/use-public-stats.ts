"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPublicStats, PUBLIC_STATS_FALLBACK } from "@/lib/public-stats";

/** Refresh live portal figures every two minutes while the page is open. */
const POLL_MS = 2 * 60 * 1000;

export function usePublicStats() {
  return useQuery({
    queryKey: ["public-stats"],
    queryFn: ({ signal }) => fetchPublicStats({ signal }),
    placeholderData: PUBLIC_STATS_FALLBACK,
    staleTime: POLL_MS,
    refetchInterval: POLL_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: false,
  });
}
