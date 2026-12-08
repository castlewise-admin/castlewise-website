import type { Metadata } from "next";
import { ForDeveloperContent } from "@/components/features/ForDeveloperContent";

export const metadata: Metadata = {
  title: "For Developers — CastleWise",
  description:
    "Pre-qualified society redevelopment pipelines, leakage-free digital tenders, and verified CDR credibility profiles for developers.",
};

export default function ForDeveloperPage() {
  return <ForDeveloperContent />;
}
