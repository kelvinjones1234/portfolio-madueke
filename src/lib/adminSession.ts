import { cookies } from "next/headers";
import { SESSION_COOKIE, isValidSessionToken } from "@/lib/adminAuth";

/**
 * Server actions are reachable by direct POST, so every one checks the session again.
 * proxy.ts is the first gate, this is the second.
 */
export async function requireAdmin(): Promise<void> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!(await isValidSessionToken(token))) {
    throw new Error("Not signed in.");
  }
}
