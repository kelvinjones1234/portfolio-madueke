"use client";

import { useState, type ReactNode } from "react";

/** Collapsible project card with full-width edit form and header reorder actions. */
export function ProjectCard({
  name,
  id,
  position,
  time,
  bg,
  bd,
  italic,
  imageCount = 0,
  orderControls,
  children,
}: {
  name: string;
  id: string;
  position: string;
  time: string;
  bg: string;
  bd: string;
  italic: boolean;
  imageCount?: number;
  orderControls: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <article className={`admin-card admin-project-card${open ? " is-open" : ""}`}>
      <div className="admin-project-bar">
        <button
          type="button"
          className="admin-project-toggle"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <span
            className="admin-project-swatch"
            style={{ backgroundColor: bg, borderColor: bd }}
            aria-hidden="true"
          />
          <span className="admin-project-heading">
            <span className={`admin-project-name${italic ? " is-italic" : ""}`}>{name}</span>
            <span className="admin-project-meta">
              {position} · {time}
              {imageCount > 0 && (
                <span> · {imageCount} {imageCount === 1 ? "image" : "images"}</span>
              )}{" "}
              <code className="admin-slug-pill">{id}</code>
            </span>
          </span>
        </button>

        <div className="admin-project-controls">
          {orderControls}
          <button
            type="button"
            className="admin-button admin-ghost admin-icon-btn"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? `Collapse ${name}` : `Expand ${name}`}
          >
            {open ? "Close" : "Edit"}
          </button>
        </div>
      </div>

      {open && <div className="admin-project-body">{children}</div>}
    </article>
  );
}
