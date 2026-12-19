import { connection } from "next/server";

// Admin pages always render fresh from the database, so they block prerendering.
export const instant = false;

import { ActionForm } from "@/app/admin/ActionForm";
import { ColorField } from "@/app/admin/ColorField";
import {
  createProjectAction,
  deleteProjectAction,
  moveProjectAction,
  saveProject,
} from "@/app/admin/actions";
import { Field, Section } from "@/app/admin/fields";
import { ProjectCard } from "@/app/admin/(panel)/projects/ProjectCard";
import { SlidesEditor } from "@/app/admin/(panel)/projects/SlidesEditor";
import type { PortfolioProject } from "@/data/portfolio";
import { listAssets } from "@/lib/assetStore";
import { readContent } from "@/lib/contentStore";

const asLines = (items: { label: string; href: string }[]) =>
  items.map((i) => `${i.label} | ${i.href}`).join("\n");

const isImageName = (name: string) => /\.(png|jpe?g|gif|webp|svg)$/i.test(name);

function ProjectFormFields({
  project,
  availableImages,
  isNew = false,
}: {
  project?: PortfolioProject;
  availableImages: { name: string; url: string }[];
  isNew?: boolean;
}) {
  return (
    <>
      <Section title="Basics">
        <div className="admin-grid-2">
          <Field label="Name" name="name" defaultValue={project?.name} required={isNew} />
          {isNew && (
            <Field
              label="Slug ID"
              name="id"
              placeholder="auto-from-name"
              hint="Optional lowercase URL/ID slug."
            />
          )}
          <Field
            label="Position"
            name="position"
            defaultValue={project?.position}
            placeholder="Lead Product Designer"
            required={isNew}
          />
          <Field
            label="Time"
            name="time"
            defaultValue={project?.time}
            placeholder="2025 — Present"
            required={isNew}
          />
          <Field
            label="Tags"
            name="tags"
            defaultValue={project?.tags.join(", ") ?? ""}
            hint="Comma separated."
          />
        </div>
        <Field
          label="Scope"
          name="scope"
          defaultValue={project?.scope}
          textarea
          rows={4}
          required={isNew}
        />
      </Section>

      <Section title="Appearance">
        <div className="admin-grid-3">
          <ColorField
            label="Background colour"
            name="bg"
            defaultValue={project?.bg ?? "#25262C"}
          />
          <ColorField
            label="Border colour"
            name="bd"
            defaultValue={project?.bd ?? "#36373F"}
          />
          <Field
            label="Mobile tab width (px)"
            name="mobileTabW"
            type="number"
            defaultValue={project?.mobileTabW ?? 140}
          />
        </div>
        <label className="admin-check">
          <input type="checkbox" name="italic" defaultChecked={project?.italic ?? false} />
          <span>Italic title</span>
        </label>
      </Section>

      <Section
        title="Screenshots & images"
        description="Upload images from your computer and set their order. Image #1 is displayed first on the project card."
      >
        <SlidesEditor
          initialSlides={project?.slides ?? []}
          availableImages={availableImages}
          isNew={isNew}
        />
      </Section>

      <Section title="Links & collaborators">
        <div className="admin-grid-2">
          <Field
            label="Links"
            name="links"
            defaultValue={asLines(project?.links ?? [])}
            textarea
            rows={3}
            hint="One per line: Label | https://…"
          />
          <Field
            label="Collaborators (optional)"
            name="collaborators"
            defaultValue={asLines(project?.collaborators ?? [])}
            textarea
            rows={3}
            hint="One per line: Name | https://…. Leave blank to hide the With row on the site."
          />
        </div>
      </Section>
    </>
  );
}

export default async function ProjectsPage() {
  await connection();
  const [{ projects }, assets] = await Promise.all([readContent(), listAssets()]);
  const availableImages = assets
    .filter((a) => isImageName(a.name))
    .map((a) => ({ name: a.name, url: a.url }));

  return (
    <main className="admin-main">
      <div className="admin-page-header">
        <h1>Projects</h1>
        <p className="admin-note">
          Add, reorder, edit, or remove portfolio projects. Changes publish immediately.
        </p>
      </div>

      <details className="admin-card admin-add-details">
        <summary className="admin-add-summary">
          <span>+ Add new project</span>
          <span className="admin-muted">Create a new folder tab</span>
        </summary>
        <div className="admin-project-body">
          <ActionForm
            action={createProjectAction}
            submitLabel="Create project"
            pendingLabel="Creating…"
            resetOnSuccess
          >
            <ProjectFormFields availableImages={availableImages} isNew />
          </ActionForm>
        </div>
      </details>

      <div className="admin-list-head">
        <h2>All projects</h2>
        <span className="admin-count-pill">{projects.length}</span>
      </div>

      {projects.length === 0 && <p className="admin-muted">No projects yet.</p>}

      <div className="admin-stack">
        {projects.map((p, index) => (
          <ProjectCard
            key={p.id}
            name={p.name}
            id={p.id}
            position={p.position}
            time={p.time}
            bg={p.bg}
            bd={p.bd}
            italic={p.italic ?? false}
            imageCount={p.slides?.length ?? 0}
            orderControls={
              <div className="admin-order-controls">
                <form action={moveProjectAction}>
                  <input type="hidden" name="id" value={p.id} />
                  <input type="hidden" name="direction" value="up" />
                  <button
                    type="submit"
                    disabled={index === 0}
                    className="admin-button admin-ghost admin-icon-btn"
                    title="Move up"
                    aria-label={`Move ${p.name} up`}
                  >
                    ↑
                  </button>
                </form>
                <form action={moveProjectAction}>
                  <input type="hidden" name="id" value={p.id} />
                  <input type="hidden" name="direction" value="down" />
                  <button
                    type="submit"
                    disabled={index === projects.length - 1}
                    className="admin-button admin-ghost admin-icon-btn"
                    title="Move down"
                    aria-label={`Move ${p.name} down`}
                  >
                    ↓
                  </button>
                </form>
              </div>
            }
          >
            <ActionForm action={saveProject} submitLabel="Save changes">
              <input type="hidden" name="id" value={p.id} />
              <ProjectFormFields project={p} availableImages={availableImages} />
            </ActionForm>

            <div className="admin-danger-zone">
              <span className="admin-muted">Remove this project from the portfolio</span>
              <ActionForm
                action={deleteProjectAction}
                submitLabel="Delete project"
                pendingLabel="Deleting…"
                className="admin-inline"
                buttonClassName="admin-button admin-danger admin-sm-btn"
                confirmMessage={`Delete "${p.name}"? Linked experience rows will keep their text with no linked project.`}
              >
                <input type="hidden" name="id" value={p.id} />
              </ActionForm>
            </div>
          </ProjectCard>
        ))}
      </div>
    </main>
  );
}
