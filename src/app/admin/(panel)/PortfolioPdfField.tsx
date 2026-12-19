"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { uploadPortfolioPdfAction } from "@/app/admin/actions";

/**
 * Upload / pick / remove the downloadable portfolio PDF.
 * Submits its value through a hidden `portfolioUrl` input (empty = hide the button).
 */
export function PortfolioPdfField({
  initialUrl = "",
  availablePdfs = [],
}: {
  initialUrl?: string;
  availablePdfs?: { name: string; url: string }[];
}) {
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadedPdfs, setUploadedPdfs] = useState<{ name: string; url: string }[]>([]);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const hiddenRef = useRef<HTMLInputElement | null>(null);

  const libraryPdfs = useMemo(() => {
    const seen = new Set<string>();
    return [...availablePdfs, ...uploadedPdfs].filter((pdf) => {
      if (seen.has(pdf.url)) return false;
      seen.add(pdf.url);
      return true;
    });
  }, [availablePdfs, uploadedPdfs]);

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
    const res = await uploadPortfolioPdfAction(fd);
    setUploading(false);
    if (!res.ok) {
      setError(res.message);
      return;
    }
    setUrl(res.url);
    setUploadedPdfs((prev) => [...prev, { name: res.name, url: res.url }]);
  };

  return (
    <div className="admin-portrait-field">
      <input ref={hiddenRef} type="hidden" name="portfolioUrl" value={url} />
      <input
        ref={fileRef}
        type="file"
        accept=".pdf,application/pdf"
        onChange={handleFile}
        className="admin-sr-only"
        aria-label="Upload portfolio PDF"
      />

      <div className="admin-pdf-preview">
        {url ? (
          <a href={url} target="_blank" rel="noreferrer" className="admin-pdf-badge">
            PDF
          </a>
        ) : (
          <span className="admin-muted">No PDF</span>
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
            {uploading ? "Uploading…" : url ? "Replace PDF" : "+ Upload PDF"}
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
          {libraryPdfs.length > 0 && (
            <select
              aria-label="Pick portfolio PDF from uploaded library"
              value=""
              onChange={(e) => e.target.value && setUrl(e.target.value)}
              className="admin-slides-library-select"
            >
              <option value="">Pick uploaded…</option>
              {libraryPdfs.map((pdf) => (
                <option key={pdf.url} value={pdf.url}>
                  {pdf.name}
                </option>
              ))}
            </select>
          )}
        </div>
        <small className="admin-muted">
          Shown as “Download portfolio” in the contact card. PDF only. Click “Save profile” to
          publish.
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
