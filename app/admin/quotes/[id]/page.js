import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { getQuoteById, QUOTE_STATUSES } from "@/lib/db/admin";
import StatusForm from "@/components/admin/StatusForm";
import LeadReplyForm from "@/components/admin/LeadReplyForm";
import { formatDateTime } from "@/lib/utils/format";
import { getServiceBySlugAsync } from "@/lib/cms/catalog";

export default async function AdminQuoteDetailPage({ params }) {
  await requireAdminPage();
  const { id } = await params;
  const row = await getQuoteById(id);
  if (!row) notFound();

  const service = await getServiceBySlugAsync(row.service_type);

  return (
    <div>
      <p className="text-sm">
        <Link href="/admin/quotes" className="underline underline-offset-4">
          All quotes
        </Link>
      </p>
      <h1 className="mt-4 font-display text-4xl">{row.full_name}</h1>
      <p className="mt-2 text-sm text-navy/65">Received {formatDateTime(row.created_at)}</p>

      <dl className="mt-8 grid gap-6 border-t border-navy/10 pt-8 md:grid-cols-2">
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-navy/65">Email</dt>
          <dd className="mt-1">
            <a href={`mailto:${row.email}`}>{row.email}</a>
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-navy/65">Phone</dt>
          <dd className="mt-1">
            <a href={`tel:${row.phone}`}>{row.phone}</a>
          </dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-navy/65">Service</dt>
          <dd className="mt-1">{service?.name || row.service_type}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-navy/65">Property</dt>
          <dd className="mt-1">
            {row.property_type}
            {row.estimated_project_size ? ` · ${row.estimated_project_size}` : ""}
          </dd>
        </div>
        <div className="md:col-span-2">
          <dt className="text-xs uppercase tracking-[0.16em] text-navy/65">Address</dt>
          <dd className="mt-1">{row.property_address}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.16em] text-navy/65">Preferred start</dt>
          <dd className="mt-1">{row.preferred_start_date || "—"}</dd>
        </div>
        <div className="md:col-span-2">
          <dt className="text-xs uppercase tracking-[0.16em] text-navy/65">Message</dt>
          <dd className="mt-1 whitespace-pre-wrap">{row.message || "—"}</dd>
        </div>
      </dl>

      <div className="mt-10 max-w-xl border-t border-navy/10 pt-8">
        <h2 className="mb-4 font-display text-2xl">Update</h2>
        <StatusForm
          action={`/api/admin/quotes/${row.id}`}
          statuses={QUOTE_STATUSES}
          initialStatus={row.status}
          initialNotes={row.admin_notes}
        />
      </div>

      <div className="mt-10 max-w-xl border-t border-navy/10 pt-8">
        <h2 className="mb-4 font-display text-2xl">Email reply</h2>
        <LeadReplyForm
          to={row.email}
          defaultSubject={`Re: your Aria estimate request`}
        />
      </div>
    </div>
  );
}
