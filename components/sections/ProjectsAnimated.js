"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import ImageReveal from "@/components/animations/ImageReveal";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import { cn } from "@/lib/utils/cn";

registerGsap();

/** Projects: image reveal + title scale/opacity rise. */
export default function ProjectsAnimated({ projects }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const cards = root.querySelectorAll("[data-project-card]");

    const ctx = gsap.context(() => {
      cards.forEach((card) => {
        const meta = card.querySelector("[data-project-meta]");
        gsap.set(meta, { opacity: 0, y: 28, scale: 0.96 });

        gsap.to(meta, {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 78%",
            once: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  }, [projects]);

  return (
    <Section className="pt-8 md:pt-10 lg:pt-12">
      <Container>
        <div ref={rootRef} className="grid gap-10 sm:gap-14 md:gap-20">
          {projects.map((project, index) => (
            <article
              key={project.id}
              data-project-card
              className={cn(
                "group grid gap-5 sm:gap-6 lg:grid-cols-12 lg:items-end lg:gap-10",
                index % 2 === 1 && "lg:[&>*:first-child]:order-2"
              )}
            >
              <div
                className={cn(
                  "overflow-hidden",
                  index % 3 === 0
                    ? "aspect-[16/10] lg:col-span-8"
                    : "aspect-[4/3] lg:col-span-7"
                )}
              >
                <ImageReveal
                  src={project.cover_image_url}
                  alt={project.title}
                  className="h-full w-full transition-transform duration-700 group-hover:scale-[1.015]"
                  sizes="(max-width: 1024px) 100vw, 70vw"
                />
              </div>
              <div
                data-project-meta
                className={cn(
                  "lg:pb-2",
                  index % 3 === 0 ? "lg:col-span-4" : "lg:col-span-5"
                )}
              >
                <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/40">
                  {project.project_type}
                </p>
                <h2 className="mt-3 font-display text-2xl font-medium tracking-tight md:text-3xl">
                  {project.title}
                </h2>
                <p className="mt-2 text-brand-ink/50">{project.location}</p>
                <p className="mt-4 max-w-sm leading-relaxed text-brand-ink/65">
                  {project.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-16 text-center text-sm text-brand-ink/45">
          Looking for a similar finish?{" "}
          <Link
            href="/quote"
            className="text-brand-ink underline-offset-4 hover:text-brand-terracotta hover:underline"
          >
            Request a quote
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
