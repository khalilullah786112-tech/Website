// POST /api/admin/images — upload image (multipart form)
// GET /api/admin/images — list images
import { NextRequest, NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { rateLimit, rateLimitResponse } from '@/lib/security';
import prisma from '@/lib/db';
import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE = 5 * 1024 * 1024; // 5 MB

async function requireAdmin(req: NextRequest) {
  const token = req.cookies.get('admin_token')?.value;
  if (!token) return null;
  return await verifyToken(token);
}

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const folder = searchParams.get('folder') ?? undefined;

  try {
    const images = await prisma.image.findMany({
      where: folder ? { folder } : undefined,
      orderBy: { uploadedAt: 'desc' },
      take: 100,
    });
    return NextResponse.json({ images });
  } catch {
    return NextResponse.json({ error: 'Database error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  if (!rateLimit(req)) return rateLimitResponse();
  const admin = await requireAdmin(req);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get('file') as File | null;
  const folder = (formData.get('folder') as string) ?? 'gallery';
  const altText = (formData.get('altText') as string) ?? '';

  if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 });
  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json({ error: 'Invalid file type. Only JPEG, PNG, WebP, GIF allowed.' }, { status: 400 });
  }
  if (file.size > MAX_SIZE) {
    return NextResponse.json({ error: 'File too large. Maximum 5MB allowed.' }, { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Sanitize filename
  const ext = file.type.split('/')[1] ?? 'jpg';
  const safeName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
  const uploadDir = join(process.cwd(), 'public', 'uploads', folder);
  await mkdir(uploadDir, { recursive: true });
  await writeFile(join(uploadDir, safeName), buffer);

  const url = `/uploads/${folder}/${safeName}`;

  try {
    const image = await prisma.image.create({
      data: {
        filename: safeName,
        url,
        altText: altText || null,
        folder,
        fileSize: file.size,
        mimeType: file.type,
      },
    });
    return NextResponse.json({ image }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to save image record' }, { status: 500 });
  }
}
