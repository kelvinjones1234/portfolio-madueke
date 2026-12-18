export const DESKTOP = {
  safeGap: 28,
  minStepY: 88,
  bottomVisibleHeight: 64,
  dockGap: 2,
  openTop: 3,
} as const;
export const MOBILE = {
  safeGap: 20,
  minStepY: 58,
  bottomVisibleHeight: 52,
  topStep: 44,
  bottomBase: 36,
  bottomStep: 44,
  bottomStepTight: 40,
} as const;

export const PEEKING_TAB_OFFSET_Y = 12;
export const HIDDEN_CARD_OFFSET_Y = 120;
export const DESKTOP_TAB_HEIGHT = 52;
export const MOBILE_TAB_HEIGHT = 48;

export const DESKTOP_SLANT_L = 28;
export const DESKTOP_SLANT_R = 18;
export const MOBILE_SLANT_L = 24;
export const MOBILE_SLANT_R = 16;

export const TAB_RADII = { rOut: 12, rC: 13, rTop: 11 } as const;
export const LABEL_PAD = 28;
export const MOBILE_TAB_EXTRA = 34;

export interface TabSlopes {
  h: number;
  sl: number;
  sr: number;
  uxl: number;
  uyl: number;
  uxr: number;
  uyr: number;
}

export interface FolderSvgMetrics {
  d: string;
  viewBox: string;
  width: number;
  height: number;
}

export interface TabGeometry {
  left: number;
  width: number;
}

export interface FolderTransformResult {
  y: number;
  tilt: number;
  perspective: number;
  bodyHeight: number;
  transform: string;
  isHiddenInHome: boolean;
  visibleCount: number;
}

export interface HomeStackLayout {
  stackTop: number;
  bottomAnchorY: number;
  availableSpan: number;
  visibleCount: number;
  stepY: number;
}

/**
 * Computes the strict hard floor for the top of the folder stack below `.hero-bio`.
 */
export function computeStackTop(heroBottom: number, desktop: boolean): number {
  const safeGap = desktop ? DESKTOP.safeGap : MOBILE.safeGap;
  return Math.ceil(heroBottom + safeGap);
}

/**
 * Computes the Home state vertical distribution between `stackTop` and `bottomAnchorY`,
 * enforcing `minStepY` and hiding overflow cards when viewport height is too short.
 */
export function computeHomeStackLayout(params: {
  count: number;
  viewportHeight: number;
  desktop: boolean;
  heroBottom: number | null;
}): HomeStackLayout {
  const { count, viewportHeight, desktop, heroBottom } = params;
  const config = desktop ? DESKTOP : MOBILE;
  const minStepY = config.minStepY;
  const bottomAnchorY = Math.max(0, viewportHeight - config.bottomVisibleHeight);
  const stackTop =
    heroBottom !== null
      ? computeStackTop(heroBottom, desktop)
      : Math.ceil(viewportHeight * 0.45);

  const availableSpan = Math.max(0, bottomAnchorY - stackTop);
  if (count <= 0) {
    return {
      stackTop,
      bottomAnchorY,
      availableSpan,
      visibleCount: 0,
      stepY: 0,
    };
  }

  const visibleCount = Math.min(
    count,
    Math.max(2, Math.floor(availableSpan / minStepY) + 1)
  );

  let stepY = 0;
  if (visibleCount > 1) {
    const gaps = visibleCount - 1;
    const evenStep = availableSpan / gaps;
    stepY =
      visibleCount === count && availableSpan >= gaps * minStepY
        ? Math.max(minStepY, evenStep)
        : evenStep;
  }

  return {
    stackTop,
    bottomAnchorY,
    availableSpan,
    visibleCount,
    stepY,
  };
}

/**
 * Exact unit vectors along the left (rising) and right (falling) tab diagonals.
 */
export function computeTabSlopes(
  desktop: boolean,
  overrides?: { h?: number; sl?: number; sr?: number }
): TabSlopes {
  const h = overrides?.h ?? (desktop ? DESKTOP_TAB_HEIGHT : MOBILE_TAB_HEIGHT);
  const sl = overrides?.sl ?? (desktop ? DESKTOP_SLANT_L : MOBILE_SLANT_L);
  const sr = overrides?.sr ?? (desktop ? DESKTOP_SLANT_R : MOBILE_SLANT_R);
  const lenL = Math.hypot(sl, h);
  const lenR = Math.hypot(sr, h);
  return {
    h,
    sl,
    sr,
    uxl: sl / lenL,
    uyl: -h / lenL,
    uxr: sr / lenR,
    uyr: h / lenR,
  };
}

export function supportsClipPathShape(): boolean {
  return (
    typeof CSS !== "undefined" &&
    typeof CSS.supports === "function" &&
    CSS.supports("clip-path", "shape(from 0 0, line to 1px 1px)")
  );
}

/**
 * SVG path() fallback mirroring the CSS clip-path: shape() point for point.
 */
export function buildTabClipPath(params: {
  cardWidth: number;
  cardHeight: number;
  tabLeft: number;
  tabWidth: number;
  slopes: TabSlopes;
  inset: number;
  rOut?: number;
  rC?: number;
  rTop?: number;
}): string {
  const {
    cardWidth: W,
    cardHeight: H,
    tabLeft: left,
    tabWidth: width,
    slopes: { h, sl, sr, uxl, uyl, uxr, uyr },
    inset,
    rOut: rO = TAB_RADII.rOut,
    rC = TAB_RADII.rC,
    rTop: rT = TAB_RADII.rTop,
  } = params;

  const x0 = inset;
  const x1 = W - inset;
  const yt = inset;
  const yb = h + inset;
  const yB = H - inset;
  const tl = left + inset;
  const tr = left + width - inset;

  const n = (v: number) => Math.round(v * 100) / 100;
  const P = (x: number, y: number) => `${n(x)} ${n(y)}`;
  return [
    `M ${P(x0, yB)}`,
    `L ${P(x0, yb + rO)}`,
    `Q ${P(x0, yb)} ${P(x0 + rO, yb)}`,
    `L ${P(tl - rC, yb)}`,
    `Q ${P(tl, yb)} ${P(tl + uxl * rC, yb + uyl * rC)}`,
    `L ${P(tl + sl - uxl * rT, yt - uyl * rT)}`,
    `Q ${P(tl + sl, yt)} ${P(tl + sl + rT, yt)}`,
    `L ${P(tr - sr - rT, yt)}`,
    `Q ${P(tr - sr, yt)} ${P(tr - sr + uxr * rT, yt + uyr * rT)}`,
    `L ${P(tr - uxr * rC, yb - uyr * rC)}`,
    `Q ${P(tr, yb)} ${P(tr + rC, yb)}`,
    `L ${P(x1 - rO, yb)}`,
    `Q ${P(x1, yb)} ${P(x1, yb + rO)}`,
    `L ${P(x1, yB)}`,
    "Z",
  ].join(" ");
}

/**
 * Computes G1 tangent-continuous die-cut folder SVG paths (used by AboutBook).
 */
export function buildFolderSvgGeometry(
  viewportWidth: number,
  viewportHeight: number,
  tabLeft: number,
  tabWidth: number,
  desktop: boolean,
  tabHeightOverride?: number
): FolderSvgMetrics {
  const tabH = tabHeightOverride ?? (desktop ? DESKTOP_TAB_HEIGHT : MOBILE_TAB_HEIGHT);
  const slantL = desktop ? DESKTOP_SLANT_L : MOBILE_SLANT_L;
  const slantR = desktop ? DESKTOP_SLANT_R : MOBILE_SLANT_R;

  const w = Math.max(120, Math.round(viewportWidth));
  const h = Math.max(tabH + 40, Math.round(viewportHeight));

  const { rOut, rC, rTop } = TAB_RADII;
  const y0 = 0.5;
  const yb = tabH;
  const dy = yb - y0;

  const tx = Math.max(rOut + rC + 2, Math.round(tabLeft));
  const tw = Math.max(96, Math.min(Math.round(tabWidth), w - tx - rOut - rC - 2));
  const te = tx + tw;

  const lenL = Math.hypot(slantL, dy);
  const uxL = slantL / lenL;
  const uyL = -dy / lenL;

  const lenR = Math.hypot(slantR, dy);
  const uxR = slantR / lenR;
  const uyR = dy / lenR;

  const lBotX = (tx + uxL * rC).toFixed(2);
  const lBotY = (yb + uyL * rC).toFixed(2);
  const lTopX = (tx + slantL - uxL * rTop).toFixed(2);
  const lTopY = (y0 - uyL * rTop).toFixed(2);
  const rTopX = (te - slantR + uxR * rTop).toFixed(2);
  const rTopY = (y0 + uyR * rTop).toFixed(2);
  const rBotX = (te - uxR * rC).toFixed(2);
  const rBotY = (yb - uyR * rC).toFixed(2);

  const d = [
    `M 0.5 ${h}`,
    `L 0.5 ${yb + rOut}`,
    `Q 0.5 ${yb} ${0.5 + rOut} ${yb}`,
    `L ${tx - rC} ${yb}`,
    `Q ${tx} ${yb} ${lBotX} ${lBotY}`,
    `L ${lTopX} ${lTopY}`,
    `Q ${tx + slantL} ${y0} ${tx + slantL + rTop} ${y0}`,
    `L ${te - slantR - rTop} ${y0}`,
    `Q ${te - slantR} ${y0} ${rTopX} ${rTopY}`,
    `L ${rBotX} ${rBotY}`,
    `Q ${te} ${yb} ${te + rC} ${yb}`,
    `L ${w - 0.5 - rOut} ${yb}`,
    `Q ${w - 0.5} ${yb} ${w - 0.5} ${yb + rOut}`,
    `L ${w - 0.5} ${h}`,
  ].join(" ");

  return {
    d,
    viewBox: `0 0 ${w} ${h}`,
    width: w,
    height: h,
  };
}

/**
 * Desktop: tabs lap each other left -> right, sized by measured label weight.
 * Mobile: one column. Clamped so both concave fillets clear the card corners.
 */
export function computeTabGeometries(
  containerWidth: number,
  weights: number[],
  desktop: boolean,
  reach = TAB_RADII.rOut + TAB_RADII.rC + 2
): TabGeometry[] {
  const count = weights.length;
  if (count === 0) return [];

  let boxes: TabGeometry[];
  if (desktop) {
    const leftBound = Math.max(40, Math.round(containerWidth * 0.032));
    const usable = Math.max(540, containerWidth - 78 - leftBound);
    const overlapRatio = 0.16;
    const total = weights.reduce((sum, w) => sum + w, 0) || count;
    const scale = usable / (total * (1 + overlapRatio / Math.max(1, count)));

    let cursor = leftBound;
    boxes = weights.map((w) => {
      const step = w * scale;
      const overlap = Math.min(26, Math.round(step * overlapRatio));
      const box = { left: Math.round(cursor), width: Math.round(step + overlap) };
      cursor += step;
      return box;
    });
  } else {
    const maxW = Math.max(120, containerWidth - 54);
    boxes = weights.map((w) => ({
      left: 48,
      width: Math.min(maxW, w + MOBILE_TAB_EXTRA),
    }));
  }

  return boxes.map(({ left, width }) => {
    const tx = Math.max(reach, left);
    return {
      left: tx,
      width: Math.max(96, Math.min(width, containerWidth - tx - reach)),
    };
  });
}

/**
 * Computes exact Y position, 3D rotateX slant, and body height for folder index `i`.
 */
export function computeFolderTransform(params: {
  index: number;
  count: number;
  activeIndex: number | null;
  hoveredIndex: number | null;
  viewportHeight: number;
  desktop: boolean;
  introStarted: boolean;
  heroBottom?: number | null;
  tabHeightOverride?: number;
}): FolderTransformResult {
  const {
    index,
    count,
    activeIndex,
    hoveredIndex,
    viewportHeight,
    desktop,
    introStarted,
    heroBottom,
    tabHeightOverride,
  } = params;

  const tabH = tabHeightOverride ?? (desktop ? DESKTOP_TAB_HEIGHT : MOBILE_TAB_HEIGHT);
  const desktopBottomDock = tabH + DESKTOP.dockGap;
  const perspective = desktop ? 1200 : 820;
  const isOpen = activeIndex !== null;
  const isActive = activeIndex === index;
  const isHovered = hoveredIndex === index && !isActive;

  const homeLayout = computeHomeStackLayout({
    count,
    viewportHeight,
    desktop,
    heroBottom: heroBottom ?? null,
  });

  let y = 0;
  let tilt = 0;
  let isHiddenInHome = false;

  if (!isOpen) {
    if (index >= homeLayout.visibleCount) {
      isHiddenInHome = true;
      y = viewportHeight + HIDDEN_CARD_OFFSET_Y;
      tilt = desktop ? -15 : -20;
    } else {
      y = Math.round(homeLayout.stackTop + index * homeLayout.stepY);
      if (isHovered) {
        y -= 10;
        tilt = desktop ? -9 : -12;
      } else {
        tilt = desktop ? -15 : -20;
      }
    }
  } else if (desktop) {
    if (index <= activeIndex) {
      y = DESKTOP.openTop;
    } else {
      y = viewportHeight - desktopBottomDock - (isHovered ? 4 : 0);
    }
    tilt = 0;
  } else if (index <= activeIndex) {
    y = index * MOBILE.topStep;
    tilt = 0;
  } else {
    const below = count - 1 - activeIndex;
    const step = below >= 4 ? MOBILE.bottomStepTight : MOBILE.bottomStep;
    y = viewportHeight - (MOBILE.bottomBase + (count - 1 - index) * step);
    tilt = 0;
  }

  let bodyHeight = Math.max(160, viewportHeight - tabH);
  if (isActive) {
    if (desktop) {
      bodyHeight = Math.max(
        180,
        viewportHeight - tabH - DESKTOP.openTop - (index < count - 1 ? desktopBottomDock : 0)
      );
    } else {
      const below = count - 1 - index;
      const step = below >= 4 ? MOBILE.bottomStepTight : MOBILE.bottomStep;
      const firstBelow =
        index < count - 1
          ? viewportHeight - (MOBILE.bottomBase + (count - 1 - (index + 1)) * step)
          : viewportHeight;
      bodyHeight = Math.max(180, firstBelow - (index * MOBILE.topStep + tabH));
    }
  }

  const targetY = introStarted ? y : viewportHeight + 80;
  const transform = `translate3d(0, ${targetY}px, 0) perspective(${perspective}px) rotateX(${tilt}deg)`;

  return {
    y,
    tilt,
    perspective,
    bodyHeight,
    transform,
    isHiddenInHome,
    visibleCount: homeLayout.visibleCount,
  };
}
