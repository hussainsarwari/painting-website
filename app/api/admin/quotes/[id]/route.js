import { requireAdminApi } from "@/lib/auth/require-admin";
import { getQuoteById, updateQuote } from "@/lib/db/admin";

export async function GET(_request, { params }) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const row = await getQuoteById(id);
  if (!row) {
    return Response.json({ ok: false, error: "Not found." }, { status: 404 });
  }
  return Response.json({ ok: true, row });
}

export async function PATCH(request, { params }) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const row = await updateQuote(id, {
    status: body.status,
    adminNotes: body.adminNotes,
  });
  if (!row) {
    return Response.json({ ok: false, error: "Not found or database not configured." }, { status: 404 });
  }
  return Response.json({ ok: true, row });
}
