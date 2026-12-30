import { BookingLink } from "@/components/BookingLink";
import { bookingUrl } from "@/components/booking";
import { MobileMenu } from "@/components/MobileMenu";
import { StickyCta } from "@/components/StickyCta";

const hasBookingUrl = Boolean(bookingUrl);
const fitCheckUrl = "/pilot#fit-check";
const contactEmail = process.env.CONTACT_EMAIL || process.env.PILOT_CONTACT_EMAIL || "";

// Founder block. Edit these before launch; drop a square photo at public/founder.jpg and set photo to "/founder.jpg".
const founder = {
  name: "James Brooks",
  role: "Founder",
  photo: "",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
};

const services = [
  {
    number: "01",
    title: "Find the right buyers",
    text: "We define your ideal customer profile, group accounts by need and look for buying signals. Then we research decision-makers and verify their contact details.",
    note: "Market segments · buying signals · verified prospects",
  },
  {
    number: "02",
    title: "Protect your reputation",
    text: "We set up dedicated sending domains, authenticate your email and monitor inbox health. Your primary domain stays separate from outbound campaigns.",
    note: "SPF, DKIM and DMARC · deliverability monitoring",
  },
  {
    number: "03",
    title: "Run, learn, improve",
    text: "We write conversational cold emails, manage sending and qualify replies. Your team gets interested prospects with context for the next conversation.",
    note: "A/B testing · reply routing · weekly performance reports",
  },
];

const processSteps = [
  { title: "Diagnose", timing: "Research", deliverable: "Targeting brief", text: "We look at your best customers. What changed just before they bought? Who made the decision? We use those patterns to choose an audience and define a qualified reply." },
  { title: "Build", timing: "Preparation", deliverable: "Approved campaign", text: "We prepare the sending infrastructure and verify each prospect list. You review the audience and the emails, including the reason we’re reaching out now." },
  { title: "Launch", timing: "Live pilot", deliverable: "Reply qualification", text: "We start with small groups, monitor delivery and read the replies. When a buyer shows interest, we pass along the conversation and the account details." },
  { title: "Improve", timing: "Every week", deliverable: "Report and next test", text: "We compare reply quality across segments and run A/B tests that change one thing at a time. Each week, we show you what changed and what we’ll test next." },
];

const phases = [
  {
    title: "Preparation",
    summary: "Build the foundation for a targeted campaign.",
    items: ["Define your ideal customer profile", "Research target markets and buying signals", "Configure sending domains and mailboxes", "Check authentication and deliverability", "Source and verify prospects", "Write campaign copy for your approval"],
  },
  {
    title: "30-Day Outbound Pilot",
    summary: "Launch, measure and refine. Your 30 days start at launch.",
    items: ["One-time setup and pilot fee", "30 days of live campaign management", "Test audience and message fit", "Run A/B tests and refine the campaign", "Share weekly performance reports", "Review results together at the end", "No obligation to continue"],
  },
  {
    title: "Ongoing Partnership",
    summary: "Optional, if the results and economics work for us both.",
    items: ["Monthly retainer, month to month", "Keep sourcing verified prospects", "Manage and optimize campaigns", "Test new audiences and messages", "Qualify and route replies", "Report on performance"],
  },
];

const faqs = [
  {
    q: "What types of businesses do you work with?",
    a: "We work with B2B companies across industries that have a proven offer, meaningful customer value and a clearly identifiable target market. We build each campaign around your buyers, the signals that indicate a need and your sales goals.",
  },
  {
    q: "How does the 30-day pilot work?",
    a: "We research your market, prepare the sending infrastructure and develop the campaign with you. The 30 days start when the campaign goes live. We manage outreach, test messaging and report on performance throughout the pilot.",
  },
  {
    q: "How much does it cost?",
    a: "We charge a one-time setup and pilot fee. We discuss pricing on the discovery call based on campaign scope and infrastructure requirements. If we both choose to continue, ongoing management runs on a monthly retainer.",
  },
  {
    q: "Are there additional costs?",
    a: "Third-party software, sending domains, mailboxes and other infrastructure may cost extra. We discuss these costs with you before the engagement begins.",
  },
  {
    q: "Am I required to continue after the pilot?",
    a: "No. We review the results together, including the quality of sales conversations and what it costs to reach the right buyers. You can stop there. If we both see a good fit, we can continue month to month.",
  },
  {
    q: "Do you guarantee results?",
    a: "No. Demand, offer strength, targeting, messaging and sales follow-up all affect results. We measure how your market responds and use that evidence to improve the campaign.",
  },
  {
    q: "How do you protect deliverability?",
    a: "We use dedicated sending domains, configure email authentication, verify addresses and monitor delivery. We adjust sending when we see issues. Your primary domain stays separate.",
  },
  {
    q: "Do I approve the emails before they send?",
    a: "Yes. You review and approve the audience, offer and copy before launch. We agree on how to review changes as we learn from replies.",
  },
  {
    q: "Who manages the campaign and replies?",
    a: "James manages the campaign. We agree on what qualifies as interest, then route those replies to your team with the conversation and account context. You handle discovery, proposals and closing.",
  },
  {
    q: "What will I see in the weekly report?",
    a: "You’ll see delivery, replies and qualified conversations by audience and message. We review what buyers said, which objections came up and what we recommend testing next.",
  },
];

function Arrow() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

function Mark() {
  return (
    <a className="mark" href="#top" aria-label="Outbound Theory home">
      <span className="mark-orbit" aria-hidden="true"><i /><i /></span>
      <span>Outbound<br />Theory</span>
    </a>
  );
}

function SectionCta({ lead, light = false, secondary }: { lead: string; light?: boolean; secondary?: React.ReactNode }) {
  return (
    <div className={`section-cta${light ? " light" : ""}`}>
      <p>{lead}</p>
      <div className="section-cta-actions">
        <BookingLink className={light ? "button button-light" : "button button-primary"} />
        {secondary}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main id="top">
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className="site-header shell">
        <Mark />
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="#pilot">Pilot</a>
          <a href="#fit">Fit</a>
          <a href="#faq">FAQs</a>
        </nav>
        <BookingLink className="nav-cta" />
        <MobileMenu />
      </header>

      <div id="main-content">
        <section className="hero shell" aria-labelledby="hero-heading">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span>B2B client acquisition · 30-day pilot</span></p>
            <h1 id="hero-heading">Qualified sales conversations—<em>without hiring <span className="mobile-break">an SDR.</span></em></h1>
            <p className="hero-lede">
              Outbound Theory builds and manages targeted cold email campaigns that connect B2B companies with their ideal customers and turn relevant prospects into qualified sales conversations.
            </p>
            <div className="hero-actions">
              <BookingLink />
              <a className="text-link" href={fitCheckUrl}>Or check your fit in 7 questions <span aria-hidden="true">→</span></a>
            </div>
            <p className="focus-line">
              <strong>You approve the audience and copy.</strong> Your main domain stays out of the sending system.
            </p>
          </div>

          <aside className="field-note reveal reveal-delay" aria-label="Illustrative campaign framework">
            <div className="note-topline"><span>Campaign field note</span><span>No. 01</span></div>
            <div className="note-title">
              <span>Audience before<br />automation.</span>
              <span className="scribble" aria-hidden="true">the rule</span>
            </div>
            <div className="note-grid">
              <div><small>SEGMENT</small><strong>High-value B2B services</strong><span>Specialist providers</span></div>
              <div><small>SIGNAL</small><strong>Expansion into a new market</strong><span>First regional office</span></div>
              <div><small>ROLE</small><strong>Founder / Head of Sales</strong><span>Owns the growth plan</span></div>
              <div><small>ANGLE</small><strong>Growth beyond referrals</strong><span>Reach buyers in the new region</span></div>
            </div>
            <div className="note-flow" aria-hidden="true">
              <span>market</span><i /><span>signal</span><i /><span>message</span><i /><span>reply</span>
            </div>
            <p className="note-caption">Illustrative framework only. We research your audience and agree on the message with you before launch.</p>
          </aside>
        </section>

        <section className="ticker" aria-label="Core capabilities">
          <div>
            <span>Research</span><b>✳</b><span>Positioning</span><b>✳</b><span>Infrastructure</span><b>✳</b><span>Copy</span><b>✳</b><span>Testing</span><b>✳</b><span>Learning</span>
          </div>
        </section>

        <section className="thesis shell section-pad">
          <div className="section-index"><span>01</span><span>The thesis</span></div>
          <div className="thesis-copy">
            <p>A reason to reach out. A reason to reply.</p>
            <h2>Who needs your offer, and why now?</h2>
            <p className="body-copy">A company opening its first regional office may need to reach buyers beyond its referral network. That change gives us a reason to write. Sending more emails can’t replace that research.</p>
          </div>
        </section>

        <section id="services" className="services section-dark section-pad">
          <div className="shell">
            <div className="section-heading light">
              <div className="section-index"><span>02</span><span>What we do</span></div>
              <div>
                <h2>We run your outbound campaign.</h2>
                <p>Work directly with the founder on every step, from prospect research to the handoff to your sales team.</p>
              </div>
            </div>
            <div className="service-list">
              {services.map((service) => (
                <article key={service.number} className="service-row">
                  <span className="service-number">{service.number}</span>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <span className="service-note">{service.note}</span>
                </article>
              ))}
            </div>
            <SectionCta
              light
              lead="Which buyers would you like to reach?"
              secondary={<a className="text-link" href="#pilot">See what the pilot includes <span aria-hidden="true">↓</span></a>}
            />
          </div>
        </section>

        <section className="verticals shell section-pad" aria-labelledby="verticals-heading">
          <div className="section-index"><span>03</span><span>Who we work with</span></div>
          <div className="verticals-intro">
            <h2 id="verticals-heading">Built for businesses ready to grow beyond referrals.</h2>
            <p>The best outbound campaigns start with a proven offer, a clearly defined customer, and a business ready to turn new conversations into revenue.</p>
          </div>
          <div className="vertical-grid">
            <article className="vertical-panel services-profile">
              <div className="vertical-kicker"><span>Profile 01</span><span>Services</span></div>
              <h3>High-value<br /><em>B2B services</em></h3>
              <p>For businesses selling specialized services where a single new customer can generate meaningful long-term revenue.</p>
              <ul>
                <li>Proven service offering</li>
                <li>High customer lifetime value</li>
                <li>Clearly identifiable decision-makers</li>
              </ul>
              <BookingLink className="panel-cta" />
            </article>
            <article className="vertical-panel growth-profile">
              <div className="vertical-kicker"><span>Profile 02</span><span>Growth</span></div>
              <h3>Growth-focused<br /><em>B2B companies</em></h3>
              <p>For companies looking to establish a repeatable acquisition channel without building an internal outbound sales team.</p>
              <ul>
                <li>Established product or service</li>
                <li>Reachable target market</li>
                <li>Capacity to handle new sales opportunities</li>
              </ul>
              <BookingLink className="panel-cta" />
            </article>
          </div>
        </section>

        <section id="process" className="process section-pad">
          <div className="shell">
            <div className="section-heading">
              <div className="section-index"><span>04</span><span>The process</span></div>
              <div>
                <h2>Strategy first.<br /><em>Systems second.</em></h2>
                <p>We test who to reach, what to say and when to get in touch. Each round of replies guides the next decision.</p>
              </div>
            </div>
            <ol className="process-list">
              {processSteps.map((step, index) => (
                <li key={step.title}>
                  <span className="process-count">0{index + 1}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <div className="process-detail"><p>{step.text}</p><span>{step.timing} · {step.deliverable}</span></div>
                  </div>
                </li>
              ))}
            </ol>
            <SectionCta lead="Let’s talk through your market in 30 minutes." />
          </div>
        </section>

        <section id="pilot" className="pilot section-dark section-pad">
          <div className="shell">
            <div className="section-heading light">
              <div className="section-index"><span>05</span><span>A lower-risk way to start</span></div>
              <div>
                <h2>Prove the channel before committing to it.</h2>
                <p>Start with a 30-day outbound pilot. We handle the research, infrastructure, and campaign execution so you can evaluate real market response before committing to an ongoing partnership.</p>
              </div>
            </div>
            <div className="pilot-grid">
              {phases.map((phase, index) => (
                <article className="pilot-phase" key={phase.title}>
                  <span>Phase 0{index + 1}</span>
                  <h3>{phase.title}</h3>
                  <p>{phase.summary}</p>
                  <ul>{phase.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              ))}
            </div>
            <div className="pilot-commitment">
              <span>Timing &amp; costs</span>
              <div>
                <p><strong>Infrastructure preparation happens before the 30-day pilot.</strong></p>
                <p>We discuss the one-time fee on the discovery call based on your scope and requirements. Third-party infrastructure and software may cost extra. We’ll review those costs with you upfront.</p>
              </div>
              <BookingLink className="button button-light">Explore a pilot</BookingLink>
            </div>
          </div>
        </section>

        <section id="founder" className="founder shell section-pad" aria-labelledby="founder-heading">
          <div className="section-index"><span>06</span><span>Who you work with</span></div>
          <div className="founder-grid">
            <div className="founder-photo">
              {founder.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={founder.photo} alt={`${founder.name}, ${founder.role} of Outbound Theory`} width={480} height={480} />
              ) : (
                <span aria-hidden="true">{founder.name.split(" ").map((part) => part[0]).join("")}</span>
              )}
            </div>
            <div className="founder-copy">
              <h2 id="founder-heading">You work with the person <em>building your system.</em></h2>
              <p>
                I’m {founder.name.split(" ")[0]}. I’ve spent more than ten years building data and analytics systems for large companies in automotive, media, and healthcare.
                I bring that same discipline to Outbound Theory. I segment your audience, design tests and track which messages lead to qualified conversations.
              </p>
              <p>You work directly with me. Each week, I walk you through the numbers and the replies behind them. Together we decide what to change, what to keep and where we need more evidence.</p>
              <div className="founder-meta">
                <span><strong>{founder.name}</strong> · {founder.role}</span>
                {founder.linkedin && <a className="text-link" href={founder.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>}
              </div>
              <div className="section-cta-actions">
                <BookingLink>Book a fit call with {founder.name.split(" ")[0]}</BookingLink>
              </div>
            </div>
          </div>
        </section>

        <section id="fit" className="fit shell section-pad">
          <div className="fit-heading">
            <div className="section-index"><span>07</span><span>Working together</span></div>
            <h2>Good outbound starts with an honest fit.</h2>
          </div>
          <div className="fit-columns">
            <article className="fit-card fit-yes">
              <div className="fit-label"><span>Best fit</span><span aria-hidden="true">◎</span></div>
              <ul>
                <li><span>01</span><p>You sell a proven B2B product or service.</p></li>
                <li><span>02</span><p>A new customer brings meaningful revenue or lifetime value.</p></li>
                <li><span>03</span><p>You can identify target accounts and decision-makers.</p></li>
                <li><span>04</span><p>You want to grow beyond referrals and word of mouth.</p></li>
                <li><span>05</span><p>Your team can follow up with interested buyers.</p></li>
                <li><span>06</span><p>You have room to take on new customers.</p></li>
                <li><span>07</span><p>You’re ready to test and refine your approach.</p></li>
              </ul>
            </article>
            <article className="fit-card fit-no">
              <div className="fit-label"><span>Probably not a fit</span><span aria-hidden="true">×</span></div>
              <ul>
                <li><span>01</span><p>You’re still validating your core offer.</p></li>
                <li><span>02</span><p>The value of a sale can’t support outbound acquisition costs.</p></li>
                <li><span>03</span><p>Your market is too small or hard to identify.</p></li>
                <li><span>04</span><p>You don’t have capacity to follow up on replies.</p></li>
                <li><span>05</span><p>You expect guaranteed meetings or immediate revenue.</p></li>
                <li><span>06</span><p>You want mass email blasts with little regard for relevance.</p></li>
              </ul>
            </article>
          </div>
          <SectionCta
            lead="Meet the best-fit criteria? Let’s confirm it on a call."
            secondary={<a className="text-link" href={fitCheckUrl}>Not sure? Take the fit check <span aria-hidden="true">→</span></a>}
          />
        </section>

        <section id="faq" className="faq section-pad">
          <div className="shell faq-grid">
            <div className="faq-heading">
              <div className="section-index"><span>08</span><span>Good questions</span></div>
              <h2>Before we talk.</h2>
              <p>Straight answers about the work and what to expect.</p>
              <div className="faq-ask">
                <span>Still have a question?</span>
                <BookingLink className="text-link">Ask it on a fit call</BookingLink>
                {contactEmail && <a className="text-link" href={`mailto:${contactEmail}`}>Or email {contactEmail}</a>}
              </div>
            </div>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.q} name="faq">
                  <summary><span>{String(index + 1).padStart(2, "0")}</span><strong>{faq.q}</strong><i aria-hidden="true" /></summary>
                  <div><p>{faq.a}</p></div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="contact section-dark">
          <div className="shell contact-inner">
            <div className="contact-mark" aria-hidden="true"><span /><span /><span /></div>
            <p className="eyebrow"><span>A useful first conversation</span></p>
            <h2>Let’s pressure-test your <em>outbound theory.</em></h2>
            <p>Tell us about your best customers and how you win them today. We’ll discuss who else you could reach and whether a pilot makes sense.</p>
            {hasBookingUrl ? (
              <BookingLink className="button button-light">Pick a time for your fit call</BookingLink>
            ) : (
              <a className="button button-light" href={fitCheckUrl}><span>Start with the fit check</span><Arrow /></a>
            )}
            <p className="booking-note">30-minute discovery call · Audience, campaign scope and pricing.</p>
            <div className="contact-alt">
              {hasBookingUrl && <a href={fitCheckUrl}>Not ready to talk? Check your fit in 7 questions →</a>}
              {contactEmail && <a href={`mailto:${contactEmail}?subject=Outbound%20Theory%20inquiry`}>Prefer email? {contactEmail}</a>}
            </div>
          </div>
        </section>
      </div>

      <footer className="footer section-dark">
        <div className="shell footer-main">
          <Mark />
          <p>B2B cold email,<br />built thoughtfully.</p>
          <nav aria-label="Footer navigation">
            <a href="#services">Services</a><a href="#process">Process</a><a href="#pilot">Pilot</a><a href="#fit">Fit</a><a href="#faq">FAQs</a><a href={fitCheckUrl}>Fit check</a>
          </nav>
        </div>
        <div className="shell footer-cta">
          <BookingLink className="button button-light" />
          {contactEmail && <a href={`mailto:${contactEmail}`}>{contactEmail}</a>}
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Outbound Theory</span>
          <a href="/pilot/privacy">Privacy</a>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
      <StickyCta />
    </main>
  );
}
