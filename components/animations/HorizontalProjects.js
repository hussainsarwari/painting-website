"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils/cn";

registerGsap();

/**
 * Horizontal gallery via sticky + scrub (no ScrollTrigger pin — React-safe).
 */
export default function HorizontalProjects({ projects = [] }) {
  const sectionRef = useRef(null);
  const rootRef = useRef(null);
  const stickyRef = useRef(null);
  const trackRef = useRef(null);
  const mobileRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    const sticky = stickyRef.current;
    const track = trackRef.current;
    const mobile = mobileRef.current;
    if (!projects.length) return;

    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        if (!root || !sticky || !track) return;

        const getDistance = () =>
          Math.max(0, track.scrollWidth - sticky.clientWidth);

        const tween = gsap.to(track, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => `+=${getDistance()}`,
            scrub: 0.85,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (progressRef.current) {
                progressRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        gsap.fromTo(
          track.querySelectorAll("[data-h-card]"),
          { opacity: 0.4, y: 24 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.08,
            duration: 0.75,
            ease: "power3.out",
            scrollTrigger: {
              trigger: root,
              start: "top 75%",
              once: true,
            },
          }
        );

        return () => {
          tween.scrollTrigger?.kill();
          tween.kill();
          gsap.set(track, { clearProps: "transform" });
        };
      });

      mm.add("(max-width: 1023px)", () => {
        if (!mobile) return;

        gsap.fromTo(
          mobile.querySelectorAll("[data-h-card]"),
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: mobile,
              start: "top 80%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [projects]);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 bg-brand-ink text-brand-ivory"
    >
      <div
        ref={rootRef}
        className="relative hidden lg:block"
        style={{ height: `${Math.max(projects.length, 1) * 100}vh` }}
      >
        <div
          ref={stickyRef}
        className="sticky top-0 z-10 flex h-[100dvh] min-h-[100svh] flex-col justify-start overflow-hidden bg-brand-ink pt-24 lg:pt-28"
        >
          <Container className="relative z-20 shrink-0">
            <div className="mb-8 flex flex-col gap-6 md:mb-10 md:flex-row md:items-end md:justify-between">
              <SectionHeading
                dark
                eyebrow="Selected Work"
                title="Projects shaped by prep and patience."
                description="Scroll to move through recent finishes across Toronto."
              />
              <Link
                href="/projects"
                className="text-sm text-brand-ivory/60 underline-offset-4 transition-colors hover:text-brand-terracotta hover:underline"
              >
                View all projects
              </Link>
            </div>
            <div className="mb-6 h-px w-full origin-left bg-brand-ivory/15">
              <div
                ref={progressRef}
                className="h-full w-full origin-left scale-x-0 bg-brand-terracotta"
              />
            </div>
          </Container>

          <div
            ref={trackRef}
            className="relative z-10 flex w-max flex-1 items-center gap-8 px-10 pb-10 will-change-transform"
          >
            {projects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                className={cn(
                  "w-[min(72vw,42rem)]",
                  index === 0 && "ml-[max(0px,calc((100vw-72rem)/2+2.5rem))]"
                )}
              />
            ))}
            <div className="w-24 shrink-0" aria-hidden />
          </div>
        </div>
      </div>

      <div ref={mobileRef} className="relative z-10 bg-brand-ink py-16 sm:py-20 md:py-28 lg:hidden">
        <Container>
          <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:gap-6">
            <SectionHeading
              dark
              eyebrow="Selected Work"
              title="Projects shaped by prep and patience."
              description="Recent residential and commercial finishes across Toronto."
            />
            <Link
              href="/projects"
              className="inline-flex min-h-11 items-center text-sm text-brand-ivory/60 underline-offset-4 hover:text-brand-terracotta hover:underline"
            >
              View all projects
            </Link>
          </div>
          <div className="flex flex-col gap-8 sm:gap-10">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </Container>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, className }) {
  return (
    <article data-h-card className={cn("group relative shrink-0", className)}>
      <Link href="/projects" className="block">
        <div className="relative aspect-[16/10] overflow-hidden lg:aspect-[5/4]">
          <Image
            src={project.cover_image_url}
            alt={project.title}
            fill
            sizes="(max-width: 1024px) 100vw, 42rem"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/55 via-transparent to-transparent opacity-80" />
        </div>
        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-brand-ivory/40">
              {project.project_type}
            </p>
            <h3 className="mt-2 font-display text-xl font-medium tracking-tight sm:text-2xl md:text-3xl">
              {project.title}
            </h3>
            <p className="mt-1 text-brand-ivory/55">{project.location}</p>
          </div>
          <span className="font-display text-sm text-brand-ivory/30">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </Link>
    </article>
  );
}
