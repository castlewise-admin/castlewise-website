import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { AppChrome } from "./components/AppChrome";
import { SmoothScroll } from "./components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CastleWise — Governed Redevelopment Portal for Housing Societies",
  description:
    "GR-compliant redevelopment for 2026. Redevelopment made faster, simpler, and transparent for housing societies.",
  metadataBase: new URL("https://www.castlewise.in"),
  openGraph: {
    title: "CastleWise — Governed Redevelopment Portal for Housing Societies",
    description:
      "14+ years of redevelopment expertise plus a governed online portal for societies and verified developers.",
    url: "https://www.castlewise.in",
    siteName: "CastleWise",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`h-full ${bricolage.variable} ${figtree.variable}`}>
      <body className="min-h-full flex flex-col antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SmoothScroll />
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
