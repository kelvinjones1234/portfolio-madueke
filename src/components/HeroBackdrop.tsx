"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { usePortfolioContent } from "@/components/PortfolioContentContext";
import { formatTimezoneLabel, getStudioTime } from "@/lib/helsinkiTime";

export type HeroIntroPhase = "init" | "middle" | "settled";

interface HeroBackdropProps {
  isDimmed: boolean;
  isContactOpen: boolean;
  heroPhase: HeroIntroPhase;
  peekingTopPx: number | null;
  peekingVisible: boolean;
  reduceMotion: boolean;
  onHomeReset: () => void;
  onOpenContact: () => void;
  onOpenAbout: () => void;
  onOpenSelectedWork: () => void;
  onHeroBottomChange?: (bottomPx: number) => void;
}

export function HeroBackdrop({
  isDimmed,
  isContactOpen,
  heroPhase,
  peekingTopPx,
  peekingVisible,
  reduceMotion,
  onHomeReset,
  onOpenContact,
  onOpenAbout,
  onOpenSelectedWork,
  onHeroBottomChange,
}: HeroBackdropProps) {
  const { brand: BRAND } = usePortfolioContent();
  const tzLabel = formatTimezoneLabel(BRAND.timezone, BRAND.city);
  const [clockLabel, setClockLabel] = useState<string>(`--:-- ${tzLabel}`);
  const [middleOffset, setMiddleOffset] = useState<number>(0);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const muralWrapRef = useRef<HTMLElement | null>(null);
  const subHeroRef = useRef<HTMLElement | null>(null);
  const heroBioRef = useRef<HTMLParagraphElement | null>(null);
  const lastHeroBottomRef = useRef<number | null>(null);

  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const parallaxX = useSpring(rawParallaxX, { stiffness: 110, damping: 20, mass: 0.7 });
  const parallaxY = useSpring(rawParallaxY, { stiffness: 110, damping: 20, mass: 0.7 });
  const parallaxBX = useTransform(parallaxX, (v) => v * -0.65);
  const parallaxBY = useTransform(parallaxY, (v) => v * -0.65);
  const parallaxCX = useTransform(parallaxX, (v) => v * 1.45);
  const parallaxCY = useTransform(parallaxY, (v) => v * 1.45);

  const contactMagX = useMotionValue(0);
  const contactMagY = useMotionValue(0);
  const springContactX = useSpring(contactMagX, { stiffness: 320, damping: 22, mass: 0.4 });
  const springContactY = useSpring(contactMagY, { stiffness: 320, damping: 22, mass: 0.4 });

  const measureLayout = useCallback(() => {
    const subHero = subHeroRef.current;
    const heroBio = heroBioRef.current;
    const mural = muralWrapRef.current;
    const backdrop = backdropRef.current;
    const stageEl = heroStageRef.current;
    if (!subHero || !heroBio || !mural || !backdrop) return;

    // Measure live rect.bottom of .hero-bio, normalized for any active intro/dimmed
    // transform on .hero-stage or .home-backdrop so stackTop never drifts mid-transition.
    const backdropRect = backdrop.getBoundingClientRect();
    const bioRect = heroBio.getBoundingClientRect();
    const backdropHeight = backdrop.clientHeight || window.innerHeight;
    const scaleY =
      backdropHeight > 0 && backdropRect.height > 0
        ? backdropRect.height / backdropHeight
        : 1;
    const stageTransform = stageEl ? getComputedStyle(stageEl).transform : "none";
    const stageTranslateY =
      stageTransform && stageTransform !== "none"
        ? new DOMMatrix(stageTransform).m42
        : 0;
    const heroBottom =
      (bioRect.bottom - backdropRect.top) / scaleY - stageTranslateY;

    if (
      bioRect.height > 0 &&
      heroBottom > 0 &&
      (lastHeroBottomRef.current === null ||
        Math.abs(lastHeroBottomRef.current - heroBottom) > 0.25)
    ) {
      lastHeroBottomRef.current = heroBottom;
      onHeroBottomChange?.(heroBottom);
    }

    const subBottom = Math.round(subHero.offsetTop + subHero.offsetHeight);
    const vh = backdrop.clientHeight || window.innerHeight;
    const top = mural.offsetTop;
    if (vh > 0 && subBottom > top) {
      const contentMid = (top + subBottom) / 2;
      const rawOffset = Math.round(vh / 2 - contentMid);
      const maxOffset = Math.max(0, vh - subBottom - 20);
      setMiddleOffset(Math.max(0, Math.min(rawOffset, maxOffset)));
    }
  }, [onHeroBottomChange]);

  useEffect(() => {
    const subHero = subHeroRef.current;
    const heroBio = heroBioRef.current;
    const mural = muralWrapRef.current;
    const backdrop = backdropRef.current;
    if (!subHero || !heroBio || !mural || !backdrop) return;

    measureLayout();
    const ro = new ResizeObserver(measureLayout);
    ro.observe(backdrop);
    ro.observe(mural);
    ro.observe(subHero);
    ro.observe(heroBio);
    window.addEventListener("resize", measureLayout);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measureLayout();
    });

    return () => {
      cancelled = true;
      ro.disconnect();
      window.removeEventListener("resize", measureLayout);
    };
  }, [measureLayout]);

  useEffect(() => {
    const syncClock = () => {
      try {
        setClockLabel(getStudioTime(BRAND).clockLabel);
      } catch {
        // Ignore Intl edge cases
      }
    };
    syncClock();
    const id = window.setInterval(syncClock, 1000);
    return () => window.clearInterval(id);
  }, [BRAND]);

  const handleMuralMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion || window.innerWidth <= 768) return;
    const wrap = muralWrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawParallaxX.set(nx * 28);
    rawParallaxY.set(ny * 16);
  };

  const handleMuralMouseLeave = () => {
    rawParallaxX.set(0);
    rawParallaxY.set(0);
  };

  const handleContactMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
    contactMagX.set(dx * 4.5);
    contactMagY.set(dy * 3.5);
  };

  const handleContactMouseLeave = () => {
    contactMagX.set(0);
    contactMagY.set(0);
  };

  const navStagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.035,
        delayChildren: 0,
      },
    },
  };

  const navItemReveal = {
    hidden: { opacity: 0, y: -10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduceMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  const heroVisible = heroPhase !== "init";
  const navVisible = heroPhase === "settled";
  const heroStageY = heroPhase === "middle" ? middleOffset : 0;
  const showPeeking = peekingVisible && peekingTopPx !== null;

  return (
    <>
      <motion.div
        ref={backdropRef}
        className={`home-backdrop${isDimmed ? " is-dimmed" : ""}`}
        animate={{
          opacity: isDimmed ? 0 : 1,
          scale: isDimmed ? 0.985 : 1,
          y: isDimmed ? -8 : 0,
        }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        onAnimationComplete={measureLayout}
      >
        <motion.header
          className="top-nav"
          variants={navStagger}
          initial="hidden"
          animate={navVisible ? "visible" : "hidden"}
          style={{ pointerEvents: navVisible ? "auto" : "none" }}
        >
          <motion.button
            type="button"
            onClick={onHomeReset}
            className="nav-item nav-brand"
            variants={navItemReveal}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 420, damping: 28 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {/* <img
              src="/logo.svg"
              alt=""
              width={26}
              height={26}
              className="nav-brand-logo"
              draggable={false}
            /> */}
            <span>{BRAND.name}</span>
          </motion.button>

          <motion.span variants={navItemReveal} className="nav-item nav-desktop-only is-muted">
            {BRAND.role}
          </motion.span>
          <motion.span variants={navItemReveal} className="nav-item nav-desktop-only is-muted">
            {BRAND.subtitle}
          </motion.span>

          <motion.div variants={navItemReveal} className="nav-end">
            <span className="nav-item nav-desktop-only is-muted tnum mono">
              {clockLabel}
            </span>
            <motion.button
              type="button"
              onClick={onOpenContact}
              onMouseMove={handleContactMouseMove}
              onMouseLeave={handleContactMouseLeave}
              style={{ x: springContactX, y: springContactY }}
              className="contact-pill"
              aria-expanded={isContactOpen}
              aria-controls="contactPopover"
              whileHover={{ scale: 1.03, transition: { type: "spring", stiffness: 450, damping: 24 } }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Contact</span>
              <motion.svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
                animate={{ rotate: isContactOpen ? 45 : 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 22 }}
              >
                <path d="M7 2v10M2 7h10" />
              </motion.svg>
            </motion.button>
          </motion.div>
        </motion.header>

        <motion.div
          ref={heroStageRef}
          className="hero-stage"
          initial={{ opacity: 0, y: 0 }}
          animate={{ opacity: heroVisible ? 1 : 0, y: heroStageY }}
          transition={
            reduceMotion || heroPhase !== "settled"
              ? { y: { duration: 0 }, opacity: { duration: heroVisible ? 0.01 : 0 } }
              : {
                  y: { duration: 0.78, ease: [0.22, 1, 0.36, 1] },
                  opacity: { duration: 0.25 },
                }
          }
          onAnimationComplete={measureLayout}
        >
        <motion.section
          ref={muralWrapRef}
          onMouseMove={handleMuralMouseMove}
          onMouseLeave={handleMuralMouseLeave}
          className="hero-mural-row"
          aria-label={`${BRAND.heroHeadlineLine1} ${BRAND.heroHeadlineLine2}`}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={
            heroVisible
              ? { opacity: 1, y: 0, scale: 1 }
              : { opacity: 0, y: 20, scale: 0.98 }
          }
          transition={
            reduceMotion || !heroVisible
              ? { duration: 0 }
              : { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {/* Desktop 1-line clipped display mural */}
          <svg
            className="wordmark-desktop"
            viewBox="0 0 1400 205"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={`${BRAND.heroHeadlineLine1} ${BRAND.heroHeadlineLine2}`}
          >
            <defs>
              <clipPath id="clipDesktopMural">
                <text
                  x="0"
                  y="168"
                  textAnchor="start"
                  fontFamily="var(--font-geist-sans), 'Geist Sans', sans-serif"
                  fontWeight="800"
                  fontSize="190"
                  letterSpacing="-6"
                >
                  {BRAND.heroHeadlineLine1}
                </text>
                <text
                  x="1400"
                  y="168"
                  textAnchor="end"
                  fontFamily="var(--font-geist-sans), 'Geist Sans', sans-serif"
                  fontWeight="800"
                  fontSize="190"
                  letterSpacing="-6"
                >
                  {BRAND.heroHeadlineLine2}
                </text>
              </clipPath>
            </defs>
            <g clipPath="url(#clipDesktopMural)">
              <rect x="0" y="0" width="1400" height="205" fill="#F2F0ED" />
              <g className="mural-blobs">
                <motion.g style={{ x: parallaxX, y: parallaxY }}>
                  <motion.g
                    className="blob-a"
                    animate={
                      reduceMotion
                        ? undefined
                        : { x: [0, 16, -6, 0], y: [0, -10, 6, 0], scale: [1, 1.025, 0.99, 1] }
                    }
                    transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <circle cx="48" cy="96" r="74" fill="#E47755" />
                    <circle cx="212" cy="166" r="68" fill="#414149" />
                    <circle cx="458" cy="142" r="82" fill="#E47755" />
                    <circle cx="566" cy="168" r="60" fill="#C95E3E" />
                    <circle cx="628" cy="124" r="52" fill="#303138" />
                    <circle cx="766" cy="136" r="66" fill="#E47755" />
                    <circle cx="964" cy="172" r="58" fill="#A1A0A0" />
                    <circle cx="1165" cy="146" r="72" fill="#E47755" />
                    <circle cx="1312" cy="118" r="70" fill="#303138" />
                  </motion.g>
                </motion.g>
                <motion.g style={{ x: parallaxBX, y: parallaxBY }}>
                  <motion.g
                    className="blob-b"
                    animate={
                      reduceMotion
                        ? undefined
                        : { x: [0, -14, 8, 0], y: [0, 11, -5, 0], scale: [1, 0.985, 1.02, 1] }
                    }
                    transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <circle cx="322" cy="174" r="54" fill="#EC9579" />
                    <circle cx="446" cy="54" r="62" fill="#303138" />
                    <circle cx="848" cy="42" r="50" fill="#414149" />
                    <circle cx="962" cy="64" r="62" fill="#E47755" />
                    <circle cx="1072" cy="132" r="62" fill="#C95E3E" />
                    <circle cx="1210" cy="186" r="50" fill="#EC9579" />
                  </motion.g>
                </motion.g>
                <motion.g style={{ x: parallaxCX, y: parallaxCY }}>
                  <motion.g
                    className="blob-c"
                    animate={
                      reduceMotion
                        ? undefined
                        : { x: [0, 10, -8, 0], y: [0, 10, -8, 0] }
                    }
                    transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <circle cx="858" cy="144" r="56" fill="#EC9579" />
                    <circle cx="1225" cy="154" r="44" fill="#414149" />
                    <circle cx="776" cy="178" r="36" fill="#303138" />
                  </motion.g>
                </motion.g>
              </g>
            </g>
          </svg>

          {/* Mobile 2-line clipped display mural */}
          <svg
            className="wordmark-mobile"
            viewBox="0 0 420 232"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={`${BRAND.heroHeadlineLine1} ${BRAND.heroHeadlineLine2}`}
          >
            <defs>
              <clipPath id="clipMobileMural">
                <text
                  x="0"
                  y="100"
                  textLength="420"
                  lengthAdjust="spacing"
                  fontFamily="var(--font-geist-sans), 'Geist Sans', sans-serif"
                  fontWeight="800"
                  fontSize="115"
                >
                  {BRAND.heroHeadlineLine1}
                </text>
                <text
                  x="0"
                  y="202"
                  textLength="420"
                  lengthAdjust="spacing"
                  fontFamily="var(--font-geist-sans), 'Geist Sans', sans-serif"
                  fontWeight="800"
                  fontSize="132"
                >
                  {BRAND.heroHeadlineLine2}
                </text>
              </clipPath>
            </defs>
            <g clipPath="url(#clipMobileMural)">
              <rect x="0" y="0" width="420" height="232" fill="#F2F0ED" />
              <motion.g
                className="blob-a"
                animate={reduceMotion ? undefined : { x: [0, 12, -5, 0], y: [0, -8, 5, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="26" cy="72" r="46" fill="#E47755" />
                <circle cx="136" cy="80" r="40" fill="#414149" />
                <circle cx="204" cy="100" r="44" fill="#EC9579" />
                <circle cx="256" cy="58" r="42" fill="#E47755" />
                <circle cx="338" cy="90" r="42" fill="#303138" />
                <circle cx="352" cy="32" r="28" fill="#C95E3E" />
              </motion.g>
              <motion.g
                className="blob-b"
                animate={reduceMotion ? undefined : { x: [0, -10, 6, 0], y: [0, 8, -5, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
              >
                <circle cx="56" cy="142" r="40" fill="#303138" />
                <circle cx="70" cy="188" r="36" fill="#E47755" />
                <circle cx="164" cy="184" r="42" fill="#C95E3E" />
                <circle cx="182" cy="212" r="30" fill="#414149" />
                <circle cx="292" cy="158" r="44" fill="#E47755" />
                <circle cx="304" cy="218" r="38" fill="#EC9579" />
                <circle cx="378" cy="168" r="40" fill="#303138" />
                <circle cx="364" cy="202" r="30" fill="#E47755" />
              </motion.g>
            </g>
          </svg>
        </motion.section>

        <motion.section
          ref={subHeroRef}
          className="sub-hero-row"
          initial={{ opacity: 0, y: 14 }}
          animate={heroVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={
            reduceMotion || !heroVisible
              ? { duration: 0 }
              : { duration: 0.44, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <div className="col-work">
            <motion.button
              type="button"
              onClick={onOpenSelectedWork}
              className="selected-work-btn"
              whileHover="hover"
              whileTap={{ scale: 0.97 }}
            >
              <span>Selected work</span>
              <motion.span
                aria-hidden="true"
                variants={{
                  hover: { y: 4 },
                }}
                transition={{ type: "spring", stiffness: 400, damping: 18 }}
              >
                ↓
              </motion.span>
            </motion.button>
          </div>
          <div className="col-bio">
            <p ref={heroBioRef} className="hero-bio">
              {BRAND.shortBio}{" "}
              <motion.button
                type="button"
                onClick={onOpenAbout}
                className="learn-more-btn"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.97 }}
              >
                Learn more
              </motion.button>
            </p>
          </div>
        </motion.section>
        </motion.div>
      </motion.div>

      {/* Peeking Desktop About Tab tucked behind folder 0 */}
      <motion.button
        type="button"
        onClick={onOpenAbout}
        style={{
          ...(peekingTopPx !== null ? { top: `${peekingTopPx}px` } : {}),
          pointerEvents: !isDimmed && showPeeking ? "auto" : "none",
        }}
        className={`peeking-about-tab${showPeeking ? " is-in" : ""}${
          isDimmed ? " is-hidden" : ""
        }`}
        aria-label="Open About and Work Experience"
        initial={{ y: 44, opacity: 0 }}
        animate={{
          y: isDimmed ? 28 : showPeeking ? 0 : 44,
          opacity: isDimmed ? 0 : showPeeking ? 1 : 0,
          transition: {
            type: "spring",
            stiffness: 260,
            damping: 24,
            delay: showPeeking && !isDimmed ? 0.38 : 0,
          },
        }}
        whileHover={
          isDimmed
            ? undefined
            : {
                y: -10,
                transition: { type: "spring", stiffness: 380, damping: 22, delay: 0 },
              }
        }
        whileTap={
          isDimmed
            ? undefined
            : {
                y: -4,
                scale: 0.99,
                transition: { type: "spring", stiffness: 500, damping: 28, delay: 0 },
              }
        }
      >
        About
      </motion.button>
    </>
  );
}
