import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import { processSteps } from "@/lib/data/content";

export default function Process() {
  return (
    <Section className="border-y border-brand-ink/8">
      <Container>
        <SectionHeading
          className="mb-14 md:mb-20"
          eyebrow="Process"
          title="A clear path from first visit to final walkthrough."
        />

        <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {processSteps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.07} as="li">
              <p className="font-display text-sm text-brand-terracotta">
                {step.number}
              </p>
              <h3 className="mt-4 font-display text-xl font-medium tracking-tight">
                {step.title}
              </h3>
              <p className="mt-3 text-brand-ink/60 leading-relaxed">
                {step.description}
              </p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}
