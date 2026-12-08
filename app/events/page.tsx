import type { Metadata } from "next";
import { EventsContent } from "@/components/features/EventsContent";

export const metadata: Metadata = {
  title: "Events & Roundtables — CastleWise",
  description:
    "Roundtables, live product demos, and summits for housing societies, developers, and redevelopment consultants.",
};

export default function EventsPage() {
  return <EventsContent />;
}
