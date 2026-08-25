import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import { services } from "@/lib/data/services";

export default function ServicesList({
  items = services,
  showHeading = true,
  limit,
}) {
  const list = typeof limit === "number" ? items.slice(0, limit) : items;

  return (
    <Section id="services">
      <Container>
        {showHeading ? (
          <div className="mb-14 flex flex-col gap-8 md:mb-20 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Services"
              title="Painting done with intention."
              description="From residential interiors to commercial floors — scoped clearly, prepared thoroughly, finished cleanly."
            />
            <Reveal delay={0.1}>
              <Link
                href="/services"
                className="text-sm font-medium text-brand-ink underline-offset-4 transition-colors hover:text-brand-terracotta hover:underline"
              >
                All services
              </Link>
            </Reveal>
          </div>
        ) : null}

        <ul className="divide-y divide-brand-ink/10 border-y border-brand-ink/10">
          {list.map((service, index) => (
            <li key={service.id}>
              <Reveal
                delay={index * 0.05}
                direction={index % 2 === 0 ? "left" : "right"}
                distance={36}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group grid gap-3 py-7 transition-colors md:grid-cols-12 md:items-baseline md:gap-8 md:py-9"
                >
                  <span className="font-display text-sm text-brand-ink/35 md:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-2xl font-medium tracking-tight text-brand-ink transition-colors group-hover:text-brand-terracotta md:col-span-4 md:text-3xl">
                    {service.name}
                  </span>
                  <span className="text-brand-ink/60 leading-relaxed md:col-span-6 md:col-start-6">
                    {service.description}
                  </span>
                  <span className="hidden text-right text-sm text-brand-ink/40 transition-colors group-hover:text-brand-terracotta md:col-span-1 md:block">
                    →
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
