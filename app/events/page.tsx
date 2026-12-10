import type { Metadata } from "next";
import { EventsContent } from "@/components/features/EventsContent";

export const metadata: Metadata = {
  title: "Events — CastleWise",
  description:
    "CastleWise redevelopment expos and digital transformation summits for housing societies, developers, and industry partners across Pune.",
};

export default function EventsPage() {
  return <EventsContent />;
}
