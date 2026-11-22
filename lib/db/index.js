import mysql from "mysql2/promise";

const globalForDb = globalThis;

const RETRY_MS = 15_000;

function state() {
  if (!globalForDb.__ariaDb) {
    globalForDb.__ariaDb = {
      pool: null,
      unavailableUntil: 0,
      lastUnavailableReason: null,
    };
  }
  return globalForDb.__ariaDb;
}

export function isDatabaseConfigured() {
  return Boolean(process.env.MYSQL_DATABASE && process.env.MYSQL_USER);
}

export function getDatabaseUnavailableReason() {
  const db = state();
  if (Date.now() < db.unavailableUntil) {
    return db.lastUnavailableReason;
  }
  return null;
}

function isTransientUnavailable(error) {
  const code = error?.code || "";
  const message = String(error?.message || "");
  return (
    code === "ER_BAD_DB_ERROR" ||
    code === "ECONNREFUSED" ||
    code === "ENOTFOUND" ||
    code === "ER_ACCESS_DENIED_ERROR" ||
    code === "ER_CON_COUNT_ERROR" ||
    code === "ER_TOO_MANY_USER_CONNECTIONS" ||
    /unknown database/i.test(message) ||
    /too many connections/i.test(message)
  );
}

export async function closePool() {
  const db = state();
  const current = db.pool;
  db.pool = null;
  if (current) {
    try {
      await current.end();
    } catch {
      /* ignore */
    }
  }
}

export function markDatabaseUnavailable(error) {
  if (!isTransientUnavailable(error)) {
    return false;
  }

  const db = state();
  db.lastUnavailableReason = String(error?.message || error?.code || "unavailable");
  db.unavailableUntil = Date.now() + RETRY_MS;

  // Drop the pool so HMR/orphan connections can settle before we reconnect.
  void closePool();
  return true;
}

export function getPool() {
  if (!isDatabaseConfigured()) {
    return null;
  }

  const db = state();
  if (Date.now() < db.unavailableUntil) {
    return null;
  }

  if (!db.pool) {
    db.pool = mysql.createPool({
      host: process.env.MYSQL_HOST || "127.0.0.1",
      port: Number(process.env.MYSQL_PORT || 3306),
      user: process.env.MYSQL_USER,
      password: process.env.MYSQL_PASSWORD || "",
      database: process.env.MYSQL_DATABASE,
      waitForConnections: true,
      connectionLimit: 5,
      maxIdle: 5,
      idleTimeout: 30_000,
      queueLimit: 20,
      enableKeepAlive: true,
      keepAliveInitialDelay: 10_000,
      namedPlaceholders: true,
    });
  }

  return db.pool;
}

export async function withDb(fallback, run) {
  if (!isDatabaseConfigured()) {
    return typeof fallback === "function" ? fallback() : fallback;
  }

  const poolInstance = getPool();
  if (!poolInstance) {
    return typeof fallback === "function" ? fallback() : fallback;
  }

  try {
    const result = await run(poolInstance);
    const db = state();
    db.unavailableUntil = 0;
    db.lastUnavailableReason = null;
    return result;
  } catch (error) {
    if (markDatabaseUnavailable(error)) {
      console.warn("MySQL unavailable:", error.message);
      return typeof fallback === "function" ? fallback() : fallback;
    }
    throw error;
  }
}
