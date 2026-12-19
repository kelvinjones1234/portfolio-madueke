// Shared by proxy.ts and server actions. Uses Web Crypto only, so it runs in both runtimes.

export const SESSION_COOKIE = "admin_session";

const SESSION_MESSAGE = "portfolio-admin-session-v1";
const REVALIDATE_MESSAGE = "portfolio-revalidate-v1";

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

async function hmacHex(message: string): Promise<string | null> {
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
  return toHex(await crypto.subtle.sign("HMAC", key, enc.encode(message)));
}

/**
 * Session token = HMAC(ADMIN_PASSWORD, fixed message).
 * Stateless, so no session store is needed. Changing the password invalidates every session.
 */
export async function expectedSessionToken(): Promise<string | null> {
  return hmacHex(SESSION_MESSAGE);
}

/**
 * Shared secret for cross-environment cache invalidation (localhost -> live site).
 * Derived from ADMIN_PASSWORD, so both environments agree as long as the password matches.
 */
export async function revalidateToken(): Promise<string | null> {
  return hmacHex(REVALIDATE_MESSAGE);
}

export async function isValidSessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const expected = await expectedSessionToken();
  return expected !== null && safeEqual(token, expected);
}
