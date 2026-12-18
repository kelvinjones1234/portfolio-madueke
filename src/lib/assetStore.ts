import { promises as fs } from "node:fs";
import path from "node:path";
import { UPLOADS_DIR } from "@/lib/contentStore";

// Server-only: manages files in public/uploads, served at /uploads/<name>.

export const ALLOWED_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp", "svg", "pdf"];
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

export interface AssetInfo {
  name: string;
  url: string;
  bytes: number;
  modified: Date;
}

export async function listAssets(): Promise<AssetInfo[]> {
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const entries = await fs.readdir(UPLOADS_DIR, { withFileTypes: true });
  const assets = await Promise.all(
    entries
      .filter((e) => e.isFile())
      .map(async (e) => {
        const stat = await fs.stat(path.join(UPLOADS_DIR, e.name));
        return {
          name: e.name,
          url: `/uploads/${encodeURIComponent(e.name)}`,
          bytes: stat.size,
          modified: stat.mtime,
        };
      }),
  );
  return assets.sort((a, b) => b.modified.getTime() - a.modified.getTime());
}

/** Keep only safe characters and make the name unique with a timestamp. */
function safeFileName(original: string): { name: string; ext: string } | null {
  const ext = path.extname(original).slice(1).toLowerCase();
  if (!ALLOWED_EXTENSIONS.includes(ext)) return null;
  const base = path
    .basename(original, path.extname(original))
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "file";
  return { name: `${Date.now()}-${base}.${ext}`, ext };
}

export async function saveAsset(file: File): Promise<AssetInfo> {
  if (file.size === 0) throw new Error("The file is empty.");
  if (file.size > MAX_UPLOAD_BYTES) throw new Error("File is larger than 10 MB.");
  const safe = safeFileName(file.name);
  if (!safe) {
    throw new Error(`Only ${ALLOWED_EXTENSIONS.join(", ")} files are allowed.`);
  }
  await fs.mkdir(UPLOADS_DIR, { recursive: true });
  const bytes = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(UPLOADS_DIR, safe.name), bytes);
  return {
    name: safe.name,
    url: `/uploads/${encodeURIComponent(safe.name)}`,
    bytes: bytes.length,
    modified: new Date(),
  };
}

export async function deleteAsset(name: string): Promise<void> {
  // Only plain file names are accepted, so nothing outside UPLOADS_DIR can be touched.
  if (!name || name !== path.basename(name) || name.startsWith(".")) {
    throw new Error("Invalid file name.");
  }
  await fs.unlink(path.join(UPLOADS_DIR, name));
}
