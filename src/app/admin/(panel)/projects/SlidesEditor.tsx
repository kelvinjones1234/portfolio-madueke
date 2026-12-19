"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { uploadProjectImageAction } from "@/app/admin/actions";
import type { ProjectSlide } from "@/data/portfolio";

interface EditableSlide {
  key: string;
  url: string;
  caption: string;
  layout: "wide" | "portrait";
}

function toInitialEditable(slides: ProjectSlide[]): EditableSlide[] {
  return slides.map((s, i) => ({
    key: `slide-init-${i}`,
    url: s.url,
    caption: s.caption ?? "",
    layout: s.layout === "portrait" ? "portrait" : "wide",
  }));
}

function serializeSlides(slides: EditableSlide[]): string {
  return slides
    .map((s) => {
      const url = s.url.trim();
      if (!url) return "";
      const caption = s.caption.replace(/\|/g, "/").trim();
      if (s.layout === "portrait") return `${url} | ${caption} | portrait`;
      if (caption) return `${url} | ${caption}`;
      return url;
    })
    .filter(Boolean)
    .join("\n");
}

export function SlidesEditor({
  initialSlides = [],
  availableImages = [],
  isNew = false,
}: {
  initialSlides?: ProjectSlide[];
  availableImages?: { name: string; url: string }[];
  isNew?: boolean;
}) {
  const keyCounter = useRef(0);
  const nextKey = () => `slide-${keyCounter.current++}`;

  const [slides, setSlides] = useState<EditableSlide[]>(() => toInitialEditable(initialSlides));
  const [uploading, setUploading] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadedImages, setUploadedImages] = useState<{ name: string; url: string }[]>([]);

  const libraryImages = useMemo(() => {
    const seen = new Set<string>();
    return [...availableImages, ...uploadedImages].filter((img) => {
      if (seen.has(img.url)) return false;
      seen.add(img.url);
      return true;
    });
  }, [availableImages, uploadedImages]);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const hiddenInputRef = useRef<HTMLInputElement | null>(null);
  const uploadBtnId = useId();

  const initialSerialized = useMemo(
    () => serializeSlides(toInitialEditable(initialSlides)),
    [initialSlides],
  );

  const serialized = useMemo(() => serializeSlides(slides), [slides]);
  const hasUnsavedChanges = !isNew && serialized !== initialSerialized;

  useEffect(() => {
    const form = hiddenInputRef.current?.form;
    if (!form) return;
    const onReset = () => {
      setSlides(toInitialEditable(initialSlides));
      setUploadError(null);
    };
    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, [initialSlides]);

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;

    const files = Array.from(fileList);
    e.target.value = "";
    setUploadError(null);

    const added: EditableSlide[] = [];
    const addedLibrary: { name: string; url: string }[] = [];
    for (let i = 0; i < files.length; i++) {
      setUploading(
        files.length > 1 ? `Uploading ${i + 1} of ${files.length}…` : "Uploading image…",
      );
      const fd = new FormData();
      fd.append("file", files[i]);
      const res = await uploadProjectImageAction(fd);
      if (!res.ok) {
        setUploadError(res.message);
        break;
      }
      added.push({
        key: nextKey(),
        url: res.url,
        caption: "",
        layout: "wide",
      });
      addedLibrary.push({ name: res.name, url: res.url });
    }

    if (added.length > 0) {
      setSlides((prev) => [...prev, ...added]);
    }
    if (addedLibrary.length > 0) {
      setUploadedImages((prev) => [...prev, ...addedLibrary]);
    }
    setUploading(null);
  };

  const addEmptyUrl = () => {
    setSlides((prev) => [...prev, { key: nextKey(), url: "", caption: "", layout: "wide" }]);
  };

  const addExistingImage = (url: string) => {
    if (!url) return;
    setSlides((prev) => [...prev, { key: nextKey(), url, caption: "", layout: "wide" }]);
  };

  const updateSlide = <K extends keyof EditableSlide>(
    index: number,
    field: K,
    value: EditableSlide[K],
  ) => {
    setSlides((prev) => prev.map((s, i) => (i === index ? { ...s, [field]: value } : s)));
  };

  const moveSlideTo = (from: number, to: number) => {
    if (to < 0 || to >= slides.length || from === to) return;
    setSlides((prev) => {
      const next = [...prev];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      return next;
    });
  };

  const removeSlide = (index: number) => {
    setSlides((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="admin-slides-editor">
      <input ref={hiddenInputRef} type="hidden" name="slides" value={serialized} />
      <input
        ref={fileInputRef}
        id={uploadBtnId}
        type="file"
        accept=".png,.jpg,.jpeg,.gif,.webp,.svg"
        multiple
        onChange={handleFilesSelected}
        className="admin-sr-only"
      />

      <div className="admin-slides-toolbar">
        <div className="admin-slides-toolbar-left">
          <button
            type="button"
            className="admin-button admin-sm-btn"
            disabled={uploading !== null}
            onClick={() => fileInputRef.current?.click()}
          >
            {uploading ?? "+ Upload screenshot / image"}
          </button>

          <button
            type="button"
            className="admin-button admin-ghost admin-sm-btn"
            onClick={addEmptyUrl}
          >
            + Add URL
          </button>

          {libraryImages.length > 0 && (
            <select
              aria-label="Pick from uploaded library"
              value=""
              onChange={(e) => addExistingImage(e.target.value)}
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

        <span className="admin-muted">
          {slides.length === 0
            ? "Uses built-in showcase card"
            : `${slides.length} ${slides.length === 1 ? "image" : "images"} · #1 shown first`}
        </span>
      </div>

      {uploadError && (
        <p role="alert" className="admin-status admin-error">
          {uploadError}
        </p>
      )}

      {slides.length > 0 && (
        <ol className="admin-slides-list">
          {slides.map((slide, idx) => (
            <li key={slide.key} className="admin-slide-card">
              <div className="admin-slide-top">
                <div className="admin-slide-pos-group">
                  <span className={`admin-pos-badge${idx === 0 ? " is-first" : ""}`}>
                    {idx === 0 ? "#1 · First" : `#${idx + 1}`}
                  </span>
                  {slides.length > 1 && (
                    <label className="admin-slide-pos-select-wrap">
                      <span className="admin-sr-only">Position</span>
                      <select
                        aria-label={`Position for image ${idx + 1}`}
                        value={idx}
                        onChange={(e) => moveSlideTo(idx, Number(e.target.value))}
                        className="admin-slide-pos-select"
                      >
                        {slides.map((_, pos) => (
                          <option key={pos} value={pos}>
                            Pos {pos + 1}
                            {pos === 0 ? " (First)" : ""}
                          </option>
                        ))}
                      </select>
                    </label>
                  )}
                </div>

                <div className="admin-row-actions">
                  {idx > 0 && (
                    <button
                      type="button"
                      onClick={() => moveSlideTo(idx, 0)}
                      className="admin-button admin-ghost admin-icon-btn"
                      title="Make first image"
                    >
                      Make 1st
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveSlideTo(idx, idx - 1)}
                    className="admin-button admin-ghost admin-icon-btn"
                    title="Move earlier"
                    aria-label={`Move image ${idx + 1} earlier`}
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    disabled={idx === slides.length - 1}
                    onClick={() => moveSlideTo(idx, idx + 1)}
                    className="admin-button admin-ghost admin-icon-btn"
                    title="Move later"
                    aria-label={`Move image ${idx + 1} later`}
                  >
                    →
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSlide(idx)}
                    className="admin-button admin-danger admin-icon-btn"
                    title="Remove image"
                    aria-label={`Remove image ${idx + 1}`}
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="admin-slide-content">
                <div className="admin-slide-preview">
                  {slide.url.trim() ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img src={slide.url.trim()} alt={slide.caption || `Slide ${idx + 1}`} />
                  ) : (
                    <span className="admin-muted">No image</span>
                  )}
                </div>

                <div className="admin-slide-fields">
                  <div className="admin-slide-fields-row">
                    <label className="admin-field">
                      <span>Image URL</span>
                      <input
                        type="text"
                        value={slide.url}
                        onChange={(e) => updateSlide(idx, "url", e.target.value)}
                        placeholder="/uploads/screenshot.png or https://…"
                        className="admin-mono-input"
                        required
                      />
                    </label>

                    <label className="admin-field">
                      <span>Frame layout</span>
                      <select
                        value={slide.layout}
                        onChange={(e) =>
                          updateSlide(
                            idx,
                            "layout",
                            e.target.value === "portrait" ? "portrait" : "wide",
                          )
                        }
                      >
                        <option value="wide">Wide (landscape)</option>
                        <option value="portrait">Portrait (mobile)</option>
                      </select>
                    </label>
                  </div>

                  <label className="admin-field">
                    <span>Caption (optional)</span>
                    <input
                      type="text"
                      value={slide.caption}
                      onChange={(e) => updateSlide(idx, "caption", e.target.value)}
                      placeholder="Short label shown on the card"
                    />
                  </label>
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}

      {hasUnsavedChanges && (
        <p className="admin-unsaved-note">
          Image order or list updated — click <strong>Save changes</strong> below to publish.
        </p>
      )}
    </div>
  );
}
