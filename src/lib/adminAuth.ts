// Shared by proxy.ts and server actions. Uses Web Crypto only, so it runs in both runtimes.

export const SESSION_COOKIE = "admin_session";

const SESSION_MESSAGE = "portfolio-admin-session-v1";

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer), (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Constant-time string comparison. */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function adminPassword(): string | null {
  const pw = process.env.ADMIN_PASSWORD;
  return pw && pw.length > 0 ? pw : null;
}

/**
 * Session token = HMAC(ADMIN_PASSWORD, fixed message).
 * Stateless, so no session store is needed. Changing the password invalidates every session.
 */
export async function expectedSessionToken(): Promise<string | null> {
  const pw = adminPassword();
  if (!pw) return null;
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(pw),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(SESSION_MESSAGE));
  return toHex(sig);
}

export async function isValidSessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const expected = await expectedSessionToken();
  return expected !== null && safeEqual(token, expected);
}
