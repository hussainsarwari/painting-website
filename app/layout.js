import "./globals.css";
import { Syne, Source_Sans_3 } from "next/font/google";
import SiteShell from "@/components/layout/SiteShell";
import { siteConfig } from "@/lib/data/site";
import { localBusinessJsonLd } from "@/lib/seo/jsonld";
import { createPageMetadata } from "@/lib/seo/metadata";

const display = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  display: "swap",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = createPageMetadata({
  description: siteConfig.description,
});

export default function RootLayout({ children }) {
  const jsonLd = localBusinessJsonLd();

  return (
    <html lang="en-CA" className={`${display.variable} ${body.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
