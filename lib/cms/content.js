import { withDb } from "@/lib/db";
import { CMS_KEYS, getAllDefaults, getDefaultContent, isWritableContentKey } from "@/lib/cms/defaults";
import { getPageDef, getPageDefaults } from "@/lib/cms/pages";

const CACHE_TTL_MS = 5_000;
const globalForCms = globalThis;

function cacheStore() {
  if (!globalForCms.__ariaCmsCache) {
    globalForCms.__ariaCmsCache = new Map();
  }
  return globalForCms.__ariaCmsCache;
}

function readCache(key) {
  const entry = cacheStore().get(key);
  if (!entry) return null;
  if (Date.now() > entry.expires) {
    cacheStore().delete(key);
    return null;
  }
  return entry.value;
}

function writeCache(key, value) {
  cacheStore().set(key, { value, expires: Date.now() + CACHE_TTL_MS });
  return value;
}

function clearCache(key) {
  const store = cacheStore();
  if (key) {
    store.delete(key);
    store.delete("__all__");
    return;
  }
  store.clear();
}

function parsePayload(raw) {
  if (raw == null) return null;
  if (typeof raw === "object") return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function deepMerge(base, overlay) {
  if (!overlay || typeof overlay !== "object") return base;
  const out = { ...base };
  for (const [k, v] of Object.entries(overlay)) {
    if (Array.isArray(v)) {
      out[k] = v;
    } else if (v && typeof v === "object" && !Array.isArray(v)) {
      out[k] = deepMerge(base[k] && typeof base[k] === "object" ? base[k] : {}, v);
    } else if (v !== undefined) {
      out[k] = v;
    }
  }
  return out;
}

export async function getContent(key) {
  const cached = readCache(key);
  if (cached) return cached;

  const fallback = getDefaultContent(key);
  const value = await withDb(fallback, async (pool) => {
    const [rows] = await pool.query(
      "SELECT payload FROM site_content WHERE content_key = :key LIMIT 1",
      { key }
    );
    const payload = parsePayload(rows[0]?.payload);
    if (!payload || typeof payload !== "object") return fallback;
    return deepMerge(fallback, payload);
  });

  return writeCache(key, value);
}

export async function getAllContent() {
  const cached = readCache("__all__");
  if (cached) return cached;

  const fallback = getAllDefaults();
  const value = await withDb(fallback, async (pool) => {
    const [rows] = await pool.query("SELECT content_key, payload FROM site_content");
    const merged = getAllDefaults();
    for (const row of rows) {
      const payload = parsePayload(row.payload);
      if (!payload || typeof payload !== "object") continue;
      if (merged[row.content_key]) {
        merged[row.content_key] = deepMerge(merged[row.content_key], payload);
      } else {
        merged[row.content_key] = payload;
      }
    }
    return merged;
  });

  return writeCache("__all__", value);
}

export async function setContent(key, payload) {
  if (!isWritableContentKey(key) && !CMS_KEYS.includes(key)) {
    throw new Error(`Unknown content key: ${key}`);
  }
  const json = JSON.stringify(payload);
  const saved = await withDb(false, async (pool) => {
    await pool.query(
      `INSERT INTO site_content (content_key, payload)
       VALUES (:key, :payload)
       ON DUPLICATE KEY UPDATE payload = :payload, updated_at = CURRENT_TIMESTAMP`,
      { key, payload: json }
    );
    return true;
  });
  clearCache();
  return saved;
}

/** Load a full page payload, merging legacy home section keys when needed. */
export async function getPageContent(slug) {
  const def = getPageDef(slug);
  if (!def) return {};
  const defaults = getPageDefaults(slug);
  const stored = await getContent(def.key);

  if (slug === "home") {
    // Prefer page:home; fill gaps from legacy section keys if still present.
    const [hero, trust, process, why, finalCta] = await Promise.all([
      getContent("hero"),
      getContent("trust"),
      getContent("process"),
      getContent("why"),
      getContent("finalCta"),
    ]);
    return deepMerge(defaults, {
      hero,
      trust,
      process,
      why,
      finalCta,
      ...stored,
    });
  }

  return deepMerge(defaults, stored);
}

export async function setPageContent(slug, payload) {
  const def = getPageDef(slug);
  if (!def) throw new Error(`Unknown page: ${slug}`);
  return setContent(def.key, payload);
}

export async function getMergedSiteConfig(base) {
  const site = await getContent("site");
  return {
    ...base,
    ...site,
    name: site.name || base.name,
    shortName: site.shortName || base.shortName,
    tagline: site.tagline || base.tagline,
    description: site.description || base.description,
    phone: site.phone || base.phone,
    phoneHref: site.phoneHref || base.phoneHref,
    email: site.email || base.email,
    serviceArea: site.serviceArea || base.serviceArea,
    footerBlurb: site.footerBlurb || base.description,
    hours: Array.isArray(site.hours) && site.hours.length ? site.hours : base.hours,
    address: site.address && typeof site.address === "object"
      ? { ...base.address, ...site.address }
      : base.address,
    logoUrl: site.logoUrl || "",
    faviconUrl: site.faviconUrl || "",
    notifyEmail: site.notifyEmail || "",
    seoTitle: site.seoTitle || "",
    seoDescription: site.seoDescription || "",
  };
}
