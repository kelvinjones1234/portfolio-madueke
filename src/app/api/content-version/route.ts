import { connection } from "next/server";
import { contentVersion, getPublishedContent } from "@/lib/portfolioData";

// Returns the version of the content this deployment would currently serve.
// Uses the same cached read as the public page, so after a remote revalidation
// it only changes once this deployment's cache has been refreshed.
export async function GET() {
  await connection();

  const content = await getPublishedContent();
  return Response.json(
    { version: contentVersion(content) },
    { headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}
