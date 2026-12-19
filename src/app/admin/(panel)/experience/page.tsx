import { connection } from "next/server";

// Admin pages always render fresh from the database, so they block prerendering.
export const instant = false;

import { EducationEditor } from "@/app/admin/(panel)/experience/EducationEditor";
import { ExperienceEditor } from "@/app/admin/(panel)/experience/ExperienceEditor";
import { readContent } from "@/lib/contentStore";

export default async function ExperiencePage() {
  await connection();
  const { experience, education, projects, jobYearsSpan } = await readContent();

  return (
    <main className="admin-main">
      <div className="admin-page-header">
        <h1>Experience</h1>
        <p className="admin-note">
          Add, reorder, edit, or remove career timeline rows and education entries shown on the
          About page. Changes publish immediately.
        </p>
      </div>
      <div className="admin-list-head">
        <h2>Work experience</h2>
      </div>
      <ExperienceEditor
        initialExperience={experience}
        initialSpans={jobYearsSpan}
        projects={projects.map((p) => ({ id: p.id, name: p.name }))}
      />

      <section className="admin-edu-section" aria-label="Education">
        <div className="admin-list-head">
          <h2>Education</h2>
          <span className="admin-muted">Shown below work experience on the About page.</span>
        </div>
        <EducationEditor initialEducation={education} />
      </section>
    </main>
  );
}
