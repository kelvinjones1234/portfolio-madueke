"use client";

import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/data/portfolio";
import { copyToClipboard, getHelsinkiTime, type HelsinkiParts } from "@/lib/helsinkiTime";

export type ContactView = "main" | "slots" | "confirm";

interface ContactPopoverProps {
  isOpen: boolean;
  view: ContactView;
  onViewChange: (view: ContactView) => void;
  onClose: () => void;
}

const DAYS = ["Tue", "Wed", "Thu"];
const TIMES = ["10:00", "14:00", "15:30", "17:00"];

export function ContactPopover({
  isOpen,
  view,
  onViewChange,
  onClose,
}: ContactPopoverProps) {
  const [selectedDay, setSelectedDay] = useState("Tue");
  const [selectedTime, setSelectedTime] = useState("10:00");
  const [bookName, setBookName] = useState("");
  const [bookEmail, setBookEmail] = useState("");
  const [confirmSummary, setConfirmSummary] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<Pick<HelsinkiParts, "isOpen" | "statusDetail"> | null>(
    null
  );

  const hourHandRef = useRef<SVGGElement | null>(null);
  const minuteHandRef = useRef<SVGGElement | null>(null);
  const secondHandRef = useRef<SVGGElement | null>(null);

  // Sync studio status & run smooth requestAnimationFrame clock ONLY while open
  useEffect(() => {
    if (!isOpen) return;

    const syncStatus = () => {
      try {
        const t = getHelsinkiTime();
        setStatus({ isOpen: t.isOpen, statusDetail: t.statusDetail });
      } catch {
        // Ignore Intl edge cases
      }
    };
    syncStatus();
    const statusId = window.setInterval(syncStatus, 1000);

    let rafId = 0;
    let base: { t: HelsinkiParts; at: number } | null = null;

    const frame = (now: number) => {
      if (!base) base = { t: getHelsinkiTime(), at: performance.now() };
      const elapsed = (now - base.at) / 1000;
      const secs = base.t.second + elapsed;
      const mins = base.t.minute + secs / 60;
      const hrs = (base.t.hour % 12) + mins / 60;

      hourHandRef.current?.setAttribute("transform", `rotate(${hrs * 30} 110 110)`);
      minuteHandRef.current?.setAttribute("transform", `rotate(${mins * 6} 110 110)`);
      secondHandRef.current?.setAttribute("transform", `rotate(${(secs % 60) * 6} 110 110)`);

      if (elapsed > 30) base = null;
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.clearInterval(statusId);
      window.cancelAnimationFrame(rafId);
    };
  }, [isOpen]);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(BRAND.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = bookName.trim();
    const email = bookEmail.trim();
    if (!name || !email) return;
    setConfirmSummary(
      `Thanks ${name}. Your 30-min intro call is booked for ${selectedDay} at ${selectedTime} ${BRAND.city} time. Calendar invite sent to ${email}.`
    );
    onViewChange("confirm");
  };

  return (
    <>
      <div
        className={`scrim${isOpen ? " is-open" : ""}`}
        aria-hidden={!isOpen}
        onClick={onClose}
      />

      <aside
        id="contactPopover"
        className={`contact-popover${isOpen ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label={`Contact ${BRAND.shortName}`}
        aria-hidden={!isOpen}
      >
        <div className="popover-status-row">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {status ? (
              status.isOpen ? (
                <>
                  <span className="status-open-pill">
                    <span className="status-dot" />
                    <span>Open</span>
                  </span>
                  <span style={{ color: "var(--color-text-secondary)", fontSize: "12px" }}>
                    {status.statusDetail}
                  </span>
                </>
              ) : (
                <>
                  <span className="status-open-pill">
                    <span className="status-dot" />
                    <span style={{ color: "var(--color-terracotta)" }}>Closed</span>
                  </span>
                  <span style={{ color: "var(--color-text-secondary)", fontSize: "12px" }}>
                    {status.statusDetail}
                  </span>
                </>
              )
            ) : (
              <span style={{ color: "var(--color-text-secondary)", fontSize: "12px" }}>
                {BRAND.location}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="popover-close-x"
            aria-label="Close contact card"
          >
            ×
          </button>
        </div>

        {view === "main" && (
          <div
            key="main"
            className="view-enter"
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            <div className="clock-wrap">
              <svg
                width="216"
                height="216"
                viewBox="0 0 220 220"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label={`Live ${BRAND.city} analog clock`}
              >
                <circle
                  cx="110"
                  cy="110"
                  r="106"
                  fill="#191A1F"
                  stroke="#414149"
                  strokeWidth="1"
                />
                <g>
                  {Array.from({ length: 60 }, (_, i) => {
                    const a = i * 6;
                    if (i % 5 === 0) {
                      const card = i % 15 === 0;
                      const h = card ? 14 : 11;
                      const w = card ? 5 : 4;
                      return (
                        <rect
                          key={i}
                          x={110 - w / 2}
                          y="12"
                          width={w}
                          height={h}
                          rx={w / 2}
                          fill="none"
                          stroke="#A1A0A0"
                          strokeWidth="1.4"
                          transform={`rotate(${a} 110 110)`}
                        />
                      );
                    }
                    return (
                      <line
                        key={i}
                        x1="110"
                        y1="14"
                        x2="110"
                        y2="20"
                        stroke="#686970"
                        strokeWidth="1.2"
                        transform={`rotate(${a} 110 110)`}
                      />
                    );
                  })}
                </g>

                <g ref={hourHandRef}>
                  <rect
                    x="106.5"
                    y="54"
                    width="7"
                    height="58"
                    rx="3.5"
                    fill="#191A1F"
                    stroke="#F2F0ED"
                    strokeWidth="2.2"
                  />
                </g>
                <g ref={minuteHandRef}>
                  <rect x="107.8" y="34" width="4.4" height="78" rx="2.2" fill="#F2F0ED" />
                </g>
                <g ref={secondHandRef}>
                  <line
                    x1="110"
                    y1="126"
                    x2="110"
                    y2="26"
                    stroke="#E47755"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </g>
                <circle cx="110" cy="110" r="5" fill="#E47755" />
                <circle cx="110" cy="110" r="2" fill="#F2F0ED" />
              </svg>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "0 2px" }}>
              <p style={{ fontSize: "16px", lineHeight: 1.35, color: "var(--color-text-primary)" }}>
                {BRAND.availabilityTitle}
                <br />
                {BRAND.availabilitySubtitle}
              </p>
              <p
                className="tnum mono"
                style={{ fontSize: "12px", lineHeight: 1.45, color: "var(--color-text-secondary)" }}
              >
                {BRAND.rateLine1}
                <br />
                {BRAND.rateLine2}
              </p>
            </div>

            <div className="popover-actions">
              <button
                type="button"
                onClick={() => onViewChange("slots")}
                className="pill-action pill-primary"
              >
                <span>Book an intro call</span>
                <span style={{ color: "var(--color-terracotta)" }} aria-hidden="true">
                  →
                </span>
              </button>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="pill-action pill-secondary"
              >
                <span>{BRAND.email}</span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    color: copiedEmail
                      ? "var(--color-terracotta)"
                      : "var(--color-text-secondary)",
                    fontSize: "12px",
                  }}
                >
                  <span className="mono">{copiedEmail ? "Copied ✓" : "Copy"}</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    aria-hidden="true"
                  >
                    <rect x="5.5" y="5.5" width="8" height="8" rx="1.8" />
                    <path d="M10.5 5.5V3.8A1.3 1.3 0 0 0 9.2 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v5.4a1.3 1.3 0 0 0 1.3 1.3h1.7" />
                  </svg>
                </span>
              </button>

              <a
                href={BRAND.socialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pill-action pill-secondary"
              >
                <span>{BRAND.socialLabel}</span>
                <span style={{ color: "var(--color-text-secondary)" }} aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        )}

        {view === "slots" && (
          <div
            key="slots"
            className="view-enter"
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            <button
              type="button"
              onClick={() => onViewChange("main")}
              className="mono"
              style={{
                fontSize: "12px",
                color: "var(--color-text-secondary)",
                width: "fit-content",
              }}
            >
              ← Back
            </button>

            <div>
              <p style={{ fontSize: "16px", color: "var(--color-text-primary)" }}>
                Book an intro call
              </p>
              <p
                className="mono"
                style={{ fontSize: "12px", color: "var(--color-text-secondary)", marginTop: "3px" }}
              >
                30 min · {BRAND.timezoneLabel}
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              style={{ display: "flex", flexDirection: "column", gap: "10px" }}
            >
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "6px" }}>
                {DAYS.map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`slot-chip mono${selectedDay === day ? " is-selected" : ""}`}
                    aria-pressed={selectedDay === day}
                  >
                    {day}
                  </button>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "6px" }}>
                {TIMES.map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`slot-chip mono tnum${selectedTime === time ? " is-selected" : ""}`}
                    aria-pressed={selectedTime === time}
                  >
                    {time}
                  </button>
                ))}
              </div>

              <input
                type="text"
                className="popover-input"
                required
                value={bookName}
                onChange={(e) => setBookName(e.target.value)}
                placeholder="Your name"
                autoComplete="name"
                aria-label="Your name"
              />
              <input
                type="email"
                className="popover-input"
                required
                value={bookEmail}
                onChange={(e) => setBookEmail(e.target.value)}
                placeholder="Work email"
                autoComplete="email"
                aria-label="Work email"
              />

              <button
                type="submit"
                className="pill-action pill-primary"
                style={{ justifyContent: "center", gap: "8px" }}
              >
                <span>Confirm booking</span>
                <span style={{ color: "var(--color-terracotta)" }} aria-hidden="true">
                  →
                </span>
              </button>
            </form>
          </div>
        )}

        {view === "confirm" && (
          <div
            key="confirm"
            className="view-enter"
            style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "8px 0" }}
          >
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "64px",
                background: "var(--color-surface-dark)",
                border: "1px solid var(--color-terracotta)",
                color: "var(--color-terracotta)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              ✓
            </div>
            <p style={{ fontSize: "16px", color: "var(--color-text-primary)" }}>
              Intro call scheduled
            </p>
            <p
              style={{
                fontSize: "13px",
                lineHeight: 1.5,
                color: "var(--color-text-secondary)",
              }}
            >
              {confirmSummary}
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                window.setTimeout(() => onViewChange("main"), 280);
              }}
              className="pill-action pill-secondary"
              style={{ justifyContent: "center" }}
            >
              Done
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
