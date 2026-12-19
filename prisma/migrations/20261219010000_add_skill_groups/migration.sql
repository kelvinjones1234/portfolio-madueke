-- CreateTable
CREATE TABLE "SkillGroup" (
    "id" SERIAL NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "category" TEXT NOT NULL,
    "skills" TEXT[],
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "SkillGroup_pkey" PRIMARY KEY ("id")
);

-- Seed default core skills
INSERT INTO "SkillGroup" ("sortOrder", "category", "skills") VALUES
    (0, 'Frontend', ARRAY['JavaScript (ES6+)', 'React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'responsive design']),
    (1, 'Backend & APIs', ARRAY['Python', 'Django', 'Django REST Framework', 'REST APIs', 'server-side application development']),
    (2, 'Databases & Infrastructure', ARRAY['PostgreSQL', 'SQLite', 'Prisma', 'Supabase', 'Vercel', 'Cloudflare R2']),
    (3, 'Integrations', ARRAY['Paystack', 'Monnify', 'payment workflows', 'webhooks', 'AI API integration']),
    (4, 'Tools', ARRAY['Git', 'GitHub', 'Postman', 'SEO plugins']),
    (5, 'Sales & Marketing', ARRAY['Customer and market research', 'product positioning', 'copy']);
