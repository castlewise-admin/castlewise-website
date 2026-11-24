import type { Metadata } from "next";
import { FinalHome } from "./components/final-home/FinalHome";

export const metadata: Metadata = {
  title: "Castlewise — Redevelopment made faster, simpler, transparent",
  description:
    "One portal for enquiry, member voting, digital tendering and construction compliance, built for housing societies and the developers they choose.",
};

export default function Home() {
  return <FinalHome />;
}
