import Link from "next/link";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { getLeadCounts, listContacts, listQuotes } from "@/lib/db/admin";
import QuotesTable from "@/components/admin/QuotesTable";
import ContactsTable from "@/components/admin/ContactsTable";
import { isDatabaseConfigured } from "@/lib/db/index";

export default async function AdminHomePage() {
  await requireAdminPage();
  const counts = await getLeadCounts();
  const quotes = await listQuotes({ pageSize: 5 });
  const contacts = await listContacts({ pageSize: 5 });

  return (
    <div>
      <h1 className="font-display text-4xl">Overview</h1>
      {!isDatabaseConfigured() ? (
        <p className="mt-4 border border-navy/10 bg-navy/5 px-4 py-3 text-sm">
          MySQL is not configured. Forms still work on the public site, but leads will not appear here until
          MYSQL_* env vars are set and you run `npm run db:setup`.
        </p>
      ) : !counts.configured ? (
        <p className="mt-4 border border-navy/10 bg-navy/5 px-4 py-3 text-sm">
          Could not reach the MySQL database. Confirm MySQL is running, `MYSQL_DATABASE=aria` in `.env.local`,
          then run `npm run db:setup` and refresh.
        </p>
      ) : null}

      <div className="mt-8 grid gap-6 md:grid-cols-4">
        {[
          { label: "New quotes", value: counts.quotesNew, href: "/admin/quotes?status=new" },
          { label: "Quotes total", value: counts.quotesTotal, href: "/admin/quotes" },
          { label: "New contacts", value: counts.contactsNew, href: "/admin/contacts?status=new" },
          { label: "Contacts total", value: counts.contactsTotal, href: "/admin/contacts" },
        ].map((item) => (
          <Link key={item.label} href={item.href} className="border border-navy/10 px-5 py-6">
            <p className="text-xs uppercase tracking-[0.16em] text-navy/65">{item.label}</p>
            <p className="mt-2 font-display text-4xl">{item.value}</p>
          </Link>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="font-display text-2xl">Edit website</h2>
        <ul className="mt-4 flex flex-wrap gap-3 text-sm">
          {[
            { href: "/admin/catalog/services", label: "Services (add / edit / delete)" },
            { href: "/admin/catalog/service-areas", label: "Service areas" },
            { href: "/admin/pages/home", label: "Home page" },
            { href: "/admin/site", label: "Business settings" },
          ].map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex rounded-full border border-navy/15 px-4 py-2 text-navy transition-colors hover:border-rust hover:text-rust"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-display text-2xl">Recent quotes</h2>
          <Link href="/admin/quotes" className="text-sm underline underline-offset-4">
            All quotes
          </Link>
        </div>
        <QuotesTable rows={quotes.rows} />
      </section>

      <section className="mt-12">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 className="font-display text-2xl">Recent contacts</h2>
          <Link href="/admin/contacts" className="text-sm underline underline-offset-4">
            All contacts
          </Link>
        </div>
        <ContactsTable rows={contacts.rows} />
      </section>
    </div>
  );
}
