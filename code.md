<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Madueke — Designer</title>
  <meta name="description" content="Madueke — generalist designer helping ambitious founders bring ideas, products and brands to life from 0→1." />
  <meta name="theme-color" content="#0D0F10" />

  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet" />

  <style>
    /* ==========================================================================
       TOKENS
       ========================================================================== */
    :root {
      --canvas: #0D0F10;
      --slate: #25262D;
      --graphite: #383A42;
      --popover: #24262B;
      --bone: #F2F2F3;
      --fog: #858893;
      --ash: #54565F;
      --hairline: #2E2F37;
      --lavender: #B49BFF;
      --indigo: #384270;

      --font: 'Inter', ui-sans-serif, system-ui, -apple-system, sans-serif;
      --mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;

      --r-card: 16px;
      --r-btn: 24px;
      --r-pill: 64px;

      --gutter: 24px;
      --tab-h: 48px;

      --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
      --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
      --ease-spring: cubic-bezier(0.34, 1.4, 0.64, 1);
      --dur-fast: 0.18s;
      --dur-med: 0.35s;
      --dur-slow: 0.8s;
    }

    @media (max-width: 768px) {
      :root { --tab-h: 44px; }
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html, body {
      width: 100%;
      height: 100dvh;
      overflow: hidden;
      background: var(--canvas);
      color: var(--bone);
      font-family: var(--font);
      font-weight: 400;
      letter-spacing: -0.014em;
      line-height: 1.25;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      text-rendering: optimizeLegibility;
    }

    button { font: inherit; letter-spacing: inherit; color: inherit; background: none; border: none; cursor: pointer; }
    a { color: inherit; text-decoration: none; }
    ::selection { background: var(--lavender); color: var(--canvas); }

    :focus { outline: none; }
    :focus-visible { outline: 2px solid var(--lavender); outline-offset: 3px; border-radius: 8px; }

    .mono { font-family: var(--mono); }
    .tnum { font-variant-numeric: tabular-nums; }
    .hidden { display: none !important; }

    /* ==========================================================================
       ENTRANCE KEYFRAMES
       ========================================================================== */
    @keyframes fadeDown { from { opacity: 0; transform: translateY(-10px); } to { opacity: 1; transform: none; } }
    @keyframes fadeUp   { from { opacity: 0; transform: translateY(14px); }  to { opacity: 1; transform: none; } }
    @keyframes muralIn  { from { opacity: 0; transform: translateY(28px) scale(0.985); filter: blur(10px); } to { opacity: 1; transform: none; filter: blur(0); } }
    @keyframes frameIn  { from { opacity: 0.25; transform: translateX(40px) scale(0.98); } to { opacity: 1; transform: none; } }
    @keyframes blobA { 0%,100% { transform: translate(0,0); } 50% { transform: translate(16px,-10px); } }
    @keyframes blobB { 0%,100% { transform: translate(0,0); } 50% { transform: translate(-14px,12px); } }
    @keyframes blobC { 0%,100% { transform: translate(0,0); } 50% { transform: translate(10px,12px); } }
    @keyframes pulse { 0%,100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.5; transform: scale(0.8); } }

    .reveal-down { opacity: 0; animation: fadeDown 0.8s var(--ease-out) forwards; }
    .reveal-up   { opacity: 0; animation: fadeUp 0.9s var(--ease-out) forwards; }

    /* ==========================================================================
       1. HOME BACKDROP
       ========================================================================== */
    .home-backdrop {
      position: fixed; inset: 0;
      display: flex; flex-direction: column;
      overflow: hidden;
      background: var(--canvas);
      z-index: 1;
      transition: opacity 0.45s var(--ease-out), transform 0.7s var(--ease-out), filter 0.45s var(--ease-out);
    }
    .home-backdrop.is-dimmed { opacity: 0; transform: scale(0.985) translateY(-8px); filter: blur(4px); pointer-events: none; }

    .top-nav {
      flex: 0 0 auto;
      height: 56px;
      padding: 0 var(--gutter);
      display: flex; align-items: center; justify-content: space-between;
      position: relative; z-index: 30;
    }
    .nav-item { font-size: 14px; color: var(--bone); white-space: nowrap; }
    .nav-item.is-muted { color: var(--fog); }
    .nav-desktop-only { display: none; }
    .nav-brand { text-align: left; transition: opacity var(--dur-fast) ease; }
    .nav-brand:hover { opacity: 0.7; }

    .nav-end { display: flex; align-items: center; justify-content: space-between; gap: 16px; }

    @media (min-width: 769px) {
      .top-nav { display: grid; grid-template-columns: repeat(4, 1fr); }
      .nav-desktop-only { display: block; }
      .nav-end { justify-content: space-between; }
    }

    .contact-pill {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 8px 16px;
      border-radius: var(--r-pill);
      background: #212426;
      border: 1px solid #35393E;
      font-size: 14px;
      transition: background var(--dur-fast) ease, border-color var(--dur-fast) ease, transform 0.3s var(--ease-out);
    }
    .contact-pill:hover { background: var(--graphite); border-color: #4A4E57; }
    .contact-pill:active { transform: scale(0.96); }
    .contact-pill svg { width: 12px; height: 12px; transition: transform 0.4s var(--ease-out); }
    .contact-pill:hover svg { transform: rotate(90deg); }

    /* Mural */
    .hero-mural-row { flex: 0 0 auto; padding: 4px 20px 0; user-select: none; }
    .wordmark-desktop { display: none; width: 100%; height: auto; max-height: 27dvh; }
    .wordmark-mobile  { display: block; width: 100%; height: auto; max-height: 30dvh; }
    @media (min-width: 769px) {
      .wordmark-desktop { display: block; }
      .wordmark-mobile { display: none; }
    }
    #desktopMuralBlobs { transition: transform 0.9s var(--ease-out); }
    .blob-a { animation: blobA 11s ease-in-out infinite; }
    .blob-b { animation: blobB 13s ease-in-out infinite; }
    .blob-c { animation: blobC 15s ease-in-out infinite; }

    /* Sub-hero */
    .sub-hero-row {
      flex: 0 0 auto;
      padding: 14px var(--gutter) 12px;
      display: flex; flex-direction: column; gap: 8px;
      position: relative; z-index: 20;
    }
    .selected-work-btn {
      display: none; align-items: center; gap: 6px;
      font-size: 14px; width: fit-content;
      transition: color var(--dur-fast) ease;
    }
    .selected-work-btn span:last-child { display: inline-block; transition: transform 0.4s var(--ease-out); }
    .selected-work-btn:hover { color: var(--fog); }
    .selected-work-btn:hover span:last-child { transform: translateY(3px); }

    .hero-bio { font-size: 16px; line-height: 1.35; max-width: 380px; }
    .learn-more-btn { color: var(--lavender); font-size: inherit; display: inline; transition: opacity var(--dur-fast) ease; }
    .learn-more-btn:hover { text-decoration: underline; text-underline-offset: 3px; }

    @media (min-width: 769px) {
      .sub-hero-row { display: grid; grid-template-columns: repeat(4, 1fr); align-items: start; }
      .sub-hero-row > .col-work { grid-column: 1; }
      .sub-hero-row > .col-bio  { grid-column: 3 / span 2; }
      .selected-work-btn { display: inline-flex; }
      .hero-bio { font-size: 15px; max-width: 360px; }
    }

    /* Peeking About tab aligned cleanly behind Squid on desktop Home */
    .peeking-about-tab { display: none; }
    @media (min-width: 769px) {
      .peeking-about-tab {
        display: flex; align-items: flex-start;
        position: fixed;
        left: 50%;
        width: calc(36% - 12px);
        height: 52px;
        padding: 10px 0 0 22px;
        border-radius: 16px 16px 0 0;
        background: var(--lavender);
        color: var(--canvas);
        font-size: 15px; font-weight: 500; letter-spacing: -0.02em;
        z-index: 5;
        transform: translateY(40px);
        opacity: 0;
        transition: transform 0.9s var(--ease-out) 0.55s, opacity 0.5s ease 0.55s;
      }
      .peeking-about-tab.is-in { transform: translateY(0); opacity: 1; }
      .peeking-about-tab.is-in:hover { transform: translateY(-8px); transition: transform 0.35s var(--ease-out); }
      .peeking-about-tab.is-hidden { opacity: 0 !important; pointer-events: none; transform: translateY(24px) !important; transition: transform 0.4s var(--ease-out), opacity 0.25s ease; }
    }

    /* ==========================================================================
       2. FILING-CABINET STACK (3D SLANTED DRAWER IN HOME, FLAT WHEN OPEN)
       ========================================================================== */
    .cabinet-layer { position: fixed; inset: 0; pointer-events: none; z-index: 20; overflow: hidden; }

    .folder-sheet {
      position: absolute; top: 0; left: 0;
      width: 100%; height: 100dvh;
      pointer-events: none;
      transform-origin: center top;
      backface-visibility: hidden;
      -webkit-backface-visibility: hidden;
      transition: transform 0.85s var(--ease-out);
      will-change: transform;
    }
    .folder-sheet.is-hovered { transition-duration: 0.35s !important; transition-delay: 0s !important; }

    .diecut-svg-layer {
      position: absolute; inset: 0; width: 100%; height: 100%;
      pointer-events: none; display: block;
      filter: drop-shadow(-3px -1px 5px rgba(0, 0, 0, 0.5));
    }
    .diecut-svg-layer svg { display: block; width: 100%; height: 100%; }
    .fp { fill: var(--fill); transition: fill 0.5s ease; }
    .fs { fill: none; stroke: var(--stroke); stroke-width: 1; transition: stroke 0.5s ease; }

    .folder-tab-hit {
      position: absolute; top: 0; height: var(--tab-h);
      pointer-events: auto; cursor: pointer;
      display: flex; align-items: center;
      padding-left: 34px;
      font-size: clamp(18px, 1.85vw, 23px);
      font-weight: 500;
      letter-spacing: -0.025em;
      color: #F2F2F3;
      white-space: nowrap;
      overflow: hidden;
      text-align: left;
      z-index: 5;
      transition: color var(--dur-fast) ease, opacity var(--dur-med) ease;
    }
    @media (max-width: 768px) {
      .folder-tab-hit { font-size: 19px; padding-left: 30px; }
    }
    .folder-tab-hit.is-italic { font-style: italic; }
    .folder-sheet:not(.is-active) .folder-tab-hit:hover { color: #ffffff; }
    .folder-sheet.is-active .folder-tab-hit { cursor: default; }

    .folder-body {
      position: absolute; left: 0; right: 0; top: var(--tab-h);
      pointer-events: none;
      display: flex; flex-direction: column;
      overflow: hidden; z-index: 4;
      transition: height 0.6s var(--ease-out);
    }
    .folder-sheet.is-active .folder-body { pointer-events: auto; }
    .cabinet-layer.is-home .folder-body { pointer-events: auto; cursor: pointer; }

    .gallery-track {
      flex: 1 1 0; min-height: 0;
      display: flex; align-items: stretch; gap: 14px;
      padding: 16px 24px 20px;
      scroll-padding: 0 24px;
      overflow-x: auto; overflow-y: hidden;
      scroll-snap-type: x proximity;
      scrollbar-width: thin; scrollbar-color: #3D4246 transparent;
      cursor: grab;
      overscroll-behavior-x: contain;
    }
    .cabinet-layer.is-home .gallery-track { overflow-x: hidden; cursor: pointer; }
    .gallery-track:active { cursor: grabbing; }
    .gallery-track::-webkit-scrollbar { height: 6px; }
    .gallery-track::-webkit-scrollbar-thumb { background: #3D4246; border-radius: 6px; }

    .gallery-frame {
      flex: 0 0 auto; height: 100%;
      border-radius: 20px;
      background: #2B2F32;
      border: 1px solid #393F44;
      padding: 10px;
      scroll-snap-align: center;
      display: flex; flex-direction: column;
      overflow: hidden; user-select: none;
      transition: transform 0.5s var(--ease-out), border-color 0.3s ease, box-shadow 0.5s var(--ease-out);
    }
    .cabinet-layer:not(.is-home) .gallery-frame:hover {
      transform: translateY(-4px);
      border-color: #4C545A;
      box-shadow: 0 18px 40px -18px rgba(0,0,0,0.7);
    }
    .folder-sheet.is-active .gallery-frame {
      animation: frameIn 0.9s var(--ease-out) both;
      animation-delay: calc(var(--i, 0) * 70ms + 260ms);
    }

    .frame-wide     { width: min(86vw, 760px); }
    .frame-synth    { width: min(86vw, 560px); }
    .frame-portrait { width: min(74vw, 300px); }
    .frame-info {
      width: min(86vw, 430px);
      background: var(--slate); border: 1px solid var(--hairline);
      border-radius: var(--r-card);
      overflow-y: auto;
    }
    .frame-inner {
      flex: 1 1 0; min-height: 0;
      border-radius: 13px; overflow: hidden;
      position: relative; display: flex; flex-direction: column;
    }

    /* Floating controls */
    .lavender-close-btn {
      position: fixed; top: 4px; left: 8px;
      width: 38px; height: 38px;
      border-radius: var(--r-pill);
      background: var(--lavender); color: #fff;
      display: inline-flex; align-items: center; justify-content: center;
      z-index: 95;
      opacity: 0; pointer-events: none; transform: scale(0.6) rotate(-90deg);
      transition: opacity 0.25s ease, transform 0.5s var(--ease-spring), filter var(--dur-fast) ease;
    }
    .lavender-close-btn.is-visible { opacity: 1; pointer-events: auto; transform: scale(1) rotate(0); }
    .lavender-close-btn.is-visible:hover { filter: brightness(1.08); transform: scale(1.08) rotate(90deg); }
    @media (min-width: 769px) { .lavender-close-btn { width: 34px; height: 34px; top: 6px; left: 8px; } }

    .kbd-cluster { display: none; }
    @media (min-width: 769px) {
      .kbd-cluster {
        position: fixed; top: 6px; right: 14px;
        display: flex; flex-direction: column; align-items: center; gap: 2px;
        z-index: 95; opacity: 0; pointer-events: none; transform: translateY(-6px);
        transition: opacity 0.3s ease, transform 0.5s var(--ease-out);
      }
      .kbd-cluster.is-visible { opacity: 1; pointer-events: auto; transform: none; }
    }
    .kbd-row { display: flex; gap: 2px; }
    .kbd-cap {
      width: 18px; height: 18px; border-radius: 4px;
      background: #25282B; border: 1px solid #3D4246; color: var(--fog);
      font-family: var(--mono); font-size: 9px;
      display: inline-flex; align-items: center; justify-content: center;
      transition: background 0.12s ease, color 0.12s ease, border-color 0.12s ease, transform 0.12s ease;
    }
    .kbd-cap:hover, .kbd-cap.is-active { background: var(--lavender); border-color: var(--lavender); color: var(--canvas); }
    .kbd-cap.is-active { transform: scale(0.88); }

    /* ==========================================================================
       3. ABOUT SHEET SHELL
       ========================================================================== */
    .about-overlay {
      position: fixed; inset: 0; z-index: 100;
      background: var(--canvas); overflow: hidden;
      opacity: 0; pointer-events: none; transform: translateY(40px);
      transition: opacity 0.35s ease, transform 0.7s var(--ease-out);
    }
    .about-overlay.is-open { opacity: 1; pointer-events: auto; transform: none; }

    .about-close-btn {
      position: absolute; top: 5px; left: 9px;
      width: 36px; height: 36px; border-radius: var(--r-pill);
      background: var(--lavender); color: #fff;
      display: inline-flex; align-items: center; justify-content: center;
      z-index: 30;
      transition: transform 0.45s var(--ease-spring), filter var(--dur-fast) ease;
    }
    .about-close-btn:hover { transform: scale(1.08) rotate(90deg); filter: brightness(1.08); }

    .about-tab-title {
      position: absolute; top: 0; height: 44px;
      display: flex; align-items: center;
      font-size: 18px; font-weight: 500; letter-spacing: -0.02em;
      z-index: 25; pointer-events: none;
    }

    .tag-pill {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 4px 12px; border-radius: var(--r-pill);
      border: 1px solid var(--fog); color: var(--fog);
      font-family: var(--mono); font-size: 12px; white-space: nowrap;
    }

    /* ==========================================================================
       4. CONTACT POPOVER
       ========================================================================== */
    .scrim {
      position: fixed; inset: 0; z-index: 110;
      background: rgba(12,12,12,0.5);
      -webkit-backdrop-filter: blur(6px); backdrop-filter: blur(6px);
      opacity: 0; pointer-events: none; transition: opacity 0.3s ease;
    }
    .scrim.is-open { opacity: 1; pointer-events: auto; }

    .contact-popover {
      position: fixed; top: 12px; right: 12px;
      width: min(332px, calc(100vw - 24px));
      border-radius: var(--r-btn);
      background: var(--popover); border: 1px solid #35383F;
      padding: 20px; z-index: 120;
      display: flex; flex-direction: column; gap: 16px;
      box-shadow: 0 30px 80px -20px rgba(0,0,0,0.7);
      opacity: 0; pointer-events: none;
      transform: translateY(-12px) scale(0.94); transform-origin: top right;
      transition: opacity 0.25s ease, transform 0.5s var(--ease-spring);
    }
    .contact-popover.is-open { opacity: 1; pointer-events: auto; transform: none; }

    .popover-status-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 14px; }
    .status-open-pill {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 4px 12px; border-radius: var(--r-pill);
      background: var(--indigo); font-size: 13px;
    }
    .status-dot { width: 7px; height: 7px; border-radius: 50%; background: var(--lavender); animation: pulse 2s ease-in-out infinite; }
    .popover-close-x {
      width: 28px; height: 28px; display: inline-flex; align-items: center; justify-content: center;
      color: var(--lavender); font-size: 22px; line-height: 1; border-radius: 50%;
      transition: background 0.2s ease, transform 0.4s var(--ease-out);
    }
    .popover-close-x:hover { background: rgba(180,155,255,0.12); transform: rotate(90deg); }

    .clock-wrap { display: flex; justify-content: center; padding: 4px 0; }
    .popover-actions { display: flex; flex-direction: column; gap: 8px; }
    .pill-action {
      width: 100%; padding: 12px 18px; border-radius: var(--r-pill);
      font-size: 14px; display: flex; align-items: center; justify-content: space-between;
      transition: opacity 0.18s ease, background 0.18s ease, transform 0.3s var(--ease-out);
    }
    .pill-action:hover { transform: translateY(-1px); }
    .pill-action:active { transform: scale(0.97); }
    .pill-lavender { background: var(--lavender); color: #fff; justify-content: flex-start; gap: 6px; }
    .pill-lavender:hover { opacity: 0.92; }
    .pill-graphite { background: #313339; }
    .pill-graphite:hover { background: #3D4048; }

    .slot-chip {
      padding: 8px 6px; border-radius: 10px;
      background: #191B1F; border: 1px solid #35383F;
      font-size: 12px; text-align: center;
      transition: background 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.25s var(--ease-out);
    }
    .slot-chip:hover { border-color: var(--lavender); }
    .slot-chip:active { transform: scale(0.95); }
    .slot-chip.is-selected { background: var(--lavender); border-color: var(--lavender); color: var(--canvas); }

    .popover-input {
      width: 100%; padding: 10px 14px; border-radius: 12px;
      background: #181A1E; border: 1px solid #35383F; color: var(--bone);
      font: inherit; font-size: 13px; outline: none;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .popover-input:focus { border-color: var(--lavender); box-shadow: 0 0 0 3px rgba(180,155,255,0.15); }

    .view-enter { animation: fadeUp 0.45s var(--ease-out) both; }

    /* ==========================================================================
       ABOUT AS A 3D FLIP-BOOK  ·  cover flips open, left page art, right page scrolls
       ========================================================================== */
    .book { position: absolute; top: 44px; left: 0; right: 0; bottom: 0; z-index: 15; display: flex; align-items: center; justify-content: center; padding: 20px 24px 28px; perspective: 2800px; outline: none; }
    .book-stage { position: relative; width: min(1080px, 100%); height: min(780px, 100%); transform-style: preserve-3d; transform: translateX(-25%); transition: transform 1.3s var(--ease-out); }
    .book.is-open .book-stage { transform: none; }
    .book-right, .book-leaf { position: absolute; top: 0; right: 0; width: 50%; height: 100%; }
    .book-right { background: #1D1F24; border: 1px solid var(--hairline); border-radius: 6px 24px 24px 6px; overflow: hidden; box-shadow: 0 50px 90px -40px rgba(0,0,0,0.8); }
    .book-scroll { position: absolute; inset: 0; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: thin; scrollbar-color: #3D4246 transparent; }
    .book-leaf { z-index: 3; transform-origin: left center; transform-style: preserve-3d; transition: transform 1.5s var(--ease-in-out); }
    .book.is-open .book-leaf { transform: rotateY(-180deg); pointer-events: none; }
    .book-face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; overflow: hidden; border-radius: 6px 24px 24px 6px; }
    .book-cover { background: var(--lavender); color: var(--canvas); display: flex; flex-direction: column; justify-content: space-between; padding: 32px; cursor: pointer; box-shadow: inset 6px 0 14px -8px rgba(0,0,0,0.35); }
    .book-cover h2 { font-size: clamp(130px, 19vw, 290px); font-weight: 800; letter-spacing: -0.08em; line-height: 0.78; margin-left: -0.04em; position: relative; z-index: 1; }
    .cover-meta { font-size: 12px; position: relative; z-index: 1; }
    .cover-blob { position: absolute; border-radius: 50%; transition: transform 0.6s var(--ease-out); }
    .cover-blob.a { width: 46%; aspect-ratio: 1; background: #D7FA00; right: -12%; top: -8%; }
    .cover-blob.b { width: 30%; aspect-ratio: 1; background: #FF5418; right: 18%; bottom: -10%; }
    .book-cover:hover .cover-blob.a { transform: translate(-6px, 6px); }
    .book-left { transform: rotateY(180deg); border-radius: 24px 6px 6px 24px; background: #25262D; border: 1px solid var(--hairline); }
    .book-caption { position: absolute; left: 20px; right: 20px; bottom: 18px; display: flex; justify-content: space-between; font-size: 12px; color: var(--canvas); }
    .book-hero { display: none; position: relative; aspect-ratio: 4 / 3; overflow: hidden; }

    .book-content { padding: 48px 48px 64px; display: flex; flex-direction: column; gap: 72px; }
    .book-section.bio { display: flex; flex-direction: column; gap: 24px; }
    .bio-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    .bio h2 { font-size: 20px; line-height: 1.42; font-weight: 500; letter-spacing: -0.025em; color: #DADADF; text-wrap: pretty; }
    .bio h2.bio-title { font-size: clamp(40px, 5vw, 60px); line-height: 0.98; font-weight: 700; letter-spacing: -0.055em; color: var(--bone); }
    .studio-photo { width: 100%; height: auto; border-radius: 14px; display: block; }
    .bio-links { display: flex; flex-wrap: wrap; gap: 10px; padding-top: 6px; }
    .engagement { font-size: 12px; line-height: 1.6; color: var(--fog); }

    .link { display: inline-flex; align-items: center; justify-content: space-between; gap: 16px; padding: 12px 18px; border-radius: var(--r-pill); background: #30323A; color: var(--bone); font-size: 14px; transition: background 0.25s ease, transform 0.35s var(--ease-out); }
    .link h3 { font-size: 14px; font-weight: 500; letter-spacing: -0.015em; }
    .link h3.mono { font-weight: 400; letter-spacing: 0; font-size: 13px; }
    .link span { color: var(--fog); font-size: 13px; transition: transform 0.4s var(--ease-out), color 0.25s ease; }
    .link:hover { background: #3C3F48; }
    .link:hover span { transform: translate(2px, -2px); color: var(--bone); }
    .link:active { transform: scale(0.97); }
    .link.primary { background: var(--lavender); color: var(--canvas); }
    .link.primary span { color: var(--canvas); }
    .link.primary:hover { background: #C3AEFF; }

    /* Scroll-driven 3D rolling wheel Work Experience timeline */
    .timeline-sticky { position: sticky; top: 0; display: grid; grid-template-columns: 44px 64px 1fr; grid-template-rows: auto 1fr; column-gap: 8px; padding: 6px 0 44px; }
    .timeline-label { grid-column: 1 / -1; font-size: 24px; font-weight: 600; letter-spacing: -0.04em; margin-bottom: 34px; }
    .timeline-dashes { display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start; }
    .timeline-dash span { display: block; width: 14px; height: 2px; border-radius: 2px; background: var(--fog); transform-origin: left center; }
    .timeline-dash.is-year span { width: 22px; }
    .timeline-years { list-style: none; display: flex; flex-direction: column; justify-content: space-between; }
    .timeline-years li { font-size: 13px; line-height: 1; color: var(--ash); transition: color 0.3s ease, transform 0.4s var(--ease-out); }
    .timeline-years li.is-current { color: var(--bone); transform: translateX(6px); }
    .timeline-jobs { list-style: none; position: relative; perspective: 900px; margin-left: 24px; }
    .timeline-job { position: absolute; left: 0; right: 0; top: 50%; will-change: transform, opacity; }
    .timeline-job h2 { font-size: clamp(30px, 4.4vw, 50px); font-weight: 600; letter-spacing: -0.05em; line-height: 1; }
    .timeline-job h3 { font-size: 14px; font-weight: 400; color: var(--fog); margin-top: 8px; letter-spacing: -0.01em; }
    .timeline-job.is-link { cursor: pointer; }
    .timeline-job.is-link h2::after { content: '↗'; margin-left: 10px; font-size: 0.42em; color: var(--lavender); vertical-align: 0.5em; opacity: 0; transition: opacity 0.3s ease; }
    .timeline-job.is-link.is-active:hover h2::after { opacity: 1; }

    @media (max-width: 820px) {
      .book { padding: 12px 12px 16px; perspective: none; }
      .book-stage { width: 100%; transform: none !important; }
      .book-leaf { display: none; }
      .book-right { width: 100%; border-radius: 20px; }
      .book-hero { display: block; }
      .book-content { padding: 30px 22px 48px; gap: 56px; }
      .bio h2 { font-size: 18px; }
      .timeline-sticky { grid-template-columns: 30px 52px 1fr; }
      .timeline-jobs { margin-left: 12px; }
    }

    /* ==========================================================================
       PROJECT INFO PANEL  ·  Scope / Position / Time / With / Links
       ========================================================================== */
    .frame-info { padding: 26px; gap: 22px; justify-content: flex-start; }
    .work-scope h3 { font-size: 13px; font-weight: 500; color: var(--fog); letter-spacing: -0.005em; margin-bottom: 10px; }
    .work-scope p { font-size: 17px; line-height: 1.5; font-weight: 400; color: #E2E2E6; letter-spacing: -0.016em; }
    .work-pills { display: flex; flex-direction: column; gap: 8px; margin-top: auto; }
    .pill-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 48px; padding: 8px 18px; border-radius: 16px; background: #31333B; }
    .pill-row h3 { font-size: 14px; font-weight: 500; letter-spacing: -0.015em; }
    .pill-row h3:first-child { color: var(--fog); font-weight: 400; }
    .pill-row h3.time { font-size: 13px; font-weight: 400; letter-spacing: 0; }
    .friends { display: flex; padding-left: 8px; }
    .friend { width: 30px; height: 30px; margin-left: -8px; border-radius: 50%; border: 2px solid #31333B; background: hsl(var(--h) 62% 68%); color: #0D0F10; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; transition: transform 0.4s var(--ease-spring), margin 0.3s var(--ease-out); }
    .friend:hover { transform: translateY(-4px) scale(1.12); z-index: 2; }
    .work-links { display: flex; flex-wrap: wrap; gap: 8px; }
    .work-links .link { flex: 1 1 auto; }
    .folder-sheet.is-active .frame-info > .work-scope { animation: fadeUp 0.9s var(--ease-out) 0.55s backwards; }
    .folder-sheet.is-active .frame-info > .work-pills { animation: fadeUp 0.9s var(--ease-out) 0.68s backwards; }
    .folder-sheet.is-active .frame-info > .work-links { animation: fadeUp 0.9s var(--ease-out) 0.8s backwards; }

    /* ==========================================================================
       REDUCED MOTION
       ========================================================================== */
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.01ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; transition-delay: 0s !important; }
      .reveal-down, .reveal-up { opacity: 1; }
    }
  </style>
</head>
<body>

  <!-- 1. HOME -->
  <div class="home-backdrop" id="homeBackdrop">
    <header class="top-nav reveal-down" style="animation-delay: 0.1s;">
      <button type="button" id="brandHomeBtn" class="nav-item nav-brand">Madueke</button>
      <span class="nav-item nav-desktop-only">Designer</span>
      <span class="nav-item nav-desktop-only">“Website”</span>
      <div class="nav-end">
        <span class="nav-item nav-desktop-only is-muted tnum" data-helsinki-clock>-- : -- Helsinki</span>
        <button type="button" id="contactTriggerBtn" class="contact-pill" aria-expanded="false" aria-controls="contactPopover">
          <span>Contact</span>
          <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M7 2v10M2 7h10" /></svg>
        </button>
      </div>
    </header>

    <section class="hero-mural-row reveal-up" id="heroMuralWrap" aria-label="I build things" style="animation-name: muralIn; animation-duration: 1.2s; animation-delay: 0.2s;">
      <svg class="wordmark-desktop" viewBox="0 0 1400 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="I build things">
        <defs>
          <clipPath id="clipDesktopMural">
            <text x="12" y="204" font-family="'Inter', sans-serif" font-weight="400" font-size="224" letter-spacing="-10">I build</text>
            <text x="694" y="204" font-family="'Inter', sans-serif" font-weight="400" font-size="224" letter-spacing="-10">things</text>
          </clipPath>
        </defs>
        <g clip-path="url(#clipDesktopMural)">
          <rect x="0" y="0" width="1400" height="260" fill="#F2F2F3" />
          <g id="desktopMuralBlobs">
            <g class="blob-a">
              <circle cx="48" cy="110" r="76" fill="#B49BFF" /><circle cx="212" cy="196" r="70" fill="#B49BFF" />
              <circle cx="458" cy="172" r="84" fill="#D7FA00" /><circle cx="566" cy="198" r="62" fill="#D7FA00" />
              <circle cx="628" cy="144" r="54" fill="#FF5418" /><circle cx="766" cy="156" r="66" fill="#B49BFF" />
              <circle cx="964" cy="202" r="58" fill="#D7FA00" /><circle cx="1165" cy="166" r="72" fill="#B49BFF" />
              <circle cx="1312" cy="138" r="70" fill="#D7FA00" />
            </g>
            <g class="blob-b">
              <circle cx="322" cy="204" r="54" fill="#D7FA00" /><circle cx="446" cy="64" r="62" fill="#FF5418" />
              <circle cx="848" cy="48" r="50" fill="#D7FA00" /><circle cx="962" cy="70" r="62" fill="#FF5418" />
              <circle cx="1072" cy="152" r="62" fill="#B49BFF" /><circle cx="1210" cy="226" r="50" fill="#FF5418" />
            </g>
            <g class="blob-c">
              <circle cx="858" cy="174" r="56" fill="#B49BFF" /><circle cx="1225" cy="184" r="44" fill="#D7FA00" />
              <circle cx="776" cy="208" r="36" fill="#D7FA00" />
            </g>
          </g>
        </g>
      </svg>

      <svg class="wordmark-mobile" viewBox="0 0 420 264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="I build things">
        <defs>
          <clipPath id="clipMobileMural">
            <text x="6" y="114" font-family="'Inter', sans-serif" font-weight="400" font-size="134" letter-spacing="-7">I build</text>
            <text x="8" y="222" font-family="'Inter', sans-serif" font-weight="400" font-size="132" letter-spacing="-7">things</text>
          </clipPath>
        </defs>
        <g clip-path="url(#clipMobileMural)">
          <rect x="0" y="0" width="420" height="264" fill="#F2F2F3" />
          <g class="blob-a">
            <circle cx="26" cy="74" r="46" fill="#B49BFF" /><circle cx="136" cy="82" r="40" fill="#B49BFF" />
            <circle cx="204" cy="102" r="44" fill="#B49BFF" /><circle cx="256" cy="60" r="42" fill="#D7FA00" />
            <circle cx="338" cy="92" r="42" fill="#FF5418" /><circle cx="352" cy="34" r="28" fill="#D7FA00" />
          </g>
          <g class="blob-b">
            <circle cx="56" cy="162" r="40" fill="#FF5418" /><circle cx="70" cy="208" r="36" fill="#D7FA00" />
            <circle cx="164" cy="204" r="42" fill="#B49BFF" /><circle cx="182" cy="232" r="30" fill="#FF5418" />
            <circle cx="292" cy="178" r="44" fill="#B49BFF" /><circle cx="304" cy="238" r="38" fill="#FF5418" />
            <circle cx="378" cy="188" r="40" fill="#B49BFF" /><circle cx="364" cy="222" r="30" fill="#FF5418" />
          </g>
        </g>
      </svg>
    </section>

    <section class="sub-hero-row reveal-up" style="animation-delay: 0.45s;">
      <div class="col-work">
        <button type="button" id="selectedWorkBtn" class="selected-work-btn"><span>Selected work</span><span aria-hidden="true">↓</span></button>
      </div>
      <div class="col-bio">
        <p class="hero-bio">
          I help ambitious founders and companies in bringing their ideas, products and brands to life from 0→1.
          <button type="button" id="learnMoreBtn" class="learn-more-btn">Learn more</button>
        </p>
      </div>
    </section>
  </div>

  <button type="button" id="peekingAboutTab" class="peeking-about-tab" aria-label="Open About and Work Experience">About</button>

  <!-- 2. CABINET -->
  <main class="cabinet-layer is-home" id="cabinetLayer" aria-label="Selected work"></main>

  <button type="button" id="closeCabinetBtn" class="lavender-close-btn" aria-label="Close project">
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
  </button>

  <div id="kbdCluster" class="kbd-cluster" aria-label="Keyboard navigation">
    <div class="kbd-row"><button type="button" class="kbd-cap" data-kbd="ArrowUp" title="Previous project (↑)" aria-label="Previous project">↑</button></div>
    <div class="kbd-row">
      <button type="button" class="kbd-cap" data-kbd="ArrowLeft" title="Previous slide (←)" aria-label="Previous slide">←</button>
      <button type="button" class="kbd-cap" data-kbd="ArrowDown" title="Next project (↓)" aria-label="Next project">↓</button>
      <button type="button" class="kbd-cap" data-kbd="ArrowRight" title="Next slide (→)" aria-label="Next slide">→</button>
    </div>
  </div>

  <!-- 3. ABOUT (3D FLIP-BOOK + SCROLL-DRIVEN ROLLING WHEEL TIMELINE) -->
  <section id="aboutOverlay" class="about-overlay" role="dialog" aria-modal="true" aria-labelledby="aboutHeading" aria-hidden="true">
    <div id="aboutFolderShell" style="position:absolute; inset:0;">
      <div id="aboutSvgMount" class="diecut-svg-layer" style="--fill:#25262D; --stroke:#3D4246;"></div>

      <button type="button" id="closeAboutBtn" class="about-close-btn" aria-label="Close About">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
      </button>
      <h2 id="aboutHeading" class="about-tab-title">About</h2>

      <div class="book" id="book" tabindex="0" aria-label="About">
        <div class="book-stage">
          <div class="book-leaf">
            <div class="book-face book-cover" id="bookCover" role="button" aria-label="Open the book">
              <span class="cover-blob a"></span><span class="cover-blob b"></span>
              <span class="mono cover-meta">Madueke</span>
              <h2>Hi</h2>
              <span class="mono cover-meta">Open →</span>
            </div>
            <div class="book-face book-left" aria-hidden="true">
              <svg viewBox="0 0 500 700" preserveAspectRatio="xMidYMid slice" style="position:absolute; inset:0; width:100%; height:100%;" role="img" aria-label="Maciej">
                <rect width="500" height="700" fill="#F2F2F3"/>
                <circle cx="140" cy="170" r="150" fill="#B49BFF"/><circle cx="395" cy="285" r="118" fill="#D7FA00"/>
                <circle cx="205" cy="505" r="135" fill="#FF5418"/><circle cx="410" cy="610" r="72" fill="#B49BFF"/>
                <circle cx="70" cy="395" r="46" fill="#D7FA00"/><circle cx="330" cy="75" r="40" fill="#FF5418"/>
                <text x="36" y="660" font-family="'Inter',sans-serif" font-weight="800" font-size="120" letter-spacing="-6" fill="#0D0F10">MZ</text>
              </svg>
              <div class="book-caption mono"><span>Maciej</span><span>Helsinki, FI</span></div>
            </div>
          </div>
          <div class="book-right">
            <div class="book-scroll" id="bookScroll">
              <div class="book-hero" aria-hidden="true">
                <svg viewBox="0 0 500 700" preserveAspectRatio="xMidYMid slice" style="position:absolute; inset:0; width:100%; height:100%;" role="img" aria-label="Maciej">
                  <rect width="500" height="700" fill="#F2F2F3"/>
                  <circle cx="140" cy="170" r="150" fill="#B49BFF"/><circle cx="395" cy="285" r="118" fill="#D7FA00"/>
                  <circle cx="205" cy="505" r="135" fill="#FF5418"/><circle cx="410" cy="610" r="72" fill="#B49BFF"/>
                  <circle cx="70" cy="395" r="46" fill="#D7FA00"/><circle cx="330" cy="75" r="40" fill="#FF5418"/>
                  <text x="36" y="660" font-family="'Inter',sans-serif" font-weight="800" font-size="120" letter-spacing="-6" fill="#0D0F10">MZ</text>
                </svg>
              </div>
              <div class="book-content">
                <div class="book-section bio">
                  <div class="bio-head">
                    <h2 class="bio-title">I’m Maciej</h2>
                    <span class="mono" style="font-size:12px; color:var(--fog);">pronounced “much-yay”</span>
                  </div>
                  <h2>I’m a generalist designer based in Helsinki. I started my studio in 2010 after graduating in graphic design, with a simple belief that software, no matter how complex, doesn’t deserve to be boring.</h2>
                  <h2>Since then, I’ve worked with teams of two and companies of thousands, making distinctive products used by more than 160 million people every day and building opinionated brands to support them.</h2>
                  <svg class="studio-photo" viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Maciej in the studio">
                    <rect width="420" height="300" fill="#2A2C34" />
                    <rect x="24" y="24" width="140" height="145" rx="8" fill="#1C1E23" stroke="#383A42" stroke-width="2" />
                    <line x1="94" y1="24" x2="94" y2="169" stroke="#383A42" stroke-width="2" /><line x1="24" y1="96" x2="164" y2="96" stroke="#383A42" stroke-width="2" />
                    <rect x="274" y="28" width="118" height="94" rx="8" fill="#F2F2F3" />
                    <circle cx="316" cy="70" r="24" fill="#B49BFF" /><circle cx="350" cy="86" r="18" fill="#D7FA00" /><circle cx="352" cy="54" r="13" fill="#FF5418" />
                    <rect x="36" y="216" width="348" height="12" rx="4" fill="#383A42" /><rect x="56" y="228" width="10" height="72" fill="#2E3038" /><rect x="354" y="228" width="10" height="72" fill="#2E3038" />
                    <rect x="148" y="106" width="136" height="88" rx="8" fill="#0D0F10" stroke="#54565F" stroke-width="2" />
                    <rect x="160" y="118" width="44" height="64" rx="4" fill="#B49BFF" /><rect x="210" y="118" width="62" height="29" rx="4" fill="#D7FA00" /><rect x="210" y="153" width="62" height="29" rx="4" fill="#FF5418" />
                    <rect x="210" y="194" width="12" height="22" fill="#54565F" /><rect x="306" y="192" width="18" height="24" rx="4" fill="#F2F2F3" />
                  </svg>
                  <h2>I combine strategic thinking with precise execution to design products which are equal parts love for the craft: visuals, typography, animation, code. And the business: adoption, retention, churn, monetisation.</h2>
                  <h2>In my work I synthesise inputs such as ideas, problems and goals into sharp outputs: blueprints on what to build, how and why. I use AI as a force multiplier and collaborate with a network of friends whenever I need to extend my creative range.</h2>
                  <h2>I join early stage startups as their first design hire and take full leadership over product and brand design. I do my best work when paired with ambitious founders, who need a creative partner to give their ideas definition. If that sounds like you, let’s chat.</h2>
                  <div class="bio-links">
                    <button type="button" id="aboutBookBtn" class="link primary"><h3>Book an intro call</h3><span aria-hidden="true">→</span></button>
                    <button type="button" data-copy-email class="link email-btn"><h3 class="mono">hi@maciej.co</h3><span data-copy-label>Copy</span></button>
                  </div>
                  <p class="engagement mono">$16,000/month flat fee · Minimum 3 month contract · 0→1 product, brand and design leadership</p>
                </div>
                <div class="book-section timeline" id="timeline" aria-label="Career timeline">
                  <div class="timeline-sticky" id="timelineSticky">
                    <h2 class="timeline-label">Work experience</h2>
                    <div class="timeline-dashes" id="timelineDashes" aria-hidden="true"></div>
                    <ol class="timeline-years" id="timelineYears"></ol>
                    <ol class="timeline-jobs" id="timelineJobs"></ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- 4. CONTACT -->
  <div id="popoverScrim" class="scrim" aria-hidden="true"></div>

  <aside id="contactPopover" class="contact-popover" role="dialog" aria-modal="true" aria-label="Contact Maciej" aria-hidden="true">
    <div class="popover-status-row">
      <div id="popoverStatusMount" style="display:flex; align-items:center; gap:8px;"></div>
      <button type="button" id="closePopoverBtn" class="popover-close-x" aria-label="Close contact card">×</button>
    </div>

    <div id="popoverMainView" style="display:flex; flex-direction:column; gap:16px;">
      <div class="clock-wrap">
        <svg id="analogClockSvg" width="216" height="216" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Live Helsinki analog clock">
          <circle cx="110" cy="110" r="106" fill="#141517" />
          <g id="clockTicks"></g>
          <g id="hourHand"><rect x="106.5" y="54" width="7" height="58" rx="3.5" fill="#141517" stroke="#F2F2F3" stroke-width="2.2" /></g>
          <g id="minuteHand"><rect x="107.8" y="34" width="4.4" height="78" rx="2.2" fill="#F2F2F3" /></g>
          <g id="secondHand"><line x1="110" y1="126" x2="110" y2="26" stroke="#B49BFF" stroke-width="1.8" stroke-linecap="round" /></g>
          <circle cx="110" cy="110" r="5" fill="#B49BFF" /><circle cx="110" cy="110" r="2" fill="#F2F2F3" />
        </svg>
      </div>

      <div style="display:flex; flex-direction:column; gap:6px; padding:0 2px;">
        <p style="font-size:16px; line-height:1.3;">Available for work<br />on selected projects</p>
        <p class="tnum" style="font-size:13px; line-height:1.4; color:var(--fog);">$16,000/month flat fee.<br />Minimum 3 month contract</p>
      </div>

      <div class="popover-actions">
        <button type="button" id="openSlotBookingBtn" class="pill-action pill-lavender"><span>Book an intro call →</span></button>
        <button type="button" data-copy-email class="pill-action pill-graphite">
          <span>hi@maciej.co</span>
          <span style="display:inline-flex; align-items:center; gap:6px; color:var(--fog); font-size:13px;">
            <span data-copy-label>Copy</span>
            <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="5.5" y="5.5" width="8" height="8" rx="1.8" /><path d="M10.5 5.5V3.8A1.3 1.3 0 0 0 9.2 2.5H3.8A1.3 1.3 0 0 0 2.5 3.8v5.4a1.3 1.3 0 0 0 1.3 1.3h1.7" /></svg>
          </span>
        </button>
        <a href="https://x.com/spaceape" target="_blank" rel="noopener noreferrer" class="pill-action pill-graphite" style="justify-content:flex-start;"><span>x.com/spaceape →</span></a>
      </div>
    </div>

    <div id="popoverSlotView" class="hidden" style="flex-direction:column; gap:12px;">
      <button type="button" id="backToClockBtn" class="mono" style="font-size:12px; color:var(--fog); width:fit-content;">← Back</button>
      <div>
        <p style="font-size:16px;">Book an intro call</p>
        <p style="font-size:12px; color:var(--fog); margin-top:3px;">30 min · Helsinki time (EET/EEST)</p>
      </div>
      <form id="inlineBookingForm" style="display:flex; flex-direction:column; gap:10px;">
        <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px;">
          <button type="button" class="slot-chip is-selected" data-day="Tue">Tue</button>
          <button type="button" class="slot-chip" data-day="Wed">Wed</button>
          <button type="button" class="slot-chip" data-day="Thu">Thu</button>
        </div>
        <div style="display:grid; grid-template-columns:repeat(2,1fr); gap:6px;">
          <button type="button" class="slot-chip is-selected" data-time="10:00">10:00</button>
          <button type="button" class="slot-chip" data-time="14:00">14:00</button>
          <button type="button" class="slot-chip" data-time="15:30">15:30</button>
          <button type="button" class="slot-chip" data-time="17:00">17:00</button>
        </div>
        <input type="text" id="bookName" class="popover-input" required placeholder="Your name" autocomplete="name" />
        <input type="email" id="bookEmail" class="popover-input" required placeholder="Work email" autocomplete="email" />
        <button type="submit" class="pill-action pill-lavender" style="justify-content:center;">Confirm booking →</button>
      </form>
    </div>

    <div id="popoverConfirmView" class="hidden" style="flex-direction:column; gap:12px; padding:8px 0;">
      <div style="width:36px; height:36px; border-radius:64px; background:var(--indigo); display:flex; align-items:center; justify-content:center;">✓</div>
      <p style="font-size:16px;">Intro call scheduled</p>
      <p id="confirmSummary" style="font-size:13px; line-height:1.45; color:var(--fog);"></p>
      <button type="button" id="doneSlotBtn" class="pill-action pill-graphite" style="justify-content:center;">Done</button>
    </div>
  </aside>

  <script>
    (function () {
      'use strict';

      /* ======================================================================
         DATA
         ====================================================================== */
      const PROJECTS = [
        { id: 'squid', name: 'Squid', italic: false, bg: '#151719', bd: '#303539', mobileTabW: 148,
          scope: 'I led design at Squid, working with the founders to create a blueprint for expanding into new verticals with a neobank app and a market-trading terminal. I also redesigned the existing product range and worked with creative partners to develop the brand.',
          position: 'Design Lead', time: '2024 → 2025', tags: ['Product Design', 'Brand', 'Design Systems'],
          links: [{ label: 'Website', href: 'https://www.squidrouter.com' }, { label: 'App', href: 'https://app.squidrouter.com' }] },
        { id: 'metadrop', name: 'Metadrop', italic: false, bg: '#1A1D1F', bd: '#353B40', mobileTabW: 178,
          scope: 'As lead designer at Metadrop, I designed products that helped creators assemble and sell collections, as well as interfaces for trading and exploring them. I also helped pivot the company toward a coin launchpad and shape its brand.',
          position: 'Design Lead', time: '2023', tags: ['Product Design', 'Art Direction', 'Branding'],
          links: [{ label: 'Website', href: 'https://metadrop.com' }] },
        { id: 'walletconnect', name: 'WalletConnect', italic: false, bg: '#1F2325', bd: '#3A4046', mobileTabW: 224,
          scope: "As WalletConnect's first designer, I led design from zero to one across product, brand and marketing. I overhauled one of crypto's most iconic products, introduced new ones, and created and art-directed the brand identity across its touchpoints.",
          position: 'Head of Design', time: '2022 → 2023', tags: ['Design Systems', 'Branding', 'Product Design'],
          links: [{ label: 'Website', href: 'https://walletconnect.com' }, { label: 'SDK', href: 'https://docs.walletconnect.com' }] },
        { id: 'zora', name: 'Zora', italic: false, bg: '#24282B', bd: '#3F464C', mobileTabW: 142,
          scope: 'I designed the Zora iOS app and worked on its marketplace, including art discovery and trading, NFT minting, royalties and creator profiles.',
          position: 'Product Designer', time: '2021 → 2022', tags: ['Product Design', 'iOS', 'Marketplace'],
          links: [{ label: 'Website', href: 'https://zora.co' }, { label: 'App', href: 'https://zora.co' }] },
        { id: 'status', name: 'Status', italic: false, bg: '#292E31', bd: '#444B51', mobileTabW: 154,
          scope: "I was the principal designer for the Status mobile app and led the startup's pivot to tokenised communities. I also prototyped and validated ideas around privacy, onchain economies and governance systems.",
          position: 'Design Lead', time: '2018 → 2021', tags: ['Product Design', 'Privacy', 'Design Systems'],
          links: [{ label: 'Website', href: 'https://status.app' }, { label: 'App', href: 'https://status.app' }] },
        { id: 'opera', name: 'Opera', italic: true, bg: '#2E3438', bd: '#4C545B', mobileTabW: 150,
          scope: 'I reimagined and redesigned Opera for Mac from the ground up as part of a company-wide effort to overhaul its products, codenamed “Reborn”.',
          position: 'Product Designer', time: '2016 → 2017', tags: ['Product Design', 'macOS', 'Browser'],
          links: [{ label: 'Website', href: 'https://opera.com' }, { label: 'Press Release', href: 'https://blogs.opera.com' }] }
      ];

      const FRIENDS = {
        squid: [['@ecdsafu', 'https://x.com/ecdsafu'], ['@aliceplex', 'https://x.com/aliceplex'], ['@discoblock', 'https://x.com/discoblock'], ['@gena_ibc', 'https://x.com/gena_ibc']],
        metadrop: [['@psyopcop', 'https://x.com/psyopcop'], ['@clorbus', 'https://x.com/clorbus'], ['@MaxRovensky', 'https://x.com/MaxRovensky'], ['@0xCucu', 'https://x.com/0xCucu']],
        walletconnect: [['@pedrouid', 'https://x.com/pedrouid'], ['@xzilja', 'https://x.com/xzilja'], ['@digitlartifacts', 'https://x.com/digitlartifacts'], ['@wwwwednesday', 'https://x.com/wwwwednesday']],
        zora: [['@js_horne', 'https://x.com/js_horne'], ['@__ASEC', 'https://x.com/__ASEC'], ['@undmiro', 'https://x.com/undmiro'], ['@slavakim', 'https://x.com/slavakim'], ['@lily___digital', 'https://x.com/lily___digital'], ['@wowbestie', 'https://x.com/wowbestie'], ['@ethandaya', 'https://x.com/ethandaya']],
        status: [['@hesterbruikman', 'https://x.com/hesterbruikman'], ['@denis_sharypin', 'https://x.com/denis_sharypin'], ['@undmiro', 'https://x.com/undmiro'], ['@simonricoo', 'https://x.com/simonricoo'], ['@carlfairclough', 'https://x.com/carlfairclough']],
        opera: [['Piotr', 'https://linkedin.com/in/kozakpiotr'], ['Michal', 'https://michaljawinski.com/'], ['Marcin', 'https://linkedin.com/in/marcinmnich']]
      };

      const EXPERIENCE = [
        { period: '2024–2025', company: 'Squid', role: 'Design Lead', projectId: 'squid' },
        { period: '2023', company: 'Metadrop', role: 'Design Lead', projectId: 'metadrop' },
        { period: '2022–2023', company: 'WalletConnect', role: 'Head of Design', projectId: 'walletconnect' },
        { period: '2021–2022', company: 'Zora', role: 'Product Designer', projectId: 'zora' },
        { period: '2021', company: 'Mozilla Labs', role: 'Design Lead', projectId: null },
        { period: '2018–2021', company: 'Status', role: 'Design Lead', projectId: 'status' },
        { period: '2017–2018', company: 'Aintu', role: 'Product Designer', projectId: null },
        { period: '2016–2017', company: 'Opera', role: 'Product Designer', projectId: 'opera' },
        { period: '2015–2016', company: 'Explain Everything', role: 'Product Designer', projectId: null },
        { period: '2013–2015', company: 'Intive', role: 'Designer', projectId: null },
        { period: '2012–2013', company: 'Good / BlackBerry', role: 'Designer', projectId: null }
      ];

      let activeIndex = null;
      let hoveredIndex = null;
      let selectedDay = 'Tue';
      let selectedTime = '10:00';
      let booted = false;
      let introStarted = false;

      const $ = (id) => document.getElementById(id);
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      /* ======================================================================
         DIE-CUT FOLDER SVG (G1 TANGENT-CONTINUOUS TAB SLOPES, EXACT HEIGHT)
         ====================================================================== */
      function folderSvg(W, H, tabLeft, tabWidth, tabH, slantL = 28, slantR = 18) {
        const w = Math.max(120, Math.round(W));
        const h = Math.max(tabH + 40, Math.round(H));
        const rOut = 12, rC = 13, rTop = 11;
        const y0 = 0.5, yb = tabH;
        const dy = yb - y0;

        const tx = Math.max(rOut + rC + 2, Math.round(tabLeft));
        const tw = Math.max(108, Math.min(Math.round(tabWidth), w - tx - rOut - rC - 2));
        const te = tx + tw;

        // Exact unit vectors along left (up-right) and right (down-right) tab diagonals
        const lenL = Math.hypot(slantL, dy);
        const uxL = slantL / lenL, uyL = -dy / lenL;
        const lenR = Math.hypot(slantR, dy);
        const uxR = slantR / lenR, uyR = dy / lenR;

        // Tangent points for G1-continuous quadratic Bézier fillets
        const lBotX = (tx + uxL * rC).toFixed(2),           lBotY = (yb + uyL * rC).toFixed(2);
        const lTopX = (tx + slantL - uxL * rTop).toFixed(2), lTopY = (y0 - uyL * rTop).toFixed(2);
        const rTopX = (te - slantR + uxR * rTop).toFixed(2), rTopY = (y0 + uyR * rTop).toFixed(2);
        const rBotX = (te - uxR * rC).toFixed(2),           rBotY = (yb - uyR * rC).toFixed(2);

        const d = `
          M 0.5 ${h}
          L 0.5 ${yb + rOut}
          Q 0.5 ${yb} ${0.5 + rOut} ${yb}
          L ${tx - rC} ${yb}
          Q ${tx} ${yb} ${lBotX} ${lBotY}
          L ${lTopX} ${lTopY}
          Q ${tx + slantL} ${y0} ${tx + slantL + rTop} ${y0}
          L ${te - slantR - rTop} ${y0}
          Q ${te - slantR} ${y0} ${rTopX} ${rTopY}
          L ${rBotX} ${rBotY}
          Q ${te} ${yb} ${te + rC} ${yb}
          L ${w - 0.5 - rOut} ${yb}
          Q ${w - 0.5} ${yb} ${w - 0.5} ${yb + rOut}
          L ${w - 0.5} ${h}`;

        return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path class="fp" d="${d} Z"/><path class="fs" d="${d}"/></svg>`;
      }

      /* ======================================================================
         SLIDES
         ====================================================================== */
      const statusBar = (extra = '9:41', right = '5G ▮▮▮') =>
        `<div class="mono" style="display:flex; justify-content:space-between; font-size:11px;"><span>${extra}</span><span>${right}</span></div>`;

      const WC_LOGO = (w, h) => `<svg width="${w}" height="${h}" viewBox="0 0 24 16" fill="none"><path d="M5 5.5C8.8 1.8 15.2 1.8 19 5.5L19.6 6.1L17.4 8.3L16.8 7.7C14.1 5.1 9.9 5.1 7.2 7.7L6.6 8.3L4.4 6.1L5 5.5Z" fill="#fff"/><path d="M21 7.5L23 9.5L17.6 14.8C16.9 15.5 15.8 15.5 15.1 14.8L12 11.8L8.9 14.8C8.2 15.5 7.1 15.5 6.4 14.8L1 9.5L3 7.5L7.6 12L10.7 9C11.4 8.3 12.6 8.3 13.3 9L16.4 12L21 7.5Z" fill="#fff"/></svg>`;

      function slidesFor(p) {
        if (p.id === 'walletconnect') {
          return `
            <div class="gallery-frame frame-wide">
              <div class="frame-inner" style="background:#111315; padding:10px 12px 12px; gap:8px;">
                <div style="display:flex; align-items:center; justify-content:space-between; padding:2px 6px; font-size:11px;">
                  <div style="display:flex; align-items:center; gap:22px;">
                    <span style="display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:600; color:#fff;">${WC_LOGO(20, 13)} WalletConnect</span>
                    <div style="display:flex; gap:16px; color:#A1A5B0; font-size:10px; letter-spacing:0.04em;"><span>PRODUCTS</span><span>PARTNERS</span><span>EXPLORE</span></div>
                  </div>
                  <span style="padding:4px 12px; border-radius:64px; border:1px solid #4A4E57; color:#E5E7EB; font-size:9.5px; letter-spacing:0.04em;">DASHBOARD</span>
                </div>
                <div style="flex:1; min-height:0; border-radius:18px; background:#090A0C; position:relative; overflow:hidden; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:20px; text-align:center;">
                  <svg viewBox="0 0 760 440" preserveAspectRatio="xMidYMid slice" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
                    <defs>
                      <radialGradient id="wcCyan" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#67F5FF"/><stop offset="55%" stop-color="#0EA5E9"/><stop offset="100%" stop-color="#1E1B4B"/></radialGradient>
                      <radialGradient id="wcMagenta" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FF77E9"/><stop offset="55%" stop-color="#A855F7"/><stop offset="100%" stop-color="#2E1065"/></radialGradient>
                      <radialGradient id="wcCoral" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FFD0B0"/><stop offset="45%" stop-color="#FF5E3A"/><stop offset="100%" stop-color="#7F1D1D"/></radialGradient>
                      <radialGradient id="wcGreen" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#86EFAC"/><stop offset="50%" stop-color="#10B981"/><stop offset="100%" stop-color="#064E3B"/></radialGradient>
                      <linearGradient id="wcRainbow" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FF3B8D"/><stop offset="35%" stop-color="#FFB800"/><stop offset="70%" stop-color="#00F0FF"/><stop offset="100%" stop-color="#7C3AED"/></linearGradient>
                      <radialGradient id="wcMask" cx="50%" cy="52%" r="44%"><stop offset="0%" stop-color="#090A0C" stop-opacity="0.96"/><stop offset="72%" stop-color="#090A0C" stop-opacity="0.82"/><stop offset="100%" stop-color="#090A0C" stop-opacity="0"/></radialGradient>
                    </defs>
                    <polygon points="10,120 85,78 155,120 85,165" fill="url(#wcCoral)"/><polygon points="10,120 85,165 85,235 10,190" fill="#B91C1C" opacity="0.85"/>
                    <rect x="132" y="42" width="38" height="120" rx="19" fill="url(#wcGreen)"/>
                    <polygon points="190,14 275,14 232,85" fill="url(#wcGreen)"/><polygon points="190,156 275,156 232,85" fill="url(#wcGreen)"/>
                    <ellipse cx="295" cy="52" rx="68" ry="42" fill="url(#wcMagenta)"/>
                    <rect x="425" y="-10" width="115" height="95" rx="22" transform="rotate(-14 480 40)" fill="url(#wcRainbow)"/>
                    <polygon points="575,18 635,125 515,125" fill="url(#wcCyan)" opacity="0.88"/>
                    <circle cx="675" cy="90" r="64" fill="url(#wcMagenta)"/><circle cx="675" cy="90" r="24" fill="#090A0C"/>
                    <g transform="translate(110 230)"><circle r="54" fill="none" stroke="url(#wcMagenta)" stroke-width="14"/><ellipse rx="54" ry="22" transform="rotate(45)" fill="none" stroke="url(#wcGreen)" stroke-width="11"/><ellipse rx="54" ry="22" transform="rotate(-45)" fill="none" stroke="url(#wcCyan)" stroke-width="11"/></g>
                    <circle cx="122" cy="336" r="46" fill="url(#wcGreen)" stroke="#F97316" stroke-width="6"/>
                    <polygon points="-10,330 78,295 112,435 -10,435" fill="url(#wcCyan)"/>
                    <circle cx="605" cy="225" r="54" fill="url(#wcCyan)"/><circle cx="712" cy="242" r="76" fill="url(#wcMagenta)"/>
                    <circle cx="430" cy="405" r="52" fill="url(#wcCoral)"/><polygon points="505,345 568,440 442,440" fill="url(#wcMagenta)"/>
                    <ellipse cx="642" cy="395" rx="76" ry="38" fill="none" stroke="url(#wcRainbow)" stroke-width="18"/>
                    <rect width="760" height="440" fill="url(#wcMask)"/>
                  </svg>
                  <div style="position:relative; z-index:2; display:flex; flex-direction:column; align-items:center; gap:10px; max-width:390px;">
                    ${WC_LOGO(46, 30)}
                    <h3 style="font-size:40px; font-weight:600; line-height:0.98; letter-spacing:-0.04em; color:#fff;">Connecting<br/>web3</h3>
                    <p style="font-size:11px; line-height:1.45; color:#A1A5B0; max-width:320px;">The communications protocol for web3, WalletConnect brings the ecosystem together by enabling wallets and apps to securely connect and interact.</p>
                    <div style="display:flex; gap:8px; margin-top:4px; flex-wrap:wrap; justify-content:center;">
                      <span style="padding:7px 14px; border-radius:64px; background:#1A88F8; color:#fff; font-size:10px; font-weight:500; letter-spacing:0.03em;">LEARN MORE ›</span>
                      <span style="padding:7px 14px; border-radius:64px; background:#F2F2F3; color:#0D0F10; font-size:10px; font-weight:500; letter-spacing:0.03em;">EXPLORE WALLETS &amp; APPS ›</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div class="gallery-frame frame-synth">
              <div class="frame-inner" style="background:#151719; padding:22px; justify-content:space-between; gap:8px;">
                <h3 style="font-size:24px; font-weight:500; line-height:1.14; letter-spacing:-0.03em; max-width:310px;">We make it easy for you to plug into web3.</h3>
                <svg viewBox="0 0 520 320" style="width:100%; height:auto; flex:1; min-height:0;" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <linearGradient id="hwBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4A4E54"/><stop offset="100%" stop-color="#282B30"/></linearGradient>
                    <linearGradient id="hwCable" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38BDF8"/><stop offset="50%" stop-color="#818CF8"/><stop offset="100%" stop-color="#22D3EE"/></linearGradient>
                    <radialGradient id="kG" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#86EFAC"/><stop offset="60%" stop-color="#22C55E"/><stop offset="100%" stop-color="#14532D"/></radialGradient>
                    <radialGradient id="kB" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#93C5FD"/><stop offset="60%" stop-color="#2563EB"/><stop offset="100%" stop-color="#1E3A8A"/></radialGradient>
                    <radialGradient id="kA" cx="35%" cy="30%" r="65%"><stop offset="0%" stop-color="#FDE047"/><stop offset="60%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#92400E"/></radialGradient>
                  </defs>
                  <path d="M 382 44 C 382 14, 412 10, 428 20" fill="none" stroke="url(#hwCable)" stroke-width="5" stroke-linecap="round"/>
                  <path d="M 432 44 C 432 10, 480 4, 515 16" fill="none" stroke="url(#hwCable)" stroke-width="5" stroke-linecap="round"/>
                  <path d="M 102 252 C 122 292, 165 305, 192 268 C 218 232, 245 200, 272 195" fill="none" stroke="url(#hwCable)" stroke-width="6" stroke-linecap="round"/>
                  <rect x="16" y="42" width="198" height="232" rx="18" fill="url(#hwBody)" stroke="#5E636B" stroke-width="1.5"/>
                  <rect x="30" y="56" width="170" height="122" rx="10" fill="#4B554D" stroke="#22252A" stroke-width="3"/>
                  ${Array.from({ length: 15 }, (_, i) => `<rect x="${42 + i * 10}" y="64" width="4" height="12" rx="1" fill="${i < 6 ? '#FACC15' : '#4ADE80'}"/>`).join('')}
                  <path d="M 42 86 C 55 135, 115 158, 184 166" fill="none" stroke="#38BDF8" stroke-width="2.5" stroke-linecap="round"/>
                  <polyline points="42,158 64,152 80,156 96,134 114,142 134,104 148,118 164,96 174,126 184,114" fill="none" stroke="#4ADE80" stroke-width="2.2" stroke-linejoin="round"/>
                  <circle cx="56" cy="206" r="19" fill="url(#kG)" stroke="#166534" stroke-width="1.5"/><circle cx="115" cy="206" r="19" fill="url(#kB)" stroke="#1E3A8A" stroke-width="1.5"/><circle cx="174" cy="206" r="19" fill="url(#kA)" stroke="#78350F" stroke-width="1.5"/>
                  <circle cx="52" cy="250" r="11" fill="#181A1E" stroke="#717680" stroke-width="2"/><circle cx="96" cy="250" r="11" fill="#181A1E" stroke="#38BDF8" stroke-width="2"/><circle cx="96" cy="250" r="5" fill="#38BDF8"/>
                  <rect x="124" y="239" width="68" height="22" rx="8" fill="#5D5A82" stroke="#3A3854" stroke-width="1.5"/>
                  <rect x="268" y="42" width="212" height="232" rx="18" fill="url(#hwBody)" stroke="#5E636B" stroke-width="1.5"/>
                  <circle cx="302" cy="64" r="16" fill="url(#kB)" stroke="#1E3A8A" stroke-width="1.5"/><circle cx="382" cy="64" r="10" fill="#181A1E" stroke="#38BDF8" stroke-width="2"/><circle cx="432" cy="64" r="10" fill="#181A1E" stroke="#38BDF8" stroke-width="2"/>
                  <rect x="282" y="88" width="184" height="44" rx="7" fill="#5E6A5E" stroke="#22252A" stroke-width="2.5"/>
                  <rect x="418" y="93" width="40" height="10" rx="2" fill="#16A34A"/>
                  <text x="438" y="100.5" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="6.5" fill="#fff">20 GWEI</text>
                  <text x="374" y="122" text-anchor="middle" font-family="'JetBrains Mono',monospace" font-size="20" fill="#E5F2E5" letter-spacing="1">1.5439 ETH</text>
                  <g transform="translate(284 144)" fill="#3A3E45" stroke="#22252A" stroke-width="1.5">
                    <rect width="38" height="32" rx="7"/><rect x="46" width="38" height="32" rx="7"/><rect x="92" width="38" height="32" rx="7"/><rect x="138" width="40" height="32" rx="7" fill="#635F91"/>
                    <rect y="38" width="38" height="32" rx="7"/><rect x="46" y="38" width="38" height="32" rx="7"/><rect x="92" y="38" width="38" height="32" rx="7"/><rect x="138" y="38" width="40" height="32" rx="7" fill="#635F91"/>
                    <rect y="76" width="84" height="32" rx="7"/><rect x="92" y="76" width="38" height="32" rx="7"/><rect x="138" y="76" width="40" height="32" rx="7" fill="#635F91"/>
                  </g>
                  <rect x="358" y="274" width="32" height="24" rx="5" fill="url(#hwCable)" stroke="#1E3A8A" stroke-width="1.5"/>
                  <path d="M 374 298 L 374 320" stroke="url(#hwCable)" stroke-width="6"/>
                </svg>
              </div>
            </div>

            <div class="gallery-frame frame-portrait">
              <div class="frame-inner" style="background:#181E27; padding:20px; justify-content:space-between;">
                <div style="display:flex; justify-content:space-between; font-size:13px;"><span>Connect Wallet</span><span style="color:#3396FF;">QR</span></div>
                <div style="display:flex; flex-direction:column; gap:8px;">
                  ${['MetaMask', 'Rainbow', 'Coinbase Wallet', 'Trust Wallet', 'All Wallets (500+)'].map((w) => `
                    <div style="padding:12px 14px; border-radius:12px; background:#11161D; font-size:13px; display:flex; justify-content:space-between;"><span>${w}</span><span style="color:#858893;">→</span></div>`).join('')}
                </div>
                <span class="mono" style="font-size:11px; color:#858893; text-align:center;">Web3Modal · Web3Inbox</span>
              </div>
            </div>`;
        }

        if (p.id === 'squid') {
          const light = (body) => `<div class="gallery-frame frame-portrait"><div class="frame-inner" style="background:#fff; color:#111315; padding:14px; justify-content:space-between; gap:8px;">${body}</div></div>`;
          const row = (n, sub, price, ch, c, chc) => `
            <div style="display:flex; align-items:center; justify-content:space-between; font-size:10.5px;">
              <div style="display:flex; align-items:center; gap:7px;"><span style="width:22px; height:22px; border-radius:64px; background:${c};"></span><div><div style="font-weight:500;">${n}</div><div style="font-size:8.5px; color:#9CA3AF;">${sub}</div></div></div>
              <div style="text-align:right;"><div style="font-weight:500;">${price}</div><div style="font-size:8.5px; color:${chc};">${ch}</div></div>
            </div>`;
          return `
            <div class="gallery-frame frame-wide">
              <div class="frame-inner" style="background:#E59BFF; padding:16px; justify-content:space-between;">
                <svg viewBox="0 0 800 500" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
                  <path d="M-20 80 C60 120 120 340 60 520 L-20 520 Z" fill="#D4FF00" stroke="#111" stroke-width="2"/>
                  <path d="M120 -20 C160 80 140 190 240 160 C310 140 270 -20 270 -20 Z" fill="#D4FF00" stroke="#111" stroke-width="2"/>
                  <path d="M520 520 C490 360 550 220 590 120 C620 40 670 60 640 180 C610 300 660 440 640 520 Z" fill="#D4FF00" stroke="#111" stroke-width="2"/>
                  <circle cx="720" cy="400" r="110" fill="#D4FF00" stroke="#111" stroke-width="2"/><circle cx="725" cy="400" r="40" fill="#E59BFF" stroke="#111" stroke-width="2"/>
                </svg>
                <div style="position:relative; z-index:2; display:flex; align-items:center; justify-content:space-between; gap:10px;">
                  <span style="padding:5px 12px; border-radius:64px; background:#F2F2F3; color:#0D0F10; font-size:12px;">● Squid ⌄</span>
                  <span style="padding:5px 14px; border-radius:64px; background:#F2F2F3; color:#858893; font-size:12px; width:200px; display:flex; justify-content:space-between;"><span>Search</span><span class="mono">/</span></span>
                  <span style="padding:5px 12px; border-radius:64px; background:#F2F2F3; color:#0D0F10; font-size:12px;">● hey.eth</span>
                </div>
                <div style="position:relative; z-index:2; width:min(306px,92%); margin:auto; background:#fff; color:#0D0F10; border-radius:18px; padding:16px; display:flex; flex-direction:column; gap:10px; box-shadow:0 24px 50px -20px rgba(0,0,0,0.35);">
                  <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #ECECEF; padding-bottom:8px; font-size:13px;">
                    <div style="display:flex; gap:14px;"><span style="border-bottom:2px solid #9B5DE5; padding-bottom:6px; margin-bottom:-9px;">Swap</span><span style="color:#858893;">Buy</span><span style="color:#858893;">Send</span></div><span style="font-size:12px; color:#858893;">⚙</span>
                  </div>
                  <div style="display:flex; justify-content:space-between; font-size:11px; color:#858893;"><span>Pay : <strong style="color:#0D0F10; font-weight:500;">hey.eth ›</strong></span><span style="padding:3px 10px; border-radius:64px; background:#7C5CFA; color:#fff;">ETH ›</span></div>
                  <div class="tnum" style="font-size:24px;">0.2</div>
                  <div style="display:flex; justify-content:space-between; font-size:10px; color:#858893; border-bottom:1px solid #ECECEF; padding-bottom:8px;"><span>$753.17</span><span>Balance 3.54 <span style="padding:1px 6px; border-radius:64px; background:#ECECEF; color:#0D0F10;">Max</span></span></div>
                  <div style="display:flex; justify-content:space-between; font-size:10px; color:#858893;"><span>Fee $1.43</span><span style="color:#16A34A;">Boost · 20s</span></div>
                  <div style="display:flex; justify-content:space-between; font-size:11px; color:#858893;"><span>Receive : <strong style="color:#0D0F10; font-weight:500;">hey.eth ›</strong></span><span style="padding:3px 10px; border-radius:64px; background:#16A34A; color:#fff;">USDT ›</span></div>
                  <div class="tnum" style="font-size:24px;">753.2</div>
                  <div style="display:flex; justify-content:space-between; font-size:10px; color:#858893;"><span>$751.68 ▼0.3%</span><span>Balance 2,493.12</span></div>
                  <div style="padding:10px; border-radius:64px; background:#C061F5; color:#fff; text-align:center; font-size:13px;">Swap</div>
                </div>
                <div style="position:relative; z-index:2; font-size:10px; color:#0D0F10;">Terms · Privacy</div>
              </div>
            </div>

            <div class="gallery-frame frame-portrait">
              <div class="frame-inner" style="background:linear-gradient(180deg,#C026D3 0%,#86198F 55%,#67E8F9 100%); padding:16px; justify-content:space-between; color:#fff;">
                ${statusBar()}
                <div style="text-align:center;"><div style="font-size:30px; letter-spacing:-0.04em; font-weight:500;">Squid</div><p style="font-size:12px; opacity:0.92; margin-top:4px;">Buy and swap any coin on any chain.</p></div>
                <svg viewBox="0 0 200 180" style="width:170px; height:auto; margin:0 auto;">
                  <defs><radialGradient id="sqG" cx="38%" cy="32%" r="65%"><stop offset="0%" stop-color="#EFFF7A"/><stop offset="60%" stop-color="#D4FF00"/><stop offset="100%" stop-color="#84CC16"/></radialGradient></defs>
                  <circle cx="115" cy="95" r="42" fill="url(#sqG)"/><circle cx="102" cy="86" r="6" fill="#0D0F10"/><circle cx="122" cy="86" r="6" fill="#0D0F10"/>
                  <circle cx="104" cy="84" r="2" fill="#fff"/><circle cx="124" cy="84" r="2" fill="#fff"/>
                  <ellipse cx="80" cy="128" rx="16" ry="10" fill="#CCFF00"/><ellipse cx="145" cy="128" rx="16" ry="10" fill="#CCFF00"/>
                  <circle cx="52" cy="116" r="14" fill="#1E293B" stroke="#D4FF00" stroke-width="2"/><circle cx="62" cy="64" r="10" fill="#3396FF"/>
                </svg>
                <div style="padding:12px; border-radius:64px; background:#D4FF00; color:#0D0F10; text-align:center; font-size:13px; font-weight:500;">Get started</div>
              </div>
            </div>

            ${light(`
              ${statusBar('9:41', '▮▮▮ 5G')}
              <div style="display:flex; justify-content:space-between; align-items:center;"><span style="font-size:15px; font-weight:500;">Exchange</span><span style="width:26px; height:26px; border-radius:64px; background:#F3F4F6; display:inline-flex; align-items:center; justify-content:center; font-size:12px;">⬡</span></div>
              <div style="display:flex; justify-content:space-between; align-items:baseline;"><span style="padding:4px 10px; border-radius:64px; background:#F3F4F6; font-size:11px; font-weight:500;">ETH ⌄</span><span class="tnum" style="font-size:18px; font-weight:500;">$92,049<span style="color:#9CA3AF;">.23</span></span></div>
              <div style="position:relative; height:1px; background:#ECECEF;"><span style="position:absolute; left:50%; top:50%; transform:translate(-50%,-50%); width:24px; height:24px; border-radius:64px; background:#fff; border:1px solid #E5E7EB; display:inline-flex; align-items:center; justify-content:center; font-size:11px;">↓</span></div>
              <div style="display:flex; justify-content:space-between; align-items:baseline;"><span style="padding:4px 10px; border-radius:64px; background:#F3F4F6; font-size:11px; font-weight:500;">USDC ⌄</span><span class="tnum" style="font-size:18px; font-weight:500;">$33,528<span style="color:#9CA3AF;">.24</span></span></div>
              <div style="display:flex; align-items:center; gap:8px;"><div style="flex:1; height:4px; border-radius:64px; background:#E5E7EB; position:relative;"><div style="width:38%; height:100%; border-radius:64px; background:#C061F5;"></div><span style="position:absolute; left:38%; top:50%; transform:translate(-50%,-50%); width:16px; height:12px; border-radius:64px; background:#fff; border:1.5px solid #D1D5DB;"></span></div><span style="font-size:10px; color:#9CA3AF;">Max</span></div>
              <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px;">${['1','2','3','4','5','6','7','8','9','.','0','‹'].map((k) => `<div style="padding:7px 0; border-radius:64px; background:#F3F4F6; text-align:center; font-size:14px; font-weight:500;">${k}</div>`).join('')}</div>
              <div style="padding:11px; border-radius:64px; background:#C55BF5; color:#fff; text-align:center; font-size:13px; font-weight:500;">Review</div>
              <div style="display:flex; justify-content:center; gap:6px; font-size:10px; color:#9CA3AF;"><span>0.1% price impact</span><span style="color:#A855F7;">View details ⌃</span></div>`)}

            ${light(`
              ${statusBar('9:41', '▮▮▮ 5G')}
              <div style="display:flex; align-items:center; gap:6px;"><span style="width:26px; height:26px; border-radius:64px; background:#F3F4F6; display:inline-flex; align-items:center; justify-content:center; font-size:12px;">=</span><span style="flex:1; padding:6px 10px; border-radius:64px; background:#F3F4F6; color:#9CA3AF; font-size:11px;">⌕ Search</span></div>
              <div>
                <div style="font-size:11px; color:#A855F7; font-weight:500; margin-bottom:6px;">✦ Top gainers</div>
                <div style="display:grid; grid-template-columns:repeat(3,1fr); gap:6px;">
                  ${[['#1','Pudgy Penguins','$0.0104','34%','#3B82F6','2,22 14,16 26,20 38,8 50,12 62,4'],['#2','Collector Crypt','$0.54','24%','#111315','2,24 14,14 26,18 38,10 50,6 62,8'],['#3','FWOG','$0.32','21%','#22C55E','2,20 14,12 26,16 38,9 50,11 62,6']].map(([rk,n,pr,pc,dot,pts]) => `
                    <div style="padding:6px; border-radius:10px; background:#FAFAFB; border:1px solid #F0F1F4;">
                      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;"><span style="width:16px; height:16px; border-radius:64px; background:${dot}; color:#fff; font-size:8px; display:inline-flex; align-items:center; justify-content:center;">${rk}</span><span style="font-size:9px; color:#16A34A; font-weight:500;">▲${pc}</span></div>
                      <svg viewBox="0 0 64 26" style="width:100%; height:20px; display:block;"><polyline fill="none" stroke="#16A34A" stroke-width="1.8" points="${pts}"/></svg>
                      <div style="font-size:8.5px; font-weight:500; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; margin-top:2px;">${n}</div><div style="font-size:8px; color:#9CA3AF;">${pr}</div>
                    </div>`).join('')}
                </div>
              </div>
              <div style="display:flex; flex-direction:column; gap:7px;">
                <div style="font-size:11px; color:#A855F7; font-weight:500;">🔥 Trending</div>
                ${row('MetaDAO','10,000.00 META','$11.54','▲ 24.5%','#EF4444','#16A34A')}
                ${row('Virtual Protocol','VIRTUAL','$1.84','▲ 8.2%','#34D399','#16A34A')}
                ${row('Hyperliquid','2,308.45 HYPE','$39.26','▲ 9.27%','#0D9488','#16A34A')}
                ${row('Omnipair','11,500 OMFG','$6.29','▼ 3.29%','#1E1B4B','#EF4444')}
                ${row('Bitcoin','BITCOIN','$112,835','▲ 0.99%','#F97316','#16A34A')}
              </div>
              <div style="margin:0 auto; padding:6px 14px; border-radius:64px; background:#F3F4F6; border:1px solid #E5E7EB; display:flex; gap:16px; font-size:12px; color:#4B5563;"><span style="color:#111315;">⌕</span><span>⊕</span><span>⇄</span><span>◷</span><span>▭</span></div>`)}`;
        }

        if (p.id === 'metadrop') {
          return `
            <div class="gallery-frame frame-wide">
              <div class="frame-inner" style="background:linear-gradient(135deg,#FF3B8D,#FFB800,#D7FA00,#00F0FF,#A855F7); padding:2px;">
                <div style="flex:1; border-radius:11px; background:#111316; padding:24px; display:flex; flex-direction:column; justify-content:space-between;">
                  <div style="display:flex; justify-content:space-between; align-items:center;"><span class="mono" style="font-size:15px;">◢◢ METADROP</span><div style="display:flex; gap:8px;"><span class="tag-pill">COINS</span><span class="tag-pill">NFTS</span></div></div>
                  <div><p style="font-size:32px; line-height:1.1; letter-spacing:-0.03em; max-width:440px;">Launch fair coins &amp; digital collections in minutes.</p><p style="font-size:14px; color:#858893; margin-top:10px;">Zero-code bonding curves, anti-bot launches, and instant liquidity.</p></div>
                  <div style="display:flex; gap:10px;"><span style="padding:10px 20px; border-radius:64px; background:#D7FA00; color:#0D0F10; font-size:13px;">Launch a coin →</span><span style="padding:10px 20px; border-radius:64px; background:#25282E; font-size:13px;">Explore drops</span></div>
                </div>
              </div>
            </div>
            <div class="gallery-frame frame-wide">
              <div class="frame-inner" style="background:#14171A; padding:24px; justify-content:space-between;">
                <div style="display:flex; justify-content:space-between;"><span class="mono" style="font-size:12px; color:#858893;">METADROP TERMINAL</span><span style="padding:3px 10px; border-radius:64px; background:#D7FA00; color:#0D0F10; font-size:11px;">LIVE</span></div>
                <div style="display:flex; flex-direction:column; gap:10px;">
                  ${[['$KINETIC','+142%','48.2 ETH'],['$MONO','+64%','19.4 ETH'],['$ORBIT','+38%','12.1 ETH']].map(([t,pc,v]) => `<div class="mono" style="padding:14px 16px; border-radius:12px; background:#1E2226; display:flex; justify-content:space-between; font-size:13px;"><span>${t}</span><span style="color:#D7FA00;">${pc}</span><span style="color:#858893;">${v}</span></div>`).join('')}
                </div>
                <div style="padding:12px; border-radius:64px; background:#D7FA00; color:#0D0F10; text-align:center; font-size:13px;">Buy $KINETIC</div>
              </div>
            </div>`;
        }

        if (p.id === 'zora') {
          return `
            <div class="gallery-frame frame-portrait">
              <div class="frame-inner" style="background:linear-gradient(135deg,#18121E 0%,#2D202A 32%,#76E2F4 44%,#17151C 52%,#F9A8D4 72%,#38BDF8 100%); color:#F2F2F3; padding:16px; justify-content:space-between;">
                ${statusBar()}
                <div style="margin:auto 0; padding:18px; border-radius:16px; background:rgba(13,15,16,0.52); border:1px solid rgba(255,255,255,0.16);">
                  <p style="font-size:22px; line-height:1.1; letter-spacing:-0.03em;">Collect onchain culture.</p>
                  <p style="font-size:12px; color:#D4D4D8; margin-top:6px;">Discover, mint, and trade daily editions.</p>
                </div>
                <div style="padding:11px; border-radius:64px; background:#F2F2F3; color:#0D0F10; text-align:center; font-size:12px; font-weight:500;">Get started</div>
              </div>
            </div>
            <div class="gallery-frame frame-portrait">
              <div class="frame-inner" style="background:#FFFFFF; color:#0D0F10; padding:16px; justify-content:space-between;">
                ${statusBar()}
                <div style="padding:8px 12px; border-radius:64px; background:#F3F4F6; border:1px solid #E5E7EB; color:#858893; font-size:12px;">⌕ Search</div>
                <div style="height:164px; border-radius:16px; background:linear-gradient(135deg,#FCE7F3,#DDD6FE,#BAE6FD); display:flex; align-items:center; justify-content:center;">
                  <div style="width:76px; height:76px; border-radius:64px; background:radial-gradient(circle at 30% 30%,#F472B6,#7C3AED 70%,#1E1B4B);"></div>
                </div>
                <div><p style="font-size:18px; letter-spacing:-0.02em;">Explore Feed</p><p style="font-size:12px; color:#858893; margin-top:4px;">Curated daily editions</p></div>
                <div style="padding:11px; border-radius:64px; background:#0D0F10; color:#F2F2F3; text-align:center; font-size:12px;">Collect</div>
              </div>
            </div>
            ${[['Collectible','#FFFFFF','#384270','0.000777 ETH · Open Edition'],['Creator Profile','#14171A','#D7FA00','142 Collected · 18 Created']].map(([title, bg, orb, sub]) => {
              const lt = bg === '#FFFFFF', ink = lt ? '#0D0F10' : '#F2F2F3';
              return `<div class="gallery-frame frame-portrait"><div class="frame-inner" style="background:${bg}; color:${ink}; padding:16px; justify-content:space-between;">
                ${statusBar()}
                <div style="height:170px; border-radius:16px; background:${lt ? '#F3F4F6' : '#1E2126'}; display:flex; align-items:center; justify-content:center;"><div style="width:82px; height:82px; border-radius:64px; background:${orb};"></div></div>
                <div><p style="font-size:18px; letter-spacing:-0.02em;">${title}</p><p style="font-size:12px; color:#858893; margin-top:4px;">${sub}</p></div>
                <div style="padding:11px; border-radius:64px; background:${ink}; color:${bg}; text-align:center; font-size:12px;">Collect</div>
              </div></div>`;
            }).join('')}`;
        }

        if (p.id === 'status') {
          return [['Status Chats','#F2F2F3','#4360DF','End-to-end encrypted messaging'],['Status Wallet','#F2F2F3','#0D0F10','Multi-asset Keycard vault'],['Private Chat','#15181C','#4360DF','Zero-metadata Waku relay'],['Communities','#15181C','#B49BFF','Token-gated governance']].map(([title, bg, accent, sub]) => {
            const lt = bg === '#F2F2F3', ink = lt ? '#0D0F10' : '#F2F2F3';
            return `<div class="gallery-frame frame-portrait"><div class="frame-inner" style="background:${bg}; color:${ink}; padding:16px; justify-content:space-between;">
              ${statusBar()}
              <div style="display:flex; flex-direction:column; gap:10px;">
                <span style="padding:5px 12px; border-radius:64px; background:${accent}; color:#F2F2F3; font-size:12px; width:fit-content;">${title}</span>
                <div style="padding:12px; border-radius:12px; background:${lt ? '#E5E7EB' : '#23272E'}; font-size:12px;">${sub}</div>
                <div style="padding:12px; border-radius:12px; background:${accent}; color:#F2F2F3; font-size:12px; align-self:flex-end;">Verified onchain ✓</div>
              </div>
              <span class="mono" style="font-size:11px; color:#858893;">Status Mobile</span>
            </div></div>`;
          }).join('');
        }

        // Opera
        return `
          <div class="gallery-frame frame-wide">
            <div class="frame-inner" style="background:#181B1F; border:1px solid #353940;">
              <div style="height:34px; background:#23272C; padding:0 14px; display:flex; align-items:center; justify-content:space-between;">
                <div style="display:flex; gap:6px;"><span style="width:9px; height:9px; border-radius:64px; background:#FF5F56;"></span><span style="width:9px; height:9px; border-radius:64px; background:#FFBD2E;"></span><span style="width:9px; height:9px; border-radius:64px; background:#27C93F;"></span></div>
                <span class="mono" style="font-size:11px; color:#858893;">opera://reborn-macos</span><span style="width:30px;"></span>
              </div>
              <div style="flex:1; display:flex;">
                <div style="width:46px; background:#121417; border-right:1px solid #2A2E34; display:flex; flex-direction:column; align-items:center; padding-top:14px; gap:12px;">
                  <span style="width:16px; height:16px; border-radius:64px; border:2.5px solid #FF1B2D;"></span><span style="width:14px; height:14px; border-radius:4px; background:#383A42;"></span><span style="width:14px; height:14px; border-radius:4px; background:#383A42;"></span>
                </div>
                <div style="flex:1; padding:22px; display:grid; grid-template-columns:repeat(3,1fr); gap:12px; align-content:center;">
                  ${['Speed Dial','WhatsApp','Messenger','Telegram','News','Bookmarks'].map((t) => `<div style="padding:18px 14px; border-radius:12px; background:#25262D; border:1px solid #383A42; font-size:13px;">${t}</div>`).join('')}
                </div>
              </div>
            </div>
          </div>
          <div class="gallery-frame frame-portrait">
            <div class="frame-inner" style="background:#14171A; padding:22px; justify-content:space-between;">
              <span style="font-size:24px; font-style:italic; color:#FF1B2D;">Opera</span>
              <p style="font-size:16px; line-height:1.4;">Integrated sidebar messengers &amp; dark-mode macOS chrome designed from the ground up.</p>
              <span class="mono" style="font-size:11px; color:#858893;">CODENAME “REBORN”</span>
            </div>
          </div>`;
      }

      function buildProjectSlides(p) {
        const friends = (FRIENDS[p.id] || []).map(([label, href], n) =>
          `<a class="friend" href="${href}" target="_blank" rel="noopener noreferrer" title="${label}" aria-label="${label}" style="--h:${(n * 53 + 250) % 360}">${label.replace(/^[^A-Za-z0-9]+/, '').charAt(0).toUpperCase()}</a>`).join('');
        const info = `
          <div class="gallery-frame frame-info">
            <div class="work-scope"><h3>Scope</h3><p>${p.scope}</p></div>
            <div class="work-pills">
              <div class="pill-row"><h3>Position</h3><h3>${p.position}</h3></div>
              <div class="pill-row"><h3>Time</h3><h3 class="time mono">${p.time}</h3></div>
              ${friends ? `<div class="pill-row"><h3>With</h3><div class="friends">${friends}</div></div>` : ''}
            </div>
            <div class="work-links">${p.links.map((l, n) => `<a class="link${n === 0 ? ' primary' : ''}" href="${l.href}" target="_blank" rel="noopener noreferrer"><h3>${l.label}</h3><span aria-hidden="true">↗</span></a>`).join('')}</div>
          </div>`;
        return slidesFor(p) + info;
      }

      /* ======================================================================
         CABINET
         ====================================================================== */
      const cabinetLayer = $('cabinetLayer');
      const homeBackdrop = $('homeBackdrop');
      const peekingAboutTab = $('peekingAboutTab');
      const closeCabinetBtn = $('closeCabinetBtn');
      const kbdCluster = $('kbdCluster');
      const contactPopover = $('contactPopover');
      const aboutOverlay = $('aboutOverlay');

      const folderNodes = PROJECTS.map((p, i) => {
        const sheet = document.createElement('section');
        sheet.className = 'folder-sheet';
        sheet.style.zIndex = String((i + 1) * 10);
        const initP = window.innerWidth > 768 ? 950 : 680;
        const initTilt = window.innerWidth > 768 ? -18 : -24;
        sheet.style.transform = `translate3d(0, ${window.innerHeight + 80}px, 0) perspective(${initP}px) rotateX(${initTilt}deg)`;

        const svgLayer = document.createElement('div');
        svgLayer.className = 'diecut-svg-layer';

        const tabHit = document.createElement('button');
        tabHit.type = 'button';
        tabHit.className = `folder-tab-hit${p.italic ? ' is-italic' : ''}`;
        tabHit.textContent = p.name;
        tabHit.setAttribute('aria-label', `Open ${p.name} case study`);

        const body = document.createElement('div');
        body.className = 'folder-body';

        const track = document.createElement('div');
        track.className = 'gallery-track';
        track.innerHTML = buildProjectSlides(p);
        track.querySelectorAll('.gallery-frame').forEach((f, n) => f.style.setProperty('--i', n));

        body.appendChild(track);
        sheet.append(svgLayer, tabHit, body);
        cabinetLayer.appendChild(sheet);

        tabHit.addEventListener('click', () => { if (activeIndex !== i) openProject(i); });
        body.addEventListener('click', () => { if (activeIndex === null) openProject(i); });
        tabHit.addEventListener('mouseenter', () => { if (activeIndex !== i) { hoveredIndex = i; layout(); } });
        tabHit.addEventListener('mouseleave', () => { if (hoveredIndex === i) { hoveredIndex = null; layout(); } });

        track.addEventListener('wheel', (e) => {
          if (activeIndex !== i) return;
          if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) { e.preventDefault(); track.scrollLeft += e.deltaY; }
        }, { passive: false });

        let dragging = false, startX = 0, startScroll = 0, moved = false;
        track.addEventListener('mousedown', (e) => { if (activeIndex !== i) return; dragging = true; moved = false; startX = e.pageX; startScroll = track.scrollLeft; track.style.scrollSnapType = 'none'; });
        window.addEventListener('mousemove', (e) => { if (!dragging) return; moved = true; track.scrollLeft = startScroll - (e.pageX - startX); });
        window.addEventListener('mouseup', () => { if (!dragging) return; dragging = false; track.style.scrollSnapType = ''; });
        track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);

        return { sheet, svgLayer, tabHit, body, track, project: p, y: null, geoKey: '' };
      });

      function layout() {
        const W = window.innerWidth, H = window.innerHeight;
        const desktop = W > 768;
        const T = desktop ? 48 : 44;
        const P = desktop ? 950 : 680;
        const slantL = desktop ? 28 : 24;
        const slantR = desktop ? 18 : 16;

        const geom = [];
        if (desktop) {
          const leftBound = Math.max(40, Math.round(W * 0.032));
          const rightBound = W - 78;
          const usable = Math.max(560, rightBound - leftBound);
          const step = usable / 6.32;
          const tabW = Math.round(step * 1.32);
          for (let i = 0; i < 6; i++) {
            geom.push({ left: Math.round(leftBound + i * step), width: tabW });
          }
        } else {
          for (let i = 0; i < 6; i++) geom.push({ left: 56, width: PROJECTS[i].mobileTabW });
        }

        const isOpen = activeIndex !== null;
        cabinetLayer.classList.toggle('is-home', !isOpen);
        homeBackdrop.classList.toggle('is-dimmed', isOpen);
        peekingAboutTab.classList.toggle('is-hidden', isOpen);
        closeCabinetBtn.classList.toggle('is-visible', isOpen);
        kbdCluster.classList.toggle('is-visible', isOpen);

        if (desktop) peekingAboutTab.style.top = `${Math.round(H * 0.5) + 12}px`;

        folderNodes.forEach((node, i) => {
          const { left, width } = geom[i];
          const active = activeIndex === i;
          const isHovered = hoveredIndex === i && !active;
          node.sheet.classList.toggle('is-active', active);
          node.sheet.classList.toggle('is-hovered', isHovered);
          node.tabHit.tabIndex = 0;

          let y = 0;
          let tilt = 0;
          if (!isOpen) {
            const s = desktop ? 0.5 : 0.49, e = desktop ? 0.91 : 0.9;
            y = Math.round(H * (s + i * ((e - s) / 5)));
            if (isHovered) {
              y -= 10;
              tilt = desktop ? -11 : -15;
            } else {
              tilt = desktop ? -18 : -24;
            }
          } else if (desktop) {
            if (i <= activeIndex) {
              y = 3;
            } else {
              y = H - 52 - (isHovered ? 4 : 0);
            }
            tilt = 0;
          } else if (i <= activeIndex) {
            y = i * 44;
            tilt = 0;
          } else {
            const below = 5 - activeIndex, step = below >= 4 ? 38 : 42;
            y = H - (34 + (5 - i) * step);
            tilt = 0;
          }

          if (booted && !isHovered) {
            const goingUp = node.y !== null && y < node.y;
            node.sheet.style.transitionDelay = `${reduceMotion ? 0 : (goingUp ? i : 5 - i) * 28}ms`;
          }
          node.y = y;
          const targetY = introStarted ? y : H + 80;
          node.sheet.style.transform = isOpen
            ? `translate3d(0, ${targetY}px, 0)`
            : `translate3d(0, ${targetY}px, 0) perspective(${P}px) rotateX(${tilt}deg)`;

          node.tabHit.style.left = `${left}px`;
          node.tabHit.style.width = `${width}px`;

          let bodyH = Math.max(160, H - T);
          if (active) {
            if (desktop) bodyH = H - (3 + T) - (activeIndex < 5 ? 52 : 0);
            else {
              const below = 5 - activeIndex, step = below >= 4 ? 38 : 42;
              const firstBelowY = activeIndex < 5 ? H - (34 + (5 - (activeIndex + 1)) * step) : H;
              bodyH = Math.max(180, firstBelowY - (activeIndex * 44 + T));
            }
          }
          node.body.style.height = `${bodyH}px`;

          const hoveredTop = isOpen && desktop && i < activeIndex && isHovered;
          node.svgLayer.style.setProperty('--fill', active ? '#2B3033' : node.project.bg);
          node.svgLayer.style.setProperty('--stroke', active ? '#464D53' : (hoveredTop ? '#5A636B' : node.project.bd));
          const key = `${W}|${H}|${left}|${width}|${T}|${slantL}|${slantR}`;
          if (key !== node.geoKey) {
            node.geoKey = key;
            node.svgLayer.innerHTML = folderSvg(W, H, left, width, T, slantL, slantR);
          }
        });
      }

      function openProject(idx) {
        closeContactPopover();
        closeAbout();
        hoveredIndex = null;
        const wasOpen = activeIndex !== null;
        activeIndex = idx;
        if (wasOpen) folderNodes[idx].track.scrollTo({ left: 0 });
        layout();
        folderNodes[idx].tabHit.blur();
      }
      function closeProject() { activeIndex = null; hoveredIndex = null; layout(); }
      closeCabinetBtn.addEventListener('click', closeProject);

      /* ======================================================================
         KEYBOARD
         ====================================================================== */
      function stepGallery(dir) {
        if (activeIndex === null) return;
        const t = folderNodes[activeIndex].track;
        t.scrollBy({ left: dir * Math.max(300, t.clientWidth * 0.55), behavior: 'smooth' });
      }
      function flash(key) {
        const cap = document.querySelector(`[data-kbd="${key}"]`);
        if (!cap) return;
        cap.classList.add('is-active');
        setTimeout(() => cap.classList.remove('is-active'), 160);
      }
      const N = PROJECTS.length;
      document.querySelectorAll('[data-kbd]').forEach((btn) => btn.addEventListener('click', () => {
        const k = btn.dataset.kbd; flash(k);
        if (k === 'ArrowLeft') stepGallery(-1);
        if (k === 'ArrowRight') stepGallery(1);
        if (k === 'ArrowUp' && activeIndex !== null) openProject((activeIndex - 1 + N) % N);
        if (k === 'ArrowDown' && activeIndex !== null) openProject((activeIndex + 1) % N);
      }));

      document.addEventListener('keydown', (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') { if (e.key === 'Escape') document.activeElement.blur(); return; }

        if (e.key === 'Escape') {
          if (contactPopover.classList.contains('is-open')) closeContactPopover();
          else if (aboutOverlay.classList.contains('is-open')) closeAbout();
          else if (activeIndex !== null) closeProject();
          return;
        }
        if (aboutOverlay.classList.contains('is-open') || contactPopover.classList.contains('is-open')) return;

        if (e.key === 'ArrowDown') { e.preventDefault(); flash('ArrowDown'); openProject(activeIndex === null ? 0 : (activeIndex + 1) % N); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); flash('ArrowUp'); openProject(activeIndex === null ? N - 1 : (activeIndex - 1 + N) % N); }
        else if (e.key === 'ArrowRight' && activeIndex !== null) { e.preventDefault(); flash('ArrowRight'); stepGallery(1); }
        else if (e.key === 'ArrowLeft' && activeIndex !== null) { e.preventDefault(); flash('ArrowLeft'); stepGallery(-1); }
      });

      /* ======================================================================
         ABOUT (3D FLIP-BOOK + SCROLL-DRIVEN 3D ROLLING WHEEL TIMELINE)
         ====================================================================== */
      const aboutShell = $('aboutFolderShell'), aboutSvgMount = $('aboutSvgMount'), aboutHeading = $('aboutHeading');
      const book = $('book'), bookScroll = $('bookScroll');
      let bookTimer = 0;

      function renderAboutGeometry() {
        const r = aboutShell.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const desktop = window.innerWidth > 768;
        const tabX = desktop ? 54 : 56;
        const slantL = desktop ? 28 : 24;
        const slantR = desktop ? 18 : 16;
        aboutSvgMount.innerHTML = folderSvg(r.width, r.height, tabX, 158, 44, slantL, slantR);
        aboutHeading.style.left = `${tabX + (desktop ? 34 : 30)}px`;
      }

      function openBook() {
        book.classList.add('is-open');
        sizeTimeline();
        updateTimeline();
      }

      function openAbout() {
        closeContactPopover();
        renderAboutGeometry();
        clearTimeout(bookTimer);
        book.classList.remove('is-open');
        bookScroll.scrollTop = 0;
        aboutOverlay.classList.add('is-open');
        aboutOverlay.setAttribute('aria-hidden', 'false');
        sizeTimeline();
        updateTimeline();
        bookTimer = setTimeout(openBook, reduceMotion ? 0 : 650);
      }

      function closeAbout() {
        clearTimeout(bookTimer);
        aboutOverlay.classList.remove('is-open');
        aboutOverlay.setAttribute('aria-hidden', 'true');
        bookTimer = setTimeout(() => { book.classList.remove('is-open'); bookScroll.scrollTop = 0; }, 500);
      }

      $('bookCover').addEventListener('click', openBook);

      // Work-experience timeline: scroll drives a 3D rolling wheel of jobs
      const JOB_YEARS = [2, 1, 1, 1, 1, 2, 1, 1, 1, 1, 2];
      const CUM = JOB_YEARS.reduce((acc, y, n) => (acc.push(n ? acc[n - 1] + JOB_YEARS[n - 1] : 0), acc), []);
      const TL_SPAN = 1100, DASH_STEPS = 8, TL_YEARS = 14;
      const tlEl = $('timeline'), tlSticky = $('timelineSticky');

      $('timelineYears').innerHTML = Array.from({ length: TL_YEARS }, (_, k) => `<li><span class="mono tnum">${2025 - k}</span></li>`).join('');
      $('timelineDashes').innerHTML = Array.from({ length: (TL_YEARS - 1) * DASH_STEPS + 1 }, (_, i) => `<div class="timeline-dash${i % DASH_STEPS === 0 ? ' is-year' : ''}"><span></span></div>`).join('');
      $('timelineJobs').innerHTML = EXPERIENCE.map((x, n) => `
        <li class="timeline-job${x.projectId ? ' is-link' : ''}" data-i="${n}" ${x.projectId ? 'role="button" tabindex="0"' : ''}>
          <h2>${x.company}</h2><h3>${x.role} · ${x.period}</h3>
        </li>`).join('');

      const tlYears = Array.from(document.querySelectorAll('#timelineYears li'));
      const tlDashes = Array.from(document.querySelectorAll('#timelineDashes .timeline-dash span'));
      const tlJobs = Array.from(document.querySelectorAll('#timelineJobs .timeline-job'));

      function sizeTimeline() {
        const vh = bookScroll.clientHeight || 600;
        tlSticky.style.height = `${vh}px`;
        tlEl.style.height = `${vh + TL_SPAN}px`;
      }

      function updateTimeline() {
        const top = tlEl.getBoundingClientRect().top - bookScroll.getBoundingClientRect().top;
        const p = Math.min(1, Math.max(0, -top / TL_SPAN));
        const yp = p * (TL_YEARS - 1), u = p * TL_YEARS;
        let k = 0;
        while (k < JOB_YEARS.length - 1 && u >= CUM[k + 1]) k++;
        const idx = Math.min(JOB_YEARS.length - 1, k + (u - CUM[k]) / JOB_YEARS[k]);
        tlJobs.forEach((li, j) => {
          const rel = j - idx, ar = Math.abs(rel);
          li.style.visibility = ar > 2.7 ? 'hidden' : 'visible';
          li.style.opacity = Math.max(0, 1 - ar * 0.5).toFixed(3);
          li.style.transform = `translateY(calc(-50% + ${(rel * 34).toFixed(1)}px)) rotateX(${(-rel * 24).toFixed(1)}deg) translateZ(90px)`;
          li.classList.toggle('is-active', ar < 0.5);
        });
        const cur = Math.round(yp);
        tlYears.forEach((li, y) => li.classList.toggle('is-current', y === cur));
        tlDashes.forEach((sp, i) => {
          const d = Math.abs(i / DASH_STEPS - yp);
          sp.style.transform = `scaleX(${(1 + 1.5 * Math.max(0, 1 - d / 1.1)).toFixed(2)})`;
          sp.style.opacity = (0.3 + 0.7 * Math.max(0, 1 - d / 3.5)).toFixed(2);
        });
      }

      let tlRaf = 0;
      bookScroll.addEventListener('scroll', () => {
        if (!tlRaf) tlRaf = requestAnimationFrame(() => { tlRaf = 0; updateTimeline(); });
      }, { passive: true });

      tlJobs.forEach((li) => {
        const x = EXPERIENCE[Number(li.dataset.i)];
        if (!x.projectId) return;
        const go = () => { const idx = PROJECTS.findIndex((p) => p.id === x.projectId); if (idx !== -1) openProject(idx); };
        li.addEventListener('click', go);
        li.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });

      $('learnMoreBtn').addEventListener('click', openAbout);
      peekingAboutTab.addEventListener('click', openAbout);
      $('closeAboutBtn').addEventListener('click', closeAbout);
      $('selectedWorkBtn').addEventListener('click', () => openProject(0));
      $('brandHomeBtn').addEventListener('click', () => { closeProject(); closeAbout(); closeContactPopover(); });

      /* ======================================================================
         CONTACT POPOVER + LIVE HELSINKI ANALOG CLOCK
         ====================================================================== */
      const popoverScrim = $('popoverScrim'), contactTriggerBtn = $('contactTriggerBtn');
      const views = { main: $('popoverMainView'), slots: $('popoverSlotView'), confirm: $('popoverConfirmView') };

      function setView(v) {
        Object.entries(views).forEach(([k, el]) => {
          const show = k === v;
          el.classList.toggle('hidden', !show);
          el.style.display = show ? 'flex' : '';
          el.classList.remove('view-enter');
          if (show) { void el.offsetWidth; el.classList.add('view-enter'); }
        });
      }
      function openContactPopover(v = 'main') {
        setView(v);
        popoverScrim.classList.add('is-open');
        contactPopover.classList.add('is-open');
        contactPopover.setAttribute('aria-hidden', 'false');
        contactTriggerBtn.setAttribute('aria-expanded', 'true');
        startClock();
      }
      function closeContactPopover() {
        popoverScrim.classList.remove('is-open');
        contactPopover.classList.remove('is-open');
        contactPopover.setAttribute('aria-hidden', 'true');
        contactTriggerBtn.setAttribute('aria-expanded', 'false');
        stopClock();
      }

      contactTriggerBtn.addEventListener('click', () => contactPopover.classList.contains('is-open') ? closeContactPopover() : openContactPopover('main'));
      $('closePopoverBtn').addEventListener('click', closeContactPopover);
      popoverScrim.addEventListener('click', closeContactPopover);
      $('openSlotBookingBtn').addEventListener('click', () => setView('slots'));
      $('backToClockBtn').addEventListener('click', () => setView('main'));
      $('doneSlotBtn').addEventListener('click', () => { closeContactPopover(); setTimeout(() => setView('main'), 300); });
      $('aboutBookBtn').addEventListener('click', () => openContactPopover('slots'));

      const pick = (attr, setter) => document.querySelectorAll(`[${attr}]`).forEach((btn) => btn.addEventListener('click', () => {
        setter(btn.getAttribute(attr));
        document.querySelectorAll(`[${attr}]`).forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
      }));
      pick('data-day', (v) => (selectedDay = v));
      pick('data-time', (v) => (selectedTime = v));

      $('inlineBookingForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = $('bookName').value.trim(), email = $('bookEmail').value.trim();
        $('confirmSummary').textContent = `Thanks ${name}. Your 30-min intro call is booked for ${selectedDay} at ${selectedTime} Helsinki time. Calendar invite sent to ${email}.`;
        setView('confirm');
      });

      // Clock face ticks
      let ticks = '';
      for (let i = 0; i < 60; i++) {
        const a = i * 6;
        if (i % 5 === 0) {
          const card = i % 15 === 0, h = card ? 14 : 11, w = card ? 5 : 4;
          ticks += `<rect x="${110 - w / 2}" y="12" width="${w}" height="${h}" rx="${w / 2}" fill="none" stroke="#9B9EA8" stroke-width="1.4" transform="rotate(${a} 110 110)"/>`;
        } else ticks += `<line x1="110" y1="14" x2="110" y2="20" stroke="#54565F" stroke-width="1.2" transform="rotate(${a} 110 110)"/>`;
      }
      $('clockTicks').innerHTML = ticks;

      const hourHand = $('hourHand'), minuteHand = $('minuteHand'), secondHand = $('secondHand'), statusMount = $('popoverStatusMount');
      const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Helsinki', hour: '2-digit', minute: '2-digit', second: '2-digit', weekday: 'short', hour12: false });

      function helsinki() {
        const parts = fmt.formatToParts(new Date());
        const get = (t) => parts.find((p) => p.type === t).value;
        return { h: Number(get('hour')) % 24, m: Number(get('minute')), s: Number(get('second')), wd: get('weekday') };
      }

      function updateStatus(t) {
        const weekday = !['Sat', 'Sun'].includes(t.wd);
        const open = weekday && t.h >= 9 && t.h < 17;
        let html;
        if (open) {
          html = `<span class="status-open-pill"><span class="status-dot"></span><span>Open</span></span><span style="color:var(--fog); font-size:13px;">Closes in ${Math.max(1, 17 - t.h)}h</span>`;
        } else {
          let days = 0;
          if (t.wd === 'Fri' && t.h >= 17) days = 3;
          else if (t.wd === 'Sat') days = 2;
          else if (t.wd === 'Sun') days = 1;
          else if (t.h >= 17) days = 1;
          const hrs = Math.max(1, Math.ceil(days * 24 + 9 - (t.h + t.m / 60)));
          html = `<span style="color:var(--lavender);">Closed</span><span style="color:var(--fog);">Opens in ${hrs} hour${hrs === 1 ? '' : 's'}</span>`;
        }
        if (statusMount.dataset.last !== html) { statusMount.dataset.last = html; statusMount.innerHTML = html; }
      }

      function tickSlow() {
        try {
          const t = helsinki();
          const label = `${String(t.h).padStart(2, '0')}:${String(t.m).padStart(2, '0')} Helsinki`;
          document.querySelectorAll('[data-helsinki-clock]').forEach((el) => { el.textContent = label; });
          updateStatus(t);
        } catch (err) {}
      }

      let clockRaf = null, base = null;
      function frame(now) {
        if (!base) base = { t: helsinki(), at: performance.now() };
        const elapsed = (now - base.at) / 1000;
        const secs = base.t.s + elapsed;
        const mins = base.t.m + secs / 60;
        const hrs = (base.t.h % 12) + mins / 60;
        hourHand.setAttribute('transform', `rotate(${hrs * 30} 110 110)`);
        minuteHand.setAttribute('transform', `rotate(${mins * 6} 110 110)`);
        secondHand.setAttribute('transform', `rotate(${(secs % 60) * 6} 110 110)`);
        if (elapsed > 30) base = null;
        clockRaf = requestAnimationFrame(frame);
      }
      function startClock() { if (clockRaf) return; base = null; clockRaf = requestAnimationFrame(frame); }
      function stopClock() { if (clockRaf) cancelAnimationFrame(clockRaf); clockRaf = null; }

      /* ======================================================================
         IFRAME-SAFE COPY EMAIL + HERO PARALLAX
         ====================================================================== */
      document.querySelectorAll('[data-copy-email]').forEach((btn) => btn.addEventListener('click', () => {
        const ta = document.createElement('textarea');
        ta.value = 'hi@maciej.co';
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:absolute;left:-9999px';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        const l = btn.querySelector('[data-copy-label]');
        if (l) { l.textContent = 'Copied ✓'; setTimeout(() => (l.textContent = 'Copy'), 1800); }
      }));

      const muralWrap = $('heroMuralWrap'), muralBlobs = $('desktopMuralBlobs');
      muralWrap.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 768 || reduceMotion) return;
        const r = muralWrap.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5, ny = (e.clientY - r.top) / r.height - 0.5;
        muralBlobs.style.transform = `translate(${nx * 24}px, ${ny * 14}px)`;
      });
      muralWrap.addEventListener('mouseleave', () => { muralBlobs.style.transform = 'translate(0,0)'; });

      /* ======================================================================
         BOOT & RESIZEOBSERVER
         ====================================================================== */
      let resizeRaf = 0;
      new ResizeObserver(() => {
        cancelAnimationFrame(resizeRaf);
        resizeRaf = requestAnimationFrame(() => {
          if (booted) folderNodes.forEach((n) => (n.sheet.style.transitionDelay = '0ms'));
          layout();
          if (aboutOverlay.classList.contains('is-open')) {
            renderAboutGeometry();
            sizeTimeline();
            updateTimeline();
          }
        });
      }).observe(document.body);

      tickSlow();
      setInterval(tickSlow, 1000);

      layout();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        folderNodes.forEach((n, i) => { n.sheet.style.transitionDelay = `${reduceMotion ? 0 : 250 + i * 90}ms`; });
        introStarted = true;
        layout();
        peekingAboutTab.classList.add('is-in');
        setTimeout(() => { booted = true; }, 1400);
      }));
    })();
  </script>
</body>
</html>