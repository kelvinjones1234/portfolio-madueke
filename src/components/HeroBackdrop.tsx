"use client";

import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/data/portfolio";
import { getHelsinkiTime } from "@/lib/helsinkiTime";

interface HeroBackdropProps {
  isDimmed: boolean;
  isContactOpen: boolean;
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
  peekingTopPx,
  peekingVisible,
  reduceMotion,
  onHomeReset,
  onOpenContact,
  onOpenAbout,
  onOpenSelectedWork,
  onHeroBottomChange,
}: HeroBackdropProps) {
  const [clockLabel, setClockLabel] = useState<string>(`--:-- ${BRAND.city}`);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const muralWrapRef = useRef<HTMLElement | null>(null);
  const subHeroRef = useRef<HTMLElement | null>(null);
  const desktopBlobsRef = useRef<SVGGElement | null>(null);
  const lastHeroBottomRef = useRef<number | null>(null);

  useEffect(() => {
    if (!onHeroBottomChange) return;
    const subHero = subHeroRef.current;
    const backdrop = backdropRef.current;
    if (!subHero || !backdrop) return;

    const measure = () => {
      const bottom = Math.round(subHero.offsetTop + subHero.offsetHeight);
      if (bottom > 0 && lastHeroBottomRef.current !== bottom) {
        lastHeroBottomRef.current = bottom;
        onHeroBottomChange(bottom);
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(backdrop);
    ro.observe(subHero);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) measure();
    });

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [onHeroBottomChange]);

  useEffect(() => {
    const syncClock = () => {
      try {
        setClockLabel(getHelsinkiTime().clockLabel);
      } catch {
        // Ignore Intl edge cases
      }
    };
    syncClock();
    const id = window.setInterval(syncClock, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleMuralMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduceMotion || window.innerWidth <= 768) return;
    const wrap = muralWrapRef.current;
    const blobs = desktopBlobsRef.current;
    if (!wrap || !blobs) return;
    const rect = wrap.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    blobs.style.transform = `translate(${nx * 24}px, ${ny * 14}px)`;
  };

  const handleMuralMouseLeave = () => {
    if (desktopBlobsRef.current) {
      desktopBlobsRef.current.style.transform = "translate(0, 0)";
    }
  };

  return (
    <>
      <div ref={backdropRef} className={`home-backdrop${isDimmed ? " is-dimmed" : ""}`}>
        <header className="top-nav reveal-down" style={{ animationDelay: "100ms" }}>
          <button 
            type="button"
            onClick={onHomeReset}
            className="nav-item nav-brand"
          >
            {BRAND.name}
          </button>

          <span className="nav-item nav-desktop-only is-muted">{BRAND.role}</span>
          <span className="nav-item nav-desktop-only is-muted">{BRAND.subtitle}</span>

          <div className="nav-end">
            <span className="nav-item nav-desktop-only is-muted tnum mono">
              {clockLabel}
            </span>
            <button
              type="button"
              onClick={onOpenContact}
              className="contact-pill"
              aria-expanded={isContactOpen}
              aria-controls="contactPopover"
            >
              <span>Contact</span>
              <svg
                viewBox="0 0 14 14"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M7 2v10M2 7h10" />
              </svg>
            </button>
          </div>
        </header>

        <section
          ref={muralWrapRef}
          onMouseMove={handleMuralMouseMove}
          onMouseLeave={handleMuralMouseLeave}
          className="hero-mural-row reveal-up"
          aria-label={`${BRAND.heroHeadlineLine1} ${BRAND.heroHeadlineLine2}`}
          style={{
            animationName: "muralIn",
            animationDuration: "800ms",
            animationDelay: "180ms",
          }}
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
              <g ref={desktopBlobsRef} className="mural-blobs">
                <g className="blob-a">
                  <circle cx="48" cy="96" r="74" fill="#E47755" />
                  <circle cx="212" cy="166" r="68" fill="#414149" />
                  <circle cx="458" cy="142" r="82" fill="#E47755" />
                  <circle cx="566" cy="168" r="60" fill="#C95E3E" />
                  <circle cx="628" cy="124" r="52" fill="#303138" />
                  <circle cx="766" cy="136" r="66" fill="#E47755" />
                  <circle cx="964" cy="172" r="58" fill="#A1A0A0" />
                  <circle cx="1165" cy="146" r="72" fill="#E47755" />
                  <circle cx="1312" cy="118" r="70" fill="#303138" />
                </g>
                <g className="blob-b">
                  <circle cx="322" cy="174" r="54" fill="#EC9579" />
                  <circle cx="446" cy="54" r="62" fill="#303138" />
                  <circle cx="848" cy="42" r="50" fill="#414149" />
                  <circle cx="962" cy="64" r="62" fill="#E47755" />
                  <circle cx="1072" cy="132" r="62" fill="#C95E3E" />
                  <circle cx="1210" cy="186" r="50" fill="#EC9579" />
                </g>
                <g className="blob-c">
                  <circle cx="858" cy="144" r="56" fill="#EC9579" />
                  <circle cx="1225" cy="154" r="44" fill="#414149" />
                  <circle cx="776" cy="178" r="36" fill="#303138" />
                </g>
              </g>
            </g>
          </svg>

          {/* Mobile 2-line clipped display mural */}
          <svg
            className="wordmark-mobile"
            viewBox="0 0 420 250"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label={`${BRAND.heroHeadlineLine1} ${BRAND.heroHeadlineLine2}`}
          >
            <defs>
              <clipPath id="clipMobileMural">
                <text
                  x="0"
                  y="102"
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
                  y="222"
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
              <rect x="0" y="0" width="420" height="250" fill="#F2F0ED" />
              <g className="blob-a">
                <circle cx="26" cy="74" r="46" fill="#E47755" />
                <circle cx="136" cy="82" r="40" fill="#414149" />
                <circle cx="204" cy="102" r="44" fill="#EC9579" />
                <circle cx="256" cy="60" r="42" fill="#E47755" />
                <circle cx="338" cy="92" r="42" fill="#303138" />
                <circle cx="352" cy="34" r="28" fill="#C95E3E" />
              </g>
              <g className="blob-b">
                <circle cx="56" cy="162" r="40" fill="#303138" />
                <circle cx="70" cy="208" r="36" fill="#E47755" />
                <circle cx="164" cy="204" r="42" fill="#C95E3E" />
                <circle cx="182" cy="232" r="30" fill="#414149" />
                <circle cx="292" cy="178" r="44" fill="#E47755" />
                <circle cx="304" cy="238" r="38" fill="#EC9579" />
                <circle cx="378" cy="188" r="40" fill="#303138" />
                <circle cx="364" cy="222" r="30" fill="#E47755" />
              </g>
            </g>
          </svg>
        </section>

        <section
          ref={subHeroRef}
          className="sub-hero-row reveal-up"
          style={{ animationDelay: "360ms" }}
        >
          <div className="col-work">
            <button
              type="button"
              onClick={onOpenSelectedWork}
              className="selected-work-btn"
            >
              <span>Selected work</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>
          <div className="col-bio">
            <p className="hero-bio">
              {BRAND.shortBio}{" "}
              <button
                type="button"
                onClick={onOpenAbout}
                className="learn-more-btn"
              >
                Learn more
              </button>
            </p>
          </div>
        </section>
      </div>

      {/* Peeking Desktop About Tab tucked behind folder 0 */}
      <button
        type="button"
        onClick={onOpenAbout}
        style={peekingTopPx !== null ? { top: `${peekingTopPx}px` } : undefined}
        className={`peeking-about-tab${peekingVisible ? " is-in" : ""}${
          isDimmed ? " is-hidden" : ""
        }`}
        aria-label="Open About and Work Experience"
      >
        About
      </button>
    </>
  );
}
