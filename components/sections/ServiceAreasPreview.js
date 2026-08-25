import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import StaggerReveal from "@/components/animations/StaggerReveal";
import { getActiveServiceAreas } from "@/lib/data/service-areas";

export default function ServiceAreasPreview({ areas }) {
  const list = (areas || getActiveServiceAreas()).slice(0, 8);

  return (
    <Section className="bg-brand-ink text-brand-ivory" dark>
      <Container>
        <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <Reveal direction="up">
            <SectionHeading
              dark
              eyebrow="Service Areas"
              title="Across Toronto and nearby."
              description="Downtown suites, midtown homes, east and west end exteriors — and select GTA projects."
            />
          </Reveal>
          <Reveal delay={0.1} direction="left">
            <Link
              href="/service-areas"
              className="text-sm text-brand-ivory/60 underline-offset-4 transition-colors hover:text-brand-terracotta hover:underline"
            >
              Full coverage list
            </Link>
          </Reveal>
        </div>

        <StaggerReveal
          as="ul"
          className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.06}
          y={24}
        >
          {list.map((area) => (
            <li key={area.id} data-stagger className="opacity-0">
              <p className="border-t border-brand-ivory/15 pt-4 font-display text-lg tracking-tight">
                {area.name}
              </p>
            </li>
          ))}
        </StaggerReveal>
      </Container>
    </Section>
  );
}
