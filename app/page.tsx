import type { Metadata } from "next";
import { CastlewiseHome } from "./components/CastlewiseHome";

export const metadata: Metadata = {
  title: "CastleWise — Governed Redevelopment Portal for Housing Societies",
  description:
    "Manage your society's redevelopment from consent to conveyance. Verified developers, leakage-free digital tenders, OTP e-voting, and GR-2026 workflows.",
};

export default function Home() {
  return <CastlewiseHome />;
}
