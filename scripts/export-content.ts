// Writes the database content to src/data/published.json, which the public site
// imports at build time. Runs before `next build`. A failure stops the build, so stale
// content is never shipped silently. Set SKIP_CONTENT_EXPORT=1 to keep the existing snapshot.
import "dotenv/config";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const OUT = path.join(process.cwd(), "src", "data", "published.json");

async function main() {
  if (process.env.SKIP_CONTENT_EXPORT === "1") {
    console.warn("content:export skipped (SKIP_CONTENT_EXPORT=1), keeping published.json.");
    process.exit(0);
  }
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set. Add it to .env, or set SKIP_CONTENT_EXPORT=1.");
  }

  const { readContent } = await import("../src/lib/contentStore");
  const content = await readContent();
  await writeFile(OUT, JSON.stringify(content, null, 2) + "\n", "utf8");
  console.log(
    `Exported ${content.projects.length} projects and ${content.experience.length} experience entries.`,
  );
  process.exit(0);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
