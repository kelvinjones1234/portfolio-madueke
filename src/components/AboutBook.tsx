"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ProjectId } from "@/data/portfolio";
import { usePortfolioContent } from "@/components/PortfolioContentContext";
import { whatsappHref } from "@/lib/contactLinks";
import { copyToClipboard } from "@/lib/helsinkiTime";
import {
  DESKTOP_TAB_HEIGHT,
  MOBILE_TAB_HEIGHT,
  buildFolderSvgGeometry,
} from "@/lib/folderGeometry";

interface AboutBookProps {
  isOpen: boolean;
  sessionKey: number;
  bookOpen: boolean;
  reduceMotion: boolean;
  /** Close requested; card is non-interactive (desktop book may still be closing). */
  closing?: boolean;
  /** Top of the closed stack; About rises from just beneath the topmost card. */
  stackTopPx?: number | null;
  /** Current viewport height used to lock the clip mask to Card 0's shoulder. */
  viewportHeight?: number | null;
  /** Number of project cards in FolderCabinet so Card 0's open stagger stays in sync. */
  folderCount?: number;
  onOpenBook: () => void;
  /** Fired once the close slide has tucked cleanly back under the stack. */
  onExited?: () => void;
  onClose: () => void;
  onOpenProjectById: (projectId: ProjectId) => void;
}

const TL_SPAN = 1100;
const ABOUT_SLIDE_S = 0.65;
const ABOUT_EASE = [0.22, 1, 0.36, 1] as const;
const DASH_STEPS = 8;
// Closing the book: cover swings back from the left page to the right, slow and symmetric.
const BOOK_CLOSE_S = 0.9;
const BOOK_CLOSE_EASE = [0.65, 0, 0.35, 1] as const;

/** First paragraph = big statement, last = big closing line, the rest = numbered notes. */
function bioParaClass(index: number, total: number): string {
  if (index === 0) return "bio-lead";
  if (index === total - 1) return "bio-close";
  return "bio-note";
}

function PortraitArtwork({
  shortName,
  portraitUrl,
}: {
  shortName: string;
  portraitUrl?: string;
}) {
  if (portraitUrl) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={portraitUrl}
        alt={shortName}
        draggable={false}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    );
  }
  return (
    <svg
      viewBox="0 0 500 700"
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      role="img"
      aria-label={shortName}
    >
      <rect width="500" height="700" fill="#F2F0ED" />
      <circle cx="140" cy="170" r="150" fill="#E47755" />
      <circle cx="395" cy="285" r="118" fill="#303138" />
      <circle cx="205" cy="505" r="135" fill="#EC9579" />
      <circle cx="410" cy="610" r="72" fill="#414149" />
      <circle cx="70" cy="395" r="46" fill="#222329" />
      <circle cx="330" cy="75" r="40" fill="#C95E3E" />
    </svg>
  );
}

export function AboutBook({
  isOpen,
  sessionKey,
  bookOpen,
  reduceMotion,
  closing = false,
  stackTopPx = null,
  viewportHeight = null,
  folderCount = 0,
  onOpenBook,
  onExited,
  onClose,
  onOpenProjectById,
}: AboutBookProps) {
  const {
    brand: BRAND,
    experience: EXPERIENCE,
    education: EDUCATION,
    skillGroups: SKILL_GROUPS,
    jobYearsSpan: JOB_YEARS_SPAN,
  } = usePortfolioContent();
  const whatsapp = whatsappHref(BRAND.whatsappNumber);
  const [copiedEmail, setCopiedEmail] = useState(false);
  // Stays true through the entire exit slide; cleared only after tucking back under the stack.
  const [shown, setShown] = useState(isOpen);
  if (isOpen && !shown) setShown(true);

  const isOpenRef = useRef(isOpen);
  isOpenRef.current = isOpen;

  const exitDoneRef = useRef(!isOpen);
  const onExitedRef = useRef(onExited);
  useEffect(() => {
    onExitedRef.current = onExited;
  }, [onExited]);

  const { cum, tlYears, topYear } = useMemo(() => {
    const spans = JOB_YEARS_SPAN.length > 0 ? JOB_YEARS_SPAN : [1];
    const c = spans.reduce<number[]>(
      (acc, _, n) => (acc.push(n ? acc[n - 1] + spans[n - 1] : 0), acc),
      [],
    );
    const total = Math.max(
      2,
      spans.reduce((sum, s) => sum + s, 0),
    );
    const matches = EXPERIENCE.flatMap((item) => item.period.match(/\b(19\d{2}|20\d{2})\b/g) ?? []);
    const maxY = matches.length ? Math.max(...matches.map(Number)) : 2025;
    return { cum: c, tlYears: total, topYear: maxY };
  }, [EXPERIENCE, JOB_YEARS_SPAN]);

  const [shellSize, setShellSize] = useState<{
    w: number;
    h: number;
    top: number;
  } | null>(null);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const bookScrollRef = useRef<HTMLDivElement | null>(null);
  const tlElRef = useRef<HTMLDivElement | null>(null);
  const tlStickyRef = useRef<HTMLDivElement | null>(null);
  const tlYearRefs = useRef<(HTMLLIElement | null)[]>([]);
  const tlDashRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tlJobRefs = useRef<(HTMLLIElement | null)[]>([]);
  // Vertical step of the rolling wheel, derived from the tallest row so wrapped
  // company names never sit on top of their neighbours.
  const tlJobSpacingRef = useRef(44);

  const rawTimelineP = useMotionValue(0);
  const smoothTimelineP = useSpring(rawTimelineP, {
    stiffness: 200,
    damping: 28,
    mass: 0.45,
    restDelta: 0.0005,
  });

  const coverTiltX = useMotionValue(0);
  const coverTiltY = useMotionValue(0);
  const springCoverTiltX = useSpring(coverTiltX, {
    stiffness: 220,
    damping: 24,
  });
  const springCoverTiltY = useSpring(coverTiltY, {
    stiffness: 220,
    damping: 24,
  });

  const sizeTimeline = useCallback(() => {
    const scroll = bookScrollRef.current;
    const sticky = tlStickyRef.current;
    const tl = tlElRef.current;
    if (!scroll || !sticky || !tl) return;
    const vh = scroll.clientHeight || 600;
    sticky.style.height = `${vh}px`;
    tl.style.height = `${vh + TL_SPAN}px`;
  }, []);

  const applyTimelineFrame = useCallback(
    (p: number) => {
      if (JOB_YEARS_SPAN.length === 0) return;
      const yp = p * (tlYears - 1);
      const u = p * tlYears;

      let k = 0;
      while (k < JOB_YEARS_SPAN.length - 1 && u >= cum[k + 1]) k++;
      const idx = Math.min(
        JOB_YEARS_SPAN.length - 1,
        k + (u - cum[k]) / JOB_YEARS_SPAN[k],
      );

      tlJobRefs.current.forEach((li, j) => {
        if (!li) return;
        const rel = j - idx;
        const ar = Math.abs(rel);
        li.style.visibility = ar > 2.7 ? "hidden" : "visible";
        li.style.opacity = Math.max(0, 1 - ar * 0.5).toFixed(3);
        li.style.transform = `translateY(calc(-50% + ${(rel * tlJobSpacingRef.current).toFixed(1)}px)) rotateX(${(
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
    },
    [JOB_YEARS_SPAN, cum, tlYears],
  );

  const updateTimeline = useCallback(
    (immediate = false) => {
      const scroll = bookScrollRef.current;
      const tl = tlElRef.current;
      if (!scroll || !tl) return;

      const top =
        tl.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / TL_SPAN));
      if (immediate || reduceMotion) {
        rawTimelineP.jump(p);
        smoothTimelineP.jump(p);
        applyTimelineFrame(p);
      } else {
        rawTimelineP.set(p);
      }
    },
    [applyTimelineFrame, rawTimelineP, smoothTimelineP, reduceMotion],
  );

  useEffect(() => {
    const unsubscribe = smoothTimelineP.on("change", (p) => {
      applyTimelineFrame(p);
    });
    return unsubscribe;
  }, [smoothTimelineP, applyTimelineFrame]);

  // Measure untransformed layout box so transforms never corrupt SVG geometry or origin offset.
  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;

    const measure = () => {
      const w = shell.offsetWidth;
      const h = shell.offsetHeight;
      const top = shell.offsetTop;
      if (w > 0 && h > 0) {
        setShellSize((prev) =>
          prev && prev.w === w && prev.h === h && prev.top === top
            ? prev
            : { w, h, top },
        );
      }

      // Space the wheel by the tallest row so two-line titles never overlap.
      let tallest = 0;
      for (const li of tlJobRefs.current) {
        if (li) tallest = Math.max(tallest, li.offsetHeight);
      }
      if (tallest > 0) {
        tlJobSpacingRef.current = Math.min(
          120,
          Math.max(44, Math.round(tallest * 1.08) + 12),
        );
      }

      sizeTimeline();
      updateTimeline(true);
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(shell);
    for (const li of tlJobRefs.current) {
      if (li) ro.observe(li);
    }
    return () => ro.disconnect();
  }, [sizeTimeline, updateTimeline, EXPERIENCE]);

  const finishExit = useCallback(() => {
    if (exitDoneRef.current) return;
    exitDoneRef.current = true;
    if (bookScrollRef.current) bookScrollRef.current.scrollTop = 0;
    coverTiltX.jump(0);
    coverTiltY.jump(0);
    rawTimelineP.jump(0);
    smoothTimelineP.jump(0);
    applyTimelineFrame(0);
    setShown(false);
    onExitedRef.current?.();
  }, [
    applyTimelineFrame,
    coverTiltX,
    coverTiltY,
    rawTimelineP,
    smoothTimelineP,
  ]);

  // Open / close flip-book choreography
  useEffect(() => {
    if (isOpen) {
      exitDoneRef.current = false;
      const t = window.setTimeout(
        () => {
          if (isOpenRef.current) onOpenBook();
        },
        reduceMotion ? 0 : 520,
      );
      return () => window.clearTimeout(t);
    }

    if (exitDoneRef.current) return;

    // Fallback in case onAnimationComplete is skipped (reduced motion, tab hidden, or zero-delta close).
    const t = window.setTimeout(
      () => {
        if (!isOpenRef.current) finishExit();
      },
      reduceMotion ? 0 : Math.round(ABOUT_SLIDE_S * 1000) + 120,
    );
    return () => window.clearTimeout(t);
  }, [isOpen, reduceMotion, onOpenBook, finishExit]);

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
  }, [updateTimeline, sessionKey]);

  const isDesktopLayout = shellSize ? shellSize.w > 768 : true;
  const tabX = isDesktopLayout ? 54 : 48;
  const tabHeight = isDesktopLayout ? DESKTOP_TAB_HEIGHT : MOBILE_TAB_HEIGHT;
  const folderSvg = useMemo(() => {
    if (!shellSize) return null;
    return buildFolderSvgGeometry(
      shellSize.w,
      shellSize.h,
      tabX,
      146,
      isDesktopLayout,
      44,
    );
  }, [shellSize, tabX, isDesktopLayout]);

  // Clip About strictly at Card 0's solid top shoulder so it never peeks out
  // through the left/right gaps created by the tilted stacked cards below it.
  const vh = viewportHeight ?? shellSize?.h ?? 900;
  const openMaskY = isDesktopLayout ? vh : vh + 80 + tabHeight;
  const closedMaskY =
    stackTopPx !== null ? stackTopPx + tabHeight - 2 : openMaskY;
  const targetMaskY = isOpen ? openMaskY : closedMaskY;
  const card0OpenDelay = Math.max(0, folderCount - 1) * 0.025;

  const maskY = useMotionValue(targetMaskY);
  const vhMV = useMotionValue(vh);
  const overlayClipPath = useTransform([maskY, vhMV], (values: number[]) => {
    const [my, currentVh] = values;
    const bottom = Math.max(0, currentVh - my);
    return `inset(0px 0px ${bottom.toFixed(1)}px 0px)`;
  });

  useEffect(() => {
    vhMV.set(vh);
  }, [vh, vhMV]);

  const prevOpenForMaskRef = useRef(isOpen);
  const maskAnimRef = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    const openChanged = prevOpenForMaskRef.current !== isOpen;
    prevOpenForMaskRef.current = isOpen;

    if (!openChanged) {
      if (!maskAnimRef.current) {
        maskY.jump(targetMaskY);
      }
      return;
    }

    maskAnimRef.current?.stop();
    if (reduceMotion) {
      maskAnimRef.current = null;
      maskY.jump(targetMaskY);
      return;
    }

    const controls = animate(maskY, targetMaskY, {
      duration: ABOUT_SLIDE_S,
      ease: ABOUT_EASE,
      delay: isOpen ? card0OpenDelay : 0,
      onComplete: () => {
        if (maskAnimRef.current === controls) {
          maskAnimRef.current = null;
        }
      },
    });
    maskAnimRef.current = controls;
  }, [isOpen, targetMaskY, reduceMotion, card0OpenDelay, maskY]);

  useEffect(() => {
    return () => {
      maskAnimRef.current?.stop();
    };
  }, []);

  // Park About cleanly beneath the topmost folder card's solid body shoulder (tab + corner/shadow clearance).
  const tabClearance = tabHeight + 12;
  const restTop = shellSize?.top ?? 0;
  const fromY =
    stackTopPx !== null
      ? Math.max(0, stackTopPx + tabClearance - restTop)
      : vh + 40;

  const slideTransition = useMemo(() => {
    if (reduceMotion || (!shown && !isOpen)) {
      return { duration: 0 };
    }
    return {
      duration: ABOUT_SLIDE_S,
      ease: ABOUT_EASE,
    };
  }, [isOpen, reduceMotion, shown]);

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(BRAND.email);
    if (ok) {
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    }
  };

  const handleCoverMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (bookOpen || reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    coverTiltY.set(-nx * 6);
    coverTiltX.set(ny * 4);
  };

  const handleCoverMouseLeave = () => {
    coverTiltX.set(0);
    coverTiltY.set(0);
  };

  const isDesktopBook = shellSize ? shellSize.w > 820 : true;
  const animateBlobs = shown && !bookOpen && !reduceMotion;

  return (
    <section
      id="aboutOverlay"
      className={`about-overlay${isOpen ? " is-open" : ""}${shown ? " is-shown" : ""}${closing ? " is-closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="aboutHeading"
      aria-hidden={!isOpen}
      inert={!isOpen || closing}
    >
      <motion.div
        className="about-clip"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          clipPath: overlayClipPath,
        }}
      >
        <motion.div
          ref={shellRef}
          className="about-slide"
          initial={false}
          animate={{ y: isOpen ? 0 : fromY }}
          transition={slideTransition}
          onAnimationComplete={() => {
            if (!isOpenRef.current) {
              finishExit();
            }
          }}
        >
          <div
            className="diecut-svg-layer"
            style={
              {
                "--fill": "#222329",
                "--stroke": "#414149",
              } as React.CSSProperties
            }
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

          <motion.button
            type="button"
            onClick={onClose}
            className="about-close-btn"
            aria-label="Close About"
            whileHover={{ scale: 1.08, rotate: 90 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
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
          </motion.button>

          <h2
            id="aboutHeading"
            className="about-tab-title"
            style={{ left: `${tabX + 32}px` }}
          >
            About
          </h2>

          <div
            className={`book${bookOpen ? " is-open" : ""}`}
            tabIndex={0}
            aria-label="About"
          >
            <motion.div
              key={sessionKey}
              className="book-stage"
              initial={false}
              animate={{
                x: isDesktopBook ? (bookOpen ? "0%" : "-25%") : "0%",
              }}
              transition={
                reduceMotion || (!bookOpen && !isOpen)
                  ? { duration: 0 }
                  : !bookOpen
                    ? { duration: BOOK_CLOSE_S, ease: BOOK_CLOSE_EASE }
                    : {
                        type: "spring",
                        stiffness: 120,
                        damping: 24,
                        mass: 1.05,
                      }
              }
            >
              <motion.div
                className="book-leaf"
                style={{
                  rotateX: bookOpen ? 0 : springCoverTiltX,
                  pointerEvents: bookOpen || !isOpen ? "none" : "auto",
                }}
                initial={false}
                animate={{
                  rotateY: bookOpen ? -180 : 0,
                }}
                transition={
                  reduceMotion || (!bookOpen && !isOpen)
                    ? { duration: 0 }
                    : !bookOpen
                      ? { duration: BOOK_CLOSE_S, ease: BOOK_CLOSE_EASE }
                      : {
                          type: "spring",
                          stiffness: 86,
                          damping: 18,
                          mass: 1.15,
                        }
                }
              >
                <motion.div
                  className="book-face book-cover"
                  role="button"
                  tabIndex={0}
                  onClick={onOpenBook}
                  onMouseMove={handleCoverMouseMove}
                  onMouseLeave={handleCoverMouseLeave}
                  style={{
                    rotateY: bookOpen ? 0 : springCoverTiltY,
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onOpenBook();
                    }
                  }}
                  aria-label="Open the book"
                >
                  <motion.span
                    className="cover-blob a"
                    animate={
                      animateBlobs
                        ? {
                            x: [0, -8, 4, 0],
                            y: [0, 8, -4, 0],
                            scale: [1, 1.03, 0.99, 1],
                          }
                        : undefined
                    }
                    transition={{
                      duration: 11,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <motion.span
                    className="cover-blob b"
                    animate={
                      animateBlobs
                        ? {
                            x: [0, 7, -5, 0],
                            y: [0, -7, 4, 0],
                            scale: [1, 0.97, 1.02, 1],
                          }
                        : undefined
                    }
                    transition={{
                      duration: 13,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  <div className="cover-top">
                    <span className="mono cover-meta">{BRAND.name}</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/logo.svg"
                      alt=""
                      width={42}
                      height={42}
                      className="cover-logo"
                      draggable={false}
                    />
                  </div>
                  <h2>Hi</h2>
                  <span className="mono cover-meta">Open →</span>
                </motion.div>

                <div className="book-face book-left" aria-hidden="true">
                  <PortraitArtwork
                    shortName={BRAND.shortName}
                    portraitUrl={BRAND.portraitUrl}
                  />
                </div>
              </motion.div>

              <div className="book-right">
                <div ref={bookScrollRef} className="book-scroll">
                  <div className="book-hero" aria-hidden="true">
                    <PortraitArtwork
                      shortName={BRAND.shortName}
                      portraitUrl={BRAND.portraitUrl}
                    />
                  </div>

                  <div className="book-content">
                    <div className="book-section bio">
                      <div className="bio-head">
                        <h2 className="bio-title">I’m {BRAND.shortName}</h2>
                      </div>

                      {BRAND.bioParagraphs.slice(0, 2).map((para, i) => (
                        <h2
                          key={i}
                          className={bioParaClass(
                            i,
                            BRAND.bioParagraphs.length,
                          )}
                        >
                          {para}
                        </h2>
                      ))}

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
                        <line
                          x1="94"
                          y1="24"
                          x2="94"
                          y2="169"
                          stroke="#414149"
                          strokeWidth="2"
                        />
                        <line
                          x1="24"
                          y1="96"
                          x2="164"
                          y2="96"
                          stroke="#414149"
                          strokeWidth="2"
                        />
                        <rect
                          x="274"
                          y="28"
                          width="118"
                          height="94"
                          rx="8"
                          fill="#F2F0ED"
                        />
                        <circle cx="316" cy="70" r="24" fill="#E47755" />
                        <circle cx="350" cy="86" r="18" fill="#303138" />
                        <circle cx="352" cy="54" r="13" fill="#EC9579" />
                        <rect
                          x="36"
                          y="216"
                          width="348"
                          height="12"
                          rx="4"
                          fill="#414149"
                        />
                        <rect
                          x="56"
                          y="228"
                          width="10"
                          height="72"
                          fill="#303138"
                        />
                        <rect
                          x="354"
                          y="228"
                          width="10"
                          height="72"
                          fill="#303138"
                        />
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
                        <rect
                          x="160"
                          y="118"
                          width="44"
                          height="64"
                          rx="4"
                          fill="#E47755"
                        />
                        <rect
                          x="210"
                          y="118"
                          width="62"
                          height="29"
                          rx="4"
                          fill="#303138"
                        />
                        <rect
                          x="210"
                          y="153"
                          width="62"
                          height="29"
                          rx="4"
                          fill="#F2F0ED"
                        />
                        <rect
                          x="210"
                          y="194"
                          width="12"
                          height="22"
                          fill="#686970"
                        />
                        <rect
                          x="306"
                          y="192"
                          width="18"
                          height="24"
                          rx="4"
                          fill="#F2F0ED"
                        />
                      </svg>

                      {BRAND.bioParagraphs.slice(2).map((para, i) => (
                        <h2
                          key={i + 2}
                          className={bioParaClass(
                            i + 2,
                            BRAND.bioParagraphs.length,
                          )}
                        >
                          {para}
                        </h2>
                      ))}

                      <div className="bio-links">
                        {whatsapp && (
                          <motion.a
                            href={whatsapp}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link primary"
                            whileHover={{ y: -1 }}
                            whileTap={{ scale: 0.97 }}
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 26,
                            }}
                          >
                            <h3>Chat on WhatsApp</h3>
                            <span aria-hidden="true">↗</span>
                          </motion.a>
                        )}
                      </div>

                      {BRAND.engagementTerms && (
                        <p className="engagement mono">
                          {BRAND.engagementTerms}
                        </p>
                      )}
                    </div>

                    <div
                      ref={tlElRef}
                      className="book-section timeline"
                      aria-label="Career timeline"
                    >
                      <div ref={tlStickyRef} className="timeline-sticky">
                        <h2 className="timeline-label">Work experience</h2>
                        <div className="timeline-dashes" aria-hidden="true">
                          {Array.from(
                            { length: (tlYears - 1) * DASH_STEPS + 1 },
                            (_, i) => (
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
                            ),
                          )}
                        </div>

                        <ol className="timeline-years">
                          {Array.from({ length: tlYears }, (_, k) => (
                            <li
                              key={k}
                              ref={(el) => {
                                tlYearRefs.current[k] = el;
                              }}
                            >
                              <span className="mono tnum">{topYear - k}</span>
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
                                  if (item.projectId)
                                    onOpenProjectById(item.projectId);
                                }}
                                onKeyDown={(e) => {
                                  if (
                                    item.projectId &&
                                    (e.key === "Enter" || e.key === " ")
                                  ) {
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

                    {EDUCATION.length > 0 && (
                      <div
                        className="book-section education"
                        aria-label="Education"
                      >
                        <h2 className="timeline-label">Education</h2>
                        <ol className="education-list">
                          {EDUCATION.map((item, n) => (
                            <li
                              key={`${item.school}-${item.year}-${n}`}
                              className="education-item"
                            >
                              <h2>{item.school}</h2>
                              <h3>
                                {item.certificate} · {item.year}
                              </h3>
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}

                    {SKILL_GROUPS.length > 0 && (
                      <div
                        className="book-section skills"
                        aria-label="Core skills"
                      >
                        <h2 className="skills-title">Core skills</h2>
                        <div className="skills-list">
                          {SKILL_GROUPS.map((group, i) => (
                            <div
                              key={`${group.category}-${i}`}
                              className="skills-group"
                            >
                              <h3 className="skills-category">
                                {group.category}
                              </h3>
                              <ul className="skills-tags">
                                {group.skills.map((skill, j) => (
                                  <li
                                    key={`${skill}-${j}`}
                                    className="skill-tag"
                                  >
                                    {skill}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
