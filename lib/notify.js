/**
 * Optional lead notifications.
 * Set NOTIFY_WEBHOOK_URL (POST JSON) or RESEND_API_KEY + NOTIFY_FROM_EMAIL.
 * Optional CMS site.notifyEmail overrides NOTIFY_TO_EMAIL when present.
 */

async function resolveNotifyTo() {
  const envTo = process.env.NOTIFY_TO_EMAIL || process.env.ADMIN_EMAIL;
  try {
    const { getContent } = await import("@/lib/cms/content");
    const site = await getContent("site");
    if (site?.notifyEmail) return site.notifyEmail;
  } catch {
    /* ignore */
  }
  return envTo;
}

export async function notifyNewLead({ type, summary, payload }) {
  const webhook = process.env.NOTIFY_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.NOTIFY_FROM_EMAIL;
  const to = await resolveNotifyTo();

  if (webhook) {
    try {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, summary, payload, at: new Date().toISOString() }),
      });
    } catch (error) {
      console.warn("Lead webhook failed:", error.message);
    }
  }

  if (resendKey && from && to) {
    try {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject: summary,
          text: `${summary}\n\n${JSON.stringify(payload, null, 2)}`,
        }),
      });
    } catch (error) {
      console.warn("Lead email failed:", error.message);
    }
  }
}

export async function sendLeadReply({ to, subject, body }) {
  const resendKey = process.env.RESEND_API_KEY;
  const from = process.env.NOTIFY_FROM_EMAIL;
  if (!resendKey || !from || !to) {
    return { ok: false, error: "Email is not configured (RESEND_API_KEY / NOTIFY_FROM_EMAIL)." };
  }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to: [to], subject, text: body }),
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      return { ok: false, error: data.message || "Email send failed" };
    }
    return { ok: true };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}
