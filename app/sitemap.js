import { getServicesCatalog } from "@/lib/cms/catalog";
import { getMergedSiteConfig } from "@/lib/cms/content";
import { siteConfig } from "@/lib/data/site";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const [site, services] = await Promise.all([
    getMergedSiteConfig(siteConfig),
    getServicesCatalog(),
  ]);
  const lastModified = new Date();
  const base = site.url || siteConfig.url;
  const staticPaths = [
    "",
    "/services",
    "/projects",
    "/about",
    "/service-areas",
    "/faq",
    "/contact",
    "/quote",
    "/homeowners",
    "/commercial",
  ];

  const servicePaths = services.map((service) => `/services/${service.slug}`);

  return [...staticPaths, ...servicePaths].map((path) => ({
    url: `${base}${path}`,
    lastModified,
  }));
}
