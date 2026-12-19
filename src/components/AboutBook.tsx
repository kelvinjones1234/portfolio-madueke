// "use client";

// import { useCallback, useEffect, useMemo, useRef, useState } from "react";
// import { motion, useMotionValue, useSpring } from "framer-motion";
// import type { ProjectId } from "@/data/portfolio";
// import { usePortfolioContent } from "@/components/PortfolioContentContext";
// import { copyToClipboard } from "@/lib/helsinkiTime";
// import { buildFolderSvgGeometry } from "@/lib/folderGeometry";

// interface AboutBookProps { 
//   isOpen: boolean;
//   sessionKey: number;
//   bookOpen: boolean;
//   reduceMotion: boolean;
//   /** Close requested; card is non-interactive (desktop book may still be closing). */
//   closing?: boolean;
//   /** Top of the closed stack; About rises from just beneath the topmost card. */
//   stackTopPx?: number | null;
//   onOpenBook: () => void;
//   /** Fired once the close slide has fully left the viewport. */
//   onExited?: () => void;
//   onClose: () => void;
//   onBookIntro: () => void;
//   onOpenProjectById: (projectId: ProjectId) => void;
// }

// const TL_SPAN = 1100;
// /** Must match `.about-slide` transition duration in globals.css. */
// const ABOUT_SLIDE_MS = 650;
// const DASH_STEPS = 8;

// function PortraitArtwork({ shortName, monogram }: { shortName: string; monogram: string }) {
//   return (
//     <svg
//       viewBox="0 0 500 700"
//       preserveAspectRatio="xMidYMid slice"
//       style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
//       role="img"
//       aria-label={shortName}
//     >
//       <rect width="500" height="700" fill="#F2F0ED" />
//       <circle cx="140" cy="170" r="150" fill="#E47755" />
//       <circle cx="395" cy="285" r="118" fill="#303138" />
//       <circle cx="205" cy="505" r="135" fill="#EC9579" />
//       <circle cx="410" cy="610" r="72" fill="#414149" />
//       <circle cx="70" cy="395" r="46" fill="#222329" />
//       <circle cx="330" cy="75" r="40" fill="#C95E3E" />
//       <text
//         x="36"
//         y="660"
//         fontFamily="var(--font-geist-sans), 'Geist Sans', sans-serif"
//         fontWeight="600"
//         fontSize="120"
//         letterSpacing="-6"
//         fill="#191A1F"
//       >
//         {monogram}
//       </text>
//     </svg>
//   );
// }

// export function AboutBook({
//   isOpen,
//   sessionKey,
//   bookOpen,
//   reduceMotion,
//   closing = false,
//   stackTopPx = null,
//   onOpenBook,
//   onExited,
//   onClose,
//   onBookIntro,
//   onOpenProjectById,
// }: AboutBookProps) {
//   const { brand: BRAND, experience: EXPERIENCE, jobYearsSpan: JOB_YEARS_SPAN } = usePortfolioContent();
//   const [copiedEmail, setCopiedEmail] = useState(false);
//   // Stays true through the whole exit slide; cleared only after it finishes.
//   const [shown, setShown] = useState(isOpen);
//   if (isOpen && !shown) setShown(true);
//   const exitDoneRef = useRef(true);
//   const onExitedRef = useRef(onExited);
//   useEffect(() => {
//     onExitedRef.current = onExited;
//   }, [onExited]);

//   const { cum, tlYears, topYear } = useMemo(() => {
//     const spans = JOB_YEARS_SPAN.length > 0 ? JOB_YEARS_SPAN : [1];
//     const c = spans.reduce<number[]>(
//       (acc, _, n) => (acc.push(n ? acc[n - 1] + spans[n - 1] : 0), acc),
//       []
//     );
//     const total = Math.max(2, spans.reduce((sum, s) => sum + s, 0));
//     const matches = EXPERIENCE[0]?.period.match(/\b(19\d{2}|20\d{2})\b/g);
//     const maxY = matches ? Math.max(...matches.map(Number)) : 2025;
//     return { cum: c, tlYears: total, topYear: maxY };
//   }, [EXPERIENCE, JOB_YEARS_SPAN]);
//   const [shellSize, setShellSize] = useState<{ w: number; h: number } | null>(null);

//   const shellRef = useRef<HTMLDivElement | null>(null);
//   const bookScrollRef = useRef<HTMLDivElement | null>(null);
//   const tlElRef = useRef<HTMLDivElement | null>(null);
//   const tlStickyRef = useRef<HTMLDivElement | null>(null);
//   const tlYearRefs = useRef<(HTMLLIElement | null)[]>([]);
//   const tlDashRefs = useRef<(HTMLSpanElement | null)[]>([]);
//   const tlJobRefs = useRef<(HTMLLIElement | null)[]>([]);

//   const rawTimelineP = useMotionValue(0);
//   const smoothTimelineP = useSpring(rawTimelineP, {
//     stiffness: 200,
//     damping: 28,
//     mass: 0.45,
//     restDelta: 0.0005,
//   });

//   const coverTiltX = useMotionValue(0);
//   const coverTiltY = useMotionValue(0);
//   const springCoverTiltX = useSpring(coverTiltX, { stiffness: 220, damping: 24 });
//   const springCoverTiltY = useSpring(coverTiltY, { stiffness: 220, damping: 24 });

//   const sizeTimeline = useCallback(() => {
//     const scroll = bookScrollRef.current;
//     const sticky = tlStickyRef.current;
//     const tl = tlElRef.current;
//     if (!scroll || !sticky || !tl) return;
//     const vh = scroll.clientHeight || 600;
//     sticky.style.height = `${vh}px`;
//     tl.style.height = `${vh + TL_SPAN}px`;
//   }, []);

//   const applyTimelineFrame = useCallback((p: number) => {
//     if (JOB_YEARS_SPAN.length === 0) return;
//     const yp = p * (tlYears - 1);
//     const u = p * tlYears;

//     let k = 0;
//     while (k < JOB_YEARS_SPAN.length - 1 && u >= cum[k + 1]) k++;
//     const idx = Math.min(JOB_YEARS_SPAN.length - 1, k + (u - cum[k]) / JOB_YEARS_SPAN[k]);

//     tlJobRefs.current.forEach((li, j) => {
//       if (!li) return;
//       const rel = j - idx;
//       const ar = Math.abs(rel);
//       li.style.visibility = ar > 2.7 ? "hidden" : "visible";
//       li.style.opacity = Math.max(0, 1 - ar * 0.5).toFixed(3);
//       li.style.transform = `translateY(calc(-50% + ${(rel * 34).toFixed(1)}px)) rotateX(${(
//         -rel * 24
//       ).toFixed(1)}deg) translateZ(90px)`;
//       li.classList.toggle("is-active", ar < 0.5);
//     });

//     const cur = Math.round(yp);
//     tlYearRefs.current.forEach((li, y) => {
//       if (!li) return;
//       li.classList.toggle("is-current", y === cur);
//     });

//     tlDashRefs.current.forEach((sp, i) => {
//       if (!sp) return;
//       const d = Math.abs(i / DASH_STEPS - yp);
//       sp.style.transform = `scaleX(${(1 + 1.5 * Math.max(0, 1 - d / 1.1)).toFixed(2)})`;
//       sp.style.opacity = (0.3 + 0.7 * Math.max(0, 1 - d / 3.5)).toFixed(2);
//     });
//   }, [JOB_YEARS_SPAN, cum, tlYears]);

//   const updateTimeline = useCallback(
//     (immediate = false) => {
//       const scroll = bookScrollRef.current;
//       const tl = tlElRef.current;
//       if (!scroll || !tl) return;

//       const top = tl.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
//       const p = Math.min(1, Math.max(0, -top / TL_SPAN));
//       if (immediate || reduceMotion) {
//         rawTimelineP.jump(p);
//         smoothTimelineP.jump(p);
//         applyTimelineFrame(p);
//       } else {
//         rawTimelineP.set(p);
//       }
//     },
//     [applyTimelineFrame, rawTimelineP, smoothTimelineP, reduceMotion]
//   );

//   useEffect(() => {
//     const unsubscribe = smoothTimelineP.on("change", (p) => {
//       applyTimelineFrame(p);
//     });
//     return unsubscribe;
//   }, [smoothTimelineP, applyTimelineFrame]);

//   // Measure About folder shell via ResizeObserver
//   useEffect(() => {
//     const shell = shellRef.current;
//     if (!shell) return;

//     const measure = () => {
//       const rect = shell.getBoundingClientRect();
//       if (rect.width > 0 && rect.height > 0) {
//         setShellSize({ w: rect.width, h: rect.height });
//       }
//       sizeTimeline();
//       updateTimeline(true);
//     };

//     measure();
//     const ro = new ResizeObserver(() => measure());
//     ro.observe(shell);
//     return () => ro.disconnect();
//   }, [sizeTimeline, updateTimeline]);

//   const finishExit = useCallback(() => {
//     if (exitDoneRef.current) return;
//     exitDoneRef.current = true;
//     if (bookScrollRef.current) bookScrollRef.current.scrollTop = 0;
//     coverTiltX.jump(0);
//     coverTiltY.jump(0);
//     setShown(false);
//     onExitedRef.current?.();
//   }, [coverTiltX, coverTiltY]);

//   // Open / close flip-book choreography
//   useEffect(() => {
//     if (isOpen) {
//       // Reopened mid-exit: card is still on screen, so don't jump its state.
//       const wasHidden = exitDoneRef.current;
//       exitDoneRef.current = false;
//       if (wasHidden) {
//         coverTiltX.jump(0);
//         coverTiltY.jump(0);
//         if (bookScrollRef.current) bookScrollRef.current.scrollTop = 0;
//       }
//       sizeTimeline();
//       updateTimeline(true);
//       const t = window.setTimeout(() => {
//         onOpenBook();
//         sizeTimeline();
//         updateTimeline(true);
//       }, reduceMotion ? 0 : 580);
//       return () => window.clearTimeout(t);
//     }

//     if (exitDoneRef.current) return;
//     // Fallback in case `transitionend` never fires (tab hidden, reduced motion…).
//     // If the slide is still mid-transition (e.g. a janky frame delayed its
//     // start), wait for it instead of hiding the card early.
//     const slide = shellRef.current;
//     let t = 0;
//     const check = () => {
//       const running = slide
//         ?.getAnimations()
//         .some((a) => a.playState === "running" || a.pending);
//       if (running) t = window.setTimeout(check, 100);
//       else finishExit();
//     };
//     t = window.setTimeout(check, reduceMotion ? 0 : ABOUT_SLIDE_MS + 80);
//     return () => window.clearTimeout(t);
//   }, [isOpen, sessionKey, reduceMotion, onOpenBook, sizeTimeline, updateTimeline, coverTiltX, coverTiltY, finishExit]);

//   // Scroll listener for 3D rolling wheel timeline
//   useEffect(() => {
//     const scroll = bookScrollRef.current;
//     if (!scroll) return;
//     let rafId = 0;
//     const onScroll = () => {
//       if (!rafId) {
//         rafId = window.requestAnimationFrame(() => {
//           rafId = 0;
//           updateTimeline();
//         });
//       }
//     };
//     scroll.addEventListener("scroll", onScroll, { passive: true });
//     return () => {
//       scroll.removeEventListener("scroll", onScroll);
//       if (rafId) window.cancelAnimationFrame(rafId);
//     };
//   }, [updateTimeline, sessionKey]);

//   const tabX = shellSize && shellSize.w > 768 ? 54 : 48;
//   const folderSvg = useMemo(() => {
//     if (!shellSize) return null;
//     const desktop = shellSize.w > 768;
//     return buildFolderSvgGeometry(shellSize.w, shellSize.h, tabX, 146, desktop, 44);
//   }, [shellSize, tabX]);

//   const handleCopyEmail = async () => {
//     const ok = await copyToClipboard(BRAND.email);
//     if (ok) {
//       setCopiedEmail(true);
//       window.setTimeout(() => setCopiedEmail(false), 1800);
//     }
//   };

//   const handleCoverMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
//     if (bookOpen || reduceMotion) return;
//     const rect = e.currentTarget.getBoundingClientRect();
//     const nx = (e.clientX - rect.left) / rect.width - 0.5;
//     const ny = (e.clientY - rect.top) / rect.height - 0.5;
//     coverTiltY.set(-nx * 6);
//     coverTiltX.set(ny * 4);
//   };

//   const handleCoverMouseLeave = () => {
//     coverTiltX.set(0);
//     coverTiltY.set(0);
//   };

//   const isDesktopBook = shellSize ? shellSize.w > 820 : true;

//   return (
//     <section
//       id="aboutOverlay"
//       className={`about-overlay${isOpen ? " is-open" : ""}${shown ? " is-shown" : ""}${closing ? " is-closing" : ""}`}
//       role="dialog"
//       aria-modal="true"
//       aria-labelledby="aboutHeading"
//       aria-hidden={!isOpen}
//       inert={!isOpen || closing}
//       style={
//         {
//           "--about-from": stackTopPx !== null ? `${stackTopPx + 56}px` : "105%",
//         } as React.CSSProperties
//       }
//     >
//       <div
//         ref={shellRef}
//         className="about-slide"
//         onTransitionEnd={(e) => {
//           if (e.target === e.currentTarget && e.propertyName === "transform" && !isOpen) {
//             finishExit();
//           }
//         }}
//       >
//         <div
//           className="diecut-svg-layer"
//           style={{ "--fill": "#222329", "--stroke": "#414149" } as React.CSSProperties}
//         >
//           {folderSvg && (
//             <svg
//               width={folderSvg.width}
//               height={folderSvg.height}
//               viewBox={folderSvg.viewBox}
//               preserveAspectRatio="none"
//               aria-hidden="true"
//             >
//               <path className="fp" d={`${folderSvg.d} Z`} />
//               <path className="fs" d={folderSvg.d} />
//             </svg>
//           )}
//         </div>

//         <motion.button
//           type="button"
//           onClick={onClose}
//           className="about-close-btn"
//           aria-label="Close About"
//           whileHover={{ scale: 1.08, rotate: 90 }}
//           whileTap={{ scale: 0.92 }}
//           transition={{ type: "spring", stiffness: 420, damping: 24 }}
//         >
//           <svg
//             width="16"
//             height="16"
//             viewBox="0 0 16 16"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="1.8"
//             strokeLinecap="round"
//             aria-hidden="true"
//           >
//             <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
//           </svg>
//         </motion.button>

//         <h2
//           id="aboutHeading"
//           className="about-tab-title"
//           style={{ left: `${tabX + 32}px` }}
//         >
//           About
//         </h2>

//         <div className={`book${bookOpen ? " is-open" : ""}`} tabIndex={0} aria-label="About">
//           <motion.div
//             key={sessionKey}
//             className="book-stage"
//             initial={false}
//             animate={{
//               x: isDesktopBook ? (bookOpen ? "0%" : "-25%") : "0%",
//             }}
//             transition={
//               reduceMotion || (!bookOpen && !isOpen)
//                 ? { duration: 0 }
//                 : !bookOpen
//                   ? { duration: 0.5, ease: [0.45, 0, 0.55, 1] }
//                   : { type: "spring", stiffness: 120, damping: 24, mass: 1.05 }
//             }
//           >
//             <motion.div
//               className="book-leaf"
//               style={{
//                 rotateX: bookOpen ? 0 : springCoverTiltX,
//                 pointerEvents: bookOpen || !isOpen ? "none" : "auto",
//               }}
//               initial={false}
//               animate={{
//                 rotateY: bookOpen ? -180 : 0,
//               }}
//               transition={
//                 reduceMotion || (!bookOpen && !isOpen)
//                   ? { duration: 0 }
//                   : !bookOpen
//                     ? { duration: 0.55, ease: [0.45, 0, 0.55, 1] }
//                     : { type: "spring", stiffness: 86, damping: 18, mass: 1.15 }
//               }
//             >
//               <motion.div
//                 className="book-face book-cover"
//                 role="button"
//                 tabIndex={0}
//                 onClick={onOpenBook}
//                 onMouseMove={handleCoverMouseMove}
//                 onMouseLeave={handleCoverMouseLeave}
//                 style={{
//                   rotateY: bookOpen ? 0 : springCoverTiltY,
//                 }}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter" || e.key === " ") {
//                     e.preventDefault();
//                     onOpenBook();
//                   }
//                 }}
//                 aria-label="Open the book"
//               >
//                 <motion.span
//                   className="cover-blob a"
//                   animate={
//                     reduceMotion
//                       ? undefined
//                       : { x: [0, -8, 4, 0], y: [0, 8, -4, 0], scale: [1, 1.03, 0.99, 1] }
//                   }
//                   transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
//                 />
//                 <motion.span
//                   className="cover-blob b"
//                   animate={
//                     reduceMotion
//                       ? undefined
//                       : { x: [0, 7, -5, 0], y: [0, -7, 4, 0], scale: [1, 0.97, 1.02, 1] }
//                   }
//                   transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
//                 />
//                 <span className="mono cover-meta">{BRAND.name}</span>
//                 <h2>Hi</h2>
//                 <span className="mono cover-meta">Open →</span>
//               </motion.div>

//               <div className="book-face book-left" aria-hidden="true">
//                 <PortraitArtwork shortName={BRAND.shortName} monogram={BRAND.monogram} />
//                 <div className="book-caption mono">
//                   <span>{BRAND.shortName}</span>
//                   <span>{BRAND.location}</span>
//                 </div>
//               </div>
//             </motion.div>

//             <div className="book-right">
//               <div ref={bookScrollRef} className="book-scroll">
//                 <div className="book-hero" aria-hidden="true">
//                   <PortraitArtwork shortName={BRAND.shortName} monogram={BRAND.monogram} />
//                 </div>

//                 <div className="book-content">
//                   <div className="book-section bio">
//                     <div className="bio-head">
//                       <h2 className="bio-title">I’m {BRAND.shortName}</h2>
//                       <span
//                         className="mono"
//                         style={{ fontSize: "12px", color: "var(--color-text-secondary)" }}
//                       >
//                         {BRAND.pronunciation}
//                       </span>
//                     </div>

//                     {BRAND.bioParagraphs.slice(0, 2).map((para, i) => (
//                       <h2 key={i}>{para}</h2>
//                     ))}

//                     {/* Studio illustration harmonized with DESIGN.md */}
//                     <svg
//                       className="studio-photo"
//                       viewBox="0 0 420 300"
//                       xmlns="http://www.w3.org/2000/svg"
//                       role="img"
//                       aria-label={`${BRAND.shortName} in the studio`}
//                     >
//                       <rect width="420" height="300" fill="#222329" />
//                       <rect
//                         x="24"
//                         y="24"
//                         width="140"
//                         height="145"
//                         rx="8"
//                         fill="#191A1F"
//                         stroke="#414149"
//                         strokeWidth="2"
//                       />
//                       <line x1="94" y1="24" x2="94" y2="169" stroke="#414149" strokeWidth="2" />
//                       <line x1="24" y1="96" x2="164" y2="96" stroke="#414149" strokeWidth="2" />
//                       <rect x="274" y="28" width="118" height="94" rx="8" fill="#F2F0ED" />
//                       <circle cx="316" cy="70" r="24" fill="#E47755" />
//                       <circle cx="350" cy="86" r="18" fill="#303138" />
//                       <circle cx="352" cy="54" r="13" fill="#EC9579" />
//                       <rect x="36" y="216" width="348" height="12" rx="4" fill="#414149" />
//                       <rect x="56" y="228" width="10" height="72" fill="#303138" />
//                       <rect x="354" y="228" width="10" height="72" fill="#303138" />
//                       <rect
//                         x="148"
//                         y="106"
//                         width="136"
//                         height="88"
//                         rx="8"
//                         fill="#191A1F"
//                         stroke="#686970"
//                         strokeWidth="2"
//                       />
//                       <rect x="160" y="118" width="44" height="64" rx="4" fill="#E47755" />
//                       <rect x="210" y="118" width="62" height="29" rx="4" fill="#303138" />
//                       <rect x="210" y="153" width="62" height="29" rx="4" fill="#F2F0ED" />
//                       <rect x="210" y="194" width="12" height="22" fill="#686970" />
//                       <rect x="306" y="192" width="18" height="24" rx="4" fill="#F2F0ED" />
//                     </svg>

//                     {BRAND.bioParagraphs.slice(2).map((para, i) => (
//                       <h2 key={i + 2}>{para}</h2>
//                     ))}

//                     <div className="bio-links">
//                       <motion.button
//                         type="button"
//                         onClick={onBookIntro}
//                         className="link primary"
//                         whileHover={{ y: -1 }}
//                         whileTap={{ scale: 0.97 }}
//                         transition={{ type: "spring", stiffness: 420, damping: 26 }}
//                       >
//                         <h3>Book an intro call</h3>
//                         <span aria-hidden="true">→</span>
//                       </motion.button>
//                       <motion.button
//                         type="button"
//                         onClick={handleCopyEmail}
//                         className="link"
//                         whileHover={{ y: -1 }}
//                         whileTap={{ scale: 0.97 }}
//                         transition={{ type: "spring", stiffness: 420, damping: 26 }}
//                       >
//                         <h3 className="mono">{BRAND.email}</h3>
//                         <span>{copiedEmail ? "Copied ✓" : "Copy"}</span>
//                       </motion.button>
//                     </div>

//                     {BRAND.engagementTerms && (
//                       <p className="engagement mono">{BRAND.engagementTerms}</p>
//                     )}
//                   </div>

//                   <div ref={tlElRef} className="book-section timeline" aria-label="Career timeline">
//                     <div ref={tlStickyRef} className="timeline-sticky">
//                       <h2 className="timeline-label">Work experience</h2>
//                       <div className="timeline-dashes" aria-hidden="true">
//                         {Array.from({ length: (tlYears - 1) * DASH_STEPS + 1 }, (_, i) => (
//                           <div
//                             key={i}
//                             className={`timeline-dash${i % DASH_STEPS === 0 ? " is-year" : ""}`}
//                           >
//                             <span
//                               ref={(el) => {
//                                 tlDashRefs.current[i] = el;
//                               }}
//                             />
//                           </div>
//                         ))}
//                       </div>

//                       <ol className="timeline-years">
//                         {Array.from({ length: tlYears }, (_, k) => (
//                           <li
//                             key={k}
//                             ref={(el) => {
//                               tlYearRefs.current[k] = el;
//                             }}
//                           >
//                             <span className="mono tnum">{topYear - k}</span>
//                           </li>
//                         ))}
//                       </ol>

//                       <ol className="timeline-jobs">
//                         {EXPERIENCE.map((item, n) => {
//                           const hasProject = item.projectId !== null;
//                           return (
//                             <li
//                               key={`${item.period}-${item.company}`}
//                               ref={(el) => {
//                                 tlJobRefs.current[n] = el;
//                               }}
//                               className={`timeline-job${hasProject ? " is-link" : ""}`}
//                               role={hasProject ? "button" : undefined}
//                               tabIndex={hasProject ? 0 : undefined}
//                               onClick={() => {
//                                 if (item.projectId) onOpenProjectById(item.projectId);
//                               }}
//                               onKeyDown={(e) => {
//                                 if (item.projectId && (e.key === "Enter" || e.key === " ")) {
//                                   e.preventDefault();
//                                   onOpenProjectById(item.projectId);
//                                 }
//                               }}
//                             >
//                               <h2>{item.company}</h2>
//                               <h3>
//                                 {item.role} · {item.period}
//                               </h3>
//                             </li>
//                           );
//                         })}
//                       </ol>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }








"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { ProjectId } from "@/data/portfolio";
import { usePortfolioContent } from "@/components/PortfolioContentContext";
import { copyToClipboard } from "@/lib/helsinkiTime";
import { buildFolderSvgGeometry } from "@/lib/folderGeometry";

interface AboutBookProps {
  isOpen: boolean;
  sessionKey: number;
  bookOpen: boolean;
  reduceMotion: boolean;
  /** Close requested; card is non-interactive (desktop book may still be closing). */
  closing?: boolean;
  /** Top of the closed stack; About rises from just beneath the topmost card. */
  stackTopPx?: number | null;
  onOpenBook: () => void;
  /** Fired once the close slide has tucked cleanly back under the stack. */
  onExited?: () => void;
  onClose: () => void;
  onBookIntro: () => void;
  onOpenProjectById: (projectId: ProjectId) => void;
}

const TL_SPAN = 1100;
const ABOUT_SLIDE_S = 0.65;
const ABOUT_EASE = [0.22, 1, 0.36, 1] as const;
const DASH_STEPS = 8;

function PortraitArtwork({ shortName, monogram }: { shortName: string; monogram: string }) {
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
      <text
        x="36"
        y="660"
        fontFamily="var(--font-geist-sans), 'Geist Sans', sans-serif"
        fontWeight="600"
        fontSize="120"
        letterSpacing="-6"
        fill="#191A1F"
      >
        {monogram}
      </text>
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
  onOpenBook,
  onExited,
  onClose,
  onBookIntro,
  onOpenProjectById,
}: AboutBookProps) {
  const { brand: BRAND, experience: EXPERIENCE, jobYearsSpan: JOB_YEARS_SPAN } =
    usePortfolioContent();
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
      []
    );
    const total = Math.max(2, spans.reduce((sum, s) => sum + s, 0));
    const matches = EXPERIENCE[0]?.period.match(/\b(19\d{2}|20\d{2})\b/g);
    const maxY = matches ? Math.max(...matches.map(Number)) : 2025;
    return { cum: c, tlYears: total, topYear: maxY };
  }, [EXPERIENCE, JOB_YEARS_SPAN]);

  const [shellSize, setShellSize] = useState<{ w: number; h: number; top: number } | null>(null);

  const shellRef = useRef<HTMLDivElement | null>(null);
  const bookScrollRef = useRef<HTMLDivElement | null>(null);
  const tlElRef = useRef<HTMLDivElement | null>(null);
  const tlStickyRef = useRef<HTMLDivElement | null>(null);
  const tlYearRefs = useRef<(HTMLLIElement | null)[]>([]);
  const tlDashRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const tlJobRefs = useRef<(HTMLLIElement | null)[]>([]);

  const rawTimelineP = useMotionValue(0);
  const smoothTimelineP = useSpring(rawTimelineP, {
    stiffness: 200,
    damping: 28,
    mass: 0.45,
    restDelta: 0.0005,
  });

  const coverTiltX = useMotionValue(0);
  const coverTiltY = useMotionValue(0);
  const springCoverTiltX = useSpring(coverTiltX, { stiffness: 220, damping: 24 });
  const springCoverTiltY = useSpring(coverTiltY, { stiffness: 220, damping: 24 });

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
      const idx = Math.min(JOB_YEARS_SPAN.length - 1, k + (u - cum[k]) / JOB_YEARS_SPAN[k]);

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
    },
    [JOB_YEARS_SPAN, cum, tlYears]
  );

  const updateTimeline = useCallback(
    (immediate = false) => {
      const scroll = bookScrollRef.current;
      const tl = tlElRef.current;
      if (!scroll || !tl) return;

      const top = tl.getBoundingClientRect().top - scroll.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, -top / TL_SPAN));
      if (immediate || reduceMotion) {
        rawTimelineP.jump(p);
        smoothTimelineP.jump(p);
        applyTimelineFrame(p);
      } else {
        rawTimelineP.set(p);
      }
    },
    [applyTimelineFrame, rawTimelineP, smoothTimelineP, reduceMotion]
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
          prev && prev.w === w && prev.h === h && prev.top === top ? prev : { w, h, top }
        );
      }
      sizeTimeline();
      updateTimeline(true);
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(shell);
    return () => ro.disconnect();
  }, [sizeTimeline, updateTimeline]);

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
  }, [applyTimelineFrame, coverTiltX, coverTiltY, rawTimelineP, smoothTimelineP]);

  // Open / close flip-book choreography
  useEffect(() => {
    if (isOpen) {
      exitDoneRef.current = false;
      const t = window.setTimeout(
        () => {
          if (isOpenRef.current) onOpenBook();
        },
        reduceMotion ? 0 : 520
      );
      return () => window.clearTimeout(t);
    }

    if (exitDoneRef.current) return;

    // Fallback in case onAnimationComplete is skipped (reduced motion, tab hidden, or zero-delta close).
    const t = window.setTimeout(
      () => {
        if (!isOpenRef.current) finishExit();
      },
      reduceMotion ? 0 : Math.round(ABOUT_SLIDE_S * 1000) + 120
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
  const folderSvg = useMemo(() => {
    if (!shellSize) return null;
    return buildFolderSvgGeometry(shellSize.w, shellSize.h, tabX, 146, isDesktopLayout, 44);
  }, [shellSize, tabX, isDesktopLayout]);

  // Park About cleanly beneath the topmost folder card's solid body shoulder (tab + corner/shadow clearance).
  const tabClearance = isDesktopLayout ? 64 : 60;
  const restTop = shellSize?.top ?? 0;
  const fromY =
    stackTopPx !== null
      ? Math.max(0, stackTopPx + tabClearance - restTop)
      : (shellSize?.h ?? 900) + 40;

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

        <div className={`book${bookOpen ? " is-open" : ""}`} tabIndex={0} aria-label="About">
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
                  ? { duration: 0.48, ease: [0.4, 0, 0.2, 1] }
                  : { type: "spring", stiffness: 120, damping: 24, mass: 1.05 }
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
                    ? { duration: 0.5, ease: [0.4, 0, 0.2, 1] }
                    : { type: "spring", stiffness: 86, damping: 18, mass: 1.15 }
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
                      ? { x: [0, -8, 4, 0], y: [0, 8, -4, 0], scale: [1, 1.03, 0.99, 1] }
                      : undefined
                  }
                  transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.span
                  className="cover-blob b"
                  animate={
                    animateBlobs
                      ? { x: [0, 7, -5, 0], y: [0, -7, 4, 0], scale: [1, 0.97, 1.02, 1] }
                      : undefined
                  }
                  transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
                />
                <span className="mono cover-meta">{BRAND.name}</span>
                <h2>Hi</h2>
                <span className="mono cover-meta">Open →</span>
              </motion.div>

              <div className="book-face book-left" aria-hidden="true">
                <PortraitArtwork shortName={BRAND.shortName} monogram={BRAND.monogram} />
                <div className="book-caption mono">
                  <span>{BRAND.shortName}</span>
                  <span>{BRAND.location}</span>
                </div>
              </div>
            </motion.div>

            <div className="book-right">
              <div ref={bookScrollRef} className="book-scroll">
                <div className="book-hero" aria-hidden="true">
                  <PortraitArtwork shortName={BRAND.shortName} monogram={BRAND.monogram} />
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

                    {BRAND.bioParagraphs.slice(0, 2).map((para, i) => (
                      <h2 key={i}>{para}</h2>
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

                    {BRAND.bioParagraphs.slice(2).map((para, i) => (
                      <h2 key={i + 2}>{para}</h2>
                    ))}

                    <div className="bio-links">
                      <motion.button
                        type="button"
                        onClick={onBookIntro}
                        className="link primary"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 420, damping: 26 }}
                      >
                        <h3>Book an intro call</h3>
                        <span aria-hidden="true">→</span>
                      </motion.button>
                      <motion.button
                        type="button"
                        onClick={handleCopyEmail}
                        className="link"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 420, damping: 26 }}
                      >
                        <h3 className="mono">{BRAND.email}</h3>
                        <span>{copiedEmail ? "Copied ✓" : "Copy"}</span>
                      </motion.button>
                    </div>

                    {BRAND.engagementTerms && (
                      <p className="engagement mono">{BRAND.engagementTerms}</p>
                    )}
                  </div>

                  <div ref={tlElRef} className="book-section timeline" aria-label="Career timeline">
                    <div ref={tlStickyRef} className="timeline-sticky">
                      <h2 className="timeline-label">Work experience</h2>
                      <div className="timeline-dashes" aria-hidden="true">
                        {Array.from({ length: (tlYears - 1) * DASH_STEPS + 1 }, (_, i) => (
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
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}