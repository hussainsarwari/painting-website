import { Suspense } from "react";
import QuoteForm from "@/components/forms/QuoteForm";
import PageHero from "@/components/sections/PageHero";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getServicesCatalog } from "@/lib/cms/catalog";
import { getMergedSiteConfig, getPageContent } from "@/lib/cms/content";
import { siteConfig as baseSite } from "@/lib/data/site";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const page = await getPageContent("quote");
  return pageMetadata({
    title: page.seo?.title || page.hero?.title || "Free Estimate",
    description:
      page.seo?.description ||
      page.hero?.description ||
      "Request a free, detailed estimate for painting, repairs, or a small renovation in Toronto.",
    path: "/quote",
  });
}

export default async function QuotePage() {
  const [page, site, services] = await Promise.all([
    getPageContent("quote"),
    getMergedSiteConfig(baseSite),
    getServicesCatalog(),
  ]);
  const hero = page.hero || {};
  const aside = page.aside || {};

  return (
    <>
      <PageHero kicker={hero.kicker} title={hero.title} description={hero.description} />
      <Section>
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div data-reveal="left">
            <h2 className="font-display text-3xl text-navy">{aside.title || "What we need"}</h2>
            {aside.description ? (
              <p className="mt-4 leading-relaxed text-navy/70">{aside.description}</p>
            ) : null}
            <ul className="mt-6 space-y-3 leading-relaxed">
              <li>Property type and address</li>
              <li>The service you need (painting, repair, or renovation)</li>
              <li>Timing and any building-access notes</li>
            </ul>
            <p className="mt-8 text-sm">
              Prefer the phone?{" "}
              <a href={site.phoneHref} className="text-navy underline underline-offset-4">
                {site.phone}
              </a>
            </p>
          </div>
          <div data-reveal="right">
            <Suspense fallback={<p>Loading the estimate form…</p>}>
              <QuoteForm services={services} />
            </Suspense>
          </div>
        </Container>
      </Section>
    </>
  );
}
