"use client";

import { useRef, useState } from "react";
import { ActionForm } from "@/app/admin/ActionForm";
import { saveExperience } from "@/app/admin/actions";
import type { ExperienceEntry } from "@/data/portfolio";

interface EditableRow {
  key: string;
  period: string;
  company: string;
  role: string;
  projectId: string;
  span: number;
}

export function ExperienceEditor({
  initialExperience,
  initialSpans,
  projects,
}: {
  initialExperience: ExperienceEntry[];
  initialSpans: number[];
  projects: { id: string; name: string }[];
}) {
  const nextKeyRef = useRef(initialExperience.length);
  const [rows, setRows] = useState<EditableRow[]>(() =>
    initialExperience.map((e, i) => ({
      key: `row-${i}`,
      period: e.period,
      company: e.company,
      role: e.role,
      projectId: e.projectId ?? "",
      span: initialSpans[i] ?? 1,
    })),
  );

  const updateRow = <K extends keyof EditableRow>(index: number, field: K, value: EditableRow[K]) => {
    setRows((prev) => prev.map((row, i) => (i === index ? { ...row, [field]: value } : row)));
  };

  const moveRow = (index: number, dir: -1 | 1) => {
    setRows((prev) => {
      const target = index + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[index], copy[target]] = [copy[target], copy[index]];
      return copy;
    });
  };

  const removeRow = (index: number) => {
    setRows((prev) => prev.filter((_, i) => i !== index));
  };

  const addRow = () => {
    const key = `row-${nextKeyRef.current++}`;
    setRows((prev) => [
      ...prev,
      { key, period: "", company: "", role: "", projectId: "", span: 1 },
    ]);
  };

  return (
    <ActionForm action={saveExperience} submitLabel="Save experience" stickyFooter>
      <input type="hidden" name="rowCount" value={rows.length} />

      <div className="admin-exp-list">
        {rows.length > 0 && (
          <div className="admin-exp-head" aria-hidden="true">
            <span>Period</span>
            <span>Company</span>
            <span>Role</span>
            <span>Linked project</span>
            <span>Years</span>
            <span />
          </div>
        )}

        {rows.map((row, i) => (
          <div key={row.key} className="admin-card admin-exp-row">
            <div className="admin-exp-mobile-bar">
              <span className="admin-exp-index">Row {i + 1}</span>
              <div className="admin-row-actions">
                <button
                  type="button"
                  disabled={i === 0}
                  onClick={() => moveRow(i, -1)}
                  className="admin-button admin-ghost admin-icon-btn"
                  title="Move up"
                  aria-label={`Move row ${i + 1} up`}
                >
                  ↑
                </button>
                <button
                  type="button"
                  disabled={i === rows.length - 1}
                  onClick={() => moveRow(i, 1)}
                  className="admin-button admin-ghost admin-icon-btn"
                  title="Move down"
                  aria-label={`Move row ${i + 1} down`}
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => removeRow(i)}
                  className="admin-button admin-danger admin-icon-btn"
                  title="Remove row"
                  aria-label={`Remove row ${i + 1}`}
                >
                  ×
                </button>
              </div>
            </div>

            <label className="admin-exp-cell">
              <span className="admin-exp-label">Period</span>
              <input
                name={`period_${i}`}
                value={row.period}
                placeholder="2023—2025"
                onChange={(e) => updateRow(i, "period", e.target.value)}
                required
              />
            </label>

            <label className="admin-exp-cell">
              <span className="admin-exp-label">Company</span>
              <input
                name={`company_${i}`}
                value={row.company}
                placeholder="Company"
                onChange={(e) => updateRow(i, "company", e.target.value)}
                required
              />
            </label>

            <label className="admin-exp-cell admin-exp-span-2">
              <span className="admin-exp-label">Role</span>
              <input
                name={`role_${i}`}
                value={row.role}
                placeholder="Role"
                onChange={(e) => updateRow(i, "role", e.target.value)}
                required
              />
            </label>

            <label className="admin-exp-cell">
              <span className="admin-exp-label">Linked project</span>
              <select
                name={`projectId_${i}`}
                value={row.projectId}
                onChange={(e) => updateRow(i, "projectId", e.target.value)}
              >
                <option value="">None</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="admin-exp-cell">
              <span className="admin-exp-label">Span (years)</span>
              <input
                name={`span_${i}`}
                type="number"
                min={1}
                max={10}
                value={row.span}
                onChange={(e) => {
                  const n = Number(e.target.value);
                  updateRow(i, "span", Number.isFinite(n) && n >= 1 ? n : 1);
                }}
              />
            </label>

            <div className="admin-exp-desktop-actions">
              <div className="admin-row-actions">
                <button
                  type="button"
                  disabled={i === 0}
                  onClick={() => moveRow(i, -1)}
                  className="admin-button admin-ghost admin-icon-btn"
                  title="Move up"
                  aria-label={`Move row ${i + 1} up`}
                >
                  ↑
                </button>
                <button
                  type="button"
                  disabled={i === rows.length - 1}
                  onClick={() => moveRow(i, 1)}
                  className="admin-button admin-ghost admin-icon-btn"
                  title="Move down"
                  aria-label={`Move row ${i + 1} down`}
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => removeRow(i)}
                  className="admin-button admin-danger admin-icon-btn"
                  title="Remove row"
                  aria-label={`Remove row ${i + 1}`}
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {rows.length === 0 && <p className="admin-muted">No experience rows yet. Add one below.</p>}

      <div className="admin-add-row-wrap">
        <button type="button" onClick={addRow} className="admin-button admin-ghost">
          + Add row
        </button>
      </div>
    </ActionForm>
  );
}
