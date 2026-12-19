// "use client";

// import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
// import { MotionConfig } from "framer-motion";
// import type { ProjectId } from "@/data/portfolio";
// import type { SiteContent } from "@/lib/contentStore";
// import { AboutBook } from "@/components/AboutBook";
// import { ContactPopover, type ContactView } from "@/components/ContactPopover";
// import { FolderCabinet, type FolderCabinetHandle } from "@/components/FolderCabinet";
// import { HeroBackdrop } from "@/components/HeroBackdrop";
// import { PortfolioContentProvider, usePortfolioContent } from "@/components/PortfolioContentContext";
// import { PEEKING_TAB_OFFSET_Y, computeStackTop } from "@/lib/folderGeometry";

// function subscribeReducedMotion(onChange: () => void) {
//   const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
//   mq.addEventListener("change", onChange);
//   return () => mq.removeEventListener("change", onChange);
// } 

// function getReducedMotionSnapshot() {
//   return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
// }

// function getReducedMotionServerSnapshot() {
//   return false;
// }

// export function PortfolioShell({ content }: { content?: SiteContent }) {
//   const defaultContent = usePortfolioContent();
//   const resolved = content ?? defaultContent;
//   return (
//     <PortfolioContentProvider content={resolved}>
//       <PortfolioShellInner />
//     </PortfolioContentProvider>
//   );
// }

// function PortfolioShellInner() {
//   const { projects } = usePortfolioContent();
//   const count = projects.length;
//   const [viewport, setViewport] = useState<{ w: number; h: number } | null>(null);
//   const [activeIndex, setActiveIndex] = useState<number | null>(null);
//   const [prevActiveIndex, setPrevActiveIndex] = useState<number | null>(null);
//   const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
//   const [aboutOpen, setAboutOpen] = useState(false);
//   const [aboutTransit, setAboutTransit] = useState(false);
//   const aboutTransitTimerRef = useRef<number>(0);
//   const aboutCloseTimerRef = useRef<number>(0);
//   const [aboutClosing, setAboutClosing] = useState(false);
//   const [aboutSession, setAboutSession] = useState(0);
//   const [bookOpen, setBookOpen] = useState(false);
//   const [contactOpen, setContactOpen] = useState(false);
//   const [contactView, setContactView] = useState<ContactView>("main");
//   const [heroPhase, setHeroPhase] = useState<"init" | "middle" | "settled">("init");
//   const [introStarted, setIntroStarted] = useState(false);
//   const [booted, setBooted] = useState(false);
//   const [peekingVisible, setPeekingVisible] = useState(false);
//   const [isResizing, setIsResizing] = useState(false);
//   const [flashedKey, setFlashedKey] = useState<string | null>(null);
//   const [heroBottomPx, setHeroBottomPx] = useState<number | null>(null);

//   const reduceMotion = useSyncExternalStore(
//     subscribeReducedMotion,
//     getReducedMotionSnapshot,
//     getReducedMotionServerSnapshot
//   );

//   const cabinetRef = useRef<FolderCabinetHandle | null>(null);
//   const flashTimerRef = useRef<number>(0);
//   const hoverLockUntilRef = useRef<number>(0);

//   // Book cover state is reset only once the About card has fully slid offscreen.
//   const handleAboutExited = useCallback(() => {
//     setBookOpen(false);
//   }, []);

//   const lockHoverBriefly = useCallback(() => {
//     hoverLockUntilRef.current = performance.now() + 650;
//   }, []);

//   const handleHoverProject = useCallback((idx: number | null) => {
//     if (idx !== null && performance.now() < hoverLockUntilRef.current) return;
//     setHoveredIndex(idx);
//   }, []);

//   const flashKey = useCallback((key: string) => {
//     window.clearTimeout(flashTimerRef.current);
//     setFlashedKey(key);
//     flashTimerRef.current = window.setTimeout(() => setFlashedKey(null), 160);
//   }, []);

//   const markAboutTransit = useCallback(() => {
//     window.clearTimeout(aboutTransitTimerRef.current);
//     setAboutTransit(true);
//     aboutTransitTimerRef.current = window.setTimeout(() => setAboutTransit(false), 900);
//   }, []);

//   const openProject = useCallback(
//     (idx: number) => {
//       lockHoverBriefly();
//       setContactOpen(false);
//       if (aboutOpen) {
//         markAboutTransit();
//         setAboutOpen(false);
//       }
//       setHoveredIndex(null);
//       setPrevActiveIndex(activeIndex);
//       setActiveIndex(idx);
//       if (activeIndex !== null) {
//         cabinetRef.current?.resetScroll(idx);
//       }
//       if (document.activeElement instanceof HTMLElement) {
//         document.activeElement.blur();
//       }
//     },
//     [aboutOpen, activeIndex, lockHoverBriefly, markAboutTransit]
//   );

//   const closeProject = useCallback(() => {
//     lockHoverBriefly();
//     setPrevActiveIndex(activeIndex);
//     setActiveIndex(null);
//     setHoveredIndex(null);
//   }, [activeIndex, lockHoverBriefly]);

//   const openProjectById = useCallback(
//     (projectId: ProjectId) => {
//       const idx = projects.findIndex((p) => p.id === projectId);
//       if (idx !== -1) openProject(idx);
//     },
//     [openProject, projects]
//   );

//   const openContact = useCallback((view: ContactView = "main") => {
//     setContactView(view);
//     setContactOpen(true);
//   }, []);

//   const closeContact = useCallback(() => {
//     setContactOpen(false);
//   }, []);

//   const openAbout = useCallback(() => {
//     setContactOpen(false);
//     window.clearTimeout(aboutCloseTimerRef.current);
//     setAboutClosing(false);
//     if (!aboutOpen) {
//       markAboutTransit();
//       setAboutSession((s) => s + 1);
//       setAboutOpen(true);
//     }
//   }, [aboutOpen, markAboutTransit]);

//   const closeAbout = useCallback(() => {
//     window.clearTimeout(aboutCloseTimerRef.current);
//     const slideDown = () => {
//       setAboutClosing(false);
//       markAboutTransit();
//       setAboutOpen(false);
//     };
//     const isDesktopView = window.innerWidth > 768;
//     if (bookOpen && isDesktopView && !reduceMotion && !aboutClosing) {
//       // Desktop: flip the book shut first, then slide the card off the bottom.
//       setAboutClosing(true);
//       setBookOpen(false);
//       aboutCloseTimerRef.current = window.setTimeout(slideDown, 580);
//     } else {
//       // Mobile / reduced motion: slide straight down; book resets after exit.
//       slideDown();
//     }
//   }, [aboutClosing, bookOpen, reduceMotion, markAboutTransit]);

//   const handleOpenBook = useCallback(() => {
//     setBookOpen(true);
//   }, []);

//   const handleBookIntro = useCallback(() => {
//     openContact("slots");
//   }, [openContact]);

//   const resetHome = useCallback(() => {
//     lockHoverBriefly();
//     setPrevActiveIndex(activeIndex);
//     setActiveIndex(null);
//     setHoveredIndex(null);
//     if (aboutOpen) markAboutTransit();
//     setAboutOpen(false);
//     setContactOpen(false);
//   }, [aboutOpen, activeIndex, lockHoverBriefly, markAboutTransit]);

//   // Viewport ResizeObserver + intro choreography
//   useEffect(() => {
//     const measure = () => {
//       setViewport({ w: window.innerWidth, h: window.innerHeight });
//     };
//     measure();

//     let resizeRaf = 0;
//     let clearResizeTimer = 0;
//     const ro = new ResizeObserver(() => {
//       window.cancelAnimationFrame(resizeRaf);
//       resizeRaf = window.requestAnimationFrame(() => {
//         setIsResizing(true);
//         measure();
//         window.clearTimeout(clearResizeTimer);
//         clearResizeTimer = window.setTimeout(() => setIsResizing(false), 120);
//       });
//     });
//     ro.observe(document.body);

//     let raf1 = 0;
//     let raf2 = 0;
//     let settleTimer = 0;
//     let bootTimer = 0;
//     raf1 = window.requestAnimationFrame(() => {
//       raf2 = window.requestAnimationFrame(() => {
//         setHeroPhase("middle");
//         settleTimer = window.setTimeout(() => {
//           setHeroPhase("settled");
//           setIntroStarted(true);
//           setPeekingVisible(true);
//           bootTimer = window.setTimeout(() => setBooted(true), 1400);
//         }, 560);
//       });
//     });

//     return () => {
//       ro.disconnect();
//       window.cancelAnimationFrame(resizeRaf);
//       window.clearTimeout(clearResizeTimer);
//       window.cancelAnimationFrame(raf1);
//       window.cancelAnimationFrame(raf2);
//       window.clearTimeout(settleTimer);
//       window.clearTimeout(bootTimer);
//       window.clearTimeout(flashTimerRef.current);
//       window.clearTimeout(aboutTransitTimerRef.current);
//       window.clearTimeout(aboutCloseTimerRef.current);
//     };
//   }, []);

//   // Global keyboard shortcuts
//   useEffect(() => {
//     const onKeyDown = (e: KeyboardEvent) => {
//       const activeEl = document.activeElement;
//       const tag = activeEl ? activeEl.tagName : "";
//       if (tag === "INPUT" || tag === "TEXTAREA") {
//         if (e.key === "Escape" && activeEl instanceof HTMLElement) {
//           activeEl.blur();
//         }
//         return;
//       }

//       if (e.key === "Escape") {
//         if (contactOpen) closeContact();
//         else if (aboutOpen) closeAbout();
//         else if (activeIndex !== null) closeProject();
//         return;
//       }

//       if (aboutOpen || contactOpen) return;

//       if (e.key === "ArrowDown") {
//         if (count === 0) return;
//         e.preventDefault();
//         flashKey("ArrowDown");
//         openProject(activeIndex === null ? 0 : (activeIndex + 1) % count);
//       } else if (e.key === "ArrowUp") {
//         if (count === 0) return;
//         e.preventDefault();
//         flashKey("ArrowUp");
//         openProject(activeIndex === null ? count - 1 : (activeIndex - 1 + count) % count);
//       } else if (e.key === "ArrowRight" && activeIndex !== null) {
//         e.preventDefault();
//         flashKey("ArrowRight");
//         cabinetRef.current?.stepGallery(1);
//       } else if (e.key === "ArrowLeft" && activeIndex !== null) {
//         e.preventDefault();
//         flashKey("ArrowLeft");
//         cabinetRef.current?.stepGallery(-1);
//       }
//     };

//     document.addEventListener("keydown", onKeyDown);
//     return () => document.removeEventListener("keydown", onKeyDown);
//   }, [
//     activeIndex,
//     aboutOpen,
//     contactOpen,
//     closeAbout,
//     closeContact,
//     closeProject,
//     count,
//     flashKey,
//     openProject,
//   ]);

//   const handleKeyClusterClick = useCallback(
//     (key: "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight") => {
//       flashKey(key);
//       if (key === "ArrowLeft") cabinetRef.current?.stepGallery(-1);
//       else if (key === "ArrowRight") cabinetRef.current?.stepGallery(1);
//       else if (key === "ArrowUp" && activeIndex !== null && count > 0) {
//         openProject((activeIndex - 1 + count) % count);
//       } else if (key === "ArrowDown" && activeIndex !== null && count > 0) {
//         openProject((activeIndex + 1) % count);
//       }
//     },
//     [activeIndex, count, flashKey, openProject]
//   );

//   const isFolderOpen = activeIndex !== null;
//   const effectiveHeroPhase = reduceMotion || isFolderOpen ? "settled" : heroPhase;
//   const effectiveIntroStarted = reduceMotion || isFolderOpen || introStarted;
//   const effectivePeekingVisible = reduceMotion || peekingVisible;
//   const effectiveBooted = reduceMotion || booted;
//   const isDesktop = viewport ? viewport.w > 768 : false;
//   const stackTopPx =
//     viewport && heroBottomPx !== null
//       ? computeStackTop(heroBottomPx, isDesktop)
//       : null;
//   const peekingTopPx =
//     isDesktop && stackTopPx !== null ? stackTopPx + PEEKING_TAB_OFFSET_Y : null;

//   return (
//     <MotionConfig reducedMotion="user">
//       <HeroBackdrop
//         isDimmed={isFolderOpen || (aboutOpen && !isDesktop)}
//         isContactOpen={contactOpen}
//         heroPhase={effectiveHeroPhase}
//         peekingTopPx={peekingTopPx}
//         peekingVisible={effectivePeekingVisible}
//         reduceMotion={reduceMotion}
//         onHomeReset={resetHome}
//         onOpenContact={() => (contactOpen ? closeContact() : openContact("main"))}
//         onOpenAbout={openAbout}
//         onOpenSelectedWork={() => openProject(0)}
//         onHeroBottomChange={setHeroBottomPx}
//       />

//       <FolderCabinet
//         ref={cabinetRef}
//         viewport={viewport}
//         activeIndex={activeIndex}
//         prevActiveIndex={prevActiveIndex}
//         hoveredIndex={hoveredIndex}
//         introStarted={effectiveIntroStarted}
//         booted={effectiveBooted}
//         isResizing={isResizing}
//         reduceMotion={reduceMotion}
//         aboutOpen={aboutOpen}
//         aboutTransit={aboutTransit}
//         flashedKey={flashedKey}
//         heroBottom={heroBottomPx}
//         onOpenProject={openProject}
//         onCloseProject={closeProject}
//         onHoverProject={handleHoverProject}
//         onKeyClusterClick={handleKeyClusterClick}
//       />

//       <AboutBook
//         isOpen={aboutOpen}
//         sessionKey={aboutSession}
//         bookOpen={bookOpen}
//         reduceMotion={reduceMotion}
//         closing={aboutClosing}
//         stackTopPx={stackTopPx}
//         onOpenBook={handleOpenBook}
//         onExited={handleAboutExited}
//         onClose={closeAbout}
//         onBookIntro={handleBookIntro}
//         onOpenProjectById={openProjectById}
//       />

//       <ContactPopover
//         isOpen={contactOpen}
//         view={contactView}
//         onViewChange={setContactView}
//         onClose={closeContact}
//       />
//     </MotionConfig>
//   );
// }





"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";
import type { ProjectId } from "@/data/portfolio";
import type { SiteContent } from "@/lib/contentStore";
import { AboutBook } from "@/components/AboutBook";
import { ContactPopover, type ContactView } from "@/components/ContactPopover";
import { FolderCabinet, type FolderCabinetHandle } from "@/components/FolderCabinet";
import { HeroBackdrop } from "@/components/HeroBackdrop";
import { PortfolioContentProvider, usePortfolioContent } from "@/components/PortfolioContentContext";
import { PEEKING_TAB_OFFSET_Y, computeStackTop } from "@/lib/folderGeometry";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function PortfolioShell({ content }: { content?: SiteContent }) {
  const defaultContent = usePortfolioContent();
  const resolved = content ?? defaultContent;
  return (
    <PortfolioContentProvider content={resolved}>
      <PortfolioShellInner />
    </PortfolioContentProvider>
  );
}

function PortfolioShellInner() {
  const { projects } = usePortfolioContent();
  const count = projects.length;
  const [viewport, setViewport] = useState<{ w: number; h: number } | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [prevActiveIndex, setPrevActiveIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [aboutTransit, setAboutTransit] = useState(false);
  const aboutTransitTimerRef = useRef<number>(0);
  const aboutCloseTimerRef = useRef<number>(0);
  const [aboutClosing, setAboutClosing] = useState(false);
  const [aboutSession, setAboutSession] = useState(0);
  const [bookOpen, setBookOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactView, setContactView] = useState<ContactView>("main");
  const [heroPhase, setHeroPhase] = useState<"init" | "middle" | "settled">("init");
  const [introStarted, setIntroStarted] = useState(false);
  const [booted, setBooted] = useState(false);
  const [peekingVisible, setPeekingVisible] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [flashedKey, setFlashedKey] = useState<string | null>(null);
  const [heroBottomPx, setHeroBottomPx] = useState<number | null>(null);

  const reduceMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const cabinetRef = useRef<FolderCabinetHandle | null>(null);
  const flashTimerRef = useRef<number>(0);
  const hoverLockUntilRef = useRef<number>(0);

  // Reset book state and session key only after About is tucked back under the stack.
  const handleAboutExited = useCallback(() => {
    setBookOpen(false);
    setAboutSession((s) => s + 1);
  }, []);

  const lockHoverBriefly = useCallback(() => {
    hoverLockUntilRef.current = performance.now() + 650;
  }, []);

  const handleHoverProject = useCallback((idx: number | null) => {
    if (idx !== null && performance.now() < hoverLockUntilRef.current) return;
    setHoveredIndex(idx);
  }, []);

  const flashKey = useCallback((key: string) => {
    window.clearTimeout(flashTimerRef.current);
    setFlashedKey(key);
    flashTimerRef.current = window.setTimeout(() => setFlashedKey(null), 160);
  }, []);

  const markAboutTransit = useCallback(() => {
    window.clearTimeout(aboutTransitTimerRef.current);
    setAboutTransit(true);
    aboutTransitTimerRef.current = window.setTimeout(() => setAboutTransit(false), 900);
  }, []);

  const openProject = useCallback(
    (idx: number) => {
      lockHoverBriefly();
      setContactOpen(false);
      window.clearTimeout(aboutCloseTimerRef.current);
      setAboutClosing(false);
      if (aboutOpen) {
        markAboutTransit();
        setAboutOpen(false);
      }
      setHoveredIndex(null);
      setPrevActiveIndex(activeIndex);
      setActiveIndex(idx);
      if (activeIndex !== null) {
        cabinetRef.current?.resetScroll(idx);
      }
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    },
    [aboutOpen, activeIndex, lockHoverBriefly, markAboutTransit]
  );

  const closeProject = useCallback(() => {
    lockHoverBriefly();
    setPrevActiveIndex(activeIndex);
    setActiveIndex(null);
    setHoveredIndex(null);
  }, [activeIndex, lockHoverBriefly]);

  const openProjectById = useCallback(
    (projectId: ProjectId) => {
      const idx = projects.findIndex((p) => p.id === projectId);
      if (idx !== -1) openProject(idx);
    },
    [openProject, projects]
  );

  const openContact = useCallback((view: ContactView = "main") => {
    setContactView(view);
    setContactOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setContactOpen(false);
  }, []);

  const openAbout = useCallback(() => {
    setContactOpen(false);
    window.clearTimeout(aboutCloseTimerRef.current);
    setAboutClosing(false);
    if (activeIndex !== null) {
      setPrevActiveIndex(activeIndex);
      setActiveIndex(null);
      setHoveredIndex(null);
    }
    if (!aboutOpen) {
      markAboutTransit();
      setAboutOpen(true);
    }
  }, [aboutOpen, activeIndex, markAboutTransit]);

  const closeAbout = useCallback(() => {
    window.clearTimeout(aboutCloseTimerRef.current);
    const slideDown = () => {
      setAboutClosing(false);
      markAboutTransit();
      setAboutOpen(false);
    };
    const hasDesktopBook = window.innerWidth > 820;
    if (bookOpen && hasDesktopBook && !reduceMotion && !aboutClosing) {
      // Desktop: flip the book shut, then glide back under the topmost card seamlessly.
      setAboutClosing(true);
      setBookOpen(false);
      aboutCloseTimerRef.current = window.setTimeout(slideDown, 460);
    } else {
      slideDown();
    }
  }, [aboutClosing, bookOpen, reduceMotion, markAboutTransit]);

  const handleOpenBook = useCallback(() => {
    setBookOpen(true);
  }, []);

  const handleBookIntro = useCallback(() => {
    openContact("slots");
  }, [openContact]);

  const resetHome = useCallback(() => {
    lockHoverBriefly();
    window.clearTimeout(aboutCloseTimerRef.current);
    setAboutClosing(false);
    setPrevActiveIndex(activeIndex);
    setActiveIndex(null);
    setHoveredIndex(null);
    if (aboutOpen) markAboutTransit();
    setAboutOpen(false);
    setContactOpen(false);
  }, [aboutOpen, activeIndex, lockHoverBriefly, markAboutTransit]);

  // Viewport ResizeObserver + intro choreography
  useEffect(() => {
    const measure = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    measure();

    let resizeRaf = 0;
    let clearResizeTimer = 0;
    const ro = new ResizeObserver(() => {
      window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        setIsResizing(true);
        measure();
        window.clearTimeout(clearResizeTimer);
        clearResizeTimer = window.setTimeout(() => setIsResizing(false), 120);
      });
    });
    ro.observe(document.body);

    let raf1 = 0;
    let raf2 = 0;
    let settleTimer = 0;
    let bootTimer = 0;
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setHeroPhase("middle");
        settleTimer = window.setTimeout(() => {
          setHeroPhase("settled");
          setIntroStarted(true);
          setPeekingVisible(true);
          bootTimer = window.setTimeout(() => setBooted(true), 1400);
        }, 560);
      });
    });

    return () => {
      ro.disconnect();
      window.cancelAnimationFrame(resizeRaf);
      window.clearTimeout(clearResizeTimer);
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(settleTimer);
      window.clearTimeout(bootTimer);
      window.clearTimeout(flashTimerRef.current);
      window.clearTimeout(aboutTransitTimerRef.current);
      window.clearTimeout(aboutCloseTimerRef.current);
    };
  }, []);

  // Global keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const tag = activeEl ? activeEl.tagName : "";
      if (tag === "INPUT" || tag === "TEXTAREA") {
        if (e.key === "Escape" && activeEl instanceof HTMLElement) {
          activeEl.blur();
        }
        return;
      }

      if (e.key === "Escape") {
        if (contactOpen) closeContact();
        else if (aboutOpen) closeAbout();
        else if (activeIndex !== null) closeProject();
        return;
      }

      if (aboutOpen || contactOpen) return;

      if (e.key === "ArrowDown") {
        if (count === 0) return;
        e.preventDefault();
        flashKey("ArrowDown");
        openProject(activeIndex === null ? 0 : (activeIndex + 1) % count);
      } else if (e.key === "ArrowUp") {
        if (count === 0) return;
        e.preventDefault();
        flashKey("ArrowUp");
        openProject(activeIndex === null ? count - 1 : (activeIndex - 1 + count) % count);
      } else if (e.key === "ArrowRight" && activeIndex !== null) {
        e.preventDefault();
        flashKey("ArrowRight");
        cabinetRef.current?.stepGallery(1);
      } else if (e.key === "ArrowLeft" && activeIndex !== null) {
        e.preventDefault();
        flashKey("ArrowLeft");
        cabinetRef.current?.stepGallery(-1);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [
    activeIndex,
    aboutOpen,
    contactOpen,
    closeAbout,
    closeContact,
    closeProject,
    count,
    flashKey,
    openProject,
  ]);

  const handleKeyClusterClick = useCallback(
    (key: "ArrowUp" | "ArrowDown" | "ArrowLeft" | "ArrowRight") => {
      flashKey(key);
      if (key === "ArrowLeft") cabinetRef.current?.stepGallery(-1);
      else if (key === "ArrowRight") cabinetRef.current?.stepGallery(1);
      else if (key === "ArrowUp" && activeIndex !== null && count > 0) {
        openProject((activeIndex - 1 + count) % count);
      } else if (key === "ArrowDown" && activeIndex !== null && count > 0) {
        openProject((activeIndex + 1) % count);
      }
    },
    [activeIndex, count, flashKey, openProject]
  );

  const isFolderOpen = activeIndex !== null;
  const effectiveHeroPhase = reduceMotion || isFolderOpen ? "settled" : heroPhase;
  const effectiveIntroStarted = reduceMotion || isFolderOpen || introStarted;
  const effectivePeekingVisible = reduceMotion || peekingVisible;
  const effectiveBooted = reduceMotion || booted;
  const isDesktop = viewport ? viewport.w > 768 : false;
  const stackTopPx =
    viewport && heroBottomPx !== null
      ? computeStackTop(heroBottomPx, isDesktop)
      : null;
  const peekingTopPx =
    isDesktop && stackTopPx !== null ? stackTopPx + PEEKING_TAB_OFFSET_Y : null;

  return (
    <MotionConfig reducedMotion="user">
      <HeroBackdrop
        isDimmed={isFolderOpen || aboutOpen}
        isContactOpen={contactOpen}
        heroPhase={effectiveHeroPhase}
        peekingTopPx={peekingTopPx}
        peekingVisible={effectivePeekingVisible}
        reduceMotion={reduceMotion}
        onHomeReset={resetHome}
        onOpenContact={() => (contactOpen ? closeContact() : openContact("main"))}
        onOpenAbout={openAbout}
        onOpenSelectedWork={() => openProject(0)}
        onHeroBottomChange={setHeroBottomPx}
      />

      <FolderCabinet
        ref={cabinetRef}
        viewport={viewport}
        activeIndex={activeIndex}
        prevActiveIndex={prevActiveIndex}
        hoveredIndex={hoveredIndex}
        introStarted={effectiveIntroStarted}
        booted={effectiveBooted}
        isResizing={isResizing}
        reduceMotion={reduceMotion}
        aboutOpen={aboutOpen}
        aboutTransit={aboutTransit}
        flashedKey={flashedKey}
        heroBottom={heroBottomPx}
        onOpenProject={openProject}
        onCloseProject={closeProject}
        onHoverProject={handleHoverProject}
        onKeyClusterClick={handleKeyClusterClick}
      />

      <AboutBook
        isOpen={aboutOpen}
        sessionKey={aboutSession}
        bookOpen={bookOpen}
        reduceMotion={reduceMotion}
        closing={aboutClosing}
        stackTopPx={count > 0 ? stackTopPx : null}
        onOpenBook={handleOpenBook}
        onExited={handleAboutExited}
        onClose={closeAbout}
        onBookIntro={handleBookIntro}
        onOpenProjectById={openProjectById}
      />

      <ContactPopover
        isOpen={contactOpen}
        view={contactView}
        onViewChange={setContactView}
        onClose={closeContact}
      />
    </MotionConfig>
  );
}
