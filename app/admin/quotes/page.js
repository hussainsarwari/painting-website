import { requireAdminPage } from "@/lib/auth/require-admin";
import { listQuotes, QUOTE_STATUSES } from "@/lib/db/admin";
import LeadFilters from "@/components/admin/LeadFilters";
import QuotesTable from "@/components/admin/QuotesTable";
import Pagination from "@/components/admin/Pagination";

export default async function AdminQuotesPage({ searchParams }) {
  await requireAdminPage();
  const params = await searchParams;
  const status = params.status || "";
  const q = params.q || "";
  const page = params.page || 1;
  const data = await listQuotes({ status, q, page });

  return (
    <div>
      <h1 className="font-display text-4xl">Quote requests</h1>
      <p className="mt-2 mb-8 text-sm text-navy/65">{data.total} records</p>
      <LeadFilters action="/admin/quotes" q={q} status={status} statuses={QUOTE_STATUSES} />
      <QuotesTable rows={data.rows} />
      <Pagination
        page={data.page}
        pageSize={data.pageSize}
        total={data.total}
        basePath="/admin/quotes"
        query={{ q, status }}
      />
    </div>
  );
}
