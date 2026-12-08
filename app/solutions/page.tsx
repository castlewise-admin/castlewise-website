import type { Metadata } from "next";
import { SolutionsContent } from "@/components/features/SolutionsContent";

export const metadata: Metadata = {
  title: "Solutions — CastleWise Portal & Redevelopment Models",
  description:
    "Digital tendering, end-to-end PMC support, and redevelopment models including Limited Self Development.",
};

export default function SolutionsPage() {
  return <SolutionsContent />;
}
