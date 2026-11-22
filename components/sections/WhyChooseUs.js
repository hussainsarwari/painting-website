import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { DotGrid } from "@/components/ui/Geo";
import { getDefaultContent } from "@/lib/cms/defaults";

const defaults = getDefaultContent("why");

export default function WhyChooseUs({ content }) {
  const data = { ...defaults, ...content };
  const items = Array.isArray(data.items) && data.items.length ? data.items : defaults.items;

  return (
    <Section className="relative overflow-hidden">
      <DotGrid
        className="pointer-events-none absolute right-8 top-12 opacity-35"
        cols={4}
        rows={4}
      />
      <Container className="relative">
        <SectionHeading
          kicker={data.kicker}
          title={data.title}
          description={data.description}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="border-t border-navy/15 pt-5">
              <span className="mb-3 inline-block h-2 w-2 rounded-full bg-rust" aria-hidden />
              <h3 className="font-display text-2xl text-navy">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">{item.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
