"use client";

import { useState } from "react";
import { copyToClipboard } from "@/lib/helsinkiTime";

export function CopyUrlButton({ url }: { url: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyToClipboard(url);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="admin-button admin-ghost admin-icon-btn"
    >
      {copied ? "Copied" : "Copy URL"}
    </button>
  );
}
