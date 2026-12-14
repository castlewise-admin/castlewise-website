import type { Metadata } from "next";
import { Figtree, Outfit } from "next/font/google";
import { QueryProvider } from "@/components/providers/query-provider";
import { AppChrome } from "./components/AppChrome";
import { SmoothScroll } from "./components/SmoothScroll";
import { Analytics } from "@vercel/analytics/next";
import "lenis/dist/lenis.css";
import "./globals.css";

/* Geometric display face — matches CASTLEWISE wordmark structure */
const outfit = Outfit({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Castlewise — Real Estate Digital Ecosystem",
  description:
    "GR-compliant redevelopment for 2026. Redevelopment made faster, simpler, and transparent for housing societies.",
  metadataBase: new URL("https://www.castlewise.in"),
  openGraph: {
    title: "Castlewise — Real Estate Digital Ecosystem",
    description:
      "14+ years of redevelopment expertise plus a governed online portal for societies and verified developers.",
    url: "https://www.castlewise.in",
    siteName: "Castlewise",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full ${outfit.variable} ${figtree.variable}`}>
      <body className="min-h-full flex flex-col antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <QueryProvider>
          <SmoothScroll />
          <AppChrome>{children}</AppChrome>
        </QueryProvider>
        <Analytics />
      </body>
    </html>
  );
}
