import type { Metadata } from "next";
import { Inter, Manrope, Nunito_Sans, Source_Sans_3 } from "next/font/google";
import { MotionRoot } from "./components/MotionRoot";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import "./globals.css";

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CastleWise — Building the Future of Land Transactions in India",
  description:
    "India's first Land Transaction Lifecycle Management company. Redevelopment made faster, simpler, and transparent for housing societies.",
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
    <html
      lang="en"
      className={`${body.variable} ${inter.variable} ${manrope.variable} ${nunitoSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased" style={{ background: "#ffffff" }}>
        <MotionRoot>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </MotionRoot>
      </body>
    </html>
  );
}
