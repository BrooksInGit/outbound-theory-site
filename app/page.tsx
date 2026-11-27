import { MobileMenu } from "@/components/MobileMenu";
import { StickyCta } from "@/components/StickyCta";

// Every primary CTA says the same thing and goes to the same place.
// With NEXT_PUBLIC_BOOKING_URL set, buttons open the scheduler directly.
// Without it, they scroll to #contact, which offers the fit check and email instead of a dead end.
const hasBookingUrl = Boolean(process.env.NEXT_PUBLIC_BOOKING_URL);
const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL || "#contact";
const bookingLabel = "Book a fit call";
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
    title: "Target the right market",
    text: "We map the accounts, people, and buying signals that make your offer timely—then build a list you can actually defend.",
    note: "Deliverable: segment map · buying signals · list criteria",
  },
  {
    number: "02",
    title: "Protect your reputation",
    text: "We keep outreach off your primary domain and configure the authentication, inboxes, and monitoring behind safe sending.",
    note: "Separate domains · SPF/DKIM/DMARC · inbox monitoring",
  },
  {
    number: "03",
    title: "Run, learn, improve",
    text: "We write the campaigns, launch controlled tests, route replies, and show you which messages are creating real interest.",
    note: "Copy approval · campaign operations · weekly signal review",
  },
];

const processSteps = [
  { title: "Diagnose", timing: "Week 1", deliverable: "Targeting brief", text: "We pressure-test the offer, define the best-fit segment, and agree on what makes a reply qualified." },
  { title: "Build", timing: "Weeks 1–2", deliverable: "Infrastructure + campaigns", text: "We prepare separate sending domains, source and verify the list, and write the first campaign angles for your approval." },
  { title: "Launch", timing: "Weeks 2–4", deliverable: "Live sequences", text: "We release controlled sends, monitor delivery and response quality, and route interested prospects to your team." },
  { title: "Improve", timing: "Every week", deliverable: "Signal report + next tests", text: "We show you what the market is saying, refine the message, and scale only the segments and angles earning attention." },
];

const faqs = [
  {
    q: "What exactly do you handle?",
    a: "Strategy, prospect research, list building, campaign copy, separate sending infrastructure, campaign management, reply routing, and weekly iteration. You approve the audience and copy before anything sends; your team owns discovery, proposals, and closing.",
  },
  {
    q: "How quickly can a campaign launch?",
    a: "Most first campaigns can launch in 2–4 weeks. The exact timing depends on offer readiness, list complexity, and the sending infrastructure required. You receive a dated launch plan after the week-one diagnostic.",
  },
  {
    q: "How does the 60-day pilot reduce risk?",
    a: "There is no setup fee or annual contract. The first 60 days are a defined build-and-test engagement; after that, you can continue month to month or stop. If we miss an agreed build or launch deliverable for reasons within our control, management fees pause until it is delivered.",
  },
  {
    q: "How much does it cost?",
    a: "The 60-day pilot starts at $3,500 per month. That includes strategy, research, infrastructure setup, copy, campaign operations, reply routing, and weekly reporting. Third-party mailbox and software costs are approved in advance and billed separately at cost.",
  },
  {
    q: "Will cold email hurt my main domain?",
    a: "The system is designed to keep outbound activity separate from your primary business domain. We use dedicated sending domains, configure authentication, control volume, and monitor inbox health. No provider can promise zero risk, but protecting your core domain is a non-negotiable part of the build.",
  },
  {
    q: "How many meetings should I expect?",
    a: "We do not publish a generic meeting promise because market size, offer strength, timing, and sales follow-up vary too much. During the diagnostic, we set a testable volume and response-quality benchmark for your segment, then report against it every week.",
  },
  {
    q: "Do I approve the emails before they send?",
    a: "Yes. You approve the target criteria, offer, and campaign copy before launch. We recommend changes based on market response, but nothing new goes live without a clear review process.",
  },
  {
    q: "Do you work outside staffing and managed IT?",
    a: "Selectively. Those are our initial focus areas because the sales motion is relationship-led and a well-timed conversation can be valuable. We will consider other B2B services with a clear offer, healthy deal value, and enough market to test responsibly.",
  },
  {
    q: "What happens after someone replies?",
    a: "We agree on the handoff before launch. Positive replies can be routed to your team with context, and we can help shape a simple follow-up process. Your team remains responsible for discovery, proposals, and closing.",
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

function BookingLink({ className = "button button-primary", children = bookingLabel as React.ReactNode }: { className?: string; children?: React.ReactNode }) {
  const external = bookingUrl.startsWith("http");
  return (
    <a className={className} href={bookingUrl} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      <span>{children}</span><Arrow />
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
        <MobileMenu bookingUrl={bookingUrl} bookingLabel={bookingLabel} />
      </header>

      <div id="main-content">
        <section className="hero shell" aria-labelledby="hero-heading">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span>Outbound for MSPs + staffing firms</span><span>60-day pilot</span></p>
            <h1 id="hero-heading">Qualified sales conversations—<em>without hiring <span className="mobile-break">an SDR.</span></em></h1>
            <p className="hero-lede">
              We build and run the complete cold-email system: targeting, copy, separate sending infrastructure, campaign operations, and reply handoff. Most first campaigns launch in 2–4 weeks.
            </p>
            <div className="hero-actions">
              <BookingLink />
              <a className="text-link" href={fitCheckUrl}>Or check your fit in 4 questions <span aria-hidden="true">→</span></a>
            </div>
            <p className="focus-line">
              <strong>You approve the audience and copy.</strong> Your main domain stays out of the sending system.
            </p>
          </div>

          <div className="field-note reveal reveal-delay" aria-label="Example campaign planning framework">
            <div className="note-topline"><span>Campaign field note</span><span>No. 01</span></div>
            <div className="note-title">
              <span>Audience before<br />automation.</span>
              <span className="scribble" aria-hidden="true">the rule</span>
            </div>
            <div className="note-grid">
              <div><small>SEGMENT</small><strong>Regional MSPs</strong><span>25–100 employees</span></div>
              <div><small>SIGNAL</small><strong>New location</strong><span>Operational complexity</span></div>
              <div><small>ROLE</small><strong>Owner / COO</strong><span>Budget proximity</span></div>
              <div><small>ANGLE</small><strong>Reduce drag</strong><span>Specific, not clever</span></div>
            </div>
            <div className="note-flow" aria-hidden="true">
              <span>market</span><i /><span>signal</span><i /><span>message</span><i /><span>reply</span>
            </div>
            <p className="note-caption">Example planning framework. Every client approves the real audience, signals, and angle before launch.</p>
          </div>
        </section>

        <section className="ticker" aria-label="Core capabilities">
          <div>
            <span>Research</span><b>✳</b><span>Positioning</span><b>✳</b><span>Infrastructure</span><b>✳</b><span>Copy</span><b>✳</b><span>Testing</span><b>✳</b><span>Learning</span>
          </div>
        </section>

        <section className="thesis shell section-pad">
          <div className="section-index"><span>01</span><span>The thesis</span></div>
          <div className="thesis-copy">
            <p>Cold email is not a volume trick.</p>
            <h2>Good outbound protects your reputation while it creates a repeatable path to new conversations.</h2>
            <p className="body-copy">That means a narrow market, a relevant reason to reply, separate sending infrastructure, and human follow-up when interest appears.</p>
          </div>
        </section>

        <section id="services" className="services section-dark section-pad">
          <div className="shell">
            <div className="section-heading light">
              <div className="section-index"><span>02</span><span>What we do</span></div>
              <div>
                <h2>We run the whole system.</h2>
                <p>One accountable partner across targeting, copy, infrastructure, sending, replies, and weekly improvement.</p>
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
              lead="Want this running for your firm in 2–4 weeks?"
              secondary={<a className="text-link" href="#pilot">See what the pilot includes <span aria-hidden="true">↓</span></a>}
            />
          </div>
        </section>

        <section className="verticals shell section-pad" aria-labelledby="verticals-heading">
          <div className="section-index"><span>03</span><span>Where we begin</span></div>
          <div className="verticals-intro">
            <h2 id="verticals-heading">Starting narrow on purpose.</h2>
            <p>Deep context makes better outreach. We are beginning with two markets where timing, trust, and a relevant point of view matter.</p>
          </div>
          <div className="vertical-grid">
            <article className="vertical-panel staffing">
              <div className="vertical-kicker"><span>Focus 01</span><span>Talent</span></div>
              <h3>Staffing &<br /><em>recruiting</em></h3>
              <p>For specialist agencies with a clear desk, credible delivery, and a sales process ready for more hiring conversations.</p>
              <ul>
                <li>Employer-side prospecting</li>
                <li>Industry and role segmentation</li>
                <li>Trigger-aware messaging</li>
              </ul>
              <BookingLink className="panel-cta">Book a staffing fit call</BookingLink>
            </article>
            <article className="vertical-panel msp">
              <div className="vertical-kicker"><span>Focus 02</span><span>Technology</span></div>
              <h3>Managed IT<br /><em>services</em></h3>
              <p>For MSPs with a defined service footprint, defensible expertise, and room to grow in a reachable geography or niche.</p>
              <ul>
                <li>Geographic account mapping</li>
                <li>Operational signal research</li>
                <li>Executive-level outreach</li>
              </ul>
              <BookingLink className="panel-cta">Book an MSP fit call</BookingLink>
            </article>
          </div>
        </section>

        <section id="process" className="process section-pad">
          <div className="shell">
            <div className="section-heading">
              <div className="section-index"><span>04</span><span>The process</span></div>
              <div>
                <h2>Strategy first.<br /><em>Systems second.</em></h2>
                <p>A dated launch plan, visible deliverables, and a weekly record of what the market is telling us.</p>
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
            <SectionCta lead="Week 1 starts with a 20-minute fit call." />
          </div>
        </section>

        <section id="pilot" className="pilot section-dark section-pad">
          <div className="shell">
            <div className="section-heading light">
              <div className="section-index"><span>05</span><span>The offer</span></div>
              <div>
                <h2>Start with a 60-day signal pilot.</h2>
                <p>Enough time to build the system, launch real tests, and judge the quality of the market response—without signing an annual contract.</p>
              </div>
            </div>
            <div className="pilot-grid">
              <div className="pilot-price">
                <span>Starting at</span>
                <strong>$3,500</strong>
                <span>per month · 60-day initial term</span>
                <p>No setup fee. Continue month to month after the pilot, or stop with a complete record of what was built and learned.</p>
              </div>
              <div className="pilot-includes">
                <h3>What the pilot includes</h3>
                <ul>
                  <li><span>01</span>ICP, segment, and buying-signal plan</li>
                  <li><span>02</span>Verified prospect lists and campaign angles</li>
                  <li><span>03</span>Separate sending domains, inboxes, and authentication</li>
                  <li><span>04</span>Copywriting, campaign operations, and reply routing</li>
                  <li><span>05</span>Weekly signal report and next-test recommendations</li>
                </ul>
                <p className="pilot-cost-note">Third-party mailbox and software costs are approved in advance and billed separately at cost.</p>
              </div>
            </div>
            <div className="pilot-commitment">
              <span>Our commitment</span>
              <p>If we miss an agreed build or launch deliverable for reasons within our control, management fees pause until it is delivered.</p>
              <BookingLink className="button button-light">Book a fit call for the pilot</BookingLink>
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
                Outbound Theory brings the same discipline to cold email: define the market precisely, measure what the replies are telling us, and scale only what’s working.
              </p>
              <p>There’s no account manager in the middle. I build your targeting, review your campaigns, and walk you through the weekly report.</p>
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
                <li><span>01</span><p>A new client is worth at least $10K in annual revenue.</p></li>
                <li><span>02</span><p>There are at least 1,000 reachable accounts in your market.</p></li>
                <li><span>03</span><p>Your team can follow up within one business day and handle 5+ sales conversations a week.</p></li>
                <li><span>04</span><p>Your offer is stable and you have delivery capacity for new business.</p></li>
              </ul>
            </article>
            <article className="fit-card fit-no">
              <div className="fit-label"><span>Probably not a fit</span><span aria-hidden="true">×</span></div>
              <ul>
                <li><span>01</span><p>Your average client is worth less than $5K annually.</p></li>
                <li><span>02</span><p>You need immediate lead volume to make the engagement viable.</p></li>
                <li><span>03</span><p>There is no capacity to respond quickly or take sales calls.</p></li>
                <li><span>04</span><p>You want aggressive claims, misleading personalization, or spam.</p></li>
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
                  <summary><span>0{index + 1}</span><strong>{faq.q}</strong><i aria-hidden="true" /></summary>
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
            <p>Bring your offer, your best customer profile, and your questions. We’ll tell you where we see signal—and where we do not.</p>
            {hasBookingUrl ? (
              <BookingLink className="button button-light">Pick a time for your fit call</BookingLink>
            ) : (
              <a className="button button-light" href={fitCheckUrl}><span>Start with the 4-question fit check</span><Arrow /></a>
            )}
            <p className="booking-note">20 minutes · You leave with a target segment and three outreach angles, whether or not we work together.</p>
            <div className="contact-alt">
              {hasBookingUrl && <a href={fitCheckUrl}>Not ready to talk? Check your fit in 4 questions →</a>}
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
      <StickyCta bookingUrl={bookingUrl} bookingLabel={bookingLabel} />
    </main>
  );
}
