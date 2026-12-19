"use client";

import { createContext, useContext, type ReactNode } from "react";
import {
  BRAND,
  EDUCATION,
  EXPERIENCE,
  JOB_YEARS_SPAN,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";
import type { SiteContent } from "@/lib/contentStore";

const defaultContent: SiteContent = {
  brand: BRAND,
  projects: PROJECTS,
  experience: EXPERIENCE,
  education: EDUCATION,
  skillGroups: SKILL_GROUPS,
  jobYearsSpan: JOB_YEARS_SPAN,
};

const PortfolioContentContext = createContext<SiteContent>(defaultContent);

export function PortfolioContentProvider({
  content,
  children,
}: {
  content: SiteContent;
  children: ReactNode;
}) {
  return (
    <PortfolioContentContext.Provider value={content}>
      {children}
    </PortfolioContentContext.Provider>
  );
}

export function usePortfolioContent(): SiteContent {
  return useContext(PortfolioContentContext);
}
