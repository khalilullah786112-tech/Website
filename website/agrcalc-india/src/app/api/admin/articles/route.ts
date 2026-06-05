// GET all articles | POST create article
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { rateLimit, rateLimitResponse, sanitizeHtml, slugify } from '@/lib/security';
import prisma from '@/lib/db';
import { z } from 'zod';

async function requireAdmin(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return null;
  return await verifyToken(token);
}

const articleSchema = z.object({
  title: z.string().min(3).max(300),
  content: z.string().min(10),
  excerpt: z.string().max(500).optional(),
  featuredImage: z.string().url().optional().or(z.literal('')),
  imageAlt: z.string().max(200).optional(),
  categoryId: z.string().optional(),
  status: z.enum(['draft', 'published', 'scheduled']).default('draft'),
  publishAt: z.string().optional(),
  metaTitle: z.string().max(70).optional(),
  metaDesc: z.string().max(160).optional(),
  focusKeyword: z.string().max(100).optional(),
  tags: z.array(z.string()).optional(),
  faqs: z.array(z.object({ question: z.string(), answer: z.string() })).optional(),
  slug: z.string().optional(),
});

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get('page') ?? '1');
  const status = searchParams.get('status') ?? undefined;
  const take = 20;

  try {
    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where: status ? { status } : undefined,
        include: { category: true, tags: { include: { tag: true } } },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * take,
        take,
      }),
      prisma.article.count({ where: status ? { status } : undefined }),
    ]);
    return NextResponse.json({ articles, total, page, pages: Math.ceil(total / take) });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!rateLimit(req)) return rateLimitResponse();
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await req.json();
  const parsed = articleSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });

  const data = parsed.data;
  const slug = data.slug || slugify(data.title);
  const content = sanitizeHtml(data.content);

  try {
    // Ensure slug is unique
    const existing = await prisma.article.findUnique({ where: { slug } });
    const finalSlug = existing ? `${slug}-${Date.now()}` : slug;

    const article = await prisma.article.create({
      data: {
        title: data.title,
        slug: finalSlug,
        content,
        excerpt: data.excerpt,
        featuredImage: data.featuredImage || null,
        imageAlt: data.imageAlt,
        categoryId: data.categoryId || null,
        status: data.status,
        publishAt: data.publishAt ? new Date(data.publishAt) : null,
        metaTitle: data.metaTitle,
        metaDesc: data.metaDesc,
        focusKeyword: data.focusKeyword,
        readTime: Math.ceil((content.split(' ').length) / 200),
        faqs: data.faqs
          ? { create: data.faqs.map((f, i) => ({ question: f.question, answer: f.answer, order: i })) }
          : undefined,
      },
    });

    // Handle tags
    if (data.tags?.length) {
      for (const tagName of data.tags) {
        const tagSlug = slugify(tagName);
        const tag = await prisma.tag.upsert({
          where: { slug: tagSlug },
          create: { name: tagName, slug: tagSlug },
          update: {},
        });
        await prisma.articleTag.upsert({
          where: { articleId_tagId: { articleId: article.id, tagId: tag.id } },
          create: { articleId: article.id, tagId: tag.id },
          update: {},
        });
      }
    }

    return NextResponse.json({ article }, { status: 201 });
  } catch (err) {
    console.error('Create article error:', err);
    return NextResponse.json({ error: 'Failed to create article' }, { status: 500 });
  }
}
