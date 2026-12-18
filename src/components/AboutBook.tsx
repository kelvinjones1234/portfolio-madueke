"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BRAND,
  EXPERIENCE,
  JOB_YEARS_SPAN,
  type ProjectId,
} from "@/data/portfolio";
import { copyToClipboard } from "@/lib/helsinkiTime";
import { buildFolderSvgGeometry } from "@/lib/folderGeometry";

interface AboutBookProps {
  isOpen: boolean;
  bookOpen: boolean;
  reduceMotion: boolean;
  onOpenBook: () => void;
  onClose: () => void;
  onBookIntro: () => void;
  onOpenProjectById: (projectId: ProjectId) => void;
}

const TL_SPAN = 1100;
const DASH_STEPS = 8;
const TL_YEARS = 14;
const CUM = JOB_YEARS_SPAN.reduce<number[]>(
  (acc, _, n) => (acc.push(n ? acc[n - 1] + JOB_YEARS_SPAN[n - 1] : 0), acc),
  []
);

function PortraitArtwork() {
  return (
    <svg
      viewBox="0 0 500 700"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      role="img"
      aria-label={BRAND.shortName}
    >
      <rect width="500" height="700" fill="#F2F0ED" />
      <circle cx="140" cy="170" r="150" fill="#E47755" />
      <circle cx="395" cy="285" r="118" fill="#303138" />
      <circle cx="205" cy="505" r="135" fill="#EC9579" />
      <circle cx="410" cy="610" r="72" fill="#414149" />
      <circle cx="70" cy="395" r="46" fill="#222329" />
      <circle cx="330" cy="75" r="40" fill="#C95E3E" />
      <text
        x="36"
        y="660"
        fontFamily="var(--font-geist-sans), 'Geist Sans', sans-serif"
        fontWeight="600"
        fontSize="120"
        letterSpacing="-6"
        fill="#191A1F"
      >
        {BRAND.monogram}
      </text>
    </svg>
  );
}

export function AboutBook({
  isOpen,
  bookOpen,
  reduceMotion,
  onOpenBook,
  onClose,
  onBookIntro,
  onOpenProjectById,
}: AboutBookProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [shellSize, setShellSize] = useState<{ w: number; h: number } | null>(null);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const bookScrollRef = useRef<HTMLDivElement | null>(null);
  const tlElRef = useRef<HTMLDivElement | null>(null);
  const tlStickyRef = useRef<HTMLDivElement | null>(null);
  const tlYearRefs = useRef<(HTMLLIElement | null)[]>([]);
  const tlDashRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tlJobRefs = useRef<(HTMLLIElement | null)[]>([]);

  const sizeTimeline = useCallback(() => {
    const scroll = bookScrollRef.current;
    const sticky = tlStickyRef.current;
    const tl = tlElRef.current;
    if (!scroll || !sticky || !tl) return;
    const vh = scroll.clientHeight || 600;
    sticky.style.height = `${vh}px`;
    tl.style.height = `${vh + TL_SPAN}px`;
  }, []);

  const updateTimeline = useCallback(() => {
    const scroll = bookScrollRef.current;
    const tl = tlElRef.current;
    if (!scroll || !tl) return;

    const top = tl.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
    const p = Math.min(1, Math.max(0, -top / TL_SPAN));
    const yp = p * (TL_YEARS - 1);
    const u = p * TL_YEARS;

    let k = 0;
    while (k < JOB_YEARS_SPAN.length - 1 && u >= CUM[k + 1]) k++;
    const idx = Math.min(JOB_YEARS_SPAN.length - 1, k + (u - CUM[k]) / JOB_YEARS_SPAN[k]);

    tlJobRefs.current.forEach((li, j) => {
      if (!li) return;
      const rel = j - idx;
      const ar = Math.abs(rel);
      li.style.visibility = ar > 2.7 ? "hidden" : "visible";
      li.style.opacity = Math.max(0, 1 - ar * 0.5).toFixed(3);
      li.style.transform = `translateY(calc(-50% + ${(rel * 34).toFixed(1)}px)) rotateX(${(
        -rel * 24
      ).toFixed(1)}deg) translateZ(90px)`;
      li.classList.toggle("is-active", ar < 0.5);
    });

    const cur = Math.round(yp);
    tlYearRefs.current.forEach((li, y) => {
      if (!li) return;
      li.classList.toggle("is-current", y === cur);
    });

    tlDashRefs.current.forEach((sp, i) => {
      if (!sp) return;
      const d = Math.abs(i / DASH_STEPS - yp);
      sp.style.transform = `scaleX(${(1 + 1.5 * Math.max(0, 1 - d / 1.1)).toFixed(2)})`;
      sp.style.opacity = (0.3 + 0.7 * Math.max(0, 1 - d / 3.5)).toFixed(2);
    });
  }, []);

  // Measure About folder shell via ResizeObserver
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const measure = () => {
      const rect = shell.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setShellSize({ w: rect.width, h: rect.height });
      }
      sizeTimeline();
      updateTimeline();
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(shell);
    return () => ro.disconnect();
  }, [sizeTimeline, updateTimeline]);

  // Open / close flip-book choreography
  useEffect(() => {
    if (isOpen) {
      if (bookScrollRef.current) bookScrollRef.current.scrollTop = 0;
      sizeTimeline();
      updateTimeline();
      const t = window.setTimeout(() => {
        onOpenBook();
        sizeTimeline();
        updateTimeline();
      }, reduceMotion ? 0 : 650);
      return () => window.clearTimeout(t);
    }

    const t = window.setTimeout(() => {
      if (bookScrollRef.current) bookScrollRef.current.scrollTop = 0;
    }, 450);
    return () => window.clearTimeout(t);
  }, [isOpen, reduceMotion, onOpenBook, sizeTimeline, updateTimeline]);

  // Scroll listener for 3D rolling wheel timeline
  useEffect(() => {
    const scroll = bookScrollRef.current;
    if (!scroll) return;
    let rafId = 0;
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(() => {
          rafId = 0;
          updateTimeline();
        });
      }
    };
    scroll.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scroll.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [updateTimeline]);

  const tabX = shellSize && shellSize.w > 768 ? 54 : 48;
  const folderSvg = useMemo(() => {
    if (!shellSize) return null;
    const desktop = shellSize.w > 768;
    return buildFolderSvgGeometry(shellSize.w, shellSize.h, tabX, 146, desktop, 44);
  }, [shellSize, tabX]);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(BRAND.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    }
  };

  return (
    <section
      id="aboutOverlay"
      className={`about-overlay${isOpen ? " is-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="aboutHeading"
      aria-hidden={!isOpen}
    >
      <div ref={shellRef} style={{ position: "absolute", inset: 0 }}>
        <div
          className="diecut-svg-layer"
          style={{ "--fill": "#222329", "--stroke": "#414149" } as React.CSSProperties}
        >
          {folderSvg && (
            <svg
              width={folderSvg.width}
              height={folderSvg.height}
              viewBox={folderSvg.viewBox}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="fp" d={`${folderSvg.d} Z`} />
              <path className="fs" d={folderSvg.d} />
            </svg>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="about-close-btn"
          aria-label="Close About"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        </button>

        <h2
          id="aboutHeading"
          className="about-tab-title"
          style={{ left: `${tabX + 32}px` }}
        >
          About
        </h2>

        <div className={`book${bookOpen ? " is-open" : ""}`} tabIndex={0} aria-label="About">
          <div className="book-stage">
            <div className="book-leaf">
              <div
                className="book-face book-cover"
                role="button"
                tabIndex={0}
                onClick={onOpenBook}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onOpenBook();
                  }
                }}
                aria-label="Open the book"
              >
                <span className="cover-blob a" />
                <span className="cover-blob b" />
                <span className="mono cover-meta">{BRAND.name}</span>
                <h2>Hi</h2>
                <span className="mono cover-meta">Open →</span>
              </div>

              <div className="book-face book-left" aria-hidden="true">
                <PortraitArtwork />
                <div className="book-caption mono">
                  <span>{BRAND.shortName}</span>
                  <span>{BRAND.location}</span>
                </div>
              </div>
            </div>

            <div className="book-right">
              <div ref={bookScrollRef} className="book-scroll">
                <div className="book-hero" aria-hidden="true">
                  <PortraitArtwork />
                </div>

                <div className="book-content">
                  <div className="book-section bio">
                    <div className="bio-head">
                      <h2 className="bio-title">I’m {BRAND.shortName}</h2>
                      <span
                        className="mono"
                        style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}
                      >
                        {BRAND.pronunciation}
                      </span>
                    </div>

                    <h2>{BRAND.bioParagraphs[0]}</h2>
                    <h2>{BRAND.bioParagraphs[1]}</h2>

                    {/* Studio illustration harmonized with DESIGN.md */}
                    <svg
                      className="studio-photo"
                      viewBox="0 0 420 300"
                      xmlns="http://www.w3.org/2000/svg"
                      role="img"
                      aria-label={`${BRAND.shortName} in the studio`}
                    >
                      <rect width="420" height="300" fill="#222329" />
                      <rect
                        x="24"
                        y="24"
                        width="140"
                        height="145"
                        rx="8"
                        fill="#191A1F"
                        stroke="#414149"
                        strokeWidth="2"
                      />
                      <line x1="94" y1="24" x2="94" y2="169" stroke="#414149" strokeWidth="2" />
                      <line x1="24" y1="96" x2="164" y2="96" stroke="#414149" strokeWidth="2" />
                      <rect x="274" y="28" width="118" height="94" rx="8" fill="#F2F0ED" />
                      <circle cx="316" cy="70" r="24" fill="#E47755" />
                      <circle cx="350" cy="86" r="18" fill="#303138" />
                      <circle cx="352" cy="54" r="13" fill="#EC9579" />
                      <rect x="36" y="216" width="348" height="12" rx="4" fill="#414149" />
                      <rect x="56" y="228" width="10" height="72" fill="#303138" />
                      <rect x="354" y="228" width="10" height="72" fill="#303138" />
                      <rect
                        x="148"
                        y="106"
                        width="136"
                        height="88"
                        rx="8"
                        fill="#191A1F"
                        stroke="#686970"
                        strokeWidth="2"
                      />
                      <rect x="160" y="118" width="44" height="64" rx="4" fill="#E47755" />
                      <rect x="210" y="118" width="62" height="29" rx="4" fill="#303138" />
                      <rect x="210" y="153" width="62" height="29" rx="4" fill="#F2F0ED" />
                      <rect x="210" y="194" width="12" height="22" fill="#686970" />
                      <rect x="306" y="192" width="18" height="24" rx="4" fill="#F2F0ED" />
                    </svg>

                    <h2>{BRAND.bioParagraphs[2]}</h2>
                    <h2>{BRAND.bioParagraphs[3]}</h2>
                    <h2>{BRAND.bioParagraphs[4]}</h2>

                    <div className="bio-links">
                      <button type="button" onClick={onBookIntro} className="link primary">
                        <h3>Book an intro call</h3>
                        <span aria-hidden="true">→</span>
                      </button>
                      <button type="button" onClick={handleCopyEmail} className="link">
                        <h3 className="mono">{BRAND.email}</h3>
                        <span>{copiedEmail ? "Copied ✓" : "Copy"}</span>
                      </button>
                    </div>

                    <p className="engagement mono">{BRAND.engagementTerms}</p>
                  </div>

                  <div ref={tlElRef} className="book-section timeline" aria-label="Career timeline">
                    <div ref={tlStickyRef} className="timeline-sticky">
                      <h2 className="timeline-label">Work experience</h2>
                      <div className="timeline-dashes" aria-hidden="true">
                        {Array.from({ length: (TL_YEARS - 1) * DASH_STEPS + 1 }, (_, i) => (
                          <div
                            key={i}
                            className={`timeline-dash${i % DASH_STEPS === 0 ? " is-year" : ""}`}
                          >
                            <span
                              ref={(el) => {
                                tlDashRefs.current[i] = el;
                              }}
                            />
                          </div>
                        ))}
                      </div>

                      <ol className="timeline-years">
                        {Array.from({ length: TL_YEARS }, (_, k) => (
                          <li
                            key={k}
                            ref={(el) => {
                              tlYearRefs.current[k] = el;
                            }}
                          >
                            <span className="mono tnum">{2025 - k}</span>
                          </li>
                        ))}
                      </ol>

                      <ol className="timeline-jobs">
                        {EXPERIENCE.map((item, n) => {
                          const hasProject = item.projectId !== null;
                          return (
                            <li
                              key={`${item.period}-${item.company}`}
                              ref={(el) => {
                                tlJobRefs.current[n] = el;
                              }}
                              className={`timeline-job${hasProject ? " is-link" : ""}`}
                              role={hasProject ? "button" : undefined}
                              tabIndex={hasProject ? 0 : undefined}
                              onClick={() => {
                                if (item.projectId) onOpenProjectById(item.projectId);
                              }}
                              onKeyDown={(e) => {
                                if (item.projectId && (e.key === "Enter" || e.key === " ")) {
                                  e.preventDefault();
                                  onOpenProjectById(item.projectId);
                                }
                              }}
                            >
                              <h2>{item.company}</h2>
                              <h3>
                                {item.role} · {item.period}
                              </h3>
                            </li>
                          );
                        })}
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
