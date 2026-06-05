import { NextRequest, NextResponse } from 'next/server';

// In-memory rate limiter (production: use Redis)
const requestMap = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000; // 1 minute
const MAX_REQUESTS = 100;

export function rateLimit(req: NextRequest): boolean {
  const ip = req.headers.get('x-forwarded-for') ?? req.headers.get('x-real-ip') ?? 'unknown';
  const now = Date.now();
  const entry = requestMap.get(ip);

  if (!entry || now > entry.resetAt) {
    requestMap.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true; // allowed
  }
  entry.count++;
  return entry.count <= MAX_REQUESTS;
}

export function rateLimitResponse(): NextResponse {
  return NextResponse.json({ error: 'Too many requests. Please try again later.' }, { status: 429 });
}

// XSS sanitization helper (DOMPurify-like, server-side)
export function sanitizeHtml(input: string): string {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/on\w+="[^"]*"/gi, '')
    .replace(/on\w+='[^']*'/gi, '');
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-');
}
