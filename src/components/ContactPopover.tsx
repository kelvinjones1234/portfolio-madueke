"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { usePortfolioContent } from "@/components/PortfolioContentContext";
import { copyToClipboard, getStudioTime, type HelsinkiParts } from "@/lib/helsinkiTime";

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
  const { brand: BRAND } = usePortfolioContent();
  const [selectedDay, setSelectedDay] = useState("Tue");
  const [selectedTime, setSelectedTime] = useState("10:00");
  const [bookName, setBookName] = useState("");
  const [bookEmail, setBookEmail] = useState("");
  const [confirmSummary, setConfirmSummary] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [status, setStatus] = useState<Pick<HelsinkiParts, "isOpen" | "statusDetail"> | null>(
    null
  );

  const hourHandRef = useRef<SVGGElement | null>(null);
  const minuteHandRef = useRef<SVGGElement | null>(null);
  const secondHandRef = useRef<SVGGElement | null>(null);

  const navigateView = (next: ContactView) => {
    const order: Record<ContactView, number> = { main: 0, slots: 1, confirm: 2 };
    setDirection(order[next] >= order[view] ? 1 : -1);
    onViewChange(next);
  };

  // Sync studio status & run smooth requestAnimationFrame clock ONLY while open
  useEffect(() => {
    if (!isOpen) return;

    const syncStatus = () => {
      try {
        const t = getStudioTime(BRAND);
        setStatus({ isOpen: t.isOpen, statusDetail: t.statusDetail });
      } catch {
        // Ignore Intl edge cases
      }
    };
    syncStatus();
    const statusId = window.setInterval(syncStatus, 1000);

    if (view !== "main") {
      return () => {
        window.clearInterval(statusId);
      };
    }

    let rafId = 0;
    let base: { t: HelsinkiParts; at: number } | null = null;

    const frame = (now: number) => {
      if (!base) base = { t: getStudioTime(BRAND), at: performance.now() };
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
  }, [isOpen, view, BRAND]);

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
    navigateView("confirm");
  };

  const viewVariants = {
    enter: (dir: 1 | -1) => ({ opacity: 0, x: dir * 18, filter: "blur(2px)" }),
    center: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
    },
    exit: (dir: 1 | -1) => ({
      opacity: 0,
      x: dir * -18,
      filter: "blur(2px)",
      transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const },
    }),
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="contact-scrim"
            className="scrim is-open"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
          />

          <motion.aside
            key="contact-popover"
            id="contactPopover"
            layout
            className="contact-popover is-open"
            role="dialog"
            aria-modal="true"
            aria-label={`Contact ${BRAND.shortName}`}
            initial={{ opacity: 0, y: -14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{
              opacity: { duration: 0.2 },
              y: { type: "spring", stiffness: 360, damping: 28, mass: 0.8 },
              scale: { type: "spring", stiffness: 360, damping: 28, mass: 0.8 },
              layout: { type: "spring", stiffness: 340, damping: 32 },
            }}
          >
            <motion.div layout="position" className="popover-status-row">
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {status ? (
                  status.isOpen ? (
                    <>
                      <span className="status-open-pill">
                        <span className="status-dot" />
                        <span>Open</span>
                      </span>
                      <span className="popover-status-detail">
                        {status.statusDetail}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="status-open-pill">
                        <span className="status-dot" />
                        <span style={{ color: "var(--color-terracotta)" }}>Closed</span>
                      </span>
                      <span className="popover-status-detail">
                        {status.statusDetail}
                      </span>
                    </>
                  )
                ) : (
                  <span className="popover-status-detail">
                    {BRAND.location}
                  </span>
                )}
              </div>

              <motion.button
                type="button"
                onClick={onClose}
                className="popover-close-x"
                aria-label="Close contact card"
                whileHover={{ scale: 1.08, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                ×
              </motion.button>
            </motion.div>

            <AnimatePresence mode="wait" custom={direction} initial={false}>
              {view === "main" && (
                <motion.div
                  key="main"
                  custom={direction}
                  variants={viewVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="view-enter"
                  style={{ display: "flex", flexDirection: "column", gap: "16px" }}
                >
                  <motion.div
                    className="clock-wrap"
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 280, damping: 24, delay: 0.05 }}
                  >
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
                  </motion.div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "6px", padding: "0 2px" }}>
                    <p className="popover-availability">
                      {BRAND.availabilityTitle}
                      <br />
                      {BRAND.availabilitySubtitle}
                    </p>
                    {(BRAND.rateLine1 || BRAND.rateLine2) && (
                      <p className="popover-rate tnum mono">
                        {BRAND.rateLine1}
                        {BRAND.rateLine1 && BRAND.rateLine2 && <br />}
                        {BRAND.rateLine2}
                      </p>
                    )}
                  </div>

                  <div className="popover-actions">
                    <motion.button
                      type="button"
                      onClick={() => navigateView("slots")}
                      className="pill-action pill-primary"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 450, damping: 26 }}
                    >
                      <span>Book an intro call</span>
                      <span style={{ color: "var(--color-terracotta)" }} aria-hidden="true">
                        →
                      </span>
                    </motion.button>

                    <motion.button
                      type="button"
                      onClick={handleCopyEmail}
                      className="pill-action pill-secondary"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 450, damping: 26 }}
                    >
                      <span>{BRAND.email}</span>
                      <span
                        className="popover-copy-badge"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          color: copiedEmail
                            ? "var(--color-terracotta)"
                            : "var(--color-text-secondary)",
                        }}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.span
                            key={copiedEmail ? "copied" : "copy"}
                            className="mono"
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -4 }}
                            transition={{ duration: 0.14 }}
                          >
                            {copiedEmail ? "Copied ✓" : "Copy"}
                          </motion.span>
                        </AnimatePresence>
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
                    </motion.button>

                    <motion.a
                      href={BRAND.socialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="pill-action pill-secondary"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: "spring", stiffness: 450, damping: 26 }}
                    >
                      <span>{BRAND.socialLabel}</span>
                      <span style={{ color: "var(--color-text-secondary)" }} aria-hidden="true">
                        →
                      </span>
                    </motion.a>
                  </div>
                </motion.div>
              )}

              {view === "slots" && (
                <motion.div
                  key="slots"
                  custom={direction}
                  variants={viewVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="view-enter"
                  style={{ display: "flex", flexDirection: "column", gap: "12px" }}
                >
                  <motion.button
                    type="button"
                    onClick={() => navigateView("main")}
                    className="mono"
                    style={{
                      fontSize: "12px",
                      color: "var(--color-text-secondary)",
                      width: "fit-content",
                    }}
                    whileHover={{ x: -2, color: "var(--color-text-primary)" }}
                    whileTap={{ scale: 0.96 }}
                  >
                    ← Back
                  </motion.button>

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

                  <LayoutGroup id="contact-slots">
                    <form
                      onSubmit={handleSubmit}
                      style={{ display: "flex", flexDirection: "column", gap: "10px" }}
                    >
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "6px" }}>
                        {DAYS.map((day) => {
                          const selected = selectedDay === day;
                          return (
                            <motion.button
                              key={day}
                              type="button"
                              onClick={() => setSelectedDay(day)}
                              className={`slot-chip mono${selected ? " is-selected" : ""}`}
                              aria-pressed={selected}
                              whileTap={{ scale: 0.95 }}
                            >
                              {selected && (
                                <motion.span
                                  layoutId="contactDayPill"
                                  className="slot-chip-pill"
                                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                                />
                              )}
                              <span className="slot-chip-label">{day}</span>
                            </motion.button>
                          );
                        })}
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "6px" }}>
                        {TIMES.map((time) => {
                          const selected = selectedTime === time;
                          return (
                            <motion.button
                              key={time}
                              type="button"
                              onClick={() => setSelectedTime(time)}
                              className={`slot-chip mono tnum${selected ? " is-selected" : ""}`}
                              aria-pressed={selected}
                              whileTap={{ scale: 0.95 }}
                            >
                              {selected && (
                                <motion.span
                                  layoutId="contactTimePill"
                                  className="slot-chip-pill"
                                  transition={{ type: "spring", stiffness: 450, damping: 32 }}
                                />
                              )}
                              <span className="slot-chip-label">{time}</span>
                            </motion.button>
                          );
                        })}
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

                      <motion.button
                        type="submit"
                        className="pill-action pill-primary"
                        style={{ justifyContent: "center", gap: "8px" }}
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 450, damping: 26 }}
                      >
                        <span>Confirm booking</span>
                        <span style={{ color: "var(--color-terracotta)" }} aria-hidden="true">
                          →
                        </span>
                      </motion.button>
                    </form>
                  </LayoutGroup>
                </motion.div>
              )}

              {view === "confirm" && (
                <motion.div
                  key="confirm"
                  custom={direction}
                  variants={viewVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="view-enter"
                  style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "8px 0" }}
                >
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 380, damping: 22 }}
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
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <motion.path
                        d="M5 10.5l3.5 3.5L15 7"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.38, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>
                  </motion.div>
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
                  <motion.button
                    type="button"
                    onClick={() => {
                      onClose();
                      window.setTimeout(() => onViewChange("main"), 280);
                    }}
                    className="pill-action pill-secondary"
                    style={{ justifyContent: "center" }}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 450, damping: 26 }}
                  >
                    Done
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
