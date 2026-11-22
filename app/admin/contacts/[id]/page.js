import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdminPage } from "@/lib/auth/require-admin";
import { getContactById, CONTACT_STATUSES } from "@/lib/db/admin";
import StatusForm from "@/components/admin/StatusForm";
import LeadReplyForm from "@/components/admin/LeadReplyForm";
import { formatDateTime } from "@/lib/utils/format";

export default async function AdminContactDetailPage({ params }) {
  await requireAdminPage();
  const { id } = await params;
  const row = await getContactById(id);
  if (!row) notFound();

  return (
    <div>
      <p className="text-sm">
        <Link href="/admin/contacts" className="underline underline-offset-4">
          All contacts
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
          <dd className="mt-1">{row.phone || "—"}</dd>
        </div>
        <div className="md:col-span-2">
          <dt className="text-xs uppercase tracking-[0.16em] text-navy/65">Subject</dt>
          <dd className="mt-1">{row.subject || "—"}</dd>
        </div>
        <div className="md:col-span-2">
          <dt className="text-xs uppercase tracking-[0.16em] text-navy/65">Message</dt>
          <dd className="mt-1 whitespace-pre-wrap">{row.message}</dd>
        </div>
      </dl>

      <div className="mt-10 max-w-xl border-t border-navy/10 pt-8">
        <h2 className="mb-4 font-display text-2xl">Update</h2>
        <StatusForm
          action={`/api/admin/contacts/${row.id}`}
          statuses={CONTACT_STATUSES}
          initialStatus={row.status}
          initialNotes={row.admin_notes}
        />
      </div>

      <div className="mt-10 max-w-xl border-t border-navy/10 pt-8">
        <h2 className="mb-4 font-display text-2xl">Email reply</h2>
        <LeadReplyForm
          to={row.email}
          defaultSubject={row.subject ? `Re: ${row.subject}` : "Re: your message to Aria"}
        />
      </div>
    </div>
  );
}
