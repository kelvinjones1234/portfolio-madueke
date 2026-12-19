"use client";

import { useRef, useState } from "react";
import { ActionForm } from "@/app/admin/ActionForm";
import { saveSkills } from "@/app/admin/actions";
import type { SkillGroup } from "@/data/portfolio";

interface EditableRow {
  key: string;
  category: string;
  skills: string;
}

export function SkillsEditor({
  initialSkillGroups,
}: {
  initialSkillGroups: SkillGroup[];
}) {
  const nextKeyRef = useRef(initialSkillGroups.length);
  const [rows, setRows] = useState<EditableRow[]>(() =>
    initialSkillGroups.map((group, i) => ({
      key: `skill-${i}`,
      category: group.category,
      skills: group.skills.join(", "),
    })),
  );

  const updateRow = (index: number, field: "category" | "skills", value: string) => {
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
    const key = `skill-${nextKeyRef.current++}`;
    setRows((prev) => [...prev, { key, category: "", skills: "" }]);
  };

  return (
    <ActionForm action={saveSkills} submitLabel="Save core skills" stickyFooter>
      <input type="hidden" name="rowCount" value={rows.length} />

      <div className="admin-exp-list">
        {rows.length > 0 && (
          <div className="admin-exp-head admin-skills-head" aria-hidden="true">
            <span>Category</span>
            <span>Skills (comma or new line separated)</span>
            <span />
          </div>
        )}

        {rows.map((row, i) => (
          <div key={row.key} className="admin-card admin-exp-row admin-skills-row">
            <div className="admin-exp-mobile-bar">
              <span className="admin-exp-index">Group {i + 1}</span>
              <div className="admin-row-actions">
                <button
                  type="button"
                  disabled={i === 0}
                  onClick={() => moveRow(i, -1)}
                  className="admin-button admin-ghost admin-icon-btn"
                  title="Move up"
                  aria-label={`Move group ${i + 1} up`}
                >
                  ↑
                </button>
                <button
                  type="button"
                  disabled={i === rows.length - 1}
                  onClick={() => moveRow(i, 1)}
                  className="admin-button admin-ghost admin-icon-btn"
                  title="Move down"
                  aria-label={`Move group ${i + 1} down`}
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => removeRow(i)}
                  className="admin-button admin-danger admin-icon-btn"
                  title="Remove group"
                  aria-label={`Remove group ${i + 1}`}
                >
                  ×
                </button>
              </div>
            </div>

            <label className="admin-exp-cell">
              <span className="admin-exp-label">Category</span>
              <input
                name={`category_${i}`}
                value={row.category}
                placeholder="e.g. Frontend"
                onChange={(e) => updateRow(i, "category", e.target.value)}
                required
              />
            </label>

            <label className="admin-exp-cell">
              <span className="admin-exp-label">Skills</span>
              <textarea
                name={`skills_${i}`}
                value={row.skills}
                placeholder="React.js, Next.js, Tailwind CSS"
                onChange={(e) => updateRow(i, "skills", e.target.value)}
                rows={2}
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
                  aria-label={`Move group ${i + 1} up`}
                >
                  ↑
                </button>
                <button
                  type="button"
                  disabled={i === rows.length - 1}
                  onClick={() => moveRow(i, 1)}
                  className="admin-button admin-ghost admin-icon-btn"
                  title="Move down"
                  aria-label={`Move group ${i + 1} down`}
                >
                  ↓
                </button>
                <button
                  type="button"
                  onClick={() => removeRow(i)}
                  className="admin-button admin-danger admin-icon-btn"
                  title="Remove group"
                  aria-label={`Remove group ${i + 1}`}
                >
                  ×
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {rows.length === 0 && <p className="admin-muted">No skill groups yet. Add one below.</p>}

      <div className="admin-add-row-wrap">
        <button type="button" onClick={addRow} className="admin-button admin-ghost">
          + Add group
        </button>
      </div>
    </ActionForm>
  );
}
