import type { Metadata } from "next";
import Link from "next/link";
import styles from "../pilot.module.css";

const title = "Pilot Fit Check Privacy";
const description = "How the Outbound Theory pilot fit check handles your answers.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title: `${title} | Outbound Theory`, description, url: "/pilot/privacy", siteName: "Outbound Theory", type: "website" },
  twitter: { title: `${title} | Outbound Theory`, description, card: "summary" },
  alternates: { canonical: "/pilot/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className={`${styles.wrap} ${styles.privacy}`}>
      <Link href="/pilot">← Back to the 30-day pilot</Link>
      <h1>Fit check privacy</h1>
      <p>The Outbound Theory pilot fit check uses your answers in your browser to show a recommendation. The fit check does not send your answers to Outbound Theory or store them after you leave or refresh the page.</p>
      <p>If you choose to draft an inquiry, your answers are included in the draft for you to review. We receive the information you decide to send. When you open the calendar, Calendly handles the booking details you enter. We don’t pass your fit-check answers to Calendly.</p>
    </main>
  );
}
