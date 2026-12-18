import { connection } from "next/server";

// Admin pages always render fresh from the database, so they block prerendering.
export const instant = false;

import { ExperienceEditor } from "@/app/admin/(panel)/experience/ExperienceEditor";
import { readContent } from "@/lib/contentStore";

export default async function ExperiencePage() {
  await connection();
  const { experience, projects, jobYearsSpan } = await readContent();

  return (
    <main className="admin-main">
      <div className="admin-page-header">
        <h1>Experience</h1>
        <p className="admin-note">
          Add, reorder, edit, or remove career timeline rows and the year span each takes on the
          About page. Changes publish immediately.
        </p>
      </div>
      <ExperienceEditor
        initialExperience={experience}
        initialSpans={jobYearsSpan}
        projects={projects.map((p) => ({ id: p.id, name: p.name }))}
      />
    </main>
  );
}
