"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { SESSION_COOKIE, adminPassword, expectedSessionToken, safeEqual } from "@/lib/adminAuth";
import { requireAdmin } from "@/lib/adminSession";
import { readContent, writeContent, type SiteBrand } from "@/lib/contentStore";
import { deleteAsset as removeAsset, saveAsset } from "@/lib/assetStore";
import type { PortfolioProject, ProjectId } from "@/data/portfolio";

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
  const n = Number(getText(fd, key));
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

function revalidateSite() {
  revalidatePath("/", "layout");
  revalidatePath("/admin", "layout");
}

/* ---------- auth ---------- */

export async function login(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const pw = adminPassword();
  if (!pw) return fail("Admin is not configured. Set ADMIN_PASSWORD in .env.local and restart.");

  const attempt = getText(fd, "password");
  if (!attempt || !safeEqual(attempt, pw)) return fail("Wrong password.");

  const token = await expectedSessionToken();
  (await cookies()).set(SESSION_COOKIE, token as string, {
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

    const brand: SiteBrand = {
      ...b,
      name: getRequired(fd, "name", "Name"),
      shortName: getRequired(fd, "shortName", "Short name"),
      monogram: getRequired(fd, "monogram", "Monogram"),
      pronunciation: getText(fd, "pronunciation"),
      role: getRequired(fd, "role", "Role"),
      subtitle: getText(fd, "subtitle"),
      city: getRequired(fd, "city", "City"),
      location: getRequired(fd, "location", "Location"),
      timezone: getRequired(fd, "timezone", "Timezone"),
      timezoneLabel: getRequired(fd, "timezoneLabel", "Timezone label"),
      studioHours: {
        openHour: getInt(fd, "openHour", "Opening hour", 0, 23),
        closeHour: getInt(fd, "closeHour", "Closing hour", 0, 24),
      },
      email: getRequired(fd, "email", "Email"),
      socialUrl: getUrl(fd, "socialUrl", "Social URL"),
      socialLabel: getRequired(fd, "socialLabel", "Social label"),
      heroHeadlineLine1: getRequired(fd, "heroHeadlineLine1", "Headline line 1"),
      heroHeadlineLine2: getRequired(fd, "heroHeadlineLine2", "Headline line 2"),
      shortBio: getRequired(fd, "shortBio", "Short bio"),
      availabilityTitle: getRequired(fd, "availabilityTitle", "Availability title"),
      availabilitySubtitle: getRequired(fd, "availabilitySubtitle", "Availability subtitle"),
      rateLine1: getRequired(fd, "rateLine1", "Rate line 1"),
      rateLine2: getRequired(fd, "rateLine2", "Rate line 2"),
      engagementTerms: getRequired(fd, "engagementTerms", "Engagement terms"),
      // Paragraphs are separated by blank lines.
      bioParagraphs: getText(fd, "bioParagraphs")
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean),
    };
    if (brand.bioParagraphs.length === 0) throw new Error("The bio needs at least one paragraph.");
    if (brand.studioHours.closeHour <= brand.studioHours.openHour) {
      throw new Error("Closing hour must be after opening hour.");
    }

    await writeContent({ ...content, brand });
    revalidateSite();
    return ok("Profile saved.");
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not save.");
  }
}

/* ---------- projects ---------- */

export async function saveProject(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const content = await readContent();
    const id = getText(fd, "id") as ProjectId;
    const index = content.projects.findIndex((p) => p.id === id);
    if (index === -1) throw new Error("Unknown project.");

    const project: PortfolioProject = {
      ...content.projects[index],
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
    };

    const projects = [...content.projects];
    projects[index] = project;
    await writeContent({ ...content, projects });
    revalidateSite();
    return ok(`${project.name} saved.`);
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not save.");
  }
}

/* ---------- experience ---------- */

export async function saveExperience(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const content = await readContent();
    const validIds = new Set<string>(content.projects.map((p) => p.id));

    const experience = content.experience.map((row, i) => {
      const projectRaw = getText(fd, `projectId_${i}`);
      if (projectRaw && !validIds.has(projectRaw)) throw new Error(`Row ${i + 1}: unknown project.`);
      return {
        period: getRequired(fd, `period_${i}`, `Row ${i + 1} period`),
        company: getRequired(fd, `company_${i}`, `Row ${i + 1} company`),
        role: getRequired(fd, `role_${i}`, `Row ${i + 1} role`),
        projectId: (projectRaw || null) as ProjectId | null,
      };
    });
    const jobYearsSpan = content.experience.map((_, i) =>
      getInt(fd, `span_${i}`, `Row ${i + 1} span`, 1, 10),
    );

    await writeContent({ ...content, experience, jobYearsSpan });
    revalidateSite();
    return ok("Experience saved.");
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Could not save.");
  }
}

/* ---------- assets ---------- */

export async function uploadAsset(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    const file = fd.get("file");
    if (!(file instanceof File) || file.size === 0) throw new Error("Choose a file first.");
    const asset = await saveAsset(file);
    revalidatePath("/admin/assets");
    return ok(`Uploaded ${asset.name}. Copy its URL from the list.`);
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Upload failed.");
  }
}

export async function deleteAsset(_prev: ActionState, fd: FormData): Promise<ActionState> {
  try {
    await requireAdmin();
    await removeAsset(getRequired(fd, "name", "File name"));
    revalidatePath("/admin/assets");
    return ok("File deleted.");
  } catch (e) {
    return fail(e instanceof Error ? e.message : "Delete failed.");
  }
}
