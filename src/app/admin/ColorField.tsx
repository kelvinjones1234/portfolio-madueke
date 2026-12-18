"use client";

import { useEffect, useRef, useState } from "react";

const HEX_RE = /^#[0-9a-fA-F]{6}$/;

/** Hex colour text input paired with a live native colour picker swatch. */
export function ColorField({
  label,
  name,
  defaultValue = "#25262C",
  hint = "#RRGGBB",
}: {
  label: string;
  name: string;
  defaultValue?: string;
  hint?: string;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [value, setValue] = useState(defaultValue);
  const pickerValue = HEX_RE.test(value) ? value : "#25262C";

  useEffect(() => {
    const form = inputRef.current?.form;
    if (!form) return;
    const onReset = () => setValue(defaultValue);
    form.addEventListener("reset", onReset);
    return () => form.removeEventListener("reset", onReset);
  }, [defaultValue]);

  return (
    <label className="admin-field">
      <span>{label}</span>
      <div className="admin-color-row">
        <input
          type="color"
          aria-label={`${label} colour picker`}
          value={pickerValue}
          onChange={(e) => setValue(e.target.value.toUpperCase())}
          className="admin-color-swatch"
        />
        <input
          ref={inputRef}
          name={name}
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="#25262C"
          maxLength={7}
          className="admin-mono-input"
        />
      </div>
      {hint && <small>{hint}</small>}
    </label>
  );
}
