import type { Metadata, Viewport } from "next";
import { BookingProvider } from "@/components/BookingLink";
import "@fontsource/instrument-sans/400.css";
import "@fontsource/instrument-sans/500.css";
import "@fontsource/instrument-sans/600.css";
import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/newsreader/500.css";
import "./globals.css";

const siteUrl = "https://outboundtheory.io";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Cold Email for MSPs & Staffing Agencies | Outbound Theory",
    template: "%s | Outbound Theory",
  },
  description:
    "Outbound Theory builds and runs cold-email systems for MSPs and staffing agencies. Start with a focused 60-day pilot from $3,500 per month.",
  keywords: [
    "B2B lead generation",
    "cold email agency",
    "staffing agency lead generation",
    "MSP lead generation",
    "outbound sales",
  ],
  authors: [{ name: "Outbound Theory" }],
  creator: "Outbound Theory",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Outbound Theory",
    title: "Cold Email for MSPs & Staffing Agencies | Outbound Theory",
    description:
      "A complete cold-email system—targeting, copy, infrastructure, campaign operations, and reply handoff—built for MSPs and staffing agencies.",
  },
  twitter: {
    card: "summary",
    title: "Cold Email for MSPs & Staffing Agencies | Outbound Theory",
    description:
      "A complete cold-email system for MSPs and staffing agencies, starting with a focused 60-day pilot.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2f0e9",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body><BookingProvider>{children}</BookingProvider></body>
    </html>
  );
}
