export const DESKTOP_CLOSED_START_RATIO = 0.68;
export const MOBILE_CLOSED_START_RATIO = 0.58;
export const DESKTOP_TAB_HEIGHT = 52;
export const MOBILE_TAB_HEIGHT = 48;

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
}

/**
 * Computes G1 tangent-continuous die-cut folder SVG paths so rounded fillets
 * meet the steeper left and right diagonal tab slopes without kinks or stretching.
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
  const slantL = desktop ? 28 : 24;
  const slantR = desktop ? 18 : 16;

  const w = Math.max(120, Math.round(viewportWidth));
  const h = Math.max(tabH + 40, Math.round(viewportHeight));

  const rOut = 12;
  const rC = 13;
  const rTop = 11;
  const y0 = 0.5;
  const yb = tabH;
  const dy = yb - y0;

  const tx = Math.max(rOut + rC + 2, Math.round(tabLeft));
  const tw = Math.max(96, Math.min(Math.round(tabWidth), w - tx - rOut - rC - 2));
  const te = tx + tw;

  // Exact unit vectors along left (up-right) and right (down-right) tab diagonals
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
 * Computes desktop horizontal tab lapping (~32% overlap) or mobile vertical stacking widths.
 */
export function computeTabGeometries(
  viewportWidth: number,
  mobileTabWidths: number[],
  desktop: boolean
): TabGeometry[] {
  const count = mobileTabWidths.length;
  if (desktop) {
    const leftBound = Math.max(40, Math.round(viewportWidth * 0.032));
    const rightBound = viewportWidth - 78;
    const usable = Math.max(540, rightBound - leftBound);
    const totalWeight = mobileTabWidths.reduce((sum, w) => sum + w, 0);
    const overlapRatio = 0.16;
    const scale = usable / (totalWeight * (1 + overlapRatio / Math.max(1, count)));

    let cursor = leftBound;
    return mobileTabWidths.map((w) => {
      const step = w * scale;
      const overlap = Math.min(26, Math.round(step * overlapRatio));
      const left = Math.round(cursor);
      const width = Math.round(step + overlap);
      cursor += step;
      return { left, width };
    });
  }

  const maxMobileW = Math.max(120, viewportWidth - 54);
  return mobileTabWidths.map((mobileTabW) => ({
    left: 48,
    width: Math.min(maxMobileW, mobileTabW + 34),
  }));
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
  closedStartMinY?: number | null;
}): FolderTransformResult {
  const {
    index,
    count,
    activeIndex,
    hoveredIndex,
    viewportHeight,
    desktop,
    introStarted,
    closedStartMinY,
  } = params;

  const tabH = desktop ? DESKTOP_TAB_HEIGHT : MOBILE_TAB_HEIGHT;
  const desktopBottomDock = tabH + 2;
  const mobileTopStep = 44;
  const mobileBottomBase = 36;
  const perspective = desktop ? 1200 : 820;
  const isOpen = activeIndex !== null;
  const isActive = activeIndex === index;
  const isHovered = hoveredIndex === index && !isActive;

  let y = 0;
  let tilt = 0;

  if (!isOpen) {
    const defaultStartY = Math.round(
      viewportHeight * (desktop ? DESKTOP_CLOSED_START_RATIO : MOBILE_CLOSED_START_RATIO)
    );
    const startY =
      closedStartMinY != null
        ? Math.max(defaultStartY, desktop ? closedStartMinY : closedStartMinY + 24)
        : defaultStartY;
    const step = desktop ? 60 : 58;
    y = Math.round(startY + index * step);
    if (isHovered) {
      y -= 10;
      tilt = desktop ? -9 : -12;
    } else {
      tilt = desktop ? -15 : -20;
    }
  } else if (desktop) {
    if (index <= activeIndex) {
      y = 3;
    } else {
      y = viewportHeight - desktopBottomDock - (isHovered ? 4 : 0);
    }
    tilt = 0;
  } else if (index <= activeIndex) {
    y = index * mobileTopStep;
    tilt = 0;
  } else {
    const belowCount = count - 1 - activeIndex;
    const step = belowCount >= 4 ? 40 : 44;
    y = viewportHeight - (mobileBottomBase + (count - 1 - index) * step);
    tilt = 0;
  }

  let bodyHeight = Math.max(160, viewportHeight - tabH);
  if (isActive) {
    if (desktop) {
      bodyHeight = Math.max(
        180,
        viewportHeight - tabH - 3 - (index < count - 1 ? desktopBottomDock : 0)
      );
    } else {
      const belowCount = count - 1 - index;
      const step = belowCount >= 4 ? 40 : 44;
      const firstBelowY =
        index < count - 1
          ? viewportHeight - (mobileBottomBase + (count - 1 - (index + 1)) * step)
          : viewportHeight;
      bodyHeight = Math.max(180, firstBelowY - (index * mobileTopStep + tabH));
    }
  }

  const targetY = introStarted ? y : viewportHeight + 80;
  const transform = `translate3d(0, ${targetY}px, 0) perspective(${perspective}px) rotateX(${tilt}deg)`;

  return { y, tilt, perspective, bodyHeight, transform };
}
