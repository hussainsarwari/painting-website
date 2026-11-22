"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import { DotGrid } from "@/components/ui/Geo";
import { cn } from "@/lib/utils/cn";

function isLocalSrc(src) {
  return typeof src === "string" && src.startsWith("/");
}

export default function WorkGallery({ content, projects = [] }) {
  const list = projects.length ? projects : [];
  const [index, setIndex] = useState(0);
  const total = list.length;
  const current = list[index];
  const kicker = content?.kicker || "Gallery";
  const title = content?.title || "A look at recent Aria work";
  const description =
    content?.description ||
    "Interiors, exteriors, and property turnovers across Toronto and the GTA.";

  function go(delta) {
    if (!total) return;
    setIndex((value) => (value + delta + total) % total);
  }

  if (!current) return null;

  return (
    <Section id="gallery" className="relative overflow-hidden">
      <DotGrid className="pointer-events-none absolute right-8 top-16 opacity-40" cols={4} rows={4} />
      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <SectionHeading align="center" kicker={kicker} title={title} description={description} />
        </div>

        <div className="relative mx-auto mt-12 max-w-4xl">
          <figure className="relative">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-navy/10 bg-navy/5">
              <Image
                src={current.cover_image_url}
                alt={current.title}
                fill
                className="object-cover"
                sizes="(min-width: 768px) 56rem, 100vw"
                priority={index === 0}
                unoptimized={
                  isLocalSrc(current.cover_image_url) ||
                  !String(current.cover_image_url).includes("images.unsplash.com")
                }
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/75 via-navy/35 to-transparent p-5 md:p-8">
                <p className="text-xs uppercase tracking-[0.16em] text-white/70">
                  {current.project_type} · {current.location}
                </p>
                <p className="mt-2 font-display text-2xl text-white md:text-3xl">{current.title}</p>
                <p className="mt-2 max-w-xl text-sm text-white/80">{current.description}</p>
              </div>

              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/50 text-white transition-colors hover:bg-rust md:left-4"
                aria-label="Previous project"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-navy/50 text-white transition-colors hover:bg-rust md:right-4"
                aria-label="Next project"
              >
                →
              </button>
            </div>
          </figure>

          <div className="mt-6 flex flex-col items-center gap-5 sm:flex-row sm:justify-between">
            <div className="flex items-center justify-center gap-2">
              {list.map((project, i) => (
                <button
                  key={project.slug || project.id}
                  type="button"
                  aria-label={`Show ${project.title}`}
                  aria-current={i === index ? "true" : undefined}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-2.5 rounded-full transition-all",
                    i === index ? "w-7 bg-rust" : "w-2.5 bg-navy/20 hover:bg-navy/40"
                  )}
                />
              ))}
            </div>
            <Link href="/projects" className="text-sm text-navy underline underline-offset-4">
              View all projects →
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
