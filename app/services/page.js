import { Suspense } from "react";
import PageHero from "@/components/sections/PageHero";
import ServicesExplorer from "@/components/sections/ServicesExplorer";
import FinalCta from "@/components/sections/FinalCta";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getServicesCatalog } from "@/lib/cms/catalog";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const page = await getPageContent("services");
  return pageMetadata({
    title: page.seo?.title || page.hero?.title || "Home and Property Services in Toronto",
    description:
      page.seo?.description ||
      page.hero?.description ||
      "Handyman, carpentry, drywall, painting, plumbing, exteriors, small renovations, and tile work across Toronto and the GTA.",
    path: "/services",
  });
}

export default async function ServicesPage() {
  const [page, services] = await Promise.all([
    getPageContent("services"),
    getServicesCatalog(),
  ]);
  const hero = page.hero || {};

  return (
    <>
      <PageHero kicker={hero.kicker} title={hero.title} description={hero.description} />
      <Section>
        <Container>
          <Suspense fallback={<p>Loading services…</p>}>
            <ServicesExplorer services={services} intro={page.intro} />
          </Suspense>
        </Container>
      </Section>
      <FinalCta content={page.finalCta} />
    </>
  );
}
