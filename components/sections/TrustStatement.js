import Container from "@/components/ui/Container";
import TextReveal from "@/components/animations/TextReveal";

export default function TrustStatement() {
  return (
    <section className="border-y border-brand-ink/8 bg-brand-ivory py-16 md:py-20 overflow-hidden">
      <Container>
        <TextReveal>
          <p className="mx-auto max-w-3xl text-center font-display text-2xl font-medium leading-snug tracking-tight text-brand-ink text-balance sm:text-3xl md:text-4xl">
            Clean edges. Honest prep. Finishes that hold up in real homes and
            workplaces across Toronto.
          </p>
        </TextReveal>
      </Container>
    </section>
  );
}
