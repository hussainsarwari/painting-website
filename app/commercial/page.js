import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import ServiceTiles from "@/components/sections/ServiceTiles";
import Process from "@/components/sections/Process";
import FinalCta from "@/components/sections/FinalCta";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { getServicesForAudienceAsync } from "@/lib/cms/catalog";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

function isLocalSrc(src) {
  return typeof src === "string" && src.startsWith("/");
}

export async function generateMetadata() {
  const page = await getPageContent("commercial");
  return pageMetadata({
    title: page.seo?.title || page.hero?.title || "Property Maintenance in Toronto",
    description:
      page.seo?.description ||
      page.hero?.description ||
      "Turnovers, common areas, and upkeep for property managers across Toronto and the GTA. Insurance documents on request.",
    path: "/commercial",
  });
}

export default async function CommercialPage() {
  const [page, services, home] = await Promise.all([
    getPageContent("commercial"),
    getServicesForAudienceAsync("property"),
    getPageContent("home"),
  ]);
  const hero = page.hero || {};
  const blocks = Array.isArray(page.body?.blocks) ? page.body.blocks : [];

  return (
    <>
      <PageHero kicker={hero.kicker} title={hero.title} description={hero.description} />
      {blocks.length ? (
        <Section>
          <Container className="space-y-12">
            {blocks.map((block) => (
              <article
                key={block.title}
                className="grid items-center gap-8 lg:grid-cols-2"
              >
                {block.image ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <Image
                      src={block.image}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      unoptimized={
                        isLocalSrc(block.image) ||
                        !String(block.image).includes("images.unsplash.com")
                      }
                    />
                  </div>
                ) : null}
                <div>
                  <h2 className="font-display text-3xl text-navy">{block.title}</h2>
                  <p className="mt-4 leading-relaxed text-navy/75">{block.text}</p>
                </div>
              </article>
            ))}
          </Container>
        </Section>
      ) : null}
      <Section>
        <Container>
          <ServiceTiles audience="property" services={services} />
          <ul className="mt-12 divide-y divide-navy/10">
            {services.map((service, index) => (
              <li
                key={service.slug}
                data-reveal={index % 2 === 0 ? "left" : "right"}
                className="flex flex-col gap-3 py-6 md:flex-row md:items-baseline md:justify-between"
              >
                <div>
                  <h2 className="font-display text-2xl text-navy">{service.name}</h2>
                  <p className="mt-2 max-w-2xl leading-relaxed">{service.description}</p>
                </div>
                <Link
                  href={`/quote?service=${service.slug}&audience=property`}
                  className="text-sm text-navy underline underline-offset-4"
                >
                  Get a free estimate
                </Link>
              </li>
            ))}
          </ul>
          <div data-reveal="up" className="mt-10">
            <Button href="/quote?audience=property">Get a free estimate</Button>
          </div>
        </Container>
      </Section>
      <Process content={home.process} />
      <FinalCta content={page.finalCta || home.finalCta} />
    </>
  );
}
