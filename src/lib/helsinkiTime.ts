import { BRAND } from "@/data/portfolio";

export interface HelsinkiParts {
  hour: number;
  minute: number;
  second: number;
  weekday: string;
  clockLabel: string;
  isOpen: boolean;
  statusDetail: string;
}

export function formatTimezoneLabel(timezone: string, city: string): string {
  if (timezone === "Africa/Lagos") return "WAT";
  return city;
}

export const CLOCK_TIMEZONE_LABEL = formatTimezoneLabel(BRAND.timezone, BRAND.city);

export interface StudioTimeConfig {
  timezone: string;
  city: string;
  studioHours: { openHour: number; closeHour: number };
}

export function getStudioTime(config: StudioTimeConfig = BRAND): HelsinkiParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: config.timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    weekday: "short",
    hour12: false,
  });

  const parts = formatter.formatToParts(new Date());
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "00";

  const hour = Number(pick("hour")) % 24;
  const minute = Number(pick("minute"));
  const second = Number(pick("second"));
  const weekday = pick("weekday");

  const isWeekday = weekday !== "Sat" && weekday !== "Sun";
  const isOpen =
    isWeekday && hour >= config.studioHours.openHour && hour < config.studioHours.closeHour;

  let statusDetail: string;
  if (isOpen) {
    statusDetail = "Open round the clock";
  } else {
    let days = 0;
    if (weekday === "Fri" && hour >= config.studioHours.closeHour) days = 3;
    else if (weekday === "Sat") days = 2;
    else if (weekday === "Sun") days = 1;
    else if (hour >= config.studioHours.closeHour) days = 1;

    const hrs = Math.max(
      1,
      Math.ceil(days * 24 + config.studioHours.openHour - (hour + minute / 60)),
    );
    statusDetail = `Opens in ${hrs} hour${hrs === 1 ? "" : "s"}`;
  }

  const tzLabel = formatTimezoneLabel(config.timezone, config.city);
  return {
    hour,
    minute,
    second,
    weekday,
    clockLabel: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${tzLabel}`,
    isOpen,
    statusDetail,
  };
}

export function getHelsinkiTime(): HelsinkiParts {
  return getStudioTime(BRAND);
}

export async function copyToClipboard(value: string): Promise<boolean> {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fallback below
    }
  }

  if (typeof document !== "undefined") {
    const ta = document.createElement("textarea");
    ta.value = value;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:absolute;left:-9999px";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch {
      document.body.removeChild(ta);
    }
  }

  return false;
}
