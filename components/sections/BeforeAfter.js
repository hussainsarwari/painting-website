import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import CompareSlider from "@/components/sections/CompareSlider";
import { DotGrid } from "@/components/ui/Geo";
import { beforeAfterProjects as fallback } from "@/lib/data/before-after";

export default function BeforeAfter({ content, items }) {
  const list = Array.isArray(items) && items.length ? items : fallback;
  const kicker = content?.kicker || "Results";
  const title = content?.title || "Before & after";
  const description =
    content?.description ||
    "Drag the handle to compare the room before work and after the finish.";

  return (
    <Section id="before-after">
      <Container className="relative">
        <DotGrid
          className="pointer-events-none absolute -right-2 top-0 opacity-40"
          cols={4}
          rows={3}
        />
        <SectionHeading kicker={kicker} title={title} description={description} />
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {list.map((item) => (
            <figure key={item.id || item.title} className="min-w-0">
              <div className="overflow-hidden rounded-2xl border border-navy/10">
                <CompareSlider
                  beforeSrc={item.beforeSrc}
                  afterSrc={item.afterSrc}
                  beforeAlt={item.beforeAlt || "Before"}
                  afterAlt={item.afterAlt || "After"}
                />
              </div>
              <figcaption className="mt-5">
                <h3 className="font-display text-2xl text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{item.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
