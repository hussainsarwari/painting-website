import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import FinalCta from "@/components/sections/FinalCta";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getPageContent } from "@/lib/cms/content";
import { pageMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

function isLocalSrc(src) {
  return typeof src === "string" && src.startsWith("/");
}

export async function generateMetadata() {
  const page = await getPageContent("about");
  return pageMetadata({
    title: page.seo?.title || page.hero?.title || "About Aria",
    description:
      page.seo?.description ||
      page.hero?.description ||
      "Aria is a Toronto crew for painting, repairs, and small renovations — for homeowners and property managers.",
    path: "/about",
  });
}

export default async function AboutPage() {
  const page = await getPageContent("about");
  const hero = page.hero || {};
  const story = page.story || {};
  const paragraphs = Array.isArray(story.paragraphs) ? story.paragraphs : [];

  return (
    <>
      <PageHero kicker={hero.kicker} title={hero.title} description={hero.description} />
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl">
            {story.image ? (
              <Image
                src={story.image}
                alt=""
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 50vw, 100vw"
                unoptimized={
                  isLocalSrc(story.image) || !String(story.image).includes("images.unsplash.com")
                }
              />
            ) : null}
          </div>
          <div className="max-w-xl">
            <h2 className="font-display text-3xl text-navy md:text-4xl">{story.title}</h2>
            {paragraphs.map((text) => (
              <p key={text.slice(0, 24)} className="mt-6 leading-relaxed">
                {text}
              </p>
            ))}
          </div>
        </Container>
      </Section>
      <FinalCta content={page.finalCta} />
    </>
  );
}
