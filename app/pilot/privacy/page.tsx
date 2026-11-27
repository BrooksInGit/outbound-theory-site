import type { Metadata } from "next";
import Link from "next/link";
import styles from "../pilot.module.css";

export const metadata: Metadata = {
  title: "Pilot Fit Check Privacy",
  description: "How the Outbound Theory pilot fit check handles your answers.",
  alternates: { canonical: "/pilot/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className={`${styles.wrap} ${styles.privacy}`}>
      <Link href="/pilot">← Back to the 60-day pilot</Link>
      <h1>Fit check privacy</h1>
      <p>The Outbound Theory pilot fit check uses your answers in your browser to show a recommendation. The fit check does not send your answers to Outbound Theory or store them after you leave or refresh the page.</p>
      <p>If you choose to draft an inquiry, your answers are included in the draft for you to review. We receive the information you decide to send. If you follow a booking link, the booking provider handles the information you enter on its site.</p>
    </main>
  );
}
