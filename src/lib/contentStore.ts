import path from "node:path";
import type { Prisma } from "../../generated/prisma/client";
import type {
  EducationEntry,
  ExperienceEntry,
  PortfolioProject,
  ProjectId,
  ProjectSlide,
  SkillGroup,
} from "@/data/portfolio";
import { prisma } from "@/lib/db";

// Server-only: reads and writes portfolio content in Postgres via Prisma.

export interface SiteBrand {
  name: string;
  shortName: string;
  monogram: string;
  /** Admin-uploaded About portrait (e.g. /uploads/...). Empty/absent = built-in artwork. */
  portraitUrl?: string;
  pronunciation: string;
  role: string;
  subtitle: string;
  city: string;
  location: string;
  timezone: string;
  timezoneLabel: string;
  studioHours: { openHour: number; closeHour: number };
  email: string;
  /** WhatsApp number in international format (digits only); empty/absent hides the CTA. */
  whatsappNumber?: string;
  /** Admin-uploaded portfolio PDF. Empty/absent hides the download button. */
  portfolioUrl?: string;
  socialUrl: string;
  socialLabel: string;
  heroHeadlineLine1: string;
  heroHeadlineLine2: string;
  shortBio: string;
  availabilityTitle: string;
  availabilitySubtitle: string;
  /** Optional override for the live Open/Closed status in the contact card. */
  contactStatusMessage?: string;
  rateLine1: string;
  rateLine2: string;
  engagementTerms: string;
  bioParagraphs: string[];
}

export interface SiteContent {
  brand: SiteBrand;
  projects: PortfolioProject[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
  skillGroups: SkillGroup[];
  jobYearsSpan: number[];
}

// Uploaded files stay on disk; only their listing is served from public/uploads.
export const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

const SETTINGS_ID = 1;

function normalizeSlides(raw: unknown): ProjectSlide[] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is ProjectSlide =>
      Boolean(item) &&
      typeof item === "object" &&
      typeof (item as ProjectSlide).url === "string" &&
      (item as ProjectSlide).url.length > 0,
  );
}

function normalizeCollaborators(raw: unknown): PortfolioProject["collaborators"] {
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (item): item is PortfolioProject["collaborators"][number] =>
      Boolean(item) &&
      typeof item === "object" &&
      typeof (item as { label?: unknown }).label === "string" &&
      typeof (item as { href?: unknown }).href === "string" &&
      (item as { label: string }).label.trim().length > 0 &&
      (item as { href: string }).href.trim().length > 0,
  );
}

export async function readContent(): Promise<SiteContent> {
  const [settings, projectRows, experienceRows, educationRows, skillRows] = await Promise.all([
    prisma.siteSettings.findUnique({ where: { id: SETTINGS_ID } }),
    prisma.project.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.experienceEntry.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.educationEntry.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.skillGroup.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  if (!settings) {
    throw new Error("No portfolio content in the database. Run `npm run db:seed`.");
  }

  const projects: PortfolioProject[] = projectRows.map((p) => ({
    id: p.id as ProjectId,
    name: p.name,
    italic: p.italic,
    bg: p.bg,
    bd: p.bd,
    mobileTabW: p.mobileTabW,
    scope: p.scope,
    position: p.position,
    time: p.time,
    tags: p.tags,
    links: p.links as unknown as PortfolioProject["links"],
    collaborators: normalizeCollaborators(p.collaborators),
    slides: normalizeSlides(p.slides),
  }));

  const experience: ExperienceEntry[] = experienceRows.map((e) => ({
    period: e.period,
    company: e.company,
    role: e.role,
    projectId: (e.projectId as ProjectId | null) ?? null,
  }));

  const education: EducationEntry[] = educationRows.map((e) => ({
    school: e.school,
    year: e.year,
    certificate: e.certificate,
  }));

  const skillGroups: SkillGroup[] = skillRows.map((g) => ({
    category: g.category,
    skills: g.skills,
  }));

  return {
    brand: settings.brand as unknown as SiteBrand,
    projects,
    experience,
    education,
    skillGroups,
    jobYearsSpan: experienceRows.map((e) => e.span),
  };
}

export async function writeContent(content: SiteContent): Promise<void> {
  const brandJson = content.brand as unknown as Prisma.InputJsonValue;

  // Delete ExperienceEntry before Project because ExperienceEntry.projectId references Project.
  await prisma.$transaction([
    prisma.siteSettings.upsert({
      where: { id: SETTINGS_ID },
      create: { id: SETTINGS_ID, brand: brandJson },
      update: { brand: brandJson },
    }),
    prisma.experienceEntry.deleteMany(),
    prisma.project.deleteMany(),
    prisma.project.createMany({
      data: content.projects.map((p, i) => ({
        id: p.id,
        sortOrder: i,
        name: p.name,
        italic: p.italic,
        bg: p.bg,
        bd: p.bd,
        mobileTabW: p.mobileTabW,
        scope: p.scope,
        position: p.position,
        time: p.time,
        tags: p.tags,
        links: p.links as unknown as Prisma.InputJsonValue,
        collaborators: p.collaborators as unknown as Prisma.InputJsonValue,
        slides: (p.slides ?? []) as unknown as Prisma.InputJsonValue,
      })),
    }),
    prisma.experienceEntry.createMany({
      data: content.experience.map((e, i) => ({
        sortOrder: i,
        period: e.period,
        company: e.company,
        role: e.role,
        projectId: e.projectId,
        span: content.jobYearsSpan[i] ?? 1,
      })),
    }),
    prisma.educationEntry.deleteMany(),
    prisma.educationEntry.createMany({
      data: (content.education ?? []).map((e, i) => ({
        sortOrder: i,
        school: e.school,
        year: e.year,
        certificate: e.certificate,
      })),
    }),
    prisma.skillGroup.deleteMany(),
    prisma.skillGroup.createMany({
      data: (content.skillGroups ?? []).map((g, i) => ({
        sortOrder: i,
        category: g.category,
        skills: g.skills,
      })),
    }),
  ]);
}

export async function updateBrand(brand: SiteBrand): Promise<void> {
  const brandJson = brand as unknown as Prisma.InputJsonValue;
  await prisma.siteSettings.upsert({
    where: { id: SETTINGS_ID },
    create: { id: SETTINGS_ID, brand: brandJson },
    update: { brand: brandJson },
  });
}

export async function updateProject(
  id: string,
  project: Omit<PortfolioProject, "id">,
): Promise<void> {
  await prisma.project.update({
    where: { id },
    data: {
      name: project.name,
      italic: project.italic,
      bg: project.bg,
      bd: project.bd,
      mobileTabW: project.mobileTabW,
      scope: project.scope,
      position: project.position,
      time: project.time,
      tags: project.tags,
      links: project.links as unknown as Prisma.InputJsonValue,
      collaborators: project.collaborators as unknown as Prisma.InputJsonValue,
      slides: (project.slides ?? []) as unknown as Prisma.InputJsonValue,
    },
  });
}

export async function createProject(project: PortfolioProject): Promise<void> {
  const last = await prisma.project.findFirst({
    orderBy: { sortOrder: "desc" },
    select: { sortOrder: true },
  });
  await prisma.project.create({
    data: {
      id: project.id,
      sortOrder: (last?.sortOrder ?? -1) + 1,
      name: project.name,
      italic: project.italic,
      bg: project.bg,
      bd: project.bd,
      mobileTabW: project.mobileTabW,
      scope: project.scope,
      position: project.position,
      time: project.time,
      tags: project.tags,
      links: project.links as unknown as Prisma.InputJsonValue,
      collaborators: project.collaborators as unknown as Prisma.InputJsonValue,
      slides: (project.slides ?? []) as unknown as Prisma.InputJsonValue,
    },
  });
}

export async function deleteProject(id: string): Promise<void> {
  await prisma.$transaction(async (tx) => {
    await tx.project.delete({ where: { id } });
    const remaining = await tx.project.findMany({
      orderBy: { sortOrder: "asc" },
      select: { id: true },
    });
    await Promise.all(
      remaining.map((row, idx) =>
        tx.project.update({ where: { id: row.id }, data: { sortOrder: idx } }),
      ),
    );
  });
}

export async function moveProject(id: string, direction: "up" | "down"): Promise<void> {
  await prisma.$transaction(async (tx) => {
    const rows = await tx.project.findMany({
      orderBy: { sortOrder: "asc" },
      select: { id: true },
    });
    const idx = rows.findIndex((r) => r.id === id);
    if (idx === -1) throw new Error("Project not found.");
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= rows.length) return;
    [rows[idx], rows[swapIdx]] = [rows[swapIdx], rows[idx]];
    await Promise.all(
      rows.map((row, i) =>
        tx.project.update({ where: { id: row.id }, data: { sortOrder: i } }),
      ),
    );
  });
}

export async function replaceExperience(
  experience: ExperienceEntry[],
  jobYearsSpan: number[],
): Promise<void> {
  await prisma.$transaction([
    prisma.experienceEntry.deleteMany(),
    prisma.experienceEntry.createMany({
      data: experience.map((e, i) => ({
        sortOrder: i,
        period: e.period,
        company: e.company,
        role: e.role,
        projectId: e.projectId,
        span: jobYearsSpan[i] ?? 1,
      })),
    }),
  ]);
}

export async function replaceEducation(education: EducationEntry[]): Promise<void> {
  await prisma.$transaction([
    prisma.educationEntry.deleteMany(),
    prisma.educationEntry.createMany({
      data: education.map((e, i) => ({
        sortOrder: i,
        school: e.school,
        year: e.year,
        certificate: e.certificate,
      })),
    }),
  ]);
}

export async function replaceSkillGroups(skillGroups: SkillGroup[]): Promise<void> {
  await prisma.$transaction([
    prisma.skillGroup.deleteMany(),
    prisma.skillGroup.createMany({
      data: skillGroups.map((g, i) => ({
        sortOrder: i,
        category: g.category,
        skills: g.skills,
      })),
    }),
  ]);
}
