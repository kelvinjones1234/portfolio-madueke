import { promises as fs } from "node:fs";
import path from "node:path";
import type { ExperienceEntry, PortfolioProject } from "@/data/portfolio";

// Server-only: reads and writes the JSON the site is built from.

export interface SiteBrand {
  name: string;
  shortName: string;
  monogram: string;
  pronunciation: string;
  role: string;
  subtitle: string;
  city: string;
  location: string;
  timezone: string;
  timezoneLabel: string;
  studioHours: { openHour: number; closeHour: number };
  email: string;
  socialUrl: string;
  socialLabel: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  shortBio: string;
  availabilityTitle: string;
  availabilitySubtitle: string;
  rateLine1: string;
  rateLine2: string;
  engagementTerms: string;
  bioParagraphs: string[];
}

export interface SiteContent {
  brand: SiteBrand;
  projects: PortfolioProject[];
  experience: ExperienceEntry[];
  jobYearsSpan: number[];
}

const CONTENT_PATH = path.join(process.cwd(), "src", "data", "content.json");
export const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

export async function readContent(): Promise<SiteContent> {
  const raw = await fs.readFile(CONTENT_PATH, "utf8");
  return JSON.parse(raw) as SiteContent;
}

export async function writeContent(content: SiteContent): Promise<void> {
  // Write to a temp file, then rename, so a crash never leaves a half-written file.
  const tmp = `${CONTENT_PATH}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(content, null, 2) + "\n", "utf8");
  await fs.rename(tmp, CONTENT_PATH);
}
