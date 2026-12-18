import { useId, type ReactNode } from "react";

// Plain markup helpers, usable from server components.

export function Field({
  label,
  name,
  defaultValue,
  textarea = false,
  rows = 3,
  type = "text",
  hint,
  placeholder,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string | number;
  textarea?: boolean;
  rows?: number;
  type?: string;
  hint?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="admin-field">
      <span>{label}</span>
      {textarea ? (
        <textarea
          name={name}
          rows={rows}
          defaultValue={String(defaultValue ?? "")}
          placeholder={placeholder}
          required={required}
        />
      ) : (
        <input
          name={name}
          type={type}
          defaultValue={defaultValue ?? ""}
          placeholder={placeholder}
          required={required}
        />
      )}
      {hint && <small>{hint}</small>}
    </label>
  );
}

export function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  const headingId = useId();
  return (
    <section className="admin-section" aria-labelledby={headingId}>
      <div className="admin-section-head">
        <h2 id={headingId} className="admin-section-title">
          {title}
        </h2>
        {description && <p className="admin-section-desc">{description}</p>}
      </div>
      {children}
    </section>
  );
}
