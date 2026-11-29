import { db } from '@/lib/db';
import { Portfolio } from '@/components/portfolio/portfolio';
import type { ProjectItem } from '@/components/portfolio/portfolio';

export const dynamic = 'force-dynamic';

export default async function Home() {
  let initialProjects: ProjectItem[] = [];
  try {
    const rows = await db.project.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
    initialProjects = rows.map((r) => ({
      ...r,
      createdAt: r.createdAt.toISOString(),
      updatedAt: r.updatedAt.toISOString(),
    }));
  } catch (error) {
    console.error('Failed to load projects:', error);
  }

  return <Portfolio initialProjects={initialProjects} />;
}
