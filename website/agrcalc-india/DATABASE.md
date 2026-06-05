# AgrCalcIndia v2 — Database Documentation

## Overview

AgrCalcIndia uses **PostgreSQL** (production) or **SQLite** (development) managed via **Prisma ORM**.

- **ORM**: Prisma 5.x
- **Dev database**: SQLite (`file:./dev.db`)
- **Production database**: PostgreSQL 14+
- **Schema file**: `prisma/schema.prisma`

---

## Quick Setup

```bash
# 1. Install dependencies (includes @prisma/client)
npm install

# 2. Set DATABASE_URL in .env.local

# 3. Generate Prisma client
npx prisma generate

# 4. Development: push schema without migrations
npx prisma db push

# 4. Production: run migrations
npx prisma migrate deploy

# 5. View data in Prisma Studio
npx prisma studio
```

---

## Schema Overview

```
┌──────────┐    ┌──────────────┐    ┌────────────┐
│  User    │───>│   Article    │<───│  Category  │
└──────────┘    └──────────────┘    └────────────┘
                       │
              ┌────────┴────────┐
              ▼                 ▼
         ┌─────────┐    ┌────────────┐
         │   FAQ   │    │ ArticleTag │
         └─────────┘    └────────────┘
                               │
                               ▼
                          ┌─────────┐
                          │   Tag   │
                          └─────────┘
┌──────────────┐    ┌─────────────────┐
│    Image     │    │  ScheduledPost  │
└──────────────┘    └─────────────────┘
```

---

## Table Definitions

### `users` — Admin Users

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | String (cuid) | PK | Unique identifier |
| `email` | String | UNIQUE, NOT NULL | Login email |
| `passwordHash` | String | NOT NULL | bcrypt hash (cost 12) |
| `role` | String | DEFAULT 'admin' | User role |
| `createdAt` | DateTime | DEFAULT now() | Creation timestamp |
| `updatedAt` | DateTime | auto-update | Last update timestamp |

**Notes:**
- Only admin users exist (no public user registration)
- Passwords are hashed with bcryptjs (cost factor 12)
- JWT tokens expire after 24 hours (configurable via `JWT_SECRET`)

---

### `articles` — Blog Articles

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | String (cuid) | PK | Unique identifier |
| `title` | String | NOT NULL | Article title |
| `slug` | String | UNIQUE, NOT NULL | URL-friendly identifier |
| `content` | String | NOT NULL | Full article content (HTML) |
| `excerpt` | String | NULLABLE | Short description (≤300 chars) |
| `featuredImage` | String | NULLABLE | Path to featured image |
| `metaTitle` | String | NULLABLE | SEO meta title (≤60 chars) |
| `metaDescription` | String | NULLABLE | SEO meta description (≤160 chars) |
| `focusKeyword` | String | NULLABLE | Primary SEO keyword |
| `status` | String | DEFAULT 'draft' | `draft` / `published` / `scheduled` |
| `publishAt` | DateTime | NULLABLE | Scheduled publish datetime |
| `categoryId` | String | FK → categories.id | Article category |
| `authorId` | String | FK → users.id | Article author |
| `createdAt` | DateTime | DEFAULT now() | Creation timestamp |
| `updatedAt` | DateTime | auto-update | Last update timestamp |

**Status values:**
- `draft` — Not visible to public
- `published` — Visible immediately
- `scheduled` — Visible after `publishAt` datetime

---

### `categories` — Blog Categories

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | String (cuid) | PK | Unique identifier |
| `name` | String | NOT NULL | Display name |
| `slug` | String | UNIQUE, NOT NULL | URL identifier |
| `description` | String | NULLABLE | Category description |
| `createdAt` | DateTime | DEFAULT now() | Creation timestamp |
| `updatedAt` | DateTime | auto-update | Last update timestamp |

**Pre-seeded categories:**
1. `government-schemes` — Government Schemes
2. `pm-kisan` — PM Kisan
3. `crop-guides` — Crop Guides
4. `fertilizer-guides` — Fertilizer Guides
5. `irrigation` — Irrigation
6. `organic-farming` — Organic Farming
7. `farming-technology` — Farming Technology
8. `tractor-guides` — Tractor Guides
9. `agriculture-finance` — Agriculture Finance

---

### `tags` — Article Tags

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | String (cuid) | PK | Unique identifier |
| `name` | String | UNIQUE, NOT NULL | Tag display name |
| `slug` | String | UNIQUE, NOT NULL | URL identifier |
| `createdAt` | DateTime | DEFAULT now() | Creation timestamp |

---

### `article_tags` — Many-to-Many: Articles ↔ Tags

| Column | Type | Constraints | Description |
|---|---|---|---|
| `articleId` | String | FK → articles.id | Article reference |
| `tagId` | String | FK → tags.id | Tag reference |

Composite primary key: (`articleId`, `tagId`)

---

### `faqs` — Article FAQs

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | String (cuid) | PK | Unique identifier |
| `articleId` | String | FK → articles.id | Parent article |
| `question` | String | NOT NULL | FAQ question |
| `answer` | String | NOT NULL | FAQ answer |
| `order` | Int | DEFAULT 0 | Display order |
| `createdAt` | DateTime | DEFAULT now() | Creation timestamp |

**Notes:**
- FAQs are rendered with FAQ Schema (JSON-LD) on article pages
- Ordered by `order` ASC

---

### `images` — Media Library

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | String (cuid) | PK | Unique identifier |
| `filename` | String | NOT NULL | Original filename |
| `filepath` | String | UNIQUE, NOT NULL | Server path (relative to upload dir) |
| `url` | String | NOT NULL | Public-accessible URL |
| `altText` | String | NULLABLE | Accessibility alt text |
| `mimeType` | String | NOT NULL | e.g. `image/webp`, `image/jpeg` |
| `size` | Int | NOT NULL | File size in bytes |
| `width` | Int | NULLABLE | Image width in pixels |
| `height` | Int | NULLABLE | Image height in pixels |
| `folder` | String | DEFAULT 'articles' | Storage folder |
| `uploadedBy` | String | FK → users.id | Uploader |
| `createdAt` | DateTime | DEFAULT now() | Upload timestamp |

**Folder values:** `articles`, `tools`, `states`, `gallery`

**Upload pipeline:**
1. File received via multipart POST to `/api/admin/images`
2. Validated: only image/* MIME types; max 5MB
3. Auto-converted to WebP (via `sharp`)
4. Saved to `UPLOAD_DIR/{folder}/`
5. URL and metadata stored in this table

---

### `scheduled_posts` — Publishing Scheduler

| Column | Type | Constraints | Description |
|---|---|---|---|
| `id` | String (cuid) | PK | Unique identifier |
| `articleId` | String | FK → articles.id | Target article |
| `publishAt` | DateTime | NOT NULL | When to publish |
| `status` | String | DEFAULT 'pending' | `pending` / `published` / `cancelled` |
| `createdAt` | DateTime | DEFAULT now() | Creation timestamp |

**Note:** Scheduled publishing is processed by a cron job or by checking `publishAt < NOW()` on each request to the blog listing API.

---

## Relationships Summary

```
users
  └─< articles (one user → many articles, via authorId)

categories
  └─< articles (one category → many articles, via categoryId)

articles
  ├─< article_tags >─ tags  (many-to-many)
  ├─< faqs             (one article → many FAQs)
  └─< scheduled_posts  (one article → one scheduled post)

users
  └─< images (one user → many uploaded images, via uploadedBy)
```

---

## Common Queries

### Get all published articles (newest first)
```sql
SELECT a.*, c.name AS category_name, u.email AS author_email
FROM articles a
JOIN categories c ON a."categoryId" = c.id
JOIN users u ON a."authorId" = u.id
WHERE a.status = 'published'
  AND (a."publishAt" IS NULL OR a."publishAt" <= NOW())
ORDER BY a."createdAt" DESC
LIMIT 10;
```

### Get article with FAQs and tags
```sql
SELECT a.*, 
  json_agg(DISTINCT jsonb_build_object('question', f.question, 'answer', f.answer) ORDER BY (f."order")) AS faqs,
  json_agg(DISTINCT t.name) AS tags
FROM articles a
LEFT JOIN faqs f ON f."articleId" = a.id
LEFT JOIN article_tags at ON at."articleId" = a.id
LEFT JOIN tags t ON t.id = at."tagId"
WHERE a.slug = 'my-article-slug'
GROUP BY a.id;
```

### Publish scheduled articles (run periodically)
```sql
UPDATE articles
SET status = 'published'
WHERE status = 'scheduled'
  AND "publishAt" <= NOW()
  AND "publishAt" IS NOT NULL;
```

### Media library by folder
```sql
SELECT * FROM images
WHERE folder = 'articles'
ORDER BY "createdAt" DESC
LIMIT 50;
```

---

## Prisma Client Usage

```typescript
import { prisma } from '@/lib/db';

// Get published articles
const articles = await prisma.article.findMany({
  where: { status: 'published' },
  include: { category: true, author: true, faqs: { orderBy: { order: 'asc' } } },
  orderBy: { createdAt: 'desc' },
  take: 10,
});

// Create article
const article = await prisma.article.create({
  data: {
    title: 'New Article',
    slug: 'new-article',
    content: '<p>Content here</p>',
    status: 'draft',
    categoryId: 'category-id',
    authorId: 'user-id',
  },
});

// Update article status
await prisma.article.update({
  where: { id: 'article-id' },
  data: { status: 'published' },
});
```

---

## Migration Commands

```bash
# Create a new migration (dev)
npx prisma migrate dev --name "add_field_to_articles"

# Apply all pending migrations (production)
npx prisma migrate deploy

# Reset database (dev only — destroys all data)
npx prisma migrate reset

# View current migration status
npx prisma migrate status

# Open Prisma Studio (GUI)
npx prisma studio
```

---

## Switching from SQLite to PostgreSQL

1. Update `prisma/schema.prisma`:
```prisma
datasource db {
  provider = "postgresql"  // ← change from "sqlite"
  url      = env("DATABASE_URL")
}
```

2. Update `DATABASE_URL` in environment to PostgreSQL connection string

3. Run:
```bash
npx prisma generate
npx prisma migrate deploy
```

---

## Backup & Restore

### PostgreSQL backup
```bash
pg_dump $DATABASE_URL > backup_$(date +%Y%m%d_%H%M%S).sql
```

### PostgreSQL restore
```bash
psql $DATABASE_URL < backup_20241201_120000.sql
```

### Automated backups on Neon/Supabase
Both services provide automatic daily backups on paid plans. Enable via their dashboard.
