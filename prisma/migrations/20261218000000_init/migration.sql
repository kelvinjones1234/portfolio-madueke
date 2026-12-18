-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "SiteSettings" (
    "id" INTEGER NOT NULL DEFAULT 1,
    "brand" JSONB NOT NULL,

    CONSTRAINT "SiteSettings_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Project" (
    "id" TEXT NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "name" TEXT NOT NULL,
    "italic" BOOLEAN NOT NULL,
    "bg" TEXT NOT NULL,
    "bd" TEXT NOT NULL,
    "mobileTabW" INTEGER NOT NULL,
    "scope" TEXT NOT NULL,
    "position" TEXT NOT NULL,
    "time" TEXT NOT NULL,
    "tags" TEXT[],
    "links" JSONB NOT NULL,
    "collaborators" JSONB NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "ExperienceEntry" (
    "id" SERIAL NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "period" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "projectId" TEXT,
    "span" INTEGER NOT NULL DEFAULT 1,

    CONSTRAINT "ExperienceEntry_pkey" PRIMARY KEY ("id")
);

