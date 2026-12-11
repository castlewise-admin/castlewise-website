import type { Metadata } from "next";
import { PlansContent } from "@/components/features/PlansContent";

export const metadata: Metadata = {
  title: "Society Plans — Castlewise",
  description:
    "Standard, Premium, and Ultra society plans priced per member, plus offline Silver to Diamond PMC support tiers.",
};

export default function PlansPage() {
  return <PlansContent />;
}
