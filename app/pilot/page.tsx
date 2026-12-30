import type { Metadata } from "next";
import Link from "next/link";
import { FitCheck } from "./fit-check";
import styles from "./pilot.module.css";

const title = "30-Day B2B Cold Email Pilot";
const description = "Explore a founder-led B2B outbound pilot. We prepare your campaign before 30 days of live outreach, weekly reporting and a joint review. Check your fit.";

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
  ["You decide after the pilot.", "Review the evidence together and continue only if it makes sense for both sides."],
];

const questions = [
  ["When do the 30 days start?", "The pilot clock starts on launch day. Before that, we research your market, prepare and check the infrastructure, verify prospects and get your approval on the emails."],
  ["Do you guarantee results?", "No. Demand, offer strength, timing and follow-up all matter. We agree on what counts as a qualified conversation and review the responses each week."],
  ["Who handles interested replies?", "We qualify and route replies to your team with the context they need. Your team handles discovery, proposals and closing."],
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
            <p className={styles.kicker}>B2B client acquisition · 30-day pilot</p>
            <h1 id="pilot-heading">Qualified sales conversations—<em>without hiring an SDR.</em></h1>
            <p className={styles.lede}>We research your buyers, prepare the sending infrastructure and write emails for your approval. Once we launch, we manage 30 days of outreach and put qualified replies in your team’s hands.</p>
            <a href="#fit-check" className={styles.cta}>See if your market qualifies <span aria-hidden="true">↓</span></a>
            <p className={styles.ctaNote}>Seven questions · Instant fit recommendation</p>
          </div>

          <figure className={styles.specimen}>
            <figcaption><strong>What we build</strong><span>Illustrative example</span></figcaption>
            <div className={styles.specimenBody}>
              <p className={styles.kicker}>Sample targeting brief</p>
              <h2>Growth beyond referrals</h2>
              <dl className={styles.brief}>
                <div><dt>Target accounts</dt><dd>High-value B2B service providers</dd></div>
                <div><dt>Buying signal</dt><dd>Expansion into a new market</dd></div>
                <div><dt>Buyer</dt><dd>Founder or head of sales</dd></div>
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
              <p><strong>01 · Preparation</strong><br />We discuss a one-time setup and pilot fee on the discovery call, based on scope and requirements. We review any additional costs for software, domains and mailboxes upfront.</p>
              <p><strong>02 · 30-day outbound pilot</strong><br />After preparation, the 30 days begin at launch. We test audiences and messaging, manage replies and report weekly. We review performance with you at the end.</p>
              <p><strong>03 · Optional ongoing partnership</strong><br />There’s no obligation to continue. If we both agree the results justify it, we keep sourcing prospects, testing campaigns and qualifying replies on a month-to-month retainer.</p>
            </div>
            <FitCheck contactEmail={process.env.PILOT_CONTACT_EMAIL} />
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
