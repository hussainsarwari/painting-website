import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/animations/Reveal";
import ImageReveal from "@/components/animations/ImageReveal";
import { getFeaturedProjects } from "@/lib/data/projects";
import { cn } from "@/lib/utils/cn";

export default function FeaturedWork({ projects }) {
  const items = projects || getFeaturedProjects();

  return (
    <Section className="bg-brand-ink text-brand-ivory" dark>
      <Container>
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            dark
            eyebrow="Selected Work"
            title="Projects shaped by prep and patience."
            description="A look at recent residential and commercial finishes across the city."
          />
          <Reveal>
            <Link
              href="/projects"
              className="text-sm text-brand-ivory/60 underline-offset-4 transition-colors hover:text-brand-terracotta hover:underline"
            >
              View all projects
            </Link>
          </Reveal>
        </div>

        <div className="grid gap-10 md:gap-14">
          {items.map((project, index) => {
            const odd = index % 2 === 1;
            return (
              <Reveal key={project.id} delay={index * 0.05}>
                <article
                  className={cn(
                    "grid items-end gap-6 lg:grid-cols-12 lg:gap-10",
                    odd && "lg:[&>div:first-child]:order-2"
                  )}
                >
                  <Link
                    href="/projects"
                    className={cn(
                      "group relative block overflow-hidden",
                      index === 0
                        ? "aspect-[16/10] lg:col-span-8"
                        : "aspect-[4/3] lg:col-span-7"
                    )}
                  >
                    <ImageReveal
                      src={project.cover_image_url}
                      alt={project.title}
                      className="h-full w-full transition-transform duration-700 group-hover:scale-[1.02]"
                      sizes="(max-width: 1024px) 100vw, 66vw"
                    />
                  </Link>
                  <div
                    className={cn(
                      "lg:pb-4",
                      index === 0 ? "lg:col-span-4" : "lg:col-span-5"
                    )}
                  >
                    <p className="text-xs uppercase tracking-[0.18em] text-brand-ivory/40">
                      {project.project_type}
                    </p>
                    <h3 className="mt-3 font-display text-2xl font-medium tracking-tight md:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-brand-ivory/55">{project.location}</p>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
