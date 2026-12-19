import { cacheLife, cacheTag } from "next/cache";
import publishedFallback from "@/data/published.json";
import { readContent, type SiteContent } from "@/lib/contentStore";

export const PORTFOLIO_CACHE_TAG = "portfolio-content";

/**
 * Cached database read for the public site.
 * - Edits made in the live admin invalidate instantly via updateTag("portfolio-content").
 * - Edits made anywhere else (e.g. from localhost against the same database) can't send that
 *   signal to the deployed server, so the cache also self-refreshes: after `revalidate`
 *   seconds the next visit triggers a background re-read, and the visit after that
 *   shows the new content. No redeploy needed.
 * Falls back to published.json if the database is unavailable or unseeded.
 */
export async function getPublishedContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife({ stale: 300, revalidate: 30, expire: 86400 });

  try {
    return await readContent();
  } catch (error) {
    // Don't fail silently: this is the signal that the live site can't reach the database
    // and is showing the (stale) build-time snapshot instead. Visible in Vercel → Logs.
    console.error("[portfolio] Database read failed, serving published.json fallback:", error);
    return publishedFallback as SiteContent;
  }
}
