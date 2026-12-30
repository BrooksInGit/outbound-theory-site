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

const title = "Outbound Theory | B2B Cold Email & Outbound Lead Generation";
const description = "Outbound Theory is a founder-led B2B outbound agency specializing in targeted cold email campaigns, prospect research, and qualified sales conversations. Validate outbound with a structured 30-day pilot before committing to an ongoing partnership.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Outbound Theory",
  },
  description,
  keywords: [
    "B2B lead generation",
    "cold email agency",
    "B2B client acquisition",
    "prospect research",
    "outbound sales",
  ],
  authors: [{ name: "Outbound Theory" }],
  creator: "Outbound Theory",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Outbound Theory",
    title,
    description,
  },
  twitter: {
    card: "summary",
    title,
    description,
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
