import { promises as fs } from "node:fs";
import path from "node:path";
import { del, list, put } from "@vercel/blob";
import { UPLOADS_DIR } from "@/lib/contentStore";

// Server-only. Storage backend:
// - BLOB_READ_WRITE_TOKEN set  -> Vercel Blob (works on Vercel and from localhost, shared by both)
// - not set                    -> local disk in public/uploads (localhost only)

export const ALLOWED_EXTENSIONS = ["png", "jpg", "jpeg", "gif", "webp", "svg", "pdf"];

export const isBlobStorage = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);

// Vercel functions run on a read-only filesystem (/var/task), so local disk is never an option there.
export const isVercelRuntime = () => Boolean(process.env.VERCEL);

const BLOB_SETUP_HINT =
  "Uploads on Vercel need Vercel Blob. In your Vercel project, open Storage → Blob, create a store and connect it to this project (this sets BLOB_READ_WRITE_TOKEN), then redeploy.";

function assertWritableStorage() {
  if (isVercelRuntime() && !isBlobStorage()) throw new Error(BLOB_SETUP_HINT);
}

// Vercel serverless functions reject request bodies above ~4.5 MB.
export const MAX_UPLOAD_BYTES = (isBlobStorage() ? 4 : 10) * 1024 * 1024;

export interface AssetInfo {
  name: string;
  url: string;
  bytes: number;
  modified: Date;
}

export async function listAssets(): Promise<AssetInfo[]> {
  if (isBlobStorage()) {
    const assets: AssetInfo[] = [];
    let cursor: string | undefined;
    do {
      const page = await list({ prefix: "uploads/", cursor });
      for (const b of page.blobs) {
        assets.push({
          name: b.pathname.replace(/^uploads\//, ""),
          url: b.url,
          bytes: b.size,
          modified: b.uploadedAt,
        });
      }
      cursor = page.hasMore ? page.cursor : undefined;
    } while (cursor);
    return assets.sort((a, b) => b.modified.getTime() - a.modified.getTime());
  }

  // No persistent local disk on Vercel: show an empty list instead of crashing the admin page.
  if (isVercelRuntime()) return [];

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
  assertWritableStorage();
  if (file.size === 0) throw new Error("The file is empty.");
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error(`File is larger than ${MAX_UPLOAD_BYTES / 1024 / 1024} MB.`);
  }
  const safe = safeFileName(file.name);
  if (!safe) {
    throw new Error(`Only ${ALLOWED_EXTENSIONS.join(", ")} files are allowed.`);
  }

  if (isBlobStorage()) {
    const blob = await put(`uploads/${safe.name}`, file, {
      access: "public",
      addRandomSuffix: false,
      contentType: file.type || undefined,
    });
    return { name: safe.name, url: blob.url, bytes: file.size, modified: new Date() };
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

export async function deleteAsset(name: string, url?: string): Promise<void> {
  assertWritableStorage();
  // Only plain file names are accepted, so nothing outside the uploads area can be touched.
  if (!name || name !== path.basename(name) || name.startsWith(".")) {
    throw new Error("Invalid file name.");
  }

  if (isBlobStorage()) {
    // Resolve the blob URL from the store itself rather than trusting the client.
    const { blobs } = await list({ prefix: `uploads/${name}` });
    const match = blobs.find((b) => b.pathname === `uploads/${name}`);
    const target = match?.url ?? url;
    if (!target) throw new Error("File not found.");
    await del(target);
    return;
  }

  await fs.unlink(path.join(UPLOADS_DIR, name));
}
