"use client";

import { createContext, useContext, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { bookingUrl } from "./booking";

const OpenBooking = createContext<(() => boolean) | null>(null);
const isCalendly = /^https:\/\/(www\.)?calendly\.com\//i.test(bookingUrl);

export function BookingProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [showCalendar, setShowCalendar] = useState(false);

  function openBooking() {
    if (!dialog.current?.showModal) return false;
    dialog.current.showModal();
    setShowCalendar(true);
    return true;
  }

  if (!isCalendly) return children;

  return (
    <OpenBooking.Provider value={openBooking}>
      {children}
      <dialog
        className="booking-dialog"
        aria-label="Book a call with Outbound Theory"
        ref={dialog}
        onClose={() => setShowCalendar(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="booking-toolbar">
          <a href={bookingUrl} target="_blank" rel="noreferrer">Open in Calendly ↗</a>
          <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        {showCalendar && <iframe src={bookingUrl} title="Schedule a call on Calendly" />}
      </dialog>
    </OpenBooking.Provider>
  );
}

type BookingLinkProps = {
  className?: string;
  children?: ReactNode;
  onClick?: () => void;
  tabIndex?: number;
};

export function BookingLink({ className = "button button-primary", children = "Book a fit call", onClick, tabIndex }: BookingLinkProps) {
  const openBooking = useContext(OpenBooking);
  const external = bookingUrl.startsWith("http");

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    onClick?.();
    if (openBooking?.()) event.preventDefault();
  }

  return (
    <a
      className={className}
      href={bookingUrl || "#contact"}
      tabIndex={tabIndex}
      onClick={handleClick}
      aria-haspopup={openBooking ? "dialog" : undefined}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <span>{children}</span>
      <span aria-hidden="true" className="arrow">↗</span>
    </a>
  );
}
