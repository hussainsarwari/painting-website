import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import FinalCta from "@/components/sections/FinalCta";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getNeighbourhoodsCatalog, getServiceAreasCatalog } from "@/lib/cms/catalog";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const page = await getPageContent("areas");
  return pageMetadata({
    title: page.seo?.title || page.hero?.title || "Service Areas in Toronto and the GTA",
    description:
      page.seo?.description ||
      page.hero?.description ||
      "Aria serves Downtown Toronto, Midtown, the East and West Ends, North York, Scarborough, Etobicoke, Mississauga, and Oakville.",
    path: "/service-areas",
  });
}

export default async function ServiceAreasPage() {
  const [page, neighbourhoodList, areas, home] = await Promise.all([
    getPageContent("areas"),
    getNeighbourhoodsCatalog(),
    getServiceAreasCatalog(),
    getPageContent("home"),
  ]);
  const hero = page.hero || {};
  const neighbourhoodTitle = page.neighbourhoods?.title || "Neighbourhoods we serve";

  return (
    <>
      <PageHero kicker={hero.kicker} title={hero.title} description={hero.description} />
      <Section>
        <Container>
          <div className="grid gap-10 md:grid-cols-2">
            {areas.map((area) => (
              <article
                id={area.slug}
                key={area.slug || area.id}
                className="scroll-mt-28 border-t border-navy/10 pt-6"
              >
                <h2 className="font-display text-2xl text-navy">{area.name}</h2>
                <p className="mt-3 leading-relaxed">{area.description}</p>
                <Link
                  href={`/quote?neighbourhood=${encodeURIComponent(area.name)}`}
                  className="mt-4 inline-block text-sm text-navy underline underline-offset-4"
                >
                  Get a free estimate in {area.name}
                </Link>
              </article>
            ))}
          </div>
          <h2 className="mt-20 font-display text-3xl text-navy">{neighbourhoodTitle}</h2>
          <ul className="mt-8 flex flex-wrap gap-2">
            {neighbourhoodList.map((name) => (
              <li key={name}>
                <Link
                  href={`/quote?neighbourhood=${encodeURIComponent(name)}`}
                  className="inline-flex rounded-full border border-navy/15 bg-white px-3.5 py-1.5 text-sm text-navy transition-colors hover:border-rust hover:text-rust"
                >
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      <FinalCta content={page.finalCta || home.finalCta} />
    </>
  );
}
