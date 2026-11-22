import { siteConfig } from "@/lib/data/site";

export function pageMetadata({
  title,
  description,
  path = "/",
}) {
  const url = `${siteConfig.url}${path}`;
  const fullTitle = title.includes(siteConfig.shortName)
    ? title
    : `${title} | ${siteConfig.shortName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.name,
      locale: "en_CA",
      type: "website",
    },
  };
}
