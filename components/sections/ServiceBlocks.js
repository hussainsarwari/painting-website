import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceTiles from "@/components/sections/ServiceTiles";
import { DotGrid } from "@/components/ui/Geo";

export default function ServiceBlocks({ content, services }) {
  const kicker = content?.kicker || "Services";
  const title = content?.title || "Explore all services";
  const description = content?.description || "Pick the category closest to your job.";

  return (
    <Section className="relative overflow-hidden">
      <DotGrid className="pointer-events-none absolute left-6 top-16 opacity-40" cols={4} rows={4} />
      <Container className="relative">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading kicker={kicker} title={title} description={description} />
          <Link
            href="/services"
            className="shrink-0 text-sm text-navy underline underline-offset-4 md:mb-1"
          >
            Compare all services →
          </Link>
        </div>
        <div className="mt-10">
          <ServiceTiles audience="homeowner" services={services} />
        </div>
      </Container>
    </Section>
  );
}
