# Aria

Minimal website for Toronto home and property services, plus a private admin dashboard for leads.

## Stack

- Next.js (App Router)
- Tailwind CSS + Ant Design
- GSAP (subtle scroll / entrance motion)
- MySQL

## Setup

```bash
npm install
cp .env.example .env.local
npm run db:setup
npm run dev
# Webpack is used because Turbopack/native SWC is unavailable on this Windows setup.
```

Open [http://localhost:3000](http://localhost:3000).

## MySQL

Preferred (creates `aria`, applies schema + seed):

```bash
npm run db:setup
```

Or manually:

```bash
mysql -u root -p -e "CREATE DATABASE aria CHARACTER SET utf8mb4;"
mysql -u root -p aria < database/schema.sql
mysql -u root -p aria < database/seed.sql
```

Set `MYSQL_*` values in `.env.local` (`MYSQL_DATABASE=aria`). Without them, the public site still runs; quote and contact forms log submissions instead of storing them, and the admin lists stay empty.

If you already had tables without `admin_notes`, run:

```sql
ALTER TABLE quote_requests ADD COLUMN admin_notes TEXT;
ALTER TABLE contact_messages ADD COLUMN admin_notes TEXT;
```

## Admin

Set in `.env.local`:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD` (or `ADMIN_PASSWORD_HASH` as SHA-256 hex)
- `SESSION_SECRET` (long random string)

Then open [http://localhost:3000/admin/login](http://localhost:3000/admin/login).

There is no public registration. One operator account from env vars is enough.

### Editable website content

Open **Admin** after login. The sidebar lists every public page.

- Click **Home** (or About, Areas, FAQ, …) to edit that page’s sections
- Add / edit / delete items (trust rows, process steps, FAQ questions, images, copy)
- **Site settings** for company name, phone, email, footer
- **Quotes / Contacts** for leads

Images can be uploaded or pasted as URLs. Content is stored in MySQL `site_content` and falls back to defaults if the DB is offline.

## Design

Colours, stack, and layout rules live in `PROJECT_RULES.md`.
