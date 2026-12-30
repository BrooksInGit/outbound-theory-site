"use client";

import { useRef } from "react";
import { BookingLink } from "./BookingLink";

export function MobileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => {
    if (menuRef.current) {
      menuRef.current.open = false;
      menuRef.current.querySelector("summary")?.focus({ preventScroll: true });
    }
  };

  return (
    <details className="mobile-menu" ref={menuRef}>
      <summary aria-label="Open navigation"><span /><span /></summary>
      <nav aria-label="Mobile navigation">
        <a href="#services" onClick={closeMenu}>Services</a>
        <a href="#process" onClick={closeMenu}>Process</a>
        <a href="#pilot" onClick={closeMenu}>Pilot</a>
        <a href="#fit" onClick={closeMenu}>Fit</a>
        <a href="#faq" onClick={closeMenu}>FAQs</a>
        <BookingLink onClick={closeMenu} />
      </nav>
    </details>
  );
}
