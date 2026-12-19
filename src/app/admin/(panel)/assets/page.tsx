import { connection } from "next/server";

// Admin pages always render fresh from disk, so they block prerendering instead of streaming.
export const instant = false;

import { ActionForm } from "@/app/admin/ActionForm";
import { deleteAsset, uploadAsset } from "@/app/admin/actions";
import { CopyUrlButton } from "@/app/admin/(panel)/assets/CopyUrlButton";
import {
  ALLOWED_EXTENSIONS,
  MAX_UPLOAD_BYTES,
  listAssets,
  isBlobStorage,
  isVercelRuntime,
} from "@/lib/assetStore";

const kb = (n: number) =>
  n < 1024 * 1024 ? `${Math.round(n / 1024)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`;

const isImage = (name: string) => /\.(png|jpe?g|gif|webp|svg)$/i.test(name);

const fileExt = (name: string) => {
  const parts = name.split(".");
  return parts.length > 1 ? parts.pop()!.toUpperCase() : "FILE";
};

export default async function AssetsPage() {
  await connection();
  const assets = await listAssets();

  return (
    <main className="admin-main">
      <div className="admin-page-header">
        <h1>Assets</h1>
        <p className="admin-note">
          {isBlobStorage() ? (
            <>Files are stored in Vercel Blob and shared by localhost and the live site.</>
          ) : isVercelRuntime() ? (
            <>
              Uploads are disabled: this deployment has no <code>BLOB_READ_WRITE_TOKEN</code>.
              Create a Blob store in your Vercel project (Storage → Blob) and redeploy.
            </>
          ) : (
            <>
              Files are saved in <code>public/uploads/</code> (local only). Set{" "}
              <code>BLOB_READ_WRITE_TOKEN</code> to store them in Vercel Blob so they also work
              on the live site.
            </>
          )}{" "}
          Copy a URL into project slides, links, or the profile.
        </p>
      </div>

      <section className="admin-section">
        <div className="admin-section-head">
          <h2 className="admin-section-title">Upload file</h2>
          <p className="admin-section-desc">
            Allowed: {ALLOWED_EXTENSIONS.join(", ")} · Max {MAX_UPLOAD_BYTES / 1024 / 1024} MB
          </p>
        </div>
        <ActionForm
          action={uploadAsset}
          submitLabel="Upload"
          pendingLabel="Uploading…"
          resetOnSuccess
        >
          <label className="admin-field">
            <span>Choose file</span>
            <input
              name="file"
              type="file"
              accept={ALLOWED_EXTENSIONS.map((e) => `.${e}`).join(",")}
              required
              className="admin-file-input"
            />
          </label>
        </ActionForm>
      </section>

      <div className="admin-list-head">
        <h2>Uploaded files</h2>
        <span className="admin-count-pill">{assets.length}</span>
      </div>

      {assets.length === 0 && <p className="admin-muted">No uploads yet.</p>}

      <ul className="admin-assets">
        {assets.map((a) => (
          <li key={a.name} className="admin-card admin-asset-card">
            <div className="admin-asset-meta">
              {isImage(a.name) ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={a.url} alt={a.name} className="admin-thumb" />
              ) : (
                <div className="admin-thumb admin-file-badge" aria-hidden="true">
                  {fileExt(a.name)}
                </div>
              )}
              <div className="admin-asset-info">
                <a href={a.url} target="_blank" rel="noreferrer" className="admin-asset-link">
                  {a.url}
                </a>
                <div className="admin-asset-sub">
                  {kb(a.bytes)} · {a.modified.toLocaleDateString()}
                </div>
              </div>
            </div>
            <div className="admin-asset-actions">
              <CopyUrlButton url={a.url} />
              <ActionForm
                action={deleteAsset}
                submitLabel="Delete"
                pendingLabel="Deleting…"
                className="admin-inline"
                buttonClassName="admin-button admin-danger admin-icon-btn"
                confirmMessage={`Delete "${a.name}"?`}
              >
                <input type="hidden" name="name" value={a.name} />
              </ActionForm>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
