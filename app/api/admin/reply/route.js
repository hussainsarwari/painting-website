import { requireAdminApi } from "@/lib/auth/require-admin";
import { sendLeadReply } from "@/lib/notify";

export async function POST(request) {
  const denied = await requireAdminApi();
  if (denied) return denied;

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const to = String(body?.to || "").trim();
  const subject = String(body?.subject || "").trim();
  const text = String(body?.body || "").trim();

  if (!to || !subject || !text) {
    return Response.json({ ok: false, error: "To, subject, and message are required" }, { status: 400 });
  }

  const result = await sendLeadReply({ to, subject, body: text });
  if (!result.ok) {
    return Response.json({ ok: false, error: result.error || "Send failed" }, { status: 503 });
  }
  return Response.json({ ok: true });
}
