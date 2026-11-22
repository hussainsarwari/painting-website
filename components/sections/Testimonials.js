import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getFeaturedTestimonials } from "@/lib/data/testimonials";

export default function Testimonials({ content, items }) {
  const list = Array.isArray(items) && items.length ? items : getFeaturedTestimonials();
  const kicker = content?.kicker || "Reviews";
  const title = content?.title || "What clients say";
  const description = content?.description || "Notes from recent Toronto jobs.";

  return (
    <Section id="reviews">
      <Container>
        <SectionHeading kicker={kicker} title={title} description={description} />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {list.map((item) => (
            <blockquote
              key={item.id || item.customer_name}
              className="flex h-full flex-col border-t border-navy/15 pt-5"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-navy/45">
                {item.project_type}
                <span className="mx-2 text-navy/25">·</span>
                {item.location}
              </p>
              <p className="mt-4 flex-1 leading-relaxed text-navy">“{item.review}”</p>
              <footer className="mt-6 text-sm font-medium text-navy">{item.customer_name}</footer>
            </blockquote>
          ))}
        </div>
      </Container>
    </Section>
  );
}
