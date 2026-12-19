import { revalidatePath, revalidateTag } from "next/cache";
import { revalidateToken, safeEqual } from "@/lib/adminAuth";
import { PORTFOLIO_CACHE_TAG } from "@/lib/portfolioData";

// Called by another environment's admin (e.g. localhost) right after it saves to the shared
// database, so this deployment drops its cached copy and serves fresh data on the next visit.
export async function POST(request: Request) {
  const expected = await revalidateToken();
  const given = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "") ?? "";
  if (!expected || !safeEqual(given, expected)) {
    return Response.json({ ok: false, message: "Unauthorized" }, { status: 401 });
  }

  // expire: 0 -> no stale copy is served; the very next visit re-reads the database.
  revalidateTag(PORTFOLIO_CACHE_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  return Response.json({ ok: true, at: new Date().toISOString() });
}
