"use client";

/**
 * Lightweight cross-tab signal used after an admin save so an already-open
 * portfolio tab refreshes its server components immediately (no manual reload).
 * Polling in PortfolioShell covers tabs on other origins/devices.
 */

const CHANNEL_NAME = "portfolio-content-updates";
const STORAGE_KEY = "portfolio-content-updated-at";

export function broadcastContentUpdate() {
  const payload = { type: "content-updated", at: Date.now() };

  try {
    if (typeof BroadcastChannel !== "undefined") {
      const channel = new BroadcastChannel(CHANNEL_NAME);
      channel.postMessage(payload);
      channel.close();
    }
  } catch {
    // BroadcastChannel can be unavailable in some private browsing modes.
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, String(payload.at));
  } catch {
    // Storage may be blocked; BroadcastChannel/polling still work.
  }
}

export function subscribeContentUpdates(onUpdate: () => void): () => void {
  let channel: BroadcastChannel | null = null;

  try {
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel(CHANNEL_NAME);
      channel.addEventListener("message", (event) => {
        if (event.data?.type === "content-updated") onUpdate();
      });
    }
  } catch {
    channel = null;
  }

  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) onUpdate();
  };
  window.addEventListener("storage", onStorage);

  return () => {
    window.removeEventListener("storage", onStorage);
    channel?.close();
  };
}
