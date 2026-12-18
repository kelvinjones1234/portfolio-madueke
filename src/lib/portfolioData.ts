import { cacheLife, cacheTag } from "next/cache";
import publishedFallback from "@/data/published.json";
import { readContent, type SiteContent } from "@/lib/contentStore";

export const PORTFOLIO_CACHE_TAG = "portfolio-content";

/**
 * Cached database read for the public site.
 * Invalidated immediately by admin mutations via updateTag("portfolio-content").
 * Falls back to published.json if the database is unavailable or unseeded.
 */
export async function getPublishedContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife("max");

  try {
    return await readContent();
  } catch {
    return publishedFallback as SiteContent;
  }
}
