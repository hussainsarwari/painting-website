# Hassan Painting Co.

Premium residential & commercial painting website for Toronto, Ontario.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Design system

Read **[PROJECT_RULES.md](./PROJECT_RULES.md)** before making changes. It is the single source of truth for colours, typography, layout, animation, and engineering conventions.

Brand tokens (Tailwind):

- `brand-ink` — `#111111`
- `brand-ivory` — `#F5F3EE`
- `brand-terracotta` — `#C96A3D`

## Database

PostgreSQL schema lives in `database/schema.sql`.

1. Create a database
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`
3. Apply the schema: `psql $DATABASE_URL -f database/schema.sql`

Without `DATABASE_URL`, the site still runs using seed data in `lib/data`. Quote API requests are accepted and logged; they persist when Postgres is connected.

## Stack

Next.js App Router · JavaScript · Tailwind CSS · GSAP · PostgreSQL
"# painting-website" 
