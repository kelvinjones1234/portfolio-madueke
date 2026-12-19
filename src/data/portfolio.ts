// Snapshot of the database, written by `npm run content:export` (runs before build).
import content from "./published.json";

export type ProjectId = string;

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCollaborator {
  label: string;
  href: string;
}

export interface ProjectSlide {
  url: string;
  caption?: string;
}

export interface PortfolioProject {
  id: ProjectId;
  name: string;
  italic: boolean;
  /** Solid cardstock surface harmonized with DESIGN.md Warm Charcoal -> Graphite ramp */
  bg: string;
  bd: string;
  mobileTabW: number;
  scope: string;
  position: string;
  time: string;
  tags: string[];
  links: ProjectLink[];
  collaborators: ProjectCollaborator[];
  slides?: ProjectSlide[];
}

export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  projectId: ProjectId | null;
}

export interface EducationEntry {
  school: string;
  year: string;
  certificate: string;
}

export const BRAND = content.brand;

export const PROJECTS = content.projects as PortfolioProject[];

export const EXPERIENCE = content.experience as ExperienceEntry[];

const contentWithEducation = content as typeof content & { education?: EducationEntry[] };

export const EDUCATION = (contentWithEducation.education ?? []) as EducationEntry[];

export const JOB_YEARS_SPAN: number[] = content.jobYearsSpan;
