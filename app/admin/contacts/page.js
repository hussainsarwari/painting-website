import { requireAdminPage } from "@/lib/auth/require-admin";
import { listContacts, CONTACT_STATUSES } from "@/lib/db/admin";
import LeadFilters from "@/components/admin/LeadFilters";
import ContactsTable from "@/components/admin/ContactsTable";
import Pagination from "@/components/admin/Pagination";

export default async function AdminContactsPage({ searchParams }) {
  await requireAdminPage();
  const params = await searchParams;
  const status = params.status || "";
  const q = params.q || "";
  const page = params.page || 1;
  const data = await listContacts({ status, q, page });

  return (
    <div>
      <h1 className="font-display text-4xl">Contact messages</h1>
      <p className="mt-2 mb-8 text-sm text-navy/65">{data.total} records</p>
      <LeadFilters action="/admin/contacts" q={q} status={status} statuses={CONTACT_STATUSES} />
      <ContactsTable rows={data.rows} />
      <Pagination
        page={data.page}
        pageSize={data.pageSize}
        total={data.total}
        basePath="/admin/contacts"
        query={{ q, status }}
      />
    </div>
  );
}
