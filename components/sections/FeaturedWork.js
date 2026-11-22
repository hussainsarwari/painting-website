import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { getFeaturedProjects } from "@/lib/data/projects";

export default function FeaturedWork() {
  const projects = getFeaturedProjects().slice(0, 4);

  return (
    <Section>
      <Container>
        <SectionHeading
          kicker="Work"
          title="Recent projects"
          description="A selection of interiors, exteriors, cabinets, and commercial spaces in Toronto."
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {projects.map((project, index) => (
            <article
              key={project.slug}
              data-reveal={index % 2 === 0 ? "left" : "right"}
            >
              <Link href="/projects" className="block">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-navy/10">
                  <Image
                    src={project.cover_image_url}
                    alt={project.title}
                    fill
                    className="object-cover"
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                </div>
                <p className="mt-4 text-xs uppercase tracking-[0.16em] text-navy/50">
                  {project.project_type} · {project.location}
                </p>
                <h3 className="mt-2 font-display text-2xl text-navy">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/70">{project.description}</p>
              </Link>
            </article>
          ))}
        </div>
        <p data-reveal="up" className="mt-10 text-sm">
          <Link href="/projects" className="text-navy underline underline-offset-4">
            All work →
          </Link>
        </p>
      </Container>
    </Section>
  );
}
