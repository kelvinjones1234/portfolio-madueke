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

const helsinkiFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: BRAND.timezone,
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  weekday: "short",
  hour12: false,
});

export function getHelsinkiTime(): HelsinkiParts {
  const parts = helsinkiFormatter.formatToParts(new Date());
  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? "00";

  const hour = Number(pick("hour")) % 24;
  const minute = Number(pick("minute"));
  const second = Number(pick("second"));
  const weekday = pick("weekday");

  const isWeekday = weekday !== "Sat" && weekday !== "Sun";
  const isOpen =
    isWeekday && hour >= BRAND.studioHours.openHour && hour < BRAND.studioHours.closeHour;

  let statusDetail: string;
  if (isOpen) {
    const remaining = Math.max(1, BRAND.studioHours.closeHour - hour);
    statusDetail = `Closes in ${remaining}h`;
  } else {
    let days = 0;
    if (weekday === "Fri" && hour >= BRAND.studioHours.closeHour) days = 3;
    else if (weekday === "Sat") days = 2;
    else if (weekday === "Sun") days = 1;
    else if (hour >= BRAND.studioHours.closeHour) days = 1;

    const hrs = Math.max(
      1,
      Math.ceil(days * 24 + BRAND.studioHours.openHour - (hour + minute / 60))
    );
    statusDetail = `Opens in ${hrs} hour${hrs === 1 ? "" : "s"}`;
  }

  return {
    hour,
    minute,
    second,
    weekday,
    clockLabel: `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")} ${BRAND.city}`,
    isOpen,
    statusDetail,
  };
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
