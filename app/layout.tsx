import type { Metadata } from "next";
import { Epilogue, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const display = Epilogue({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CastleWise — Society Redevelopment, Simplified",
  description:
    "One secure SaaS portal for housing society redevelopment in India — enquiry, voting, digital tendering, and compliance through construction.",
  metadataBase: new URL("https://www.castlewise.in"),
  openGraph: {
    title: "CastleWise — Society Redevelopment, Simplified",
    description:
      "Start with an enquiry, explore digital tendering plans, and onboard your society in minutes.",
    url: "https://www.castlewise.in",
    siteName: "CastleWise",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased" style={{ background: "#070d1a" }}>
        {children}
      </body>
    </html>
  );
}
