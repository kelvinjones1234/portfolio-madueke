export function normalizeWhatsAppNumber(raw: string | undefined | null): string {
  return (raw ?? "").replace(/\D/g, "");
}

/** Returns a wa.me chat link, or null when no valid number is configured. */
export function whatsappHref(number: string | undefined | null): string | null {
  const digits = normalizeWhatsAppNumber(number);
  if (digits.length < 7 || digits.length > 15) return null;
  return `https://wa.me/${digits}`;
}

/** Ask Vercel Blob to serve PDFs as attachments so the browser downloads them. */
export function portfolioDownloadHref(url: string | undefined | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url, "https://local.invalid");
    if (parsed.hostname.endsWith(".blob.vercel-storage.com") && !parsed.searchParams.has("download")) {
      parsed.searchParams.set("download", "1");
    }
    if (url.startsWith("/")) return `${parsed.pathname}${parsed.search}${parsed.hash}`;
    return parsed.toString();
  } catch {
    return url;
  }
}
