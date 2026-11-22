import { getPool, isDatabaseConfigured, withDb } from "@/lib/db/index";

export const QUOTE_STATUSES = ["new", "contacted", "quoted", "won", "lost", "archived"];
export const CONTACT_STATUSES = ["new", "read", "replied", "archived"];

function emptyPage(page, pageSize) {
  return { rows: [], total: 0, page, pageSize, configured: false };
}

function likeParams(q, count) {
  const like = `%${q}%`;
  return Array.from({ length: count }, () => like);
}

export async function listQuotes({ status = "", q = "", page = 1, pageSize = 20 } = {}) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.min(50, Math.max(1, Number(pageSize) || 20));

  return withDb(emptyPage(safePage, safeSize), async (pool) => {
    const where = [];
    const params = [];
    if (status && QUOTE_STATUSES.includes(status)) {
      where.push("status = ?");
      params.push(status);
    }
    if (q) {
      where.push(
        "(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR property_address LIKE ? OR service_type LIKE ?)"
      );
      params.push(...likeParams(q, 5));
    }
    const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const [countRows] = await pool.execute(
      `SELECT COUNT(*) AS total FROM quote_requests ${clause}`,
      params
    );
    const total = Number(countRows[0]?.total || 0);
    const offset = (safePage - 1) * safeSize;
    const [rows] = await pool.execute(
      `SELECT * FROM quote_requests ${clause} ORDER BY created_at DESC LIMIT ${safeSize} OFFSET ${offset}`,
      params
    );
    return { rows, total, page: safePage, pageSize: safeSize, configured: true };
  });
}

export async function getQuoteById(id) {
  if (!id) return null;
  return withDb(null, async (pool) => {
    const [rows] = await pool.execute("SELECT * FROM quote_requests WHERE id = ? LIMIT 1", [id]);
    return rows[0] || null;
  });
}

export async function updateQuote(id, { status, adminNotes }) {
  return withDb(null, async () => {
    const current = await getQuoteById(id);
    if (!current) return null;
    const nextStatus = QUOTE_STATUSES.includes(status) ? status : current.status;
    const notes = adminNotes === undefined ? current.admin_notes : adminNotes;
    const pool = getPool();
    if (!pool) return null;
    await pool.execute("UPDATE quote_requests SET status = ?, admin_notes = ? WHERE id = ?", [
      nextStatus,
      notes || null,
      id,
    ]);
    return getQuoteById(id);
  });
}

export async function listContacts({ status = "", q = "", page = 1, pageSize = 20 } = {}) {
  const safePage = Math.max(1, Number(page) || 1);
  const safeSize = Math.min(50, Math.max(1, Number(pageSize) || 20));

  return withDb(emptyPage(safePage, safeSize), async (pool) => {
    const where = [];
    const params = [];
    if (status && CONTACT_STATUSES.includes(status)) {
      where.push("status = ?");
      params.push(status);
    }
    if (q) {
      where.push("(full_name LIKE ? OR email LIKE ? OR phone LIKE ? OR subject LIKE ? OR message LIKE ?)");
      params.push(...likeParams(q, 5));
    }
    const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";
    const [countRows] = await pool.execute(
      `SELECT COUNT(*) AS total FROM contact_messages ${clause}`,
      params
    );
    const total = Number(countRows[0]?.total || 0);
    const offset = (safePage - 1) * safeSize;
    const [rows] = await pool.execute(
      `SELECT * FROM contact_messages ${clause} ORDER BY created_at DESC LIMIT ${safeSize} OFFSET ${offset}`,
      params
    );
    return { rows, total, page: safePage, pageSize: safeSize, configured: true };
  });
}

export async function getContactById(id) {
  if (!id) return null;
  return withDb(null, async (pool) => {
    const [rows] = await pool.execute("SELECT * FROM contact_messages WHERE id = ? LIMIT 1", [id]);
    return rows[0] || null;
  });
}

export async function updateContact(id, { status, adminNotes }) {
  return withDb(null, async () => {
    const current = await getContactById(id);
    if (!current) return null;
    const nextStatus = CONTACT_STATUSES.includes(status) ? status : current.status;
    const notes = adminNotes === undefined ? current.admin_notes : adminNotes;
    const pool = getPool();
    if (!pool) return null;
    await pool.execute(
      "UPDATE contact_messages SET status = ?, admin_notes = ? WHERE id = ?",
      [nextStatus, notes || null, id]
    );
    return getContactById(id);
  });
}

export async function getLeadCounts() {
  const empty = {
    configured: false,
    quotesNew: 0,
    contactsNew: 0,
    quotesTotal: 0,
    contactsTotal: 0,
  };

  return withDb(empty, async (pool) => {
    const [[quotesNew]] = await pool.execute(
      "SELECT COUNT(*) AS total FROM quote_requests WHERE status = 'new'"
    );
    const [[contactsNew]] = await pool.execute(
      "SELECT COUNT(*) AS total FROM contact_messages WHERE status = 'new'"
    );
    const [[quotesTotal]] = await pool.execute("SELECT COUNT(*) AS total FROM quote_requests");
    const [[contactsTotal]] = await pool.execute("SELECT COUNT(*) AS total FROM contact_messages");
    return {
      configured: true,
      quotesNew: Number(quotesNew.total),
      contactsNew: Number(contactsNew.total),
      quotesTotal: Number(quotesTotal.total),
      contactsTotal: Number(contactsTotal.total),
    };
  });
}

export function isAdminDatabaseReady() {
  return isDatabaseConfigured();
}
