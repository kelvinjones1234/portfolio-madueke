"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePortfolioContent } from "@/components/PortfolioContentContext";
import { portfolioDownloadHref, whatsappHref } from "@/lib/contactLinks";
import { copyToClipboard, getStudioTime, type HelsinkiParts } from "@/lib/helsinkiTime";

interface ContactPopoverProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactPopover({ isOpen, onClose }: ContactPopoverProps) {
  const { brand: BRAND } = usePortfolioContent();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<Pick<HelsinkiParts, "isOpen" | "statusDetail"> | null>(
    null
  );
  const [transformOrigin, setTransformOrigin] = useState("100% 0%");

  const dialogRef = useRef<HTMLElement | null>(null);
  const hourHandRef = useRef<SVGGElement | null>(null);
  const minuteHandRef = useRef<SVGGElement | null>(null);
  const secondHandRef = useRef<SVGGElement | null>(null);

  const whatsapp = whatsappHref(BRAND.whatsappNumber);
  const portfolioHref = portfolioDownloadHref(BRAND.portfolioUrl);
  const customStatus = BRAND.contactStatusMessage?.trim();

  // Grow out of / collapse back into the Contact button in the top navigation.
  useLayoutEffect(() => {
    if (!isOpen) return;
    const button = document.querySelector<HTMLElement>(".contact-pill");
    const dialog = dialogRef.current;
    if (!button || !dialog) return;
    const width = dialog.offsetWidth;
    const height = dialog.offsetHeight;
    if (width === 0 || height === 0) return;

    // Use the untransformed layout box: Framer may already be applying the initial
    // scale, and getBoundingClientRect() would report the shrunken rect.
    const cs = window.getComputedStyle(dialog);
    const parsedTop = Number.parseFloat(cs.top);
    const parsedLeft = Number.parseFloat(cs.left);
    const top = cs.top === "auto" || Number.isNaN(parsedTop)
      ? window.innerHeight - Number.parseFloat(cs.bottom) - height
      : parsedTop;
    const left = cs.left === "auto" || Number.isNaN(parsedLeft)
      ? window.innerWidth - Number.parseFloat(cs.right) - width
      : parsedLeft;

    const buttonRect = button.getBoundingClientRect();
    const x = Math.min(
      Math.max(buttonRect.left + buttonRect.width / 2 - left, 0),
      width,
    );
    const y = Math.min(
      Math.max(buttonRect.top + buttonRect.height / 2 - top, 0),
      height,
    );
    setTransformOrigin(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
  }, [isOpen]);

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
  }, [isOpen, BRAND]);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(BRAND.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    }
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
            ref={dialogRef}
            key="contact-popover"
            id="contactPopover"
            className="contact-popover is-open"
            role="dialog"
            aria-modal="true"
            aria-label={`Contact ${BRAND.shortName}`}
            style={{ transformOrigin }}
            initial={{ opacity: 0, scale: 0.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.06,
              transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
            }}
            transition={{
              opacity: { duration: 0.22 },
              scale: { type: "spring", stiffness: 150, damping: 21, mass: 0.95 },
            }}
          >
            <motion.div layout="position" className="popover-status-row">
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {customStatus ? (
                  <span className="popover-custom-status">{customStatus}</span>
                ) : status ? (
                  <>
                    <span
                      className="popover-custom-status"
                      style={
                        status.isOpen
                          ? undefined
                          : { color: "var(--color-terracotta)" }
                      }
                    >
                      {status.isOpen ? "Open" : "Closed"}
                    </span>
                    <span className="popover-status-detail">
                      {status.statusDetail}
                    </span>
                  </>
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

            <motion.div
              key="main"
              initial={{ opacity: 0, y: 10, filter: "blur(2px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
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
                {whatsapp && (
                  <motion.a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pill-action pill-primary"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 450, damping: 26 }}
                  >
                    <span>Chat on WhatsApp</span>
                    <span style={{ color: "var(--color-surface-dark)" }} aria-hidden="true">
                      ↗
                    </span>
                  </motion.a>
                )}

                {portfolioHref && (
                  <motion.a
                    href={portfolioHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="pill-action pill-secondary"
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 450, damping: 26 }}
                  >
                    <span>Download Resume</span>
                    <span
                      className="mono"
                      style={{ color: "inherit", fontSize: "12px" }}
                      aria-hidden="true"
                    >
                      PDF ↓
                    </span>
                  </motion.a>
                )}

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
                      color: "inherit",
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
                  <span style={{ color: "inherit" }} aria-hidden="true">
                    →
                  </span>
                </motion.a>
              </div>
            </motion.div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
