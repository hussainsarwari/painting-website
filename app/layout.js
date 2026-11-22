import { Fraunces, Figtree } from "next/font/google";
import AntdProvider from "@/components/layout/AntdProvider";
import SiteShell from "@/components/layout/SiteShell";
import { getMergedSiteConfig } from "@/lib/cms/content";
import {
  getNavigationCatalog,
  getServiceAreasCatalog,
  getServicesCatalog,
} from "@/lib/cms/catalog";
import { siteConfig } from "@/lib/data/site";
import { localBusinessJsonLd } from "@/lib/seo/jsonld";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const sans = Figtree({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export async function generateMetadata() {
  const site = await getMergedSiteConfig(siteConfig);
  return {
    metadataBase: new URL(site.url || siteConfig.url),
    title: {
      default: site.seoTitle || `${site.name} | Toronto Home Services`,
      template: `%s | ${site.shortName}`,
    },
    description: site.seoDescription || site.description,
    icons: site.faviconUrl ? { icon: site.faviconUrl } : undefined,
    openGraph: {
      siteName: site.name,
      locale: "en_CA",
      type: "website",
    },
  };
}

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }) {
  const [siteBase, navigation, services, serviceAreas] = await Promise.all([
    getMergedSiteConfig(siteConfig),
    getNavigationCatalog(),
    getServicesCatalog(),
    getServiceAreasCatalog(),
  ]);
  const site = { ...siteBase, navigation, services, serviceAreas };
  const jsonLd = localBusinessJsonLd(site);

  return (
    <html lang="en-CA">
      <body className={`${display.variable} ${sans.variable} font-sans antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-white focus:px-4 focus:py-2 focus:text-navy"
        >
          Skip to main content
        </a>
        <AntdProvider>
          <SiteShell site={site}>{children}</SiteShell>
        </AntdProvider>
      </body>
    </html>
  );
}
