import { requireAdminApi } from "@/lib/auth/require-admin";
import { listContacts } from "@/lib/db/admin";

export async function GET(request) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  const { searchParams } = new URL(request.url);
  const data = await listContacts({
    status: searchParams.get("status") || "",
    q: searchParams.get("q") || "",
    page: searchParams.get("page") || 1,
  });
  return Response.json({ ok: true, ...data });
}
