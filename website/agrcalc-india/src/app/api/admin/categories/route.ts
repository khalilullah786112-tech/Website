// GET | POST | DELETE categories
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { slugify } from '@/lib/security';
import prisma from '@/lib/db';
import { z } from 'zod';

async function requireAdmin(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return null;
  return await verifyToken(token);
}

const categorySchema = z.object({
  name: z.string().min(2).max(100),
  description: z.string().max(300).optional(),
});

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  try {
    const categories = await prisma.category.findMany({ orderBy: { name: 'asc' } });
    return NextResponse.json({ categories });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  try {
    const category = await prisma.category.create({
      data: { name: parsed.data.name, slug: slugify(parsed.data.name), description: parsed.data.description },
    });
    return NextResponse.json({ category }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Category with that name may already exist' }, { status: 400 });
  }
}
