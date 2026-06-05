# AgrCalcIndia v2 — Deployment Guide

## Overview

AgrCalcIndia v2 is a production-grade Next.js 15 platform with:
- 100+ agriculture calculators and land converters
- 20 Indian state pages with enhanced agriculture data
- 9 languages (en, hi, ur, bn, mr, gu, pa, ta, te)
- Blog CMS with Admin Dashboard at `/admin`
- AI Agricultural Assistant (OpenAI GPT-4o-mini streaming)
- PostgreSQL + Prisma ORM
- SEO: structured data, sitemaps, hreflang, ISR
- Internal linking engine

---

## Prerequisites

- **Node.js** 18.17+ (recommended: Node.js 20 LTS)
- **npm** 9+ or **pnpm** 8+
- **PostgreSQL** 14+ (for production) — or SQLite (dev only)
- **OpenAI API key** (optional — AI assistant falls back to demo mode without it)

---

## Quick Start (Local Development)

```bash
# 1. Install dependencies
cd agrcalc-india
npm install

# 2. Copy environment template
cp .env.example .env.local

# 3. Edit .env.local — set DATABASE_URL and other values (see below)

# 4. Set up the database (SQLite by default for dev)
npx prisma generate
npx prisma db push

# 5. Seed admin user
npx ts-node --project tsconfig.json -e "
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();
prisma.user.create({
  data: {
    email: 'admin@agrcalcindia.com',
    passwordHash: bcrypt.hashSync('changeme123', 12),
    role: 'admin'
  }
}).then(() => { console.log('Admin created'); prisma.\$disconnect(); });
"

# 6. Start development server
npm run dev
# App runs at http://localhost:3000
# Admin dashboard at http://localhost:3000/admin
```

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | Database connection string |
| `JWT_SECRET` | ✅ | Secret for admin JWT tokens (min 32 chars) |
| `ADMIN_EMAIL` | ✅ | Initial admin email address |
| `ADMIN_PASSWORD` | ✅ | Initial admin password (change after first login) |
| `NEXT_PUBLIC_BASE_URL` | ✅ | Your production domain (e.g. `https://agrcalcindia.com`) |
| `OPENAI_API_KEY` | ⚪ | OpenAI key for AI assistant (falls back to demo if absent) |
| `NEXT_PUBLIC_GA_ID` | ⚪ | Google Analytics 4 measurement ID (e.g. `G-XXXXXXXXXX`) |
| `NEXT_PUBLIC_CLARITY_ID` | ⚪ | Microsoft Clarity project ID |
| `NEXT_PUBLIC_GSC_VERIFICATION` | ⚪ | Google Search Console meta verification content |
| `NEXT_PUBLIC_BING_VERIFICATION` | ⚪ | Bing Webmaster Tools meta verification content |
| `UPLOAD_DIR` | ⚪ | Absolute path for media uploads (default: `./public/uploads`) |

---

## Production Build

```bash
# 1. Set environment variables for production
export DATABASE_URL="postgresql://user:pass@host:5432/agrcalc"
export JWT_SECRET="your-very-long-random-secret-at-least-32-chars"
export NEXT_PUBLIC_BASE_URL="https://agrcalcindia.com"

# 2. Generate Prisma client
npx prisma generate

# 3. Run database migrations
npx prisma migrate deploy

# 4. Build
npm run build

# 5. Start
npm run start
```

---

## Deployment Options

### Option 1: Vercel (Recommended)

1. Push code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import repository
3. Add all environment variables in **Settings → Environment Variables**
4. For PostgreSQL: use [Vercel Postgres](https://vercel.com/storage/postgres) or [Neon](https://neon.tech) (free tier available)
5. Deploy

**Vercel Postgres connection string format:**
```
DATABASE_URL="postgresql://user:pass@ep-xxxx.us-east-1.aws.neon.tech/agrcalc?sslmode=require"
```

### Option 2: Railway

1. Create project at [railway.app](https://railway.app)
2. Add **PostgreSQL** service → copy `DATABASE_URL`
3. Add **Node.js** service → connect to GitHub repo
4. Set environment variables
5. Railway auto-runs `npm run build && npm run start`

### Option 3: Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npx prisma generate
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
```

```bash
docker build -t agrcalc-india .
docker run -p 3000:3000 \
  -e DATABASE_URL="postgresql://..." \
  -e JWT_SECRET="..." \
  -e NEXT_PUBLIC_BASE_URL="https://agrcalcindia.com" \
  agrcalc-india
```

---

## Database Setup (PostgreSQL)

### Using Neon (Free Tier — Recommended for Vercel)

1. Go to [neon.tech](https://neon.tech) → Create account → New project
2. Copy the **connection string** (pooled connection for app, direct for migrations)
3. Set in `.env`:
   ```
   DATABASE_URL="postgresql://user:pass@ep-xxxx.neon.tech/neondb?sslmode=require"
   ```
4. Run migrations:
   ```bash
   npx prisma migrate deploy
   ```

### Using Supabase (Alternative)

1. Go to [supabase.com](https://supabase.com) → New project
2. Settings → Database → **Connection string** (URI)
3. Replace `[YOUR-PASSWORD]` in the string
4. Set as `DATABASE_URL`

### SQLite (Development Only)

```bash
# .env.local
DATABASE_URL="file:./dev.db"
```
> ⚠️ SQLite is NOT suitable for production. Use PostgreSQL for any live deployment.

---

## Admin Dashboard

Access at: `https://yourdomain.com/admin`

### Features
- **Dashboard**: Overview stats (articles, drafts, scheduled)
- **Articles**: Create, edit, delete, schedule blog posts
- **Media Library**: Upload images with auto-WebP compression
- **Categories**: Manage blog categories and tags

### First Login
```
Email: admin@agrcalcindia.com
Password: changeme123  ← change immediately after first login
```

### Changing Admin Password
Login to `/admin` → the admin panel has a profile settings page.

Or via database:
```bash
npx ts-node -e "
const {PrismaClient} = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();
prisma.user.update({
  where: { email: 'admin@agrcalcindia.com' },
  data: { passwordHash: bcrypt.hashSync('newStrongPassword!', 12) }
}).then(() => prisma.\$disconnect());
"
```

---

## AI Agricultural Assistant

The AI widget (`/src/components/ai/AiAssistantWidget.tsx`) uses OpenAI GPT-4o-mini.

- **With `OPENAI_API_KEY`**: Full streaming AI responses in 9 languages
- **Without `OPENAI_API_KEY`**: Falls back to intelligent demo responses (still functional)

The API endpoint is at `POST /api/ai-assistant`. It accepts:
```json
{
  "messages": [{ "role": "user", "content": "..." }],
  "lang": "hi",
  "context": { "page": "tool", "tool": "acre to bigha calculator" }
}
```

---

## Adding Google AdSense

Replace `<AdPlaceholder>` components with real AdSense units:

1. Get approved at [adsense.google.com](https://adsense.google.com)
2. In `src/components/layout/AdPlaceholder.tsx`, replace the placeholder div:

```tsx
<ins
  className="adsbygoogle"
  style={{ display: 'block' }}
  data-ad-client="ca-pub-XXXXXXXXXXXXXXXXX"
  data-ad-slot="XXXXXXXXXX"
  data-ad-format="auto"
  data-full-width-responsive="true"
/>
```

3. Add AdSense script to `src/app/[lang]/layout.tsx`:
```tsx
<Script
  async
  src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXX"
  crossOrigin="anonymous"
  strategy="lazyOnload"
/>
```

---

## SEO Configuration

| Feature | File | Notes |
|---|---|---|
| Sitemap index | `src/app/sitemap.xml/route.ts` | Points to 4 sub-sitemaps |
| Tool sitemap | `src/app/tool-sitemap.xml/route.ts` | All tools × 9 langs |
| State sitemap | `src/app/state-sitemap.xml/route.ts` | All states × 9 langs |
| Blog sitemap | `src/app/blog-sitemap.xml/route.ts` | Auto-updates from DB |
| Image sitemap | `src/app/image-sitemap.xml/route.ts` | Media library images |
| Robots.txt | `src/app/robots.ts` | Auto-generated |
| OG Images | `src/app/api/og/route.tsx` | Dynamic per page |

Update `BASE_URL` in `src/app/sitemap.xml/route.ts` when you deploy to your domain.

---

## Adding New Content

### New Tool
1. Open `src/data/tools/index.ts`
2. Add a `Tool` object — page at `/en/tool/my-slug` is **auto-generated**

### New State
1. Open `src/data/states/index.ts`
2. Add a `StateInfo` object — page at `/en/state/my-slug` is **auto-generated**
3. Optionally add enhanced data to `src/data/states/enhanced.ts`

### New Blog Post
Option A (Static): Add to `src/data/blog/index.ts`
Option B (CMS): Use `/admin` dashboard → Create Article

---

## Performance

This v2 build targets Core Web Vitals:
- **LCP < 2.5s** — ISR caching (tools: 1hr, blog: 5min), priority images
- **CLS < 0.1** — Fixed image dimensions, skeleton states, no layout shifts
- **INP < 200ms** — Dynamic imports for AI widget and admin components

ISR revalidation periods:
```ts
// Tool pages
export const revalidate = 3600;  // 1 hour

// State pages
export const revalidate = 3600;  // 1 hour

// Blog pages
export const revalidate = 300;   // 5 minutes
```

---

## Internal Linking Engine

Located at `src/lib/internalLinks.ts`. Functions:

| Function | Purpose |
|---|---|
| `getRelatedTools(content, opts)` | Find tools related to content text |
| `getRelatedStates(content, opts)` | Find states mentioned in content |
| `buildRelatedToolsSection(slug, category)` | Same-category tools for a tool page |
| `injectInternalLinks(html, lang)` | Auto-inject `<a>` tags into HTML content |
| `getPopularTools(max)` | Homepage / sidebar popular tools list |

---

## Project Structure (v2)

```
agrcalc-india/
├── prisma/
│   └── schema.prisma              # DB schema (User, Article, Category, etc.)
├── src/
│   ├── app/
│   │   ├── [lang]/                # All frontend pages (9 languages)
│   │   │   ├── page.tsx           # Homepage
│   │   │   ├── layout.tsx         # Root layout (Analytics, AI widget)
│   │   │   ├── tool/[slug]/       # 53+ tool pages (ISR 1hr)
│   │   │   ├── state/[slug]/      # 20 state pages (ISR 1hr)
│   │   │   ├── blog/              # Blog listing + articles (ISR 5min)
│   │   │   ├── about/
│   │   │   ├── contact/
│   │   │   └── privacy-policy/
│   │   ├── admin/                 # Admin dashboard (protected)
│   │   │   ├── login/
│   │   │   ├── dashboard/
│   │   │   ├── articles/
│   │   │   └── media/
│   │   ├── api/
│   │   │   ├── admin/             # CRUD APIs (auth-protected)
│   │   │   ├── ai-assistant/      # OpenAI streaming endpoint
│   │   │   └── og/                # Dynamic OG image generation
│   │   ├── sitemap.xml/           # Sitemap index
│   │   ├── tool-sitemap.xml/      # Tool sitemap
│   │   ├── state-sitemap.xml/     # State sitemap
│   │   ├── blog-sitemap.xml/      # Blog sitemap (DB-powered)
│   │   └── image-sitemap.xml/     # Media sitemap
│   ├── components/
│   │   ├── ai/                    # AiAssistantWidget
│   │   ├── analytics/             # GA4 + Clarity scripts
│   │   ├── home/                  # Homepage sections
│   │   ├── layout/                # Header, Footer, AdPlaceholder
│   │   ├── seo/                   # Schemas, Breadcrumbs
│   │   ├── tools/                 # Calculator UI, RelatedToolsGrid
│   │   └── ui/                    # LazyReveal, shared UI
│   ├── data/
│   │   ├── tools/                 # 53 tool definitions
│   │   ├── states/                # 20 states + enhanced data (all 20)
│   │   ├── blog/                  # Static blog posts
│   │   └── translations/          # 9 language JSON files
│   ├── lib/
│   │   ├── db.ts                  # Prisma client singleton
│   │   ├── internalLinks.ts       # Internal linking engine
│   │   └── utils.ts               # Shared utilities
│   └── types/index.ts
├── public/
│   ├── logo.svg
│   ├── logo-icon.svg
│   └── manifest.webmanifest
├── .env.example                   # Environment template
├── DATABASE.md                    # Database schema docs
└── DEPLOYMENT.md                  # This file
```

---

## Troubleshooting

| Issue | Solution |
|---|---|
| `PrismaClientInitializationError` | Check `DATABASE_URL` is set and database is reachable |
| Admin login fails | Verify `JWT_SECRET` is set; re-seed admin user |
| AI widget shows "Unable to connect" | Check `OPENAI_API_KEY` or test fallback demo mode |
| Sitemap returns 500 | Check `NEXT_PUBLIC_BASE_URL` is set correctly |
| Images not uploading | Check `UPLOAD_DIR` is writable; disk space available |
| Build fails on `prisma generate` | Run `npx prisma generate` before `npm run build` |

---

## Support

For questions: contact@agrcalcindia.com
