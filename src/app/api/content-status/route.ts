import { connection } from "next/server";
import { readContent } from "@/lib/contentStore";

// Diagnostic: shows whether THIS deployment can read the database right now (uncached),
// so you can compare localhost vs the live site. Exposes only public profile fields.
export async function GET() {
  await connection(); // always per-request, never prerendered or cached

  const now = new Date().toISOString();
  try {
    const { brand } = await readContent();
    return Response.json(
      { source: "database", now, name: brand.name, role: brand.role },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    const raw = error instanceof Error ? `${error.name}: ${error.message}` : String(error);
    // Never leak connection strings.
    const message = raw.replace(/postgres(ql)?:\/\/\S+/gi, "[redacted-url]").slice(0, 400);
    return Response.json(
      { source: "error — live site would fall back to stale published.json", now, error: message },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    );
  }
}
