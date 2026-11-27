import type { Metadata } from "next";
import Link from "next/link";
import { FitCheck } from "./fit-check";
import styles from "./pilot.module.css";

const title = "60-Day Cold Email Pilot";
const description = "A managed cold email pilot for MSPs and staffing firms. See what we build in 60 days, review pricing, and check whether your market is a fit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/pilot" },
  openGraph: { title: `${title} | Outbound Theory`, description, url: "/pilot", siteName: "Outbound Theory", type: "website" },
  twitter: { title: `${title} | Outbound Theory`, description, card: "summary" },
};

const objections = [
  ["Your main domain stays separate.", "We set up dedicated sending domains and monitor inbox health."],
  ["You see what buyers actually say.", "Each week, we report on reply quality and what we’ll test next."],
  ["You decide after 60 days.", "Continue month to month or stop after the initial term."],
];

const questions = [
  ["When does outreach start?", "We aim to launch the first campaign in 2–4 weeks, depending on market research, sending setup, and approvals. You review the audience and copy before anything goes out."],
  ["How many meetings should I expect?", "We agree on what counts as a qualified reply before launch and review response quality each week. Meeting volume depends on the market, offer, and follow-up."],
  ["Who handles interested replies?", "We route interested replies to your team with the context they need to follow up. Your team handles discovery, proposals, and closing."],
];

export default function PilotPage() {
  return (
    <div className={styles.page}>
      <a className="skip-link" href="#pilot-main">Skip to content</a>
      <header className={`${styles.header} ${styles.wrap}`}>
        <Link className="mark" href="/" aria-label="Outbound Theory home">
          <span className="mark-orbit" aria-hidden="true"><i /><i /></span>
          <span>Outbound<br />Theory</span>
        </Link>
      </header>

      <main id="pilot-main">
        <section className={`${styles.hero} ${styles.wrap}`} aria-labelledby="pilot-heading">
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>60-day outbound pilot · MSPs & staffing firms</p>
            <h1 id="pilot-heading">Qualified sales conversations <em>without hiring an SDR.</em></h1>
            <p className={styles.lede}>We find the right accounts, write and run your cold emails, and route interested replies to your team. We aim to launch your first campaign in 2–4 weeks.</p>
            <a href="#fit-check" className={styles.cta}>See if your market qualifies <span aria-hidden="true">↓</span></a>
            <p className={styles.ctaNote}>Four questions · Instant fit recommendation</p>
          </div>

          <figure className={styles.specimen}>
            <figcaption><strong>What we build</strong><span>Illustrative MSP example</span></figcaption>
            <div className={styles.specimenBody}>
              <p className={styles.kicker}>Sample targeting brief</p>
              <h2>Managed IT for multi-site businesses</h2>
              <dl className={styles.brief}>
                <div><dt>Target accounts</dt><dd>Regional businesses with multiple locations</dd></div>
                <div><dt>Buying signal</dt><dd>A new office opening or relocation</dd></div>
                <div><dt>Buyer</dt><dd>Owner or operations lead</dd></div>
              </dl>
              <dl className={styles.deliverables}>
                <div><dt>Sending setup</dt><dd>Dedicated domains and authenticated inboxes</dd></div>
                <div><dt>Weekly report</dt><dd>Reply quality by segment and the next test</dd></div>
                <div><dt>Reply handoff</dt><dd>Interested reply, account context, and next step</dd></div>
              </dl>
            </div>
          </figure>
        </section>

        <ul className={`${styles.objections} ${styles.wrap}`} aria-label="Common questions about the pilot">
          {objections.map(([heading, copy]) => (
            <li key={heading}><strong>{heading}</strong><p>{copy}</p></li>
          ))}
        </ul>

        <section className={styles.fitBand} aria-labelledby="fit-check">
          <div className={`${styles.fitGrid} ${styles.wrap}`}>
            <div className={styles.terms} id="pilot-terms">
              <p className={styles.kicker}>Pilot terms</p>
              <h2>Know what you’re committing to.</h2>
              <p className={styles.price}><small>Starting at</small><strong>$3,500</strong><span> / month</span></p>
              <p className={styles.initialTerm}>60-day initial term · No setup fee</p>
              <p>We approve third-party mailbox and software costs with you in advance and bill them separately at cost.</p>
              <p>If we miss an agreed build or launch deliverable for reasons within our control, management fees pause until it’s delivered.</p>
            </div>
            <FitCheck bookingUrl={process.env.NEXT_PUBLIC_BOOKING_URL} contactEmail={process.env.PILOT_CONTACT_EMAIL} />
          </div>
        </section>

        <section className={`${styles.faq} ${styles.wrap}`} aria-labelledby="pilot-faq">
          <h2 id="pilot-faq">Before you start.</h2>
          <div>
            {questions.map(([question, answer]) => (
              <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>
            ))}
          </div>
        </section>
      </main>

      <footer className={`${styles.footer} ${styles.wrap}`}>
        <small>© {new Date().getFullYear()} Outbound Theory</small>
        <nav aria-label="Pilot footer">
          <a href="#pilot-terms">Pilot terms</a>
          <Link href="/pilot/privacy">Fit check privacy</Link>
        </nav>
      </footer>
    </div>
  );
}
