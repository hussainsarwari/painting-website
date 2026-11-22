import HomeSections from "@/components/sections/HomeSections";
import {
  getBeforeAfterCatalog,
  getFaqsCatalog,
  getNeighbourhoodsCatalog,
  getProjectsCatalog,
  getServicesCatalog,
  getTestimonialsCatalog,
} from "@/lib/cms/catalog";
import { getPageContent } from "@/lib/cms/content";
import { faqJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const page = await getPageContent("home");
  return pageMetadata({
    title: page.seo?.title || "Home Services in Toronto and the GTA",
    description:
      page.seo?.description ||
      "Painting, repairs, and small renovations for homeowners and property managers across Toronto and the GTA.",
    path: "/",
  });
}

export default async function HomePage() {
  const [page, faqs, projects, testimonials, beforeAfter, neighbourhoods, services] =
    await Promise.all([
      getPageContent("home"),
      getFaqsCatalog(),
      getProjectsCatalog({ featuredOnly: true }),
      getTestimonialsCatalog({ featuredOnly: true }),
      getBeforeAfterCatalog(),
      getNeighbourhoodsCatalog(),
      getServicesCatalog(),
    ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <HomeSections
        page={page}
        faqs={faqs}
        projects={projects}
        testimonials={testimonials}
        beforeAfter={beforeAfter}
        neighbourhoods={neighbourhoods}
        services={services}
      />
    </>
  );
}
