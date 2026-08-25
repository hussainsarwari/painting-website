"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import Container from "@/components/ui/Container";
import Section from "@/components/ui/Section";
import { prefersReducedMotion, registerGsap } from "@/lib/animations/motion";

registerGsap();

/** Service areas: line draw + title grow / opacity. */
export default function AreasAnimated({ areas }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const items = root.querySelectorAll("[data-area-item]");

    const ctx = gsap.context(() => {
      items.forEach((item, index) => {
        const rule = item.querySelector("[data-area-rule]");
        const title = item.querySelector("[data-area-title]");
        const body = item.querySelector("[data-area-body]");

        gsap.set(rule, { scaleX: 0, transformOrigin: "left center" });
        gsap.set(title, { opacity: 0, y: 20, scale: 0.94 });
        gsap.set(body, { opacity: 0, y: 14 });

        gsap
          .timeline({
            scrollTrigger: {
              trigger: item,
              start: "top 88%",
              once: true,
            },
          })
          .to(rule, { scaleX: 1, duration: 0.55, ease: "power2.out" }, 0)
          .to(
            title,
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: "power3.out",
            },
            0.1
          )
          .to(
            body,
            { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
            0.25
          );
      });
    }, root);

    return () => ctx.revert();
  }, [areas]);

  return (
    <Section className="pt-8 md:pt-10 lg:pt-12">
      <Container>
        <ul ref={rootRef} className="grid gap-8 sm:grid-cols-2">
          {areas.map((area) => (
            <li key={area.id} data-area-item>
              <article>
                <div
                  data-area-rule
                  className="h-px w-full bg-brand-ink/15"
                  aria-hidden
                />
                <h2
                  data-area-title
                  className="mt-6 font-display text-2xl font-medium tracking-tight"
                >
                  {area.name}
                </h2>
                <div data-area-body>
                  <p className="mt-1 text-sm text-brand-ink/40">
                    {area.province}
                  </p>
                  <p className="mt-4 max-w-md leading-relaxed text-brand-ink/65">
                    {area.description}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
