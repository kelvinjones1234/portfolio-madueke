import { connection } from "next/server";

// Admin pages always render fresh from the database, so they block prerendering.
export const instant = false;

import { SkillsEditor } from "@/app/admin/(panel)/skills/SkillsEditor";
import { readContent } from "@/lib/contentStore";

export default async function SkillsPage() {
  await connection();
  const { skillGroups } = await readContent();

  return (
    <main className="admin-main">
      <div className="admin-page-header">
        <h1>Core Skills</h1>
        <p className="admin-note">
          Add, reorder, edit, or remove skill groups shown below Education on the About page.
          Separate skills with commas or new lines. Changes publish immediately.
        </p>
      </div>
      <SkillsEditor initialSkillGroups={skillGroups} />
    </main>
  );
}
