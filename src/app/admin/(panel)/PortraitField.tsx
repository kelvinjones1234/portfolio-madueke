"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { uploadProjectImageAction } from "@/app/admin/actions";

/**
 * Upload / pick / remove the About-book portrait.
 * Submits its value through a hidden `portraitUrl` input (empty = use built-in artwork).
 */
export function PortraitField({
  initialUrl = "",
  availableImages = [],
}: {
  initialUrl?: string;
  availableImages?: { name: string; url: string }[];
}) {
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedImages, setUploadedImages] = useState<{ name: string; url: string }[]>([]);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const hiddenRef = useRef<HTMLInputElement | null>(null);

  const libraryImages = useMemo(() => {
    const seen = new Set<string>();
    return [...availableImages, ...uploadedImages].filter((img) => {
      if (seen.has(img.url)) return false;
      seen.add(img.url);
      return true;
    });
  }, [availableImages, uploadedImages]);

  useEffect(() => {
    const form = hiddenRef.current?.form;
    if (!form) return;
    const onReset = () => {
      setUrl(initialUrl);
      setError(null);
    };
    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, [initialUrl]);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setError(null);
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await uploadProjectImageAction(fd);
    setUploading(false);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setUrl(res.url);
    setUploadedImages((prev) => [...prev, { name: res.name, url: res.url }]);
  };

  return (
    <div className="admin-portrait-field">
      <input ref={hiddenRef} type="hidden" name="portraitUrl" value={url} />
      <input
        ref={fileRef}
        type="file"
        accept=".png,.jpg,.jpeg,.gif,.webp,.svg"
        onChange={handleFile}
        className="admin-sr-only"
        aria-label="Upload portrait image"
      />

      <div className="admin-portrait-preview">
        {url ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={url} alt="Portrait preview" />
        ) : (
          <span className="admin-muted">Built-in artwork</span>
        )}
      </div>

      <div className="admin-portrait-controls">
        <div className="admin-slides-toolbar-left">
          <button
            type="button"
            className="admin-button admin-sm-btn"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
          >
            {uploading ? "Uploading…" : url ? "Replace image" : "+ Upload image"}
          </button>
          {url && (
            <button
              type="button"
              className="admin-button admin-danger admin-sm-btn"
              onClick={() => setUrl("")}
            >
              Remove
            </button>
          )}
          {libraryImages.length > 0 && (
            <select
              aria-label="Pick portrait from uploaded library"
              value=""
              onChange={(e) => e.target.value && setUrl(e.target.value)}
              className="admin-slides-library-select"
            >
              <option value="">Pick uploaded…</option>
              {libraryImages.map((img) => (
                <option key={img.url} value={img.url}>
                  {img.name}
                </option>
              ))}
            </select>
          )}
        </div>
        <small className="admin-muted">
          Portrait shown in the About book (5:7 ratio works best). Click “Save profile” to publish.
        </small>
        {error && (
          <p role="alert" className="admin-status admin-error">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
