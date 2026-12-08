import type { Metadata } from "next";
import { AboutContent } from "@/components/features/AboutContent";

export const metadata: Metadata = {
  title: "About — CastleWise",
  description:
    "India's Land Transaction Lifecycle Management company. 14+ years of redevelopment expertise paired with a governed online portal.",
};

export default function AboutPage() {
  return <AboutContent />;
}
