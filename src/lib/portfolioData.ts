import { createHash } from "node:crypto";
import { cacheLife, cacheTag } from "next/cache";
import publishedFallback from "@/data/published.json";
import { readContent, type SiteContent } from "@/lib/contentStore";

export const PORTFOLIO_CACHE_TAG = "portfolio-content";

/** Short fingerprint of the published content, used by open pages to detect changes. */
export function contentVersion(content: SiteContent): string {
  return createHash("sha256").update(JSON.stringify(content)).digest("hex").slice(0, 16);
}

/**
 * Cached until the data actually changes:
 * - Saving in the admin invalidates it (updateTag("portfolio-content")).
 * - If the save happened in another environment (e.g. localhost, same database), that admin
 *   also pings this deployment's /api/revalidate (see notifyRemoteSites in admin/actions).
 * It throws on database errors on purpose: a failed read is never cached.
 */
async function readCachedContent(): Promise<SiteContent> {
  "use cache";
  cacheTag(PORTFOLIO_CACHE_TAG);
  cacheLife("max");
  return readContent();
}

/** Falls back to published.json (uncached, retried next time) if the database is unreachable. */
export async function getPublishedContent(): Promise<SiteContent> {
  try {
    return await readCachedContent();
  } catch (error) {
    // Visible in Vercel → Logs: the live site can't reach the database.
    console.error("[portfolio] Database read failed, serving published.json fallback:", error);
    const fallback = publishedFallback as typeof publishedFallback & {
      education?: SiteContent["education"];
      skillGroups?: SiteContent["skillGroups"];
    };
    return {
      ...fallback,
      education: fallback.education ?? [],
      skillGroups: fallback.skillGroups ?? [],
    } as SiteContent;
  }
}
