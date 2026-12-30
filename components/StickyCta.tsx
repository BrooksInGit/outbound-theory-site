"use client";

import { useEffect, useState } from "react";
import { BookingLink } from "./BookingLink";

// Mobile-only bar that appears once the hero scrolls away and hides again
// when the contact section is on screen, so the booking action is always one tap away.
export function StickyCta() {
  const [pastHero, setPastHero] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const contact = document.getElementById("contact");
    let observer: IntersectionObserver | undefined;
    if (contact && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(([entry]) => setContactVisible(entry.isIntersecting), { threshold: 0.15 });
      observer.observe(contact);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const visible = pastHero && !contactVisible;

  return (
    <div className={`sticky-cta${visible ? " is-visible" : ""}`} aria-hidden={!visible}>
      <span>60-day pilot · from $3,500/mo</span>
      <BookingLink tabIndex={visible ? 0 : -1} />
    </div>
  );
}
