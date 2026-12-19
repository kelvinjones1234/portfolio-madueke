"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath, updateTag } from "next/cache";
import { SESSION_COOKIE, adminPassword, expectedSessionToken, revalidateToken, safeEqual } from "@/lib/adminAuth";
import { requireAdmin } from "@/lib/adminSession";
import {
  createProject,
  deleteProject,
  moveProject,
  readContent,
  replaceEducation,
  replaceExperience,
  replaceSkillGroups,
  updateBrand,
  updateProject,
  type SiteBrand,
} from "@/lib/contentStore";
import { PORTFOLIO_CACHE_TAG } from "@/lib/portfolioData";
import { deleteAsset as removeAsset, saveAsset } from "@/lib/assetStore";
import { normalizeWhatsAppNumber } from "@/lib/contactLinks";
import { prisma } from "@/lib/db";
import type {
  EducationEntry,
  ExperienceEntry,
  PortfolioProject,
  ProjectSlide,
  SkillGroup,
} from "@/data/portfolio";

export type ActionState = { ok: boolean; message: string } | null;

const ok = (message: string): ActionState => ({ ok: true, message });
const fail = (message: string): ActionState => ({ ok: false, message });

/* ---------- form helpers ---------- */

function getText(fd: FormData, key: string): string {
  const v = fd.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function getRequired(fd: FormData, key: string, label: string): string {
  const v = getText(fd, key);
  if (!v) throw new Error(`${label} is required.`);
  return v;
}

function getInt(fd: FormData, key: string, label: string, min: number, max: number): number {
  const raw = getText(fd, key);
  if (!raw) throw new Error(`${label} is required.`);
  const n = Number(raw);
  if (!Number.isInteger(n) || n < min || n > max) {
    throw new Error(`${label} must be a whole number between ${min} and ${max}.`);
  }
  return n;
}

function getUrl(fd: FormData, key: string, label: string): string {
  const v = getRequired(fd, key, label);
  if (!/^(https?:\/\/|mailto:|\/)/.test(v)) {
    throw new Error(`${label} must start with https://, mailto: or /.`);
  }
  return v;
}

function getHex(fd: FormData, key: string, label: string): string {
  const v = getRequired(fd, key, label);
  if (!/^#[0-9a-fA-F]{6}$/.test(v)) throw new Error(`${label} must be a hex colour like #1D1E24.`);
  return v;
}

function getOptionalImageUrl(fd: FormData, key: string, label: string): string {
  const v = getText(fd, key);
  if (v && !/^(https?:\/\/|\/)/.test(v)) {
    throw new Error(`${label} image URL must start with / or https://.`);
  }
  return v;
}

function getOptionalAssetUrl(fd: FormData, key: string, label: string): string {
  const v = getText(fd, key);
  if (v && !/^(https?:\/\/|\/)/.test(v)) {
    throw new Error(`${label} URL must start with / or https://.`);
  }
  return v;
}

/** One "Label | https://url" per line. */
function getLinks(fd: FormData, key: string, label: string): { label: string; href: string }[] {
  return getText(fd, key)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      const [l, ...rest] = line.split("|");
      const href = rest.join("|").trim();
      const text = (l ?? "").trim();
      if (!text || !href) throw new Error(`${label} line ${i + 1} must look like "Label | https://…".`);
      if (!/^(https?:\/\/|mailto:|\/)/.test(href)) {
        throw new Error(`${label} line ${i + 1}: the URL must start with https://, mailto: or /.`);
      }
      return { label: text, href };
    });
}

/** One "/uploads/... | Optional caption" per line. Legacy third "wide|portrait" segments are ignored. */
function getSlides(fd: FormData, key: string, label: string): ProjectSlide[] {
  return getText(fd, key)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line, i) => {
      const [rawUrl, rawCaption] = line.split("|").map((s) => s.trim());
      if (!rawUrl || !/^(https?:\/\/|\/)/.test(rawUrl)) {
        throw new Error(`${label} line ${i + 1}: URL must start with / or https://.`);
      }
      const slide: ProjectSlide = { url: rawUrl };
      if (rawCaption) slide.caption = rawCaption;
      return slide;
    });
}

function slugifyId(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

/**
 * Localhost and the live site share one database but have separate caches. After saving, ping
 * every site listed in REVALIDATE_URLS (comma-separated origins, e.g. https://yoursite.com)
 * so they drop their cached copy. Best-effort: a failure never blocks the save.
 */
async function notifyRemoteSites() {
  const targets = (process.env.REVALIDATE_URLS ?? "")
    .split(",")
    .map((u) => u.trim().replace(/\/+$/, ""))
    .filter(Boolean);
  if (targets.length === 0) return;
  const token = await revalidateToken();
  if (!token) return;

  await Promise.all(
    targets.map(async (origin) => {
      try {
        const res = await fetch(`${origin}/api/revalidate`, {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) console.error(`[revalidate] ${origin} responded ${res.status}`);
      } catch (error) {
        console.error(`[revalidate] could not reach ${origin}:`, error);
      }
    }),
  );
}

async function revalidateSite() {
  updateTag(PORTFOLIO_CACHE_TAG);
  revalidatePath("/", "layout");
  revalidatePath("/admin", "layout");
  await notifyRemoteSites();
}

/* ---------- auth ---------- */

export async function login(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const pw = adminPassword();
  if (!pw) return fail("Admin is not configured. Set ADMIN_PASSWORD in .env and restart.");

  const attempt = getText(fd, "password");
  if (!attempt || !safeEqual(attempt, pw)) return fail("Wrong password.");

  const token = await expectedSessionToken();
  if (!token) return fail("Admin is not configured. Set ADMIN_PASSWORD in .env and restart.");
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

/* ---------- profile ---------- */

export async function saveProfile(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const content = await readContent();
    const b = content.brand;

    const timezone = getRequired(fd, "timezone", "Timezone");
    try {
      new Intl.DateTimeFormat("en-GB", { timeZone: timezone });
    } catch {
      throw new Error(`"${timezone}" is not a valid IANA timezone (e.g. Africa/Lagos, Europe/Helsinki).`);
    }

    const whatsappNumber = normalizeWhatsAppNumber(getText(fd, "whatsappNumber"));
    if (whatsappNumber && (whatsappNumber.length < 7 || whatsappNumber.length > 15)) {
      throw new Error(
        "WhatsApp number must include the country code and contain 7–15 digits (e.g. 2348012345678).",
      );
    }

    const brand: SiteBrand = {
      ...b,
      name: getRequired(fd, "name", "Name"),
      shortName: getRequired(fd, "shortName", "Short name"),
      monogram: getRequired(fd, "monogram", "Monogram"),
      portraitUrl: getOptionalImageUrl(fd, "portraitUrl", "Portrait"),
      portfolioUrl: getOptionalAssetUrl(fd, "portfolioUrl", "Portfolio"),
      pronunciation: getText(fd, "pronunciation"),
      role: getRequired(fd, "role", "Role"),
      subtitle: getText(fd, "subtitle"),
      city: getRequired(fd, "city", "City"),
      location: getRequired(fd, "location", "Location"),
      timezone,
      timezoneLabel: getRequired(fd, "timezoneLabel", "Timezone label"),
      studioHours: {
        openHour: getInt(fd, "openHour", "Opening hour", 0, 23),
        closeHour: getInt(fd, "closeHour", "Closing hour", 0, 24),
      },
      email: getRequired(fd, "email", "Email"),
      whatsappNumber,
      socialUrl: getUrl(fd, "socialUrl", "Social URL"),
      socialLabel: getRequired(fd, "socialLabel", "Social label"),
      heroHeadlineLine1: getRequired(fd, "heroHeadlineLine1", "Headline line 1"),
      heroHeadlineLine2: getRequired(fd, "heroHeadlineLine2", "Headline line 2"),
      shortBio: getRequired(fd, "shortBio", "Short bio"),
      availabilityTitle: getRequired(fd, "availabilityTitle", "Availability title"),
      availabilitySubtitle: getText(fd, "availabilitySubtitle"),
      contactStatusMessage: getText(fd, "contactStatusMessage"),
      rateLine1: getText(fd, "rateLine1"),
      rateLine2: getText(fd, "rateLine2"),
      engagementTerms: getText(fd, "engagementTerms"),
      bioParagraphs: getText(fd, "bioParagraphs")
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    };
    if (brand.bioParagraphs.length === 0) throw new Error("The bio needs at least one paragraph.");
    if (brand.studioHours.closeHour <= brand.studioHours.openHour) {
      throw new Error("Closing hour must be after opening hour.");
    }

    await updateBrand(brand);
    await revalidateSite();
    return ok("Profile saved.");
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not save.");
  }
}

/* ---------- projects ---------- */

function parseProjectFields(fd: FormData): Omit<PortfolioProject, "id"> {
  return {
    name: getRequired(fd, "name", "Name"),
    italic: fd.get("italic") === "on",
    bg: getHex(fd, "bg", "Background colour"),
    bd: getHex(fd, "bd", "Border colour"),
    mobileTabW: getInt(fd, "mobileTabW", "Mobile tab width", 40, 400),
    scope: getRequired(fd, "scope", "Scope"),
    position: getRequired(fd, "position", "Position"),
    time: getRequired(fd, "time", "Time"),
    tags: getText(fd, "tags")
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean),
    links: getLinks(fd, "links", "Links"),
    collaborators: getLinks(fd, "collaborators", "Collaborators"),
    slides: getSlides(fd, "slides", "Slides"),
  };
}

export async function saveProject(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const id = getRequired(fd, "id", "Project ID");
    const existing = await prisma.project.findUnique({ where: { id }, select: { id: true } });
    if (!existing) throw new Error("Unknown project.");

    const data = parseProjectFields(fd);
    await updateProject(id, data);
    await revalidateSite();
    return ok(`${data.name} saved.`);
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not save.");
  }
}

export async function createProjectAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const data = parseProjectFields(fd);
    const rawSlug = getText(fd, "id") || data.name;
    const id = slugifyId(rawSlug);
    if (!id) throw new Error("Provide a valid project name or slug ID.");

    const existing = await prisma.project.findUnique({ where: { id }, select: { id: true } });
    if (existing) throw new Error(`A project with ID "${id}" already exists.`);

    await createProject({ id, ...data });
    await revalidateSite();
    return ok(`${data.name} created.`);
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not create project.");
  }
}

export async function deleteProjectAction(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const id = getRequired(fd, "id", "Project ID");
    await deleteProject(id);
    await revalidateSite();
    return ok("Project deleted.");
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not delete project.");
  }
}

export async function moveProjectAction(fd: FormData): Promise<void> {
  await requireAdmin();
  const id = getRequired(fd, "id", "Project ID");
  const direction = getText(fd, "direction") === "up" ? "up" : "down";
  await moveProject(id, direction);
  await revalidateSite();
}

/* ---------- experience ---------- */

export async function saveExperience(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const count = getInt(fd, "rowCount", "Row count", 0, 100);
    const projectRows = await prisma.project.findMany({ select: { id: true } });
    const validIds = new Set<string>(projectRows.map((p) => p.id));

    const experience: ExperienceEntry[] = [];
    const jobYearsSpan: number[] = [];

    for (let i = 0; i < count; i++) {
      const projectRaw = getText(fd, `projectId_${i}`);
      if (projectRaw && !validIds.has(projectRaw)) {
        throw new Error(`Row ${i + 1}: unknown project.`);
      }
      experience.push({
        period: getRequired(fd, `period_${i}`, `Row ${i + 1} period`),
        company: getRequired(fd, `company_${i}`, `Row ${i + 1} company`),
        role: getRequired(fd, `role_${i}`, `Row ${i + 1} role`),
        projectId: projectRaw || null,
      });
      jobYearsSpan.push(getInt(fd, `span_${i}`, `Row ${i + 1} span`, 1, 10));
    }

    await replaceExperience(experience, jobYearsSpan);
    await revalidateSite();
    return ok("Experience saved.");
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not save.");
  }
}

/* ---------- education ---------- */

export async function saveEducation(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const count = getInt(fd, "rowCount", "Row count", 0, 100);
    const education: EducationEntry[] = [];

    for (let i = 0; i < count; i++) {
      education.push({
        school: getRequired(fd, `school_${i}`, `Row ${i + 1} school`),
        year: getRequired(fd, `year_${i}`, `Row ${i + 1} year`),
        certificate: getRequired(fd, `certificate_${i}`, `Row ${i + 1} certificate`),
      });
    }

    await replaceEducation(education);
    await revalidateSite();
    return ok("Education saved.");
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not save.");
  }
}

/* ---------- core skills ---------- */

export async function saveSkills(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const count = getInt(fd, "rowCount", "Row count", 0, 100);
    const skillGroups: SkillGroup[] = [];

    for (let i = 0; i < count; i++) {
      const category = getRequired(fd, `category_${i}`, `Row ${i + 1} category`);
      const skills = getText(fd, `skills_${i}`)
        .split(/[\n,]+/)
        .map((s) => s.trim())
        .filter(Boolean);
      if (skills.length === 0) {
        throw new Error(`Row ${i + 1}: add at least one skill.`);
      }
      skillGroups.push({ category, skills });
    }

    await replaceSkillGroups(skillGroups);
    await revalidateSite();
    return ok("Core skills saved.");
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not save.");
  }
}

/* ---------- assets ---------- */

const IMAGE_EXT_RE = /\.(png|jpe?g|gif|webp|svg)$/i;
const PDF_EXT_RE = /\.pdf$/i;

export async function uploadAsset(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const file = fd.get("file");
    if (!(file instanceof File) || file.size === 0) throw new Error("Choose a file first.");
    const asset = await saveAsset(file);
    revalidatePath("/admin/assets");
    revalidatePath("/admin/projects");
    return ok(`Uploaded ${asset.name}.`);
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Upload failed.");
  }
}

export async function uploadProjectImageAction(
  fd: FormData,
): Promise<{ ok: true; url: string; name: string } | { ok: false; message: string }> {
  try {
    await requireAdmin();
    const file = fd.get("file");
    if (!(file instanceof File) || file.size === 0) throw new Error("Choose an image first.");
    if (!IMAGE_EXT_RE.test(file.name)) {
      throw new Error("Only PNG, JPG, GIF, WebP, or SVG images are allowed.");
    }
    const asset = await saveAsset(file);
    revalidatePath("/admin/assets");
    return { ok: true, url: asset.url, name: asset.name };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Upload failed." };
  }
}

export async function uploadPortfolioPdfAction(
  fd: FormData,
): Promise<{ ok: true; url: string; name: string } | { ok: false; message: string }> {
  try {
    await requireAdmin();
    const file = fd.get("file");
    if (!(file instanceof File) || file.size === 0) throw new Error("Choose a PDF first.");
    if (!PDF_EXT_RE.test(file.name) && file.type !== "application/pdf") {
      throw new Error("The portfolio must be a PDF file.");
    }
    const asset = await saveAsset(file);
    revalidatePath("/admin/assets");
    return { ok: true, url: asset.url, name: asset.name };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "Upload failed." };
  }
}

export async function deleteAsset(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    await removeAsset(getRequired(fd, "name", "File name"));
    revalidatePath("/admin/assets");
    revalidatePath("/admin/projects");
    return ok("File deleted.");
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Delete failed.");
  }
}
