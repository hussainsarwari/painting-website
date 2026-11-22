# PROJECT RULES — Aria

Read this file before changing the project. Future work must stay consistent with these rules.

## 1. Overview

| Item | Detail |
|------|--------|
| Business | Home and property services (painting, repairs, small renovations) |
| Market | Toronto, Ontario, Canada (GTA) |
| Goal | Generate estimate requests with a premium local brand |
| Design | Minimal, calm, scannable, conversion-focused |
| Structure | Hero, trust, promise, services, 3-step process, areas, reviews, FAQ, estimate CTA |

**Brand feeling:** Craft, trust, cleanliness, quiet confidence.

Do not copy competitor copy, colours, logos, photos, or layout pixels.

## 2. Stack (required)

| Layer | Choice |
|-------|--------|
| Framework | Next.js App Router |
| Language | JavaScript (no TypeScript) |
| UI | Ant Design + Tailwind CSS |
| Animation | GSAP (scroll reveals / subtle entrances only) |
| Database | MySQL (`mysql2`) |
| Images | `next/image` |

Do not add Motion, Lenis, Framer Motion, PostgreSQL, or a second UI kit.

## 3. Colour system

Use only these brand colours. Map them through CSS/Tailwind tokens — do not scatter hex in components.

| Token | Hex | Usage |
|-------|-----|--------|
| `white` | `#FFFFFF` | Page background, light surfaces |
| `navy` | `#0C2340` | Headings, nav, body (with opacity), dark sections |
| `rust` | `#C45C26` | Primary CTA |

- Never introduce generic Tailwind palette colours (`blue-500`, `gray-500`, etc.) in production UI.
- Use tokens (`bg-white`, `text-navy`, `bg-rust`). Opacity of the three colours is allowed (`text-navy/65`, `border-navy/10`).
- `rust` is the primary CTA colour.
- Semantic form error colour from Ant Design is allowed for accessibility.

## 4. Minimal design

- **White is the primary background** across public pages. Navy and rust are for type, lines, and CTAs — not full-page dark washes.
- Hero: center orbital image with copy on both sides.
- Outline dots / circles appear as recurring accents (gallery, orbit steps, section corners).
- One primary action per view: **Get a free estimate**.
- Plain language. No happy talk. Short paragraphs. Scannable headings.
- Persistent floating header with logo, sections, phone, and estimate CTA.
- Public site is not a SaaS dashboard. Admin UI may use Ant Design Table/Tag/Form.

## 5. Ant Design

**Public site:** forms, Collapse/FAQ, Drawer (mobile nav), message feedback.  
**Admin (`/admin/*`):** Table, Tag, Select, Form, message.  
Theme through `ConfigProvider` (`lib/theme/antd.js`).

## 6. Motion & geometry

- Keep the site **simple and mostly static**. Prefer no scroll-driven or cinematic GSAP.
- Geometry accents are **outline / stroke** rings, dashed orbits, and soft node dots (static).
- **No 3D** transforms or pointer parallax.
- No Motion/Framer. No page-transition libraries.
- Hover color transitions on links/buttons are fine; avoid pin/scrub marquees and morphs.

## 7. Content & SEO

- English UI. Toronto / GTA / Ontario.
- Unique metadata per page. JSON-LD for LocalBusiness / FAQ where relevant.
- Do not invent awards, years in business, fake reviews, or guarantees.
- Quote and contact submissions go through API routes and MySQL.

## 8. Folders

```
app/  app/admin/  app/api/  app/api/admin/
components/{ui,layout,sections,forms,admin}
lib/{data,db,seo,theme,utils,auth}
database/  styles/
```

## 9. Admin

- `/admin/*` is private. Env credentials + httpOnly signed session cookie.
- Env: `ADMIN_EMAIL`, `ADMIN_PASSWORD` (or `ADMIN_PASSWORD_HASH`), `SESSION_SECRET`.
- No public registration. Quote statuses: `new`, `contacted`, `quoted`, `won`, `lost`, `archived`.
- Contact statuses: `new`, `read`, `replied`, `archived`.
- Database name defaults to `aria`. Create/apply with `npm run db:setup`.

## 10. Do not

- Copy competitor website copy or assets.
- Add a fourth brand colour without updating this file.
- Use marketplace search UI or copy competitor layouts/assets.
- Stamp filled triangles/dots as decoration; prefer animated outline orbits.
- Mark `"use client"` unless the file needs state, Ant Design, or GSAP.
