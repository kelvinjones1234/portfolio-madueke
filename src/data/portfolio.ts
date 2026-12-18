import content from "./content.json";

export type ProjectId =
  | "squid"
  | "metadrop"
  | "walletconnect"
  | "zora"
  | "status"
  | "opera";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectCollaborator {
  label: string;
  href: string;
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
}

export interface ExperienceEntry {
  period: string;
  company: string;
  role: string;
  projectId: ProjectId | null;
}

// Content lives in ./content.json so it can be edited from /admin.
export const BRAND = content.brand;

export const PROJECTS = content.projects as PortfolioProject[];

export const EXPERIENCE = content.experience as ExperienceEntry[];

export const JOB_YEARS_SPAN: number[] = content.jobYearsSpan;
