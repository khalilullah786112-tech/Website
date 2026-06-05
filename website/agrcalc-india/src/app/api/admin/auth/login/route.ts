// POST /api/admin/auth/login
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/auth';
import { rateLimit, rateLimitResponse } from '@/lib/security';
import { z } from 'zod';

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function POST(req: NextRequest) {
  if (!rateLimit(req)) return rateLimitResponse();

  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: 'Invalid input' }, { status: 400 });

  const { email, password } = parsed.data;

  // Simple single-admin auth — check env vars
  const adminEmail = process.env.ADMIN_EMAIL ?? 'admin@agrcalcindia.com';
  const adminPassword = process.env.ADMIN_PASSWORD ?? 'admin123';

  if (email !== adminEmail) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });
  }

  // In dev, allow plain-text password from env; in production hash it
  const isValid = adminPassword.startsWith('$2')
    ? await bcrypt.compare(password, adminPassword)
    : password === adminPassword;

  if (!isValid) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 });

  const token = await signToken({ email, role: 'admin' });
  const response = NextResponse.json({ success: true, email, role: 'admin' });
  response.cookies.set('admin_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 86400,
    path: '/',
  });
  return response;
}
