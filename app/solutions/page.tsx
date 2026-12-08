import type { Metadata } from "next";
import { SolutionsContent } from "@/components/features/SolutionsContent";

export const metadata: Metadata = {
  title: "Solutions — CastleWise Portal & Redevelopment SOP",
  description:
    "Digital tendering, end-to-end PMC support, and the CastleWise portal redevelopment SOP from registration to developer appointment.",
};

export default function SolutionsPage() {
  return <SolutionsContent />;
}
