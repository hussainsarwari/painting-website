import PageHero from "@/components/sections/PageHero";
import FinalCta from "@/components/sections/FinalCta";
import FaqAccordion from "@/components/sections/FaqAccordion";
import CinematicScene from "@/components/animations/CinematicScene";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { getPublishedFaqs } from "@/lib/data/faqs";
import { createPageMetadata } from "@/lib/seo/metadata";
import { faqJsonLd } from "@/lib/seo/jsonld";

export const metadata = createPageMetadata({
  title: "FAQ",
  description:
    "Answers about quotes, timelines, condo painting, preparation, and service areas for Hassan Painting Co. in Toronto.",
  path: "/faq",
});

export default function FaqPage() {
  const faqs = getPublishedFaqs();
  const jsonLd = faqJsonLd(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHero
        eyebrow="FAQ"
        title="Straight answers before you book."
        description="A few of the questions we hear most often about quotes, timelines, and how we work on site."
      />
      <CinematicScene
        ariaLabel="FAQ cinematic"
        variant="clipOpen"
        height="280vh"
        heightMobile="200vh"
        veil={0.5}
        imageSrc="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2000&q=80"
        imageAlt="Clean commercial interior"
        lines={[
          { text: "Clear scopes.", motion: "verticalToHorizontal" },
          { text: "Honest timelines.", motion: "growShrink" },
          { text: "No guesswork.", motion: "opacityPulse" },
        ]}
      />
      <Section className="pt-8 md:pt-10 lg:pt-12">
        <Container narrow>
          <FaqAccordion items={faqs} />
        </Container>
      </Section>
      <FinalCta
        title="Still have a question?"
        description="Send a note through the quote form or contact page — we’re happy to clarify scope before anything starts."
      />
    </>
  );
}
