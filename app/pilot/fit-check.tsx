"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BookingLink } from "@/components/BookingLink";
import { bookingUrl } from "@/components/booking";
import styles from "./pilot.module.css";

const industries = { msp: "Managed IT services", staffing: "Staffing or recruiting", other: "Other B2B services", nonB2b: "Other" };
const values = { high: "$10,000 or more", mid: "$5,000–$9,999", low: "Under $5,000", unsure: "Not sure yet" };
const markets = { large: "1,000 or more", small: "Fewer than 1,000", unsure: "Not sure yet" };
const capacity = { ready: "Yes, we can do both", partial: "We need to improve one of those", unavailable: "We don’t have capacity yet" };

const questions = [
  { name: "industry", label: "What kind of business do you run?", options: industries },
  { name: "value", label: "What’s a typical new client worth annually?", options: values },
  { name: "market", label: "How many companies could you realistically sell to?", options: markets },
  { name: "capacity", label: "Can you follow up within one business day and handle five sales conversations a week?", options: capacity },
] as const;

type AnswerKey = (typeof questions)[number]["name"];
const emptyAnswers: Record<AnswerKey, string> = { industry: "", value: "", market: "", capacity: "" };

function assess(answers: typeof emptyAnswers) {
  if (answers.industry === "nonB2b" || answers.value === "low" || answers.capacity === "unavailable") {
    return { title: "The pilot may be too early.", text: "Revisit once you have a defined B2B offer, enough revenue per client to support the pilot, and someone ready to follow up on interested replies.", canContact: false };
  }
  if (answers.industry !== "other" && answers.value === "high" && answers.market === "large" && answers.capacity === "ready") {
    return { title: "Your market looks like a fit.", text: "You meet our starting criteria. The next step is to confirm your target accounts and what a qualified reply would look like for your team.", canContact: true };
  }
  return { title: "Your market needs a closer look.", text: "Before committing, confirm your reachable account count, annual client value, and follow-up capacity. We review other B2B markets case by case.", canContact: true };
}

export function FitCheck({ contactEmail }: { contactEmail?: string }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(emptyAnswers);
  const heading = useRef<HTMLHeadingElement>(null);
  const hasStarted = useRef(false);
  const isResult = step === 2;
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
    const message = `Hi Outbound Theory,\n\nI’d like to discuss the 60-day pilot.\n\n${emailBody}\n\nCompany website: `;
    return `mailto:${email}?subject=Outbound%20Theory%20pilot%20inquiry&body=${encodeURIComponent(message)}`;
  }

  return (
    <div className={styles.check}>
      <h2 id="fit-check" className={styles.checkTitle} tabIndex={-1}>Is your market a fit?</h2>
      <noscript>
        <p>Enable JavaScript to use the fit check. The pilot is designed for MSPs and staffing firms with at least $10,000 in annual revenue per new client, 1,000 reachable accounts, and a team ready to follow up within one business day and handle five sales conversations a week.</p>
      </noscript>
      <div className={styles.checkInteractive}>
        <div className={styles.progress} aria-hidden="true">
          <span data-complete="true" /><span data-complete={step >= 1} />
        </div>
        <p className={styles.stepLabel}>{isResult ? "Your recommendation" : `Step ${step + 1} of 2`}</p>
        {result ? (
          <div>
            <h3 ref={heading} tabIndex={-1}>{result.title}</h3>
            <p>{result.text}</p>
            {result.canContact && bookingUrl && <BookingLink className={styles.cta}>Book a strategy call</BookingLink>}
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
            <h3 ref={heading} tabIndex={-1}>{step === 0 ? "Your business" : "Your sales capacity"}</h3>
            {questions.slice(step * 2, step * 2 + 2).map(({ name, label, options }) => (
              <label className={styles.field} key={name}>
                {label}
                <select required value={answers[name]} onChange={(event) => setAnswers({ ...answers, [name]: event.target.value })}>
                  <option value="" disabled>Select an answer</option>
                  {Object.entries(options).map(([value, text]) => <option value={value} key={value}>{text}</option>)}
                </select>
              </label>
            ))}
            <div className={styles.checkActions}>
              <button className={styles.cta} type="submit">{step === 0 ? "Continue" : "Show my fit"} <span aria-hidden="true">→</span></button>
              {step === 1 && <button className={styles.secondary} type="button" onClick={() => setStep(0)}>Back</button>}
            </div>
          </form>
        )}
        <p className={styles.formNote}>The fit check runs in your browser. It doesn’t send or save your answers.</p>
      </div>
    </div>
  );
}
