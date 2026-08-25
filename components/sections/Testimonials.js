import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import StaggerReveal from "@/components/animations/StaggerReveal";
import { getFeaturedTestimonials } from "@/lib/data/testimonials";

export default function Testimonials({ items }) {
  const list = items || getFeaturedTestimonials();

  return (
    <Section>
      <Container>
        <SectionHeading
          className="mb-14 md:mb-20"
          eyebrow="Client Notes"
          title="What working together feels like."
        />

        <StaggerReveal
          className="grid gap-12 lg:grid-cols-3 lg:gap-10"
          stagger={0.14}
          y={40}
        >
          {list.map((item) => (
            <blockquote
              key={item.id}
              data-stagger
              className="flex h-full flex-col border-l border-brand-terracotta/60 pl-6 opacity-0"
            >
              <p className="flex-1 text-lg leading-relaxed text-brand-ink/80">
                “{item.review}”
              </p>
              <footer className="mt-8">
                <cite className="not-italic font-medium text-brand-ink">
                  {item.customer_name}
                </cite>
                {item.project_type ? (
                  <p className="mt-1 text-sm text-brand-ink/45">
                    {item.project_type}
                  </p>
                ) : null}
              </footer>
            </blockquote>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
