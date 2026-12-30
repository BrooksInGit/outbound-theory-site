"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BookingLink } from "@/components/BookingLink";
import { bookingUrl } from "@/components/booking";
import styles from "./pilot.module.css";

const steps = [
  {
    title: "Your business",
    questions: [
      { name: "buyers", label: "Who buys your product or service?", options: { business: "Businesses", mixed: "Businesses and consumers", consumer: "Consumers only" } },
      { name: "offer", label: "How established is your B2B offer?", options: { proven: "Repeat sales to businesses", early: "A few initial sales", testing: "Still validating the offer" } },
    ],
  },
  {
    title: "Your market",
    questions: [
      { name: "value", label: "Can your average customer’s lifetime value support the cost of winning them through outbound?", options: { high: "Yes, with room for profit", unsure: "I need to check the numbers", low: "No, margins are too tight" } },
      { name: "market", label: "How large is your market, and can you identify the buyers?", options: { broad: "Many, with clear buyers", niche: "A niche with known buyers", unsure: "Still mapping the market", limited: "Very few accessible buyers" } },
    ],
  },
  {
    title: "Your sales process",
    questions: [
      { name: "source", label: "How do you win most new customers today?", options: { referrals: "Referrals and word of mouth", inbound: "Inbound or paid marketing", outbound: "Direct outreach", other: "Partnerships or other channels" } },
      { name: "capacity", label: "Can your team follow up promptly and take on new customers?", options: { ready: "Yes, we can do both", partial: "We need to plan for it", unavailable: "No capacity right now" } },
      { name: "readiness", label: "Are you ready to test and refine a campaign during a paid 30-day live pilot?", options: { ready: "Yes, ready to test", exploring: "I’m exploring the scope", guarantee: "I need guaranteed results" } },
    ],
  },
] as const;

const questions = steps.flatMap<(typeof steps)[number]["questions"][number]>((step) => step.questions);
type AnswerKey = (typeof questions)[number]["name"];
const emptyAnswers: Record<AnswerKey, string> = { buyers: "", offer: "", value: "", market: "", source: "", capacity: "", readiness: "" };

function assess(answers: typeof emptyAnswers) {
  const blockers = [
    answers.buyers === "consumer" && "This pilot is for companies selling to other businesses. It won’t reach individual consumers.",
    answers.offer === "testing" && "Validate your B2B offer with paying customers first. Their reasons for buying will guide your targeting and message.",
    answers.value === "low" && "Review your margins and customer lifetime value before investing in managed outreach.",
    answers.market === "limited" && "Identify more reachable accounts and decision-makers before running a campaign.",
    answers.capacity === "unavailable" && "Make room for new customers and assign someone to follow up with interested buyers before launching.",
    answers.readiness === "guarantee" && "The pilot tests real market response. We can’t guarantee meetings or revenue.",
  ];
  const blocker = blockers.find(Boolean);
  if (blocker) return { title: "The pilot may not be a fit right now.", text: blocker, canContact: false };

  const review = [
    answers.offer === "early" && "what your first customers have in common",
    answers.value === "unsure" && "what you can afford to spend to win a customer",
    answers.market !== "broad" && "how many decision-makers you can reach",
    answers.capacity === "partial" && "who will handle replies and new customers",
    answers.readiness === "exploring" && "the pilot scope and costs",
  ].filter((topic): topic is string => typeof topic === "string");

  if (review.length) {
    const topics = new Intl.ListFormat("en").format(review);
    return { title: "Let’s look a little closer.", text: `Before deciding on a pilot, let’s discuss ${topics} on a discovery call.`, canContact: true };
  }

  const nextSteps: Record<string, string> = {
    referrals: "Let’s identify buyers like your best referrals who are outside your network.",
    inbound: "Let’s use what you know about inbound customers to find similar buyers earlier.",
    outbound: "Let’s review your current outreach and choose a segment or message to test.",
    other: "Let’s look at how you win customers today and where direct outreach could help.",
  };
  return { title: "You look like a good fit.", text: nextSteps[answers.source], canContact: true };
}

export function FitCheck({ contactEmail }: { contactEmail?: string }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(emptyAnswers);
  const heading = useRef<HTMLHeadingElement>(null);
  const hasStarted = useRef(false);
  const isResult = step === steps.length;
  const result = isResult ? assess(answers) : null;

  useEffect(() => {
    if (hasStarted.current) heading.current?.focus();
  }, [step]);

  function advance(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    hasStarted.current = true;
    setStep(step + 1);
  }

  function inquiryLink(email: string) {
    const emailBody = questions.map(({ name, label, options }) => {
      const option = Object.entries(options).find(([key]) => key === answers[name]);
      return `${label} ${option?.[1] ?? ""}`;
    }).join("\n");
    const message = `Hi Outbound Theory,\n\nI’d like to discuss the 30-day outbound pilot.\n\n${emailBody}\n\nCompany website: `;
    return `mailto:${email}?subject=Outbound%20Theory%20pilot%20inquiry&body=${encodeURIComponent(message)}`;
  }

  return (
    <div className={styles.check}>
      <h2 id="fit-check" className={styles.checkTitle} tabIndex={-1}>Is your market a fit?</h2>
      <noscript>
        <p>Enable JavaScript for the seven-question fit check. This pilot works best for established B2B offers with a reachable audience, healthy customer economics and capacity to follow up.</p>
        {bookingUrl && <a className={styles.cta} href={bookingUrl}>Book a discovery call</a>}
      </noscript>
      <div className={styles.checkInteractive}>
        <div className={styles.progress} aria-hidden="true">
          {steps.map(({ title }, index) => <span key={title} data-complete={step >= index} />)}
        </div>
        <p className={styles.stepLabel}>{isResult ? "Your recommendation" : `Step ${step + 1} of ${steps.length}`}</p>
        {result ? (
          <div>
            <h3 ref={heading} tabIndex={-1}>{result.title}</h3>
            <p>{result.text}</p>
            {result.canContact && bookingUrl && <BookingLink className={styles.cta}>Book a discovery call</BookingLink>}
            {result.canContact && !bookingUrl && contactEmail && (
              <>
                <a className={styles.cta} href={inquiryLink(contactEmail)}>Draft a pilot inquiry <span aria-hidden="true">↗</span></a>
                <p className={styles.formNote}>Opens a draft in your email app so you can review it before sending.</p>
              </>
            )}
            <button className={styles.secondary} type="button" onClick={() => { setAnswers(emptyAnswers); setStep(0); }}>Start over</button>
          </div>
        ) : (
          <form onSubmit={advance}>
            <h3 ref={heading} tabIndex={-1}>{steps[step].title}</h3>
            {steps[step].questions.map(({ name, label, options }) => (
              <label className={styles.field} key={name}>
                {label}
                <select required value={answers[name]} onChange={(event) => setAnswers({ ...answers, [name]: event.target.value })}>
                  <option value="" disabled>Select an answer</option>
                  {Object.entries(options).map(([value, text]) => <option value={value} key={value}>{text}</option>)}
                </select>
              </label>
            ))}
            <div className={styles.checkActions}>
              <button className={styles.cta} type="submit">{step === steps.length - 1 ? "Show my fit" : "Continue"} <span aria-hidden="true">→</span></button>
              {step > 0 && <button className={styles.secondary} type="button" onClick={() => setStep(step - 1)}>Back</button>}
            </div>
          </form>
        )}
        <p className={styles.formNote}>The fit check runs in your browser. It doesn’t send or save your answers.</p>
      </div>
    </div>
  );
}
