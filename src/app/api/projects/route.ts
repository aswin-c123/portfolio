import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export const dynamic = 'force-dynamic';

function checkPass(req: NextRequest): boolean {
  const pass = req.headers.get('x-admin-pass') || '';
  const expected = process.env.ADMIN_PASSPHRASE || 'aswin-2026';
  return pass === expected;
}

export async function GET() {
  try {
    const projects = await db.project.findMany({
      orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
    });
    return NextResponse.json(projects);
  } catch (error) {
    console.error('GET /api/projects error:', error);
    return NextResponse.json({ error: 'Failed to fetch projects' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    if (!checkPass(req)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await req.json();
    const { title, description, tech, repoUrl, liveUrl, imageUrl, featured, order } = body;
    if (!title || !description) {
      return NextResponse.json({ error: 'Title and description are required' }, { status: 400 });
    }
    const project = await db.project.create({
      data: {
        title: String(title).slice(0, 120),
        description: String(description).slice(0, 1000),
        tech: String(tech || '').slice(0, 300),
        repoUrl: String(repoUrl || '').slice(0, 300),
        liveUrl: String(liveUrl || '').slice(0, 300),
        imageUrl: String(imageUrl || '').slice(0, 500),
        featured: Boolean(featured),
        order: Number.isFinite(Number(order)) ? Number(order) : 0,
      },
    });
    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    console.error('POST /api/projects error:', error);
    return NextResponse.json({ error: 'Failed to create project' }, { status: 500 });
  }
}
