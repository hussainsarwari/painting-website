# PROMPT — Upgrade Hassan Painting to OddJob-style structure + Admin Dashboard

> Copy everything below the line into a new Cursor Agent chat.
> Reference site for **structure / UX patterns only**: https://oddjob.ca/
> Do **not** copy OddJob copy, colours, logos, photos, or layout pixels.

---

## Role

You are upgrading the existing **Hassan Painting Co.** Next.js site in this repo.  
Goal: keep Hassan’s brand, stack, and content rules, but raise conversion and clarity to the level of a strong Toronto local-service site like OddJob — plus add a private **admin dashboard** for leads.

Read and obey `PROJECT_RULES.md` before every change.

## Non-negotiables

1. **Update this repo** — do not scaffold a new project from scratch.
2. **Stack stays:** Next.js App Router, JavaScript (no TypeScript), Tailwind, Ant Design, Motion (`motion/react`), MySQL (`mysql2`), `next/image`.
3. **Colours stay (tokens only):** cream `#FFDBBB`, sand `#CCBEB1`, taupe `#997E67`, espresso `#664930`. No OddJob green. No extra brand colours.
4. **Primary CTA stays:** “Get a free estimate” → `/quote`.
5. **English UI**, Toronto / GTA. No invented awards, fake stats, fake reviews, or fake guarantees.
6. **Do not copy** OddJob (or any competitor) wording, images, or assets.
7. Public site stays **minimal** — not a SaaS dashboard look. Ant Design only for forms, FAQ collapse, drawers, messages, and the **admin** UI.
8. Respect `prefers-reduced-motion`. Motion = subtle fade/translate only.

---

## What “like OddJob” means for Hassan (structure, not clone)

Borrow these **patterns**:

| OddJob pattern | Hassan adaptation |
|----------------|-------------------|
| Clear local H1 + short hook | Painting in Toronto / GTA; calm, craft-focused hook |
| Audience split | **Homeowners** vs **Commercial / property** (not handyman PM jargon unless accurate) |
| Most-requested services | Interior, exterior, commercial, cabinets, prep — scannable blocks |
| 3-step process | Estimate → Schedule → Paint / handoff |
| Trust strip | Only real claims (licensed/insured, free estimate, tidy crews) — no fake awards |
| Areas served | Toronto + GTA neighbourhoods from `lib/data/service-areas.js` |
| Reviews | Use existing testimonials data; do not invent reviews |
| FAQ + final CTA | Keep; tighten copy |
| Persistent Book CTA | Persistent **Get a free estimate** in header |
| Deep service / area pages | Strengthen `/services`, `/services/[slug]`, `/service-areas` |
| Advice Hub (optional later) | Skip unless asked; focus on conversion + dashboard first |

Do **not** add: job search marketplace UI, membership programs, green neon CTAs, card spam, award badge walls with fake logos.

---

## Current codebase (start here)

- Homepage sections: `app/page.js` + `components/sections/*`
- Data: `lib/data/{site,services,faqs,testimonials,service-areas,projects,content}.js`
- Forms/API: `app/quote`, `app/contact`, `app/api/quote`, `app/api/contact`
- DB: `database/schema.sql`, `lib/db/quotes.js`
- Rules: `PROJECT_RULES.md`

Preserve working quote/contact flows. Extend schema only when needed for the dashboard.

---

## Phase 1 — Public site upgrade

### 1.1 Header / nav
- Logo, phone, primary CTA always visible.
- Nav: Services, Work (or Projects), About, Areas, FAQ, Contact.
- Optional audience links or subtle Homeowner / Commercial paths that filter messaging — still painting-only.
- Mobile: Ant Design Drawer.

### 1.2 Hero (full-bleed)
- Dominant full-bleed painting/home imagery (existing Unsplash OK if no real photos yet).
- Brand name as a strong first-viewport signal.
- One H1, one short supporting line, one primary CTA (+ phone secondary).
- Optional: simple “I need interior / exterior / commercial” chooser that deep-links to services or pre-fills quote — keep minimal, no marketplace search bar unless it stays elegant and on-brand.

### 1.3 Trust bar
- Short factual strip only (e.g. free estimates, Toronto & GTA, licensed & insured **if true in content**). No fake badges.

### 1.4 Homepage section order (target)
1. Hero  
2. Trust bar  
3. Why / promise (short)  
4. Most requested / core services  
5. Process (3 steps)  
6. Areas preview  
7. Testimonials  
8. FAQ (top 5)  
9. Final CTA  

Tighten spacing and typography; avoid card grids and decoration.

### 1.5 Service & area pages
- Stronger service detail pages with scope, process, FAQ snippet, estimate CTA.
- Areas page clear and SEO-friendly (unique titles/descriptions).
- JSON-LD LocalBusiness / FAQ where already used — keep and improve.

### 1.6 Quote form UX
- Prefill service type from query (`?service=interior-painting`) when linked from services.
- Clear success/error via Ant Design `message`.
- Keep validation in `lib/utils/validate.js`.

---

## Phase 2 — Admin dashboard (private)

Build a simple internal dashboard to manage leads from MySQL.

### 2.1 Auth (required)
- Protect `/admin/*` with a simple secure approach suitable for this stack, e.g.:
  - Env-based admin credentials + httpOnly session cookie (preferred), **or**
  - Next.js middleware checking a signed session cookie.
- Use env vars: `ADMIN_EMAIL` / `ADMIN_PASSWORD` (or `ADMIN_PASSWORD_HASH`) and a `SESSION_SECRET`.
- No public registration. Single-operator admin is fine.
- Logout route. Unauthenticated users → `/admin/login`.

### 2.2 Admin pages
| Route | Purpose |
|-------|---------|
| `/admin/login` | Login form |
| `/admin` | Overview: counts (new quotes, new contacts), recent leads |
| `/admin/quotes` | Table of quote requests; filter by status; search |
| `/admin/quotes/[id]` | Detail + status update + internal notes (if you add notes column) |
| `/admin/contacts` | Contact messages list + status |
| `/admin/contacts/[id]` | Message detail |
| `/admin/settings` (optional) | Read-only site contact info from `siteConfig` |

Use Ant Design Table, Tag, Select, Form for admin only. Keep public site free of dashboard chrome.

### 2.3 API / data layer
- Extend `database/schema.sql` if needed:
  - Ensure `status` values: `new`, `contacted`, `quoted`, `won`, `lost`, `archived` (quotes)
  - Contacts: `new`, `read`, `replied`, `archived`
  - Optional: `admin_notes TEXT`, `admin_users` table if you implement multi-user later (not required v1)
- Add `lib/db/admin.js` (or extend quotes) with list/get/update helpers.
- Admin API routes under `app/api/admin/...` — always verify session; never expose without auth.
- Pagination + status filter.

### 2.4 Seed / docs
- Update `database/schema.sql` (and seed if useful with sample leads).
- Document admin env vars in `.env.example` and README briefly.

---

## Phase 3 — Polish

- Mobile pass: thumb targets, readable type, working drawer, forms usable.
- Metadata unique per page; sitemap/robots still valid.
- No TypeScript. Prefer Server Components; `"use client"` only when needed.
- Match existing folder conventions: `components/{ui,layout,sections,forms,animations}`, `lib/{data,db,seo,theme,utils}`.
- Admin components may live in `components/admin/`.

---

## Implementation order

1. Read `PROJECT_RULES.md` + current homepage/header/quote flow.  
2. Upgrade public sections + nav + hero + quote prefill.  
3. Schema + admin auth + dashboard CRUD for quotes/contacts.  
4. Wire status updates end-to-end.  
5. Smoke-test: home → service → quote → MySQL row → admin list → status change.  
6. Summarize what changed and how to log into admin.

---

## Definition of done

- [ ] Homepage follows the section order above and feels conversion-focused, still Hassan-branded  
- [ ] Header always offers estimate + phone  
- [ ] Service links can prefill the quote form  
- [ ] `/admin/login` works; `/admin/*` blocked without session  
- [ ] Quotes and contacts list/filter/update status from DB  
- [ ] No OddJob copy/assets/colours; no fake awards  
- [ ] `PROJECT_RULES.md` still accurate (update only if you add admin folder conventions)

---

## Out of scope (unless user asks later)

- Blog / Advice Hub  
- Online payment  
- Customer-facing login  
- SMS/email automation providers  
- Multilingual site  
- Copying OddJob’s dual “Book a Job” marketplace search  

---

## First action

Inspect the repo, then implement Phase 1 and Phase 2 in this codebase. Ask only if a real business fact is missing (phone, insurance claim, awards). Otherwise proceed with existing `lib/data` content and placeholders already in the project.
