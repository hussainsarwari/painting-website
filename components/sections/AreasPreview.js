import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { neighbourhoods as fallbackTags } from "@/lib/data/service-areas";

export default function AreasPreview({ content }) {
  const kicker = content?.kicker || "Areas";
  const title = content?.title || "Neighbourhoods we serve";
  const description =
    content?.description ||
    "Tap a neighbourhood to start an estimate with that area noted — or browse the full service map.";
  const tags = Array.isArray(content?.items) && content.items.length ? content.items : fallbackTags;

  return (
    <Section>
      <Container>
        <SectionHeading kicker={kicker} title={title} description={description} />
        <ul className="mt-12 flex flex-wrap gap-2">
          {tags.map((name) => (
            <li key={name}>
              <Link
                href={`/quote?neighbourhood=${encodeURIComponent(name)}`}
                className="inline-flex rounded-full border border-navy/15 bg-white px-3.5 py-1.5 text-sm text-navy transition-colors hover:border-rust hover:text-rust"
                title={`Get an estimate in ${name}`}
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm">
          <Link href="/service-areas" className="text-navy underline underline-offset-4">
            See all service areas →
          </Link>
        </p>
      </Container>
    </Section>
  );
}
