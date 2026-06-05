// GET | PUT | DELETE single article
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { sanitizeHtml, slugify } from '@/lib/security';
import prisma from '@/lib/db';
import { z } from 'zod';

async function requireAdmin(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return null;
  return await verifyToken(token);
}

const updateSchema = z.object({
  title: z.string().min(3).max(300).optional(),
  content: z.string().min(10).optional(),
  excerpt: z.string().max(500).optional(),
  featuredImage: z.string().optional(),
  imageAlt: z.string().max(200).optional(),
  categoryId: z.string().optional(),
  status: z.enum(['draft', 'published', 'scheduled']).optional(),
  publishAt: z.string().nullable().optional(),
  metaTitle: z.string().max(70).optional(),
  metaDesc: z.string().max(160).optional(),
  focusKeyword: z.string().max(100).optional(),
  tags: z.array(z.string()).optional(),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
});

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  try {
    const article = await prisma.article.findUnique({
      where: { id },
      include: { category: true, tags: { include: { tag: true } }, faqs: { orderBy: { order: 'asc' } } },
    });
    if (!article) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json({ article });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const data = parsed.data;
  const updateData: Record<string, unknown> = { ...data };
  if (data.content) updateData.content = sanitizeHtml(data.content);
  if (data.publishAt !== undefined) updateData.publishAt = data.publishAt ? new Date(data.publishAt) : null;
  if (data.content) updateData.readTime = Math.ceil((data.content.split(' ').length) / 200);

  // Handle FAQs update — replace all
  if (data.faqs !== undefined) {
    await prisma.faq.deleteMany({ where: { articleId: id } });
    updateData.faqs = {
      create: data.faqs.map((f, i) => ({ question: f.question, answer: f.answer, order: i })),
    };
  }

  // Handle tags update
  if (data.tags !== undefined) {
    await prisma.articleTag.deleteMany({ where: { articleId: id } });
    for (const tagName of data.tags) {
      const tagSlug = slugify(tagName);
      const tag = await prisma.tag.upsert({
        where: { slug: tagSlug },
        create: { name: tagName, slug: tagSlug },
        update: {},
      });
      await prisma.articleTag.create({ data: { articleId: id, tagId: tag.id } });
    }
    delete updateData.tags;
  }

  try {
    const article = await prisma.article.update({ where: { id }, data: updateData as Parameters<typeof prisma.article.update>[0]['data'] });
    return NextResponse.json({ article });
  } catch {
    return NextResponse.json({ error: 'Failed to update article' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  try {
    await prisma.article.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'Failed to delete article' }, { status: 500 });
  }
}
