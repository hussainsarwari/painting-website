import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import BeforeAfter from "@/components/sections/BeforeAfter";
import FinalCta from "@/components/sections/FinalCta";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getBeforeAfterCatalog, getProjectsCatalog } from "@/lib/cms/catalog";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

function isLocalSrc(src) {
  return typeof src === "string" && src.startsWith("/");
}

export async function generateMetadata() {
  const page = await getPageContent("projects");
  return pageMetadata({
    title: page.seo?.title || page.hero?.title || "Recent Painting Work",
    description:
      page.seo?.description ||
      page.hero?.description ||
      "Selected interior, exterior, cabinet, and commercial painting projects in Toronto.",
    path: "/projects",
  });
}

export default async function ProjectsPage() {
  const [page, projects, beforeAfter] = await Promise.all([
    getPageContent("projects"),
    getProjectsCatalog({ featuredOnly: false }),
    getBeforeAfterCatalog(),
  ]);
  const hero = page.hero || {};

  return (
    <>
      <PageHero kicker={hero.kicker} title={hero.title} description={hero.description} />
      <BeforeAfter content={page.intro} items={beforeAfter} />
      <Section>
        <Container className="grid gap-12 md:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              data-reveal={index % 2 === 0 ? "left" : "right"}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                {project.cover_image_url ? (
                  <Image
                    src={project.cover_image_url}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                    unoptimized={
                      isLocalSrc(project.cover_image_url) ||
                      !String(project.cover_image_url).includes("images.unsplash.com")
                    }
                  />
                ) : null}
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.16em] text-navy/65">
                {project.project_type} · {project.location}
              </p>
              <h2 className="mt-2 font-display text-3xl text-navy">{project.title}</h2>
              <p className="mt-3 leading-relaxed">{project.description}</p>
            </article>
          ))}
        </Container>
      </Section>
      <FinalCta content={page.finalCta} />
    </>
  );
}
