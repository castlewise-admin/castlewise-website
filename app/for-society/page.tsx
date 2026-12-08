import type { Metadata } from "next";
import { ForSocietyContent } from "@/components/features/ForSocietyContent";

export const metadata: Metadata = {
  title: "For Housing Societies — CastleWise",
  description:
    "Governed, GR-2026 compliant redevelopment for housing societies. Verified developers, OTP e-voting, document vault, and side-by-side offer comparison.",
};

export default function ForSocietyPage() {
  return <ForSocietyContent />;
}
