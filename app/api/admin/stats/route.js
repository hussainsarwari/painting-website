import { requireAdminApi } from "@/lib/auth/require-admin";
import { getLeadCounts } from "@/lib/db/admin";

export async function GET() {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;
  const counts = await getLeadCounts();
  return Response.json({ ok: true, ...counts });
}
