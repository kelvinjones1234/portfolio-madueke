"use client";

import { useRef, useState } from "react";
import { ActionForm } from "@/app/admin/ActionForm";
import { saveEducation } from "@/app/admin/actions";
import type { EducationEntry } from "@/data/portfolio";

interface EditableRow {
  key: string;
  school: string;
  year: string;
  certificate: string;
}

export function EducationEditor({
  initialEducation,
}: {
  initialEducation: EducationEntry[];
}) {
  const nextKeyRef = useRef(initialEducation.length);
  const [rows, setRows] = useState<EditableRow[]>(() =>
    initialEducation.map((e, i) => ({
      key: `edu-${i}`,
      school: e.school,
      year: e.year,
      certificate: e.certificate,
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
    const key = `edu-${nextKeyRef.current++}`;
    setRows((prev) => [...prev, { key, school: "", year: "", certificate: "" }]);
  };

  return (
    <ActionForm action={saveEducation} submitLabel="Save education" stickyFooter>
      <input type="hidden" name="rowCount" value={rows.length} />

      <div className="admin-exp-list">
        {rows.length > 0 && (
          <div className="admin-exp-head admin-edu-head" aria-hidden="true">
            <span>School attended</span>
            <span>Year</span>
            <span>Certificate</span>
            <span />
          </div>
        )}

        {rows.map((row, i) => (
          <div key={row.key} className="admin-card admin-exp-row admin-edu-row">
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
              <span className="admin-exp-label">School attended</span>
              <input
                name={`school_${i}`}
                value={row.school}
                placeholder="School or university"
                onChange={(e) => updateRow(i, "school", e.target.value)}
                required
              />
            </label>

            <label className="admin-exp-cell">
              <span className="admin-exp-label">Year</span>
              <input
                name={`year_${i}`}
                value={row.year}
                placeholder="2018"
                onChange={(e) => updateRow(i, "year", e.target.value)}
                required
              />
            </label>

            <label className="admin-exp-cell">
              <span className="admin-exp-label">Certificate</span>
              <input
                name={`certificate_${i}`}
                value={row.certificate}
                placeholder="Certificate or degree"
                onChange={(e) => updateRow(i, "certificate", e.target.value)}
                required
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

      {rows.length === 0 && <p className="admin-muted">No education rows yet. Add one below.</p>}

      <div className="admin-add-row-wrap">
        <button type="button" onClick={addRow} className="admin-button admin-ghost">
          + Add row
        </button>
      </div>
    </ActionForm>
  );
}
