"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";

registerGsap();

/** Services list: image clip + text slide (alternating). */
export default function ServicesAnimated({ services }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const rows = root.querySelectorAll("[data-service-row]");

    const ctx = gsap.context(() => {
      rows.forEach((row, index) => {
        const media = row.querySelector("[data-service-media]");
        const copy = row.querySelector("[data-service-copy]");
        const fromLeft = index % 2 === 0;

        gsap.set(media, {
          clipPath: fromLeft ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)",
          opacity: 1,
        });
        const isNarrow = window.matchMedia("(max-width: 767px)").matches;
        const slideX = isNarrow ? 16 : 40;
        gsap.set(copy, {
          opacity: 0,
          x: fromLeft ? slideX : -slideX,
          y: 16,
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 82%",
            once: true,
          },
        });

        tl.to(
          media,
          {
            clipPath: "inset(0 0% 0 0%)",
            duration: 1.05,
            ease: "power3.out",
          },
          0
        ).to(
          copy,
          {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          0.2
        );
      });
    }, root);

    return () => ctx.revert();
  }, [services]);

  return (
    <Section className="pt-0 md:pt-0 lg:pt-0">
      <Container>
        <div ref={rootRef} className="grid gap-12 sm:gap-16">
          {services.map((service, index) => (
            <article
              key={service.id}
              data-service-row
              className="grid items-center gap-6 border-t border-brand-ink/10 pt-10 sm:gap-8 sm:pt-14 lg:grid-cols-12 lg:gap-12"
            >
              <div
                data-service-media
                className={`relative aspect-[4/3] overflow-hidden lg:col-span-5 ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={service.image_url}
                  alt={service.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
              <div
                data-service-copy
                className={`lg:col-span-6 ${
                  index % 2 === 1
                    ? "lg:order-1 lg:col-start-1"
                    : "lg:col-start-7"
                }`}
              >
                <p className="text-xs uppercase tracking-[0.18em] text-brand-ink/40">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-3 font-display text-2xl font-medium tracking-tight sm:text-3xl">
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-brand-terracotta"
                  >
                    {service.name}
                  </Link>
                </h2>
                <p className="mt-4 max-w-prose leading-relaxed text-brand-ink/65">
                  {service.description}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="mt-6 inline-block text-sm font-medium text-brand-ink underline-offset-4 hover:text-brand-terracotta hover:underline"
                >
                  Learn more
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
