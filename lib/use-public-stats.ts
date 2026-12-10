"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchPublicStats, PUBLIC_STATS_FALLBACK } from "@/lib/public-stats";

/** Re-check the platform often enough that a new member shows up while the page is open. */
const POLL_MS = 2000;

export function usePublicStats() {
  return useQuery({
    queryKey: ["public-stats"],
    queryFn: ({ signal }) => fetchPublicStats({ signal }),
    placeholderData: PUBLIC_STATS_FALLBACK,
    staleTime: 0,
    refetchInterval: POLL_MS,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
  });
}
