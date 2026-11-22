import { getContent, setContent } from "@/lib/cms/content";
import { ENTITY_KEYS, entityDefaults } from "@/lib/cms/entity-defaults";
import {
  getActiveServiceAreas as seedActiveAreas,
  neighbourhoods as seedNeighbourhoods,
} from "@/lib/data/service-areas";

export { ENTITY_KEYS, entityDefaults };

export async function getEntity(key) {
  const fallback = structuredClone(entityDefaults[key] || { items: [] });
  const stored = await getContent(key);
  if (!stored || typeof stored !== "object") return fallback;
  if (Array.isArray(stored.items)) return { items: stored.items };
  return fallback;
}

export async function setEntity(key, payload) {
  return setContent(key, payload);
}

export async function getServicesCatalog() {
  const { items } = await getEntity("entities:services");
  return items
    .filter((s) => s.is_active !== false)
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
}

export async function getAllServicesCatalog() {
  const { items } = await getEntity("entities:services");
  return [...items].sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
}

export async function getServiceBySlugAsync(slug) {
  const { items } = await getEntity("entities:services");
  return items.find((s) => s.slug === slug) || null;
}

export async function getServicesForAudienceAsync(audience) {
  const list = await getServicesCatalog();
  if (!audience) return list;
  return list.filter((s) => (s.audiences || []).includes(audience));
}

export async function searchServicesAsync(query, audience) {
  const q = String(query || "").trim().toLowerCase();
  const list = await getServicesForAudienceAsync(audience);
  if (!q) return list;
  return list.filter((service) => {
    const hay = [
      service.name,
      service.description,
      ...(service.keywords || []),
      ...(service.tasks || []),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });
}

export async function getProjectsCatalog({ featuredOnly = false, publishedOnly = true } = {}) {
  const { items } = await getEntity("entities:projects");
  return items
    .filter((p) => (publishedOnly ? p.is_published !== false : true))
    .filter((p) => (featuredOnly ? p.is_featured : true));
}

export async function getTestimonialsCatalog({ featuredOnly = true } = {}) {
  const { items } = await getEntity("entities:testimonials");
  return items
    .filter((t) => t.is_published !== false)
    .filter((t) => (featuredOnly ? t.is_featured !== false : true));
}

export async function getFaqsCatalog() {
  const { items } = await getEntity("entities:faqs");
  return items
    .filter((f) => f.is_published !== false)
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
}

export async function getBeforeAfterCatalog() {
  const { items } = await getEntity("entities:beforeAfter");
  return items;
}

export async function getNeighbourhoodsCatalog() {
  const areas = await getContent("page:areas");
  const items = areas?.neighbourhoods?.items;
  if (Array.isArray(items) && items.length) return items;
  return seedNeighbourhoods;
}

export async function getServiceAreasCatalog({ activeOnly = true } = {}) {
  const { items } = await getEntity("entities:serviceAreas");
  const list = Array.isArray(items) && items.length ? items : seedActiveAreas();
  return list
    .filter((area) => (activeOnly ? area.is_active !== false : true))
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0));
}

export async function getNavigationCatalog() {
  const { items } = await getEntity("entities:navigation");
  if (Array.isArray(items) && items.length) return items;
  return structuredClone(entityDefaults["entities:navigation"].items);
}
