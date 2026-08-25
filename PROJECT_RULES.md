# PROJECT RULES — Hassan Painting Co.

**This file is the single source of truth for design and engineering.**  
Every developer or AI agent must read this document before modifying the project. All future changes must remain consistent with these rules.

---

## 1. Project Overview

| Item | Detail |
|------|--------|
| Business | Residential & commercial painting services |
| Market | Toronto, Ontario, Canada |
| Goal | Generate painting service leads and quote requests while building a premium local brand |
| Design goal | Minimal, elegant, modern, professional, human-designed |

**Brand feeling:** Craftsmanship, trust, precision, cleanliness, professionalism, premium service, reliability.

**Visual reference:** Premium Toronto architectural / construction service sites — not generic small-business templates.

---

## 2. Technology Stack

| Layer | Choice |
|-------|--------|
| Framework | Next.js (App Router) |
| Language | JavaScript |
| Styling | Tailwind CSS |
| Database | PostgreSQL |
| Animation | GSAP (+ ScrollTrigger) |
| Images | `next/image` |

---

## 3. Design Philosophy

- Less visual noise, stronger typography, better spacing, high-quality imagery, subtle motion.
- Prefer typography, spacing, and photography over decorative UI.
- Design every section as if it was manually art-directed.
- Do not make every section visually identical — use intentional asymmetry and varied compositions.
- Conversion-focused without looking like a SaaS template.

**Style keywords:** Minimal, premium, editorial, architectural, professional, clean, human-designed.

---

## 4. Approved Color System

**Maximum of three brand colors. Never add a fourth without explicit approval.**

| Token | Name | Hex | Tailwind class prefix | Usage |
|-------|------|-----|----------------------|--------|
| `brand.ink` | Ink | `#111111` | `brand-ink` | Text, navigation, dark sections, primary buttons |
| `brand.ivory` | Warm Ivory | `#F5F3EE` | `brand-ivory` | Main background, light sections, cards |
| `brand.terracotta` | Terracotta | `#C96A3D` | `brand-terracotta` | Primary accent, CTA highlights, selected/active states |

### Color rules

- Never replace brand colors randomly.
- Never introduce generic Tailwind palette colors (`blue-500`, `green-500`, `red-500`, `gray-500`, `purple-500`, etc.) into production UI.
- Use brand tokens (`bg-brand-ink`, `text-brand-terracotta`) instead of hardcoded HEX values in components.
- Opacity variations of the three approved colors are allowed for borders, overlays, and subtle hierarchy (e.g. `border-brand-ink/10`, `bg-brand-ink/5`).
- Use terracotta sparingly — important CTAs and small highlights only. Do not flood the UI with accent color.

---

## 5. Typography Rules

- Style: modern editorial sans-serif.
- Maximum **two** font families:
  - **Display:** Syne — headlines and brand moments
  - **Body:** Source Sans 3 — body, UI, forms
- Strong display hierarchy; large headlines with controlled line length.
- Medium-sized body text; keep paragraphs readable.
- Do not use excessive font weights (prefer regular, medium, semibold).
- Use typography to create hierarchy instead of cards and decorations.

---

## 6. Spacing Rules

- Use generous whitespace; keep content density low.
- Use Tailwind spacing scale consistently (`4`, `6`, `8`, `12`, `16`, `24`, `32`).
- Avoid arbitrary values unless visually necessary.
- Let important sections breathe.

---

## 7. Layout Rules

- Consistent max content width via `Container` (`max-w-6xl` / editorial wide variants where needed).
- Full-width sections strategically; large photography.
- Asymmetrical layouts where appropriate.
- Avoid placing every element inside a card.
- Subtle, consistent border radius (`rounded-sm` / `rounded` only). Avoid excessive rounded UI.
- Shadows sparingly.

---

## 8. Component Rules

- One responsibility per component.
- Prefer reusable components; do not create duplicates.
- Avoid giant page components — compose from sections.
- Keep animation logic separate from business logic.
- Keep database logic separate from UI.
- Clear naming; no unnecessary abstractions.
- Do not redesign existing components without checking this design system.

**Folders:**

```
app/
components/ui/
components/layout/
components/sections/
components/forms/
components/animations/
lib/
lib/animations/
lib/utils/
lib/data/
lib/db/
lib/seo/
database/
public/images/
styles/
```

---

## 9. Animation Rules

- Animation must feel intentional, premium, and subtle.
- Do not animate everything. Do not animate simply because GSAP is available.
- Prefer opacity, transform, clip-path, and reveal animations.
- Short, natural durations. No bouncing, childish effects, or constant looping.
- Respect `prefers-reduced-motion`.
- Recommended: hero text reveal, image reveal, scroll-triggered section reveal, subtle image scale, nav entrance, gallery transitions, CTA reveal.
- Implemented motion toolkit (`components/animations`):
  - Cinematic language via shared `CinematicScene` (2D only): sticky scrub + image treatment + sequenced typography (scale / opacity / horizontal↔vertical)
  - Variants: `fullBleed`, `clipOpen`, `wash` — same motion family, different structure
  - Used across Home section bridges and Services / Projects / About / Areas / FAQ / Contact
  - Hero remains the editorial → expand signature; Process / horizontal gallery keep their own scroll forms
  - Smooth scroll via Lenis + ScrollTrigger sync
  - No decorative 3D / perspective UI
  - `Parallax` / image parallax scrub
  - `TextReveal`, `StaggerReveal`, directional `Reveal`, `CtaReveal`
- On mobile, pin/scrub sections fall back to stacked vertical reveals.

---

## 10. GSAP Rules

- Use GSAP only inside client components when required.
- Use `gsap.context()` for cleanup; clean up on unmount.
- Use ScrollTrigger carefully; avoid memory leaks.
- Keep animation code in `components/animations` or `lib/animations`.
- Keep animations lightweight.

---

## 11. Responsive Rules

- Breakpoints: mobile, tablet, desktop, large desktop.
- Design mobile intentionally — do not merely shrink desktop layouts.
- Navigation must be redesigned for mobile (drawer / overlay).
- Typography must scale appropriately.
- Images must maintain correct aspect ratios.
- Touch targets must be sufficiently large (min ~44px).

---

## 12. Accessibility Rules

- Semantic HTML and correct heading hierarchy.
- Visible focus states using brand colors.
- Sufficient contrast (ink on ivory, ivory on ink).
- Form labels associated with inputs; clear error messaging.
- Respect reduced motion preferences.
- Interactive elements keyboard-accessible.

---

## 13. SEO Rules

- Next.js Metadata API with unique metadata per page.
- Open Graph + canonical URLs.
- `robots.txt` and `sitemap.xml`.
- Semantic HTML.
- Structured data: LocalBusiness, Service, FAQ where applicable.
- Location-aware copy (Toronto, Ontario).

---

## 14. Image Rules

- Always use `next/image`.
- Optimize and lazy-load non-critical images.
- Prefer large editorial photography over decorative graphics.
- Maintain aspect ratios; avoid layout shift (width/height or `fill` + sized parent).
- Store local assets under `public/images/`.

---

## 15. Coding Conventions

- JavaScript (no TypeScript in this project).
- App Router only.
- Prefer Server Components; mark `"use client"` only when needed (forms, GSAP, mobile nav).
- Server-ready data access in `lib/db` and `lib/data`.
- Clear, descriptive file names matching component purpose.

---

## 16. File Structure

See Component Rules. Route map:

| Route | Page |
|-------|------|
| `/` | Home |
| `/services` | Services index |
| `/services/residential-painting` | Residential |
| `/services/commercial-painting` | Commercial |
| `/services/interior-painting` | Interior |
| `/services/exterior-painting` | Exterior |
| `/projects` | Projects |
| `/about` | About |
| `/service-areas` | Service areas |
| `/faq` | FAQ |
| `/contact` | Contact |
| `/quote` | Request a quote |

---

## 17. Do Not-Do List

- Never add a fourth brand color without explicit approval.
- Never replace the brand colors randomly.
- Never introduce generic Tailwind colors into production UI.
- Never hardcode HEX when a brand token exists.
- Do not redesign components without checking the design system.
- Do not create duplicate components.
- Do not add animations without a UX reason.
- Do not use excessive rounded cards or card grids.
- Do not use excessive shadows, glassmorphism, or huge gradients.
- Do not create generic AI-looking sections or marketing fluff.
- Do not use fake awards, certifications, reviews, years, statistics, or guarantees.
- Do not overuse terracotta / CTAs.
- Do not make every section animate.
- Avoid template-like SaaS design, pill clusters, badge spam, and icon overload.

---

## 18. Future Development Rules

1. Read this file before any change.
2. All new pages must visually belong to the same design system.
3. Extend seed/schema data through `lib/data` and `database/schema.sql` — keep UI and DB concerns separate.
4. Quote and contact submissions go through API routes with validation.
5. If real company details become available, replace placeholders without changing the visual system.
6. Update this document when the design system intentionally changes (colors, type, spacing, architecture).

---

*Last aligned with the implemented design system. Treat deviations as bugs unless this document is updated first.*
