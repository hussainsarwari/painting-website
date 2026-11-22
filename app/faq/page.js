import FaqSection from "@/components/sections/FaqSection";
import FinalCta from "@/components/sections/FinalCta";
import PageHero from "@/components/sections/PageHero";
import { getFaqsCatalog } from "@/lib/cms/catalog";
import { getPageContent } from "@/lib/cms/content";
import { faqJsonLd } from "@/lib/seo/jsonld";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const page = await getPageContent("faq");
  return pageMetadata({
    title: page.seo?.title || page.hero?.title || "FAQ — Toronto",
    description:
      page.seo?.description ||
      page.hero?.description ||
      "Cost, licensing, condos, timelines, and service areas for Aria in Toronto.",
    path: "/faq",
  });
}

export default async function FaqPage() {
  const [page, faqs] = await Promise.all([getPageContent("faq"), getFaqsCatalog()]);
  const hero = page.hero || {};

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <PageHero kicker={hero.kicker} title={hero.title} description={hero.description} />
      <FaqSection faqs={faqs} showAllLink={false} />
      <FinalCta content={page.finalCta} />
    </>
  );
}
