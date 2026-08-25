import { siteConfig } from "@/lib/data/site";
import { services } from "@/lib/data/services";

export default function sitemap() {
  const base = siteConfig.url;
  const staticRoutes = [
    "",
    "/services",
    "/projects",
    "/about",
    "/service-areas",
    "/faq",
    "/contact",
    "/quote",
  ];

  const serviceRoutes = services.map((service) => `/services/${service.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === "" || path === "/quote" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/quote" ? 0.9 : 0.7,
  }));
}
