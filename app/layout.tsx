import type { Metadata } from "next";
import { AppChrome } from "./components/AppChrome";
import "./globals.css";

export const metadata: Metadata = {
  title: "CastleWise — Building the Future of Land Transactions in India",
  description:
    "GR-compliant redevelopment for 2026. Redevelopment made faster, simpler, and transparent for housing societies.",
  metadataBase: new URL("https://www.castlewise.in"),
  openGraph: {
    title: "CastleWise — Building the Future of Land Transactions in India",
    description:
      "14+ years of redevelopment expertise plus a governed online portal for societies and verified developers.",
    url: "https://www.castlewise.in",
    siteName: "CastleWise",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <AppChrome>{children}</AppChrome>
      </body>
    </html>
  );
}
