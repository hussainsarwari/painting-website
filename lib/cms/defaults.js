/** Default CMS payloads — used when DB is empty or unavailable. */

import { PAGE_CMS_KEYS, getPageDefaults } from "@/lib/cms/pages";
import { ENTITY_KEYS, entityDefaults } from "@/lib/cms/entity-defaults";

const home = getPageDefaults("home");

export const cmsDefaults = {
  site: {
    name: "Aria",
    shortName: "Aria",
    tagline: "Home and property services in Toronto",
    description:
      "Painting, repairs, and small renovations across Toronto and the GTA. Book for your home or your properties.",
    phone: "(416) 555-0140",
    phoneHref: "tel:+14165550140",
    email: "hello@aria.ca",
    serviceArea: "Toronto and the Greater Toronto Area",
    footerBlurb:
      "Painting, repairs, and small renovations for homes and properties across Toronto and the GTA.",
    logoUrl: "",
    faviconUrl: "",
    address: {
      street: "",
      locality: "Toronto",
      region: "ON",
      postal: "",
      country: "CA",
    },
    hours: [
      { day: "Monday", hours: "8:00am – 6:00pm" },
      { day: "Tuesday", hours: "8:00am – 6:00pm" },
      { day: "Wednesday", hours: "8:00am – 6:00pm" },
      { day: "Thursday", hours: "8:00am – 6:00pm" },
      { day: "Friday", hours: "8:00am – 6:00pm" },
      { day: "Saturday", hours: "9:00am – 4:00pm" },
      { day: "Sunday", hours: "Closed" },
    ],
    notifyEmail: "",
    seoTitle: "Aria | Toronto Home Services",
    seoDescription:
      "Painting, repairs, and small renovations across Toronto and the GTA.",
  },
  hero: home.hero,
  trust: home.trust,
  why: home.why,
  process: home.process,
  finalCta: home.finalCta,
};

export const CMS_KEYS = [
  "site",
  "hero",
  "trust",
  "why",
  "process",
  "finalCta",
  ...PAGE_CMS_KEYS,
  ...ENTITY_KEYS,
];

// history:* keys are writable for undo, but not listed in CMS_KEYS for PUT validation separately
export function isWritableContentKey(key) {
  return CMS_KEYS.includes(key) || String(key || "").startsWith("history:");
}

export function getDefaultContent(key) {
  if (key?.startsWith("history:")) {
    return {};
  }
  if (key?.startsWith("page:")) {
    const slug = key.slice(5);
    return getPageDefaults(slug);
  }
  if (key?.startsWith("entities:")) {
    return structuredClone(entityDefaults[key] || { items: [] });
  }
  return structuredClone(cmsDefaults[key] || {});
}

export function getAllDefaults() {
  const all = {
    site: structuredClone(cmsDefaults.site),
    hero: structuredClone(cmsDefaults.hero),
    trust: structuredClone(cmsDefaults.trust),
    why: structuredClone(cmsDefaults.why),
    process: structuredClone(cmsDefaults.process),
    finalCta: structuredClone(cmsDefaults.finalCta),
  };
  for (const key of PAGE_CMS_KEYS) {
    const slug = key.slice(5);
    all[key] = getPageDefaults(slug);
  }
  for (const key of ENTITY_KEYS) {
    all[key] = structuredClone(entityDefaults[key]);
  }
  return all;
}
