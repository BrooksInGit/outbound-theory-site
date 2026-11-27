"use client";

import { useRef } from "react";

type MobileMenuProps = {
  bookingUrl: string;
  bookingLabel: string;
};

export function MobileMenu({ bookingUrl, bookingLabel }: MobileMenuProps) {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const external = bookingUrl.startsWith("http");
  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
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
        <a
          className="button button-primary"
          href={bookingUrl}
          onClick={closeMenu}
          {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          <span>{bookingLabel}</span>
          <span aria-hidden="true" className="arrow">↗</span>
        </a>
      </nav>
    </details>
  );
}
