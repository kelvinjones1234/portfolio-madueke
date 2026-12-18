// Loads src/data/content.json into Postgres. Safe to re-run: it replaces the content set.
import "dotenv/config";
import { readFile } from "node:fs/promises";
import path from "node:path";
import type { SiteContent } from "../src/lib/contentStore";

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set. Add it to .env first.");
  }

  const raw = await readFile(path.join(process.cwd(), "src", "data", "content.json"), "utf8");
  const content = JSON.parse(raw) as SiteContent;
  if (content.jobYearsSpan.length !== content.experience.length) {
    throw new Error("content.json: jobYearsSpan must match experience length.");
  }

  const { writeContent } = await import("../src/lib/contentStore");
  await writeContent(content);
  console.log(
    `Seeded ${content.projects.length} projects and ${content.experience.length} experience entries.`,
  );
  process.exit(0);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
